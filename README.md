# PATh - Partnership to Advance Throughput Computing

[PATh](https://path-cc.io/) brings together the Center for High Throughput Computing and the OSG in order to advance the nation’s campuses and science communities through the use of distributed High Throughput Computing.

This website is a statically exported [Next.js](https://nextjs.org/) site built with [MUI](https://mui.com/) and the shared [`@chtc/web-components`](https://github.com/CHTC/web-components) library. Please create a pull request to modify the website.

## Development

Requires Node.js 22 and pnpm (the version is pinned by `packageManager` in `package.json`; `corepack enable` picks it up).

```shell
pnpm install
pnpm dev
```

The site is then at http://localhost:3000.

News, user spotlights, events, presentations and the team list are not stored here. They are fetched at build time from the shared repositories [CHTC/Articles](https://github.com/CHTC/Articles), [CHTC/events](https://github.com/CHTC/events), [CHTC/Presentations](https://github.com/CHTC/Presentations) and [CHTC/staff-list](https://github.com/CHTC/staff-list), filtered to the items whose `publish_on` includes `path`. Set `GITHUB_TOKEN` (for example `export GITHUB_TOKEN=$(gh auth token)`) to avoid GitHub API rate limits.

### Using Docker

```shell
docker compose up
```

## Building

```shell
pnpm build
```

`pnpm build` writes the static site to `out/`. Its `postbuild` step optimizes images, writes the sitemap, writes the redirect pages for legacy URLs (`static-redirects.json`, `redirects/*.json` and the content collections) and builds the search index. Running `next build` directly skips all of that.

## Code standards

See [`AGENTS.md`](AGENTS.md) and [`.ai/instructions.md`](.ai/instructions.md).

## Deployment

To have your changes merged into the main website you must create a PR and get one review before you are allowed to merge.

The production website (https://path-cc.io/) is built and deployed to GitHub Pages by the `Deploy Next.js site to Pages` workflow on every push to `master`, and three times a day to pick up new content.
