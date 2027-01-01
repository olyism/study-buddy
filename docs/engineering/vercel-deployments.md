# Vercel deployments

## Production from main

[vercel.json](../../vercel.json) disables [automatic Git deployments](https://vercel.com/docs/project-configuration/git-configuration) for `main` only. [Check and deploy production](../../.github/workflows/deploy.yml) calls the reusable [Checks workflow](../../.github/workflows/checks.yml) once per eligible push. The `deploy` job depends on `checks` through [GitHub’s `needs` rule](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idneeds). A failure or cancellation blocks deployment before Vercel authentication.

The verification job runs `npm run check`, `npm run e2e` and `npm run audit:learner` without production credentials. It also compares the push endpoints against [production paths](../../.github/production-paths), one Git path per line. Only a successful run with `app_changed=true` unlocks the production job. That job checks out the tested SHA. It stops before authentication if the listed files on `main` have changed since that commit. Deployments run one at a time.

| Push to main | Expected result |
| --- | --- |
| Only root `*.md` files, `docs/**` or `plans/**` | No workflow runs. No CI minutes or Vercel deployment quota used. |
| Other changes outside the deployment allowlist, such as top-level tests | Checks only. |
| Any change under `src/`, `public/` or `.storybook/` | Deploy after checks pass, even with docs in the same push. |
| Listed dependency, build or deployment files, including the deploy workflow and path list | Deploy after checks pass. |

The [main push filter](../../.github/workflows/deploy.yml) ignores everything under `docs/` and `plans/`, including assets and scripts. Keep CI inputs outside those folders. A push that also changes any other non-ignored file runs Checks. Pull requests always run Checks, including documentation changes.

Storybook ships with the site through `prebuild`. Tests under `src/` count. Top-level `tests/` and database migrations alone do not deploy the site. Handle migrations separately.

[GitHub path filters](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#git-diff-comparisons) compare the push endpoints. They inspect up to 300 changed files. GitHub can run the workflow unconditionally for pushes over 1,000 commits or diff timeouts. Split large changes and verify the intended SHA deployed. The production path comparison uses Git directly after the workflow starts. A later docs-only or tests-only push does not retry a failed release.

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

- Add new build inputs to `.github/production-paths` and the preview command above and in Vercel. Keep deployment-only workflow changes specific to production.
- Compare [Actions runs](https://github.com/olyism/study-buddy/actions) and [all Vercel deployments](https://vercel.com/oly-sus-projects/study-buddy/deployments), including canceled records. For a docs-only push to `main`, expect no workflow runs and no deployment for that SHA. For app changes, verify that checks finished successfully before the deploy job started and that the Ready deployment matches the tested SHA.
- If checks fail, inspect the failing step. Re-run transient failures on the intended commit or push a fix. If only tests changed in the fix, include an actual app change in the next release. For authentication failures check the environment variables and OIDC policy.
- To revert to Vercel Git builds, restore the push trigger on Checks, remove the deployment workflow and remove the `main` override together. This removes the production gate. Confirm Git builds resume, then retire the unused OIDC policy and GitHub environment.
