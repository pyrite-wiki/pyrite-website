---
title: "Pyrite 0.26.5: a security release"
description: "A network caller is told no server path and never sees git's output, a commit holds only the KB's own content, and every write to a task file meets the holder rule. Upgrade."
date: 2026-12-01
author: Mark Ramm
tags: [release, security]
---

0.26.5 is a security release, with the public fixes of the last two weeks. If
you run Pyrite as a server, over MCP on HTTP, or for other people's agents and
accounts, upgrade. If you use it locally with the CLI and stdio MCP, upgrade
too: the commit and task changes below apply to you, and "If you upgrade" lists
what to check.

## What is true now

- **A network caller is told no server filesystem path.** A REST request or an
  MCP call over HTTP gets an entry's `file_path` as its KB-relative path, and a
  KB's own `path` is absent. The CLI and stdio MCP keep absolute paths.
- **A network caller gets Pyrite's classification of a git outcome, never
  git's output.** Push, pull, publish, repo sync, clone and worktree
  operations answer with a stable code and Pyrite's own sentence. A merge
  conflict is reported without the list of conflicting files.
- **A commit Pyrite makes holds only the KB's own content, and says what it left
  out.** `kb commit`, MCP `kb_commit`, REST commit and publish, and a worktree
  submission leave links out of the KB, absolute-target links and hard-linked
  files uncommitted and list them in `skipped`.
- **Every write and removal of a task file meets the holder rule.** Only a
  task's holder, or the operator, can complete, park, reassign or remove it; a
  task nothing holds can be cancelled, parked or removed by anyone who may write
  the KB.
- **Export writes stay inside the folder you chose.** `pyrite export
  collection`, `export site` and the KB export write through one writer that
  does not follow links, and refuse an existing link at an output path with
  `UNSAFE_DESTINATION`.
- **The entry version route answers only recorded versions.** Any other id is a
  404.
- **A git host is compared in one ASCII form,** and a credential goes only to
  a prefix whose path is plain printable ASCII.
- **The `/auth` routes decide who the caller is the way `/api`, `/mcp` and
  `/ws` do.** A credential that does not verify is refused with 401 there too.
- **The web UI's `@sveltejs/kit` is 3.1.1 or later (GHSA-3r8g-jcqq-3p5j).**
  If you build the web UI from source, rebuild it.

New: `pyrite task start` and `task finish --walk` (#1685), `task list
--dispatchable` (#1686), `task park` and `task unpark` (#1688), `pyrite search
--batch` (#1692) and a REST route to finish a task (#1745).

## If you upgrade

- Run `pyrite index sync` once. Markdown links to entry files are links now, so
  the first sync reads every file (about as long as an `index build`) and
  `index health` shows entries as stale until it has run. After it,
  `pyrite links check` may newly exit 1 for a `.md` link with nothing at its
  path.
- `pyrite kb commit` commits only the KB. If your KB is a folder of a larger
  repository and you relied on it to commit the rest, commit that part with
  `git` yourself. Commit `paths` are KB-relative literal names, not patterns,
  so `*.md` commits nothing.
- `kb commit` may exit `3` (committed, a change left out) or `1` (changes left
  out, nothing committed) where it exited `0`. A script that treated any commit
  as success checks the exit code, or reads `outcome` and `skipped` from
  `--format json`. A worktree submission that would leave a change out is
  refused and commits nothing.
- Python code that embeds Pyrite and binds nothing is treated as a network
  caller. Bind `pyrite.services.acting.local_process(True)` for absolute paths.
- A git host, `git_allowed_hosts` entry, `git_credentials` host or
  `url_prefixes` entry with a non-ASCII character stops the configuration from
  loading. Write hosts in ASCII (`xn--` for an internationalised name) and
  prefix paths in plain ASCII.
- Only a task's holder can complete, park, reassign or remove it; anyone else
  is refused with `FORBIDDEN`. Creating a workflow-typed entry, such as a
  `task`, in a status other than its initial one is refused.
- `GET /api/entries/{id}/versions/{hash}` answers 404 for an id that is not one
  of the entry's recorded versions; `INVALID_REF` (400) now means only "not
  hex". REST git operations on a read-only KB answer 403 `KB_READ_ONLY`.
- An update carrying a stale `content_hash` is refused with `CONFLICT`. A
  `content_hash:` key an older release wrote into frontmatter is refused as
  managed by every update: delete that line by hand (#1900).
- `pyrite search --mode <unknown>` answers in the standard error shape
  (`VALIDATION_FAILED`, exit 1); match on `error_code` (#1969). `pyrite social
  top --period` other than `week`, `month` or `all` is a usage error, exit 2
  (#1978).
- If you build the web UI from source, building now needs Node 22.17 or later.

Every step, in order, is in
[Upgrade Pyrite](https://github.com/pyrite-wiki/pyrite/blob/v0.26.5/docs/upgrading.md#upgrading-from-0264-to-0265).
The full notes are in the
[release](https://github.com/pyrite-wiki/pyrite/releases/tag/v0.26.5).

## Deprecations

**`pyrite kb commit` will print JSON by default in 0.27.** In 0.26.5 text is
still the default, with a deprecation warning on stderr. Pass `--format json` to
get the commit answer now, or `--format rich` to keep text and silence the
warning.

These still work in 0.26.5, still warn, and leave in 0.27:

- `pyrite export --format` and `-f` (use `--target`), and `-f` as `--format` on
  the `task` commands
- `pyrite task status` (use `task get`)
- the search `distance` key (read `similarity`)
- MCP `legacy_error_code` (match `error_code`)
- the old mixed guidance keys in `orient`

Four removals moved from 0.27 to 0.28: `pyrite sw standards`, `db.conn`,
`FRONTMATTER_ALIASES` and the global `git_identity` fallback for network
commits.

## What it does not claim

Multi-user Pyrite is still experimental, and this release does not change
that. It closes more gaps; it does not make accounts and per-KB permissions a
boundary between people who should not see each other's data.

Thanks to @daichunghy, @flipcyde101, @Mohit-Gaur75, @yunusarda-sudo,
@Lorenzo-grt, @DhyaanKanoja11, @onmyownpace, @prateeknitcse, @swastiktawate,
@maoji-y, @prascli, @Burakceliks, @yogeshchoudhary555, @Crazy-ChenMiLin,
@DEMONCODEX, @harshacreate, @Src-Bhavesh, @Aadithya-kl, @jay23606,
@O1sumitkumar, @qwist1233-cpu, @xevansmithx-del, @Hdosseh1, @MurphyforCrystal,
@ashutoshpalhare, @KingEmma7, @Mr-Neutr0n, @Sandro850,
@pawangopallavudya-commits, @hansazilinon-art, @lyshuen and
@Guilherme-M-Mateus, whose work is in this release.
