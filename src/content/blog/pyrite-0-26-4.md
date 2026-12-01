---
title: "Pyrite 0.26.4: the type you named, and a KB it cannot read"
description: "A create stores the type you named, a link to another entry file of the same KB is an alias of that entry, and one unreadable KB, folder or kb.yaml no longer stops every command."
date: 2026-11-18
author: Mark Ramm
tags: [release]
---

0.26.4 is a short train of bug fixes. It is not a security release, and it
changes a few things you may have scripts against, so read "If you upgrade".

## What changed

- **A create stores the type you named (#468).** A plugin that stores a core
  type as one of its own now says so with `get_type_mappings()`; subclassing a
  core class does not map it. The pairs a KB
  applies show up as `type_mappings` in `orient` and `kb_schema`.
- **A link to another entry file of the same KB is an alias of that entry
  (#1262).** A symbolic link to an entry file in the same KB is indexed once,
  as the entry it points at.
- **A KB, folder or `kb.yaml` Pyrite cannot read no longer stops every
  command or empties the index (#1542, #1546, #1547).** It is named, and its
  rows are kept. `pyrite index sync`, `index build` and `kb reindex` now exit 3
  when something cannot be read, and `index health` reports unhealthy.
- **A write never lands where the index walk does not look (#1552).**
- **`importance`, declared numbers and checkboxes, and declared lists have one
  rule on every write and one JSON type on every read (#1588, #1503, #1502).**
  `importance` is a whole number from 1 to 10; a bad value is refused, not
  rounded or defaulted.
- **A `board.yaml` that cannot be loaded refuses instead of turning the gates
  off (#1538),** and a gate's checker sees the item's own fields (#1587).

New: `pyrite qa duplicates`, a `research-queue` template for `pyrite init`, and
due dates and links on `task_create`.

## If you upgrade

- `-f key=a,b` no longer splits on commas. Send several values as a JSON array:
  `-f 'k=["a", "b"]'`. `-f tags=` is refused (use `--tags`), a comma in
  `--append` or `--remove tags=` is refused, and naming one `-f` key twice is
  refused.
- An out-of-range `pyrite ci --tier` or `pyrite qa assess --tier` is
  `USAGE_ERROR`, exit 2. It was `INVALID_TIER`, exit 1.
- `metadata` is an object and `aliases` a list on MCP find and search and on
  REST search. Values already in a file stay as written until that field is
  written; `pyrite qa validate` lists them.
- REST: an update that would leave the file unloadable answers 422 (it was
  400). An `importance` refusal on `/api/entries` is HTTP 400
  `VALIDATION_FAILED`.
- A `board.yaml` that cannot be loaded, or that carries a key Pyrite does not
  read, is refused by the tools that read the board.
- A folder named `_templates`, in any letter case, is skipped by the index walk.
  Rename it to keep its entries indexed.
- `pyrite orient --format markdown` and `--format csv` are refused.
- Out-of-tree plugins that relied on core types being stored as their subclass
  declare `get_type_mappings()`.
- On Python 3.11.5 or newer, upgrade `soupsieve` to 4.0.0 or later in an
  existing environment.

Every step, in order, is in
[Upgrade Pyrite](https://github.com/pyrite-wiki/pyrite/blob/v0.26.4/docs/upgrading.md#upgrading-from-0263-to-0264).
The full notes are in the
[release](https://github.com/pyrite-wiki/pyrite/releases/tag/v0.26.4).

## What it does not claim

Multi-user Pyrite is still experimental, and this release does not change
that.

Thanks to @prateeknitcse, @Mohit-Gaur75, @Lorenzo-grt, @swastiktawate, @Nip27,
@P-r-e-m-i-u-m, @zhengdaodeguL, @sarankumar1325, @ijazabdullah127,
@qiaobochi040726-source and @ANO3457, whose work is in this release.
