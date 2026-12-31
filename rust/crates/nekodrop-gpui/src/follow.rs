// SPDX-License-Identifier: GPL-2.0-only
// Added for Z Drop by Z Cloud Digitech, 2026-12-31. See FORK-NOTICE.md.
//! Asks people who use Z Drop to follow Z Cloud Digitech. The question comes at
//! most once a day while the home window is in front and no transfer runs, and
//! never again once one of the accounts was opened. Nothing is sent: the date and the
//! answer stay in `follow.json` in the user's data folder.
use super::*;
use nekodrop_core::{l10n::L, persistence::AppPaths};
use serde_json::json;
use std::{cell::Cell, path::{Path, PathBuf}, rc::Rc, time::{Duration, SystemTime, UNIX_EPOCH}};

const ACCOUNTS: [&str; 2] = ["zclouddigitech", "shameerverse.ai"];
const DAY: u64 = 24 * 60 * 60;
/// How long the home window must be in front and idle before the question.
const SETTLE: Duration = Duration::from_secs(3);

pub struct Follow {
    file: Option<PathBuf>,
    shown: Option<u64>,
    opened: Rc<Cell<bool>>,
    quiet: Option<Instant>,
}

/// A clock that was set back counts as due, so a wrong date cannot block it for years.
fn due(shown: Option<u64>, opened: bool, now: u64) -> bool {
    !opened && shown.is_none_or(|at| now < at || now - at >= DAY)
}

fn read(file: &Path) -> (Option<u64>, bool) {
    let v: serde_json::Value = std::fs::read(file).ok()
        .and_then(|data| serde_json::from_slice(&data).ok()).unwrap_or_default();
    (v["shown"].as_u64(), v["opened"] == true)
}

fn write(file: Option<&Path>, shown: Option<u64>, opened: bool) {
    let Some(file) = file else { return };
    if let Err(e) = std::fs::write(file, json!({"shown": shown, "opened": opened}).to_string()) {
        eprintln!("Could not save the follow reminder: {e}");
    }
}

impl Follow {
    pub fn load() -> Self {
        let file = AppPaths::data_dir().ok().map(|dir| dir.join("follow.json"));
        let (shown, opened) = file.as_deref().map(read).unwrap_or_default();
        Self { file, shown, opened: Rc::new(Cell::new(opened)), quiet: None }
    }

    /// Called on every turn of the shell loop.
    pub fn tick(&mut self, devices: &[serde_json::Value], cx: &mut App) {
        if self.opened.get() {
            return;
        }
        let home = cx.active_window().is_some_and(|h| {
            h.downcast::<crate::finder::Finder>().is_some()
                || h.downcast::<Ui>().is_some_and(|h| {
                    h.read(cx).is_ok_and(|u| u.page == Page::Main && u.nav.tab.is_none())
                })
        });
        if !home || wordmark::busy(devices) {
            self.quiet = None;
            return;
        }
        if self.quiet.get_or_insert_with(Instant::now).elapsed() < SETTLE {
            return;
        }
        let now = SystemTime::now().duration_since(UNIX_EPOCH).map_or(0, |t| t.as_secs());
        if !due(self.shown, false, now) {
            return;
        }
        self.shown = Some(now);
        write(self.file.as_deref(), self.shown, false);
        let (file, opened) = (self.file.clone(), self.opened.clone());
        confirm::invite(cx, L::t("follow.ask"), ACCOUNTS, move |account, cx| {
            opened.set(true);
            write(file.as_deref(), Some(now), true);
            cx.open_url(&format!("https://www.instagram.com/{account}/"));
        });
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[::core::prelude::v1::test]
    fn asks_once_a_day_until_an_account_is_opened() {
        let now = 1_800_000_000;
        assert!(due(None, false, now));
        assert!(!due(Some(now), false, now + DAY - 1));
        assert!(due(Some(now), false, now + DAY));
        assert!(due(Some(now), false, now - 1));
        assert!(!due(None, true, now) && !due(Some(now), true, now + DAY * 9));
    }

    #[::core::prelude::v1::test]
    fn remembers_the_answer() {
        let dir = tempfile::tempdir().unwrap();
        let file = dir.path().join("follow.json");
        assert_eq!(read(&file), (None, false));
        write(Some(&file), Some(7), true);
        assert_eq!(read(&file), (Some(7), true));
        std::fs::write(&file, "broken").unwrap();
        assert_eq!(read(&file), (None, false));
    }
}
