# Releasing @clawpipe/booster

Manual checklist for publishing a new version to npm.

## Pre-publish checks

```bash
npm ci
npm run lint
npm test
npm run build
ls dist/                # confirm dist/index.js + dist/index.d.ts present
npm pack --dry-run      # inspect the tarball contents before publish
```

## Bump version

Use semver. Update `package.json` `version` field and tag the commit.

```bash
npm version <major|minor|patch>
git push --follow-tags
```

## Publish

```bash
# Requires npm login + ownership of the @clawpipe scope.
# --provenance attaches a signed SLSA build provenance statement
#   (requires running from a supported CI provider with OIDC, e.g. GitHub Actions).
# --access public is required for a scoped package's first publish.
npm publish --provenance --access public
```

If publishing from a local machine (no OIDC), drop `--provenance`:

```bash
npm publish --access public
```

## Post-publish

- Verify `npm view @clawpipe/booster` shows the new version.
- Smoke test in a fresh dir: `npm i @clawpipe/booster && node -e "const {Booster} = require('@clawpipe/booster'); console.log(new Booster().tryResolve('Calculate 2 + 2'))"`
- Update the `CHANGELOG.md` (when one exists) and the GitHub release notes.
