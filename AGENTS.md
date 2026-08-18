# Repository workflow

- Treat this repository as the source of truth for the live Arrayst Ghost theme.
- Edit the theme source directly at the repository root.
- After a design change, run `npx --yes gscan@latest .`.
- Rebuild the committed release artifact with `./scripts/build-theme.sh`.
- Validate the ZIP with `npx --yes gscan@latest -z dist/arrayst-memory-journal.zip`.
- Never add credentials, SSH keys, app passwords, `.env` files, or server configuration secrets.

