# Vercel deployment allowlist

The live rule is in [Study Buddy → Settings → Build and Deployment → Ignored Build Step](https://vercel.com/oly-sus-projects/study-buddy/settings/build-and-deployment#ignored-build-step). **Behavior** is **Custom**. The dashboard runs this command from the repository root for Git builds on `main` and preview branches.

```sh
[ -n "$VERCEL_GIT_PREVIOUS_SHA" ] && git diff --quiet "$VERCEL_GIT_PREVIOUS_SHA" HEAD -- src/ public/ .storybook/ package.json package-lock.json next.config.mjs postcss.config.mjs tsconfig.json .npmrc .vercelignore vercel.json || exit 1
```

Vercel supplies the [last successful deployment SHA for the branch](https://vercel.com/changelog/september-2022-papercuts). Comparing the whole range catches app changes even when the last commit only edits documentation.

| Changes since that deployment | Result |
| --- | --- |
| Only `README.md`, `AGENTS.md`, `docs/`, `plans/` or other unlisted paths | Skip (exit 0) |
| Any listed path added, changed or removed, including alongside docs | Build (exit 1) |
| First deployment, missing SHA, commit outside the [shallow clone](https://vercel.com/docs/builds/configure-a-build) or Git error | Build (exit 1) to avoid missing an app change |

All files under the three listed directories count, including tests under `src/`. Storybook ships with the site through `prebuild`. Top-level `tests/`, CI workflows and database migrations alone skip the web build. Handle migrations separately.

Vercel can show a **Canceled** deployment and count it towards quotas even when the [Ignored Build Step](https://vercel.com/docs/project-configuration/project-settings) skips the build. The existing site stays live. [`.vercelignore`](../../.vercelignore) controls file inclusion separately.

## Change or verify the rule

1. When introducing or renaming a build input, add its path to the live command before pushing. Save and verify the setting, then update the command above. Editing this guide alone has no effect.
2. To test locally, set `VERCEL_GIT_PREVIOUS_SHA` to a known earlier commit and run the command in a subshell with parentheses around it. Check `echo $?` immediately afterwards. Only committed changes count. For example, at `c124c31`, base `c2ff9af` should skip and base `a3d6e58` should build.
3. Check [Deployments](https://vercel.com/oly-sus-projects/study-buddy/deployments) after the next docs-only and app pushes. If a build was skipped unexpectedly, check the paths and correct the allowlist. To restore Vercel’s default policy, select **Automatic** and save.
