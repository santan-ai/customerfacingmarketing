# infra/: where santan.ai is hosted

*31 December 2026 (KAN-183).* OpenTofu for the website's hosting: a **private** Cloud Storage bucket, read only by a global load balancer with Cloud CDN, a Google-managed certificate for `santan.ai` and `www.santan.ai`, and the redirects to `https://santan.ai`. The decision is document 58 §14.4 (Q17 to Q22) in `santan-ai/pima`; the steps a person runs are **runbook 13 step 15** there.

- **A person applies this, from Cloud Shell, never CI.** CI's identity, `deploy-web`, can write the bucket's files and read the bucket's settings, nothing else.
- **The files are published by** `.github/workflows/publish.yml`, on every push to `main`, once the repository variable `SANTAN_WEB_PUBLISH` is `on`. A change shows within about five minutes (the cache).
- **A new page needs a route:** add it to `pages` (or `redirects`) in `main.tf` and apply **before** it is published. `test/hosting.test.mjs` fails until it is listed.
- **`app_origin` and `PUBLIC_SANTAN_APP_ORIGIN` are the same value,** set together (KAN-349). With only one set, sign-up and prices do not work.
- **To check the live site:** `./tools/prove-site.sh` (it only reads).

This repository is public. No secret, account number or person's address belongs here.
