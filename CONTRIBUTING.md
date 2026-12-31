# Contributing to Z Drop

Thank you for helping. You can report a bug, suggest a feature, test a Wi-Fi card or send a code change.

## Report a problem

Use the [bug report form](../../issues/new/choose). Attach the diagnostic report from Start menu → **Z Drop** → **Z Drop - diagnostic report**, and read it before you post. Issues can be seen by anyone who can see this repository.

Report security problems privately, as described in [SECURITY.md](SECURITY.md).

## Send a change

1. Create a branch and keep the change to one topic.
2. Open a pull request. GitHub Actions builds the app and runs the tests.
3. Say what you tested, on which Wi-Fi card, and what you could not test.

If you change the card list in `docs/cards.json`, run `python scripts/card_docs.py --write` to update the tables. To add a card, follow [docs/ADDING-A-CARD.md](docs/ADDING-A-CARD.md).

Fixes to the sharing engine or the Wi-Fi drivers usually help [nekodrop](https://github.com/zheznanohana/nekodrop) too. Please consider sending them there as well.

## Where things are

| Folder | Contents |
|---|---|
| `rust/` | Desktop app, sharing engine and Windows service |
| `app/` | Earlier Windows client, translations and icons |
| `*radio/`, `radiocommon/`, `driver/` | Wi-Fi card support |
| `installer/` | Setup, uninstall and diagnostic scripts |
| `site/` | Website, published with GitHub Pages |
| `docs/` | Guides and the card list |

## License

Contributions are licensed under [GPL-2.0](LICENSE), like the rest of the project.
