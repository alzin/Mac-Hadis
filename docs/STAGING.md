# Staging (test site)

Production (mac-hadis.com) is built from `main`. The password-protected test
site on Vercel is built from the `staging` branch of this same repository.

## Flow

1. Branch off `staging`, open a PR into `staging`, merge it.
2. Vercel deploys `staging` to the test URL. Check it there.
3. Open a PR from `staging` into `main` to release to production.

## How staging is kept separate

Everything is switched by environment variables set only in the Vercel project:

| Variable | Value on Vercel | Effect |
| --- | --- | --- |
| `SITE_ENV` | `staging` | Turns on the items below. Never set it in production. |
| `STAGING_BASIC_AUTH_USER` / `STAGING_BASIC_AUTH_PASSWORD` | test login | Every page and API route asks for this username and password. If either is missing, nobody gets in. |
| `SMTP_USER` / `SMTP_PASSWORD` | a separate test mailbox | The admin copy of test form submissions goes to the test mailbox, not the production inbox. The confirmation email still goes to whatever address the tester types, so testers should only enter test addresses. |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | a key restricted to the test URL | Map on the factory page. |

With `SITE_ENV=staging` the site also answers every request with a login prompt and
`X-Robots-Tag: noindex` (robots.txt lets crawlers reach that response, so they
see the noindex instead of listing blocked URLs), and does not load Google Tag Manager,
so test visits stay out of the production analytics.

The site has no database. Product and blog content lives in the repository and
images in S3 are only read, so nothing done on staging changes production.
