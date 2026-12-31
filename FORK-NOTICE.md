# Changes from nekodrop

Z Drop is a modified version of [nekodrop](https://github.com/zheznanohana/nekodrop) 3.8.8, commit `0f4a4e7c`, by zheznanohana and contributors. Both are licensed under [GPL-2.0](LICENSE). Z Cloud Digitech made these changes on 2026-12-31:

- The visible name, icons and title bar wordmark are now Z Drop.
- Updates, bug reports and project links point to the Z Drop repository and website.
- **Report bug** opens GitHub Issues. It no longer uploads diagnostics to the nekodrop server.
- The nekodrop QQ and Telegram groups are no longer listed on the About page, which now credits nekodrop.
- The home window asks at most once a day whether to follow Z Cloud Digitech on Instagram.
- AirDrop is off after a new installation or an upgrade from 3.8.11 or older, and turning it on asks first because Wi-Fi can disconnect.
- The README is new, and there is a website in `site/`.

Program files, the Windows service, drivers, settings folders and the plugin store keep their nekodrop names, so existing plugins and upgrades keep working.

## Changed files

- `.github/pull_request_template.md`
- `.github/ISSUE_TEMPLATE/config.yml`
- `.github/ISSUE_TEMPLATE/bug_report.yml`
- `.github/ISSUE_TEMPLATE/new_card.yml`
- `.github/workflows/build.yml`
- `.github/workflows/release.yml`
- `.github/workflows/verify.yml`
- `CHANGELOG.md`
- `README.md`
- `app/NekoDrop.Core/Settings/Updater.cs`
- `app/assets/cat-mark.svg`
- `app/assets/logo150.png`
- `app/assets/nekodrop.ico`
- `app/assets/nekodrop.png`
- `app/assets/tray-background.png`
- `app/assets/tray-receiving.png`
- `app/assets/tray-waiting.png`
- `app/assets/wordmark-dark.svg`
- `app/assets/wordmark.svg`
- `app/client/Locales/en.json`
- `app/client/Locales/es.json`
- `app/client/Locales/fr.json`
- `app/client/Locales/ja.json`
- `app/client/Locales/ko.json`
- `app/client/Locales/ru.json`
- `app/client/Locales/th.json`
- `app/client/Locales/uk.json`
- `app/client/Locales/zh-Hant.json`
- `app/client/UpdateSourceSelfTest.cs`
- `docs/PRIVACY.md`
- `installer/install.ps1`
- `installer/nekodrop.iss`
- `installer/report.ps1`
- `installer/sparse/AppxManifest.xml`
- `rust/Cargo.lock`
- `rust/crates/nekodrop-cli/src/lib.rs`
- `rust/crates/nekodrop-core/src/l10n.rs`
- `rust/crates/nekodrop-core/src/l10n_strings.rs`
- `rust/crates/nekodrop-core/src/platform_hooks.rs`
- `rust/crates/nekodrop-core/src/updater.rs`
- `rust/crates/nekodrop-desktop/src/desktop/store_shared.rs`
- `rust/crates/nekodrop-desktop/src/desktop/transfers.rs`
- `rust/crates/nekodrop-desktop/tauri.conf.json`
- `rust/crates/nekodrop-gpui/build.rs`
- `rust/crates/nekodrop-gpui/src/about.rs`
- `rust/crates/nekodrop-gpui/src/accessibility.rs`
- `rust/crates/nekodrop-gpui/src/confirm.rs`
- `rust/crates/nekodrop-gpui/src/live/skins.rs`
- `rust/crates/nekodrop-gpui/src/main.rs`
- `rust/crates/nekodrop-gpui/src/network.rs`
- `rust/crates/nekodrop-gpui/src/preferences.rs`
- `rust/crates/nekodrop-gpui/src/quick.rs`
- `rust/crates/nekodrop-gpui/src/shell.rs`
- `rust/crates/nekodrop-gpui/src/wordmark.rs`
- `rust/crates/nekodrop-mcp/Cargo.toml`
- `rust/crates/nekodrop-mcp/src/feedback.rs`
- `rust/crates/nekodrop-service/src/config.rs`
- `rust/crates/nekodrop-service/src/lib.rs`
- `rust/crates/nekodrop-service/src/supervisor.rs`
- `rust/crates/nekodrop-win-shell/src/d2d.rs`
- `rust/crates/nekodrop-win-shell/src/shell_reg.rs`
- `rust/crates/nekodrop-win-shell/src/single_instance.rs`
- `rust/crates/nekodrop-win-shell/src/toast.rs`
- `rust/crates/nekodrop-win-shell/src/tray.rs`
- `scripts/build-installer.ps1`
- `scripts/ci-local.ps1`

## Added files

- `.github/workflows/pages.yml`
- `site/`
- `site-src/`
- `rust/crates/nekodrop-gpui/src/follow.rs`
- `FORK-NOTICE.md`
- `CONTRIBUTING.md`
- `SECURITY.md`
- `docs/banner.png`
- `docs/video/`
- `VIDEO-SCRIPT.md`
- `.github/ISSUE_TEMPLATE/feature_request.yml`
