# Tests

This folder contains Playwright end-to-end tests for the Cogmento (FreeCRM) UI.

## Required environment variables

Set the following environment variables before running the tests:

- `COGMENTO_EMAIL` (required): Login email for Cogmento
- `COGMENTO_PASSWORD` (required): Login password for Cogmento
- `BASE_URL` (optional): Base URL for the app (default: `https://ui.freecrm.com`)

Example:

```bash
export COGMENTO_EMAIL="you@example.com"
export COGMENTO_PASSWORD="your-password"
export BASE_URL="https://ui.freecrm.com"  # optional
```

## Running the spec

Run the create-contact spec:

```bash
npx playwright test tests/cogmento/create-contact.spec.ts
```

Or run all tests:

```bash
npx playwright test
```

## Security note

Do **not** commit real credentials (or any recorded credentials) to the repository.
Use environment variables (or a secure secret manager in CI) for `COGMENTO_EMAIL` and `COGMENTO_PASSWORD`.
