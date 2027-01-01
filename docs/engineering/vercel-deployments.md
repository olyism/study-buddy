# Vercel deployments

## Production from main

[vercel.json](../../vercel.json) disables [automatic Git deployments](https://vercel.com/docs/project-configuration/git-configuration) for `main` only. GitHub evaluates the [Deploy production allowlist](../../.github/workflows/deploy.yml) before any runner requests Vercel credentials. The separate [Checks workflow](../../.github/workflows/checks.yml) runs independently and does not gate deployment.

| Push to main | Expected result |
| --- | --- |
| Only root `*.md` files, `docs/**` or `plans/**` | Neither workflow runs. No CI minutes or Vercel deployment quota used. |
| Other changes outside the deployment allowlist, such as top-level tests | Checks only. |
| Any change under `src/`, `public/` or `.storybook/` | Production deployment, even with docs in the same push. |
| Listed dependency, build or deployment files, including the deploy workflow itself | Production deployment. |

The [Checks push filter](../../.github/workflows/checks.yml) ignores everything under `docs/` and `plans/`, including assets and scripts. Keep CI inputs outside those folders. A push that also changes any other non-ignored file runs Checks. Pull requests always run Checks, including documentation changes.

Storybook ships with the site through `prebuild`. Tests under `src/` count. Top-level `tests/` and database migrations alone do not deploy the site. Handle migrations separately.

[GitHub path filters](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#git-diff-comparisons) compare the push endpoints. They inspect up to 300 changed files. GitHub can run the workflow unconditionally for pushes over 1,000 commits or diff timeouts. Split large changes and verify the intended SHA deployed. A later docs push does not retry a failed release.

## Credentials and permissions

The [GitHub environment](https://github.com/olyism/study-buddy/settings/environments) named `vercel-production` accepts only the `main` branch. Its variables `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` identify the linked project. The official [Vercel authentication action](https://vercel.com/docs/cli/oidc) exchanges a GitHub OIDC token for a short-lived CLI credential. No stored Vercel token is needed. Vercel builds the checked-out commit remotely using production settings.

The Vercel CLI policy `study-buddy-production` allows `deploy` only on the Study Buddy project. It trusts GitHub Actions pushes for `olyism/study-buddy` on `refs/heads/main`, audience `https://github.com/olyism`, environment `vercel-production` and workflow `olyism/study-buddy/.github/workflows/deploy.yml@refs/heads/main`. Coordinate any rename with the policy and environment rules. Review workflow edits carefully because this job can publish to production.

## Preview branches

Other branches keep Vercel Git integration. The [Ignored Build Step](https://vercel.com/oly-sus-projects/study-buddy/settings/build-and-deployment#ignored-build-step) uses this custom command for Git builds.

```sh
[ -n "$VERCEL_GIT_PREVIOUS_SHA" ] && git diff --quiet "$VERCEL_GIT_PREVIOUS_SHA" HEAD -- src/ public/ .storybook/ package.json package-lock.json next.config.mjs postcss.config.mjs tsconfig.json .npmrc .vercelignore vercel.json || exit 1
```

It compares against the branch’s last successful deployment and builds if history is missing. A [canceled build still counts towards quota](https://vercel.com/docs/project-configuration/project-settings). The production path filter avoids this for ordinary docs-only pushes to main. [`.vercelignore`](../../.vercelignore) controls the upload separately.

## Maintenance and recovery

- Add new build inputs to the workflow paths and the preview command above and in Vercel. Keep deployment-only workflow changes specific to production.
- Compare [Actions runs](https://github.com/olyism/study-buddy/actions) and [all Vercel deployments](https://vercel.com/oly-sus-projects/study-buddy/deployments), including canceled records. For a docs-only push to `main`, expect no workflow runs and no deployment for that SHA. For app changes, expect one successful production job and one Ready deployment.
- For a failed release, check the environment variables and OIDC policy first. Re-run the failed job only if the commit is still the intended release. Avoid deploying an older revision over a newer one.
- To revert to Vercel Git builds, remove the deployment workflow and the `main` override together. Confirm Git builds resume, then retire the unused OIDC policy and GitHub environment.
