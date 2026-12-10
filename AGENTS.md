# UpSpeech website (upspeech-website)

The public marketing site.

**This repo is public.** Nothing about product strategy, clinical positioning,
pricing sources or patient data goes in it, including in this file. The marketing
material was split into the private `upspeech-marketing` repo in August 2026 for
exactly this reason.

## Conventions

- **No regulatory positioning.** UpSpeech does not claim one and never implies
  one. The full claims standard is held privately; ask before writing anything
  that reads as a clinical or regulatory claim.
- `tailwind.config.ts` files the brand accent `#958AF0` under `calm.lavender`,
  which is a different colour's name in app-frontend. Check the value, not the
  name.
- On the dark charcoal band, lavender ink is `lavender-bright` `#BEB8F6`.
- A full-bleed hero image is never the LCP element here, so do not optimise it as
  though it were.
- **The page follows `../docs/guides/Premium Standard.md` and the words follow
  `../marketing/standards/CONTENT_DIRECTIVES.md`.** A section opens with its
  heading; a headline is one sentence with a verb. Spelling is British English
  here (`check:british`), which overrides the directives' US rule.

## Gates

```bash
npm run lint
npm run typecheck
npm run check:early-access
npm run check:consent
npm run check:join-fields
npm run check:utm
npm run check:british
npm run build
```

`.github/workflows/checks.yml` runs every gate but the build on each pull
request. The build, prerender included, runs on the Netlify deploy preview.

Prerendering runs out of memory locally at the default pool size and exits 137.
Drop `POOL_SIZE` to 2.

## Workspace rules

`AGENTS.md` in the umbrella repo, `UpSpeech/upspeech`, is the single copy and
holds the rest: pull requests, screenshots, plans and the board, testing,
decisions. Read it before opening a PR from here.

Five rules sit here because they bite before you would think to go and look.

- **Base branch: `main`.** Merging to `main` deploys, and this repo has no
  staging step, so a merge here is live on `upspeech.app` in about four minutes.
  That is unlike every other repo in the workspace. D31 merged at 12:02 on
  2026-09-19 and was serving on the public site by 12:06.
- **There is a deploy preview, and you still capture locally.** Previews were off
  on 2026-09-17 and were back by 2026-09-19: upspeech-website#94 got a passing
  `netlify/upspeech/deploy-preview` and the URL returned 200 with that branch's
  copy prerendered into it. Check the PR's own checks rather than assuming either
  way. Link the preview, because it is the best evidence the site still builds and
  prerenders. Capture the pages you changed as well and publish them to the
  `pr-assets` branch, because a preview shows only the after and a reviewer
  comparing copy or type needs the before beside it.
- **Work in a per-task worktree.** `git worktree add ../upspeech-website-<slug> -b <branch> origin/main`.
  Other sessions run against this checkout, and a `git switch` here reverts their
  uncommitted work.
- **Changing a screen: check `../plans/delight/` first.** The umbrella
  `AGENTS.md`, "Delight overlap", says how to ship it with the plan it overlaps.
- **Stage files by name**, so `.env`, credentials and keys stay out of a commit.
- **A commit message carries the change and nothing else.** No trailer naming an
  assistant or a vendor, and no em dashes anywhere: use a comma, or end the
  sentence.

**Comments are rare and short.** Write one where the code cannot say it itself: a
non-obvious constraint, a workaround and what forces it, a unit or an invariant.
Default to none.
