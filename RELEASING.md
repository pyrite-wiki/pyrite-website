# Updating the website for a release

The website is part of the release process. Drift here is invisible — the site
keeps rendering happily while stating numbers that stopped being true a release
ago. This checklist exists so that cannot happen quietly.

## 1. Bump `src/data/release.ts`

This is the only file that states a version or a count. Everything on the site
reads from it.

- `version`, `date`, `url` — the new tag.
- `security` — `true` when the release carries fixes users should upgrade for.
  This turns on the homepage banner. Set it back to `false` on the next release
  that does not, or the banner cries wolf.
- `securityNote` — one or two sentences, written for someone deciding whether
  this affects them. Empty when `security` is `false`.
- `bannerNote` — one line. The homepage banner renders on every release (it
  does not read `security`), so rewrite this line each time or the banner
  repeats last release's news.

## 2. Re-verify the counts against source, not the README

The README has been wrong before, and so has this site. Check the code:

```bash
# MCP tools per tier
cd ../pyrite
for T in READ_TOOLS WRITE_TOOLS ADMIN_TOOLS; do
  echo -n "$T: "
  awk "/^$T[ :=]/,/^}/" pyrite/server/tool_schemas.py | grep -cE '^    "[a-z_]+"'
done

# Plugin extension points
grep -cE '^    def [a-z]' pyrite/plugins/protocol.py

# Shipped extensions
ls extensions/
```

Update `counts` in `src/data/release.ts` if any changed.

## 1a. Grep for numbers and versions hard-coded outside `release.ts`

`release.ts` is the only file that may state a version or a count, but prose
drifts back to typing them. Before building, search for anything typed by hand:

```bash
grep -rnE '\b0\.[2-9][0-9]\.[0-9]+\b|\b[0-9]{2,3} (MCP )?tools\b|\b(read|write|admin)\b \(\+?[0-9]+\)|[0-9]+ (extension points|methods|extensions)|(Five|Six|Four) extensions|[0-9]+ (contributors|people)' src | grep -v 'src/data/release.ts\|src/content/blog/'
```

Each hit is a number that will go stale. Replace it with a value read from
`release.ts` (in an `.astro` file, import `release` or `counts`; in a doc
under `src/content/docs/`, write `%%version%%`, `%%extensionPoints%%`,
`%%mcpTools%%`, `%%mcpRead%%`, `%%mcpWriteAdds%%` or `%%mcpAdminAdds%%`, which
`src/plugins/release-tokens.mjs` fills in from `release.ts` at build time), or
say it in words without a number. Hits that name a release on purpose, such as
"since 0.26.3" or "removed in 0.27.0", and blog posts, stay as written.

## 2a. Re-check `status` and `community`

`status` lists what the project supports and what it marks experimental. It
moves: re-read the README's warnings, SECURITY.md and the CHANGELOG, and
`git grep -i experimental <tag> -- README.md SECURITY.md docs`.

`community` is measured, not asserted. Count merged and open PRs with
`gh pr list`, and contributors from GitHub's contributor list plus commit
authors and `Co-authored-by:` trailers — several people commit under two names,
so map each email to one GitHub login before counting. Set `previousVersion`
and `outsideContributorsAtPrevious` to the release you are comparing against.

## 3. Check what the release renamed or moved

Renames are what break docs. Read the CHANGELOG's **Changed** section and grep
the site for anything it renamed:

```bash
grep -rn "<old name>" src/
```

Past examples: `task status` → `task get` (CLI only — the MCP tool is still
`task_status`); `get_entry_classes()` → `get_entry_types()`; `get_cli_app()` →
`get_cli_commands()`; the `task` extension became a core entry type.

## 4. Check the install story still works

`src/content/docs/quick-start.md`, `cli.md`, and `components/QuickStart.astro`
all carry install commands.

- There is **no PyPI wheel** — the name is held by a locked pre-2FA account.
  Never write `pip install pyrite`.
- Installs are editable from a checkout: `pip install -e ".[all]"`.
- Extras that exist: `server`, `cli`, `ai`, `semantic`, `postgres`, `dev`,
  `all`. Note `postgres` is **not** in `all`.

## 4a. Run the homepage QuickStart under a throwaway home

The commands on the homepage (`src/components/QuickStart.astro`) are copied
into `quick-start.md`, `first-kb.md` and `extension-builder.md`. They have been
wrong before: an entry the example search could not find, a `create` without
`-k`. At every release, run them for real against the new tag, with a throwaway
`HOME` so nothing touches your own config or KBs:

```bash
T=$(mktemp -d)
export HOME=$T/home PYRITE_CONFIG_DIR=$T/cfg PYRITE_DATA_DIR=$T/data
mkdir -p "$HOME" "$PYRITE_CONFIG_DIR" "$PYRITE_DATA_DIR" && cd "$T"
# from a checkout of the release tag, in a venv: pip install -e ".[all]"
pyrite init --template research --path my-kb && cd my-kb
pyrite create -k my-kb --type person --title "Sarah Chen" \
  --body "Engineering lead. Considering move to consulting."
pyrite search "consulting"      # must return sarah-chen
pyrite mcp-setup
```

Keep only commands that work as written, and make each example search match
the entry the example just created: search matches whole words, so a phrase
that is not in the entry finds nothing.

## 5. Build

```bash
npm run build
```

Then spot-check `dist/index.html` for the numbers you just changed.
