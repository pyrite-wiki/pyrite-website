/**
 * Current Pyrite release, plus the figures the site quotes about the project.
 *
 * Update this file as part of cutting a release — it is the only place the
 * site states a version or a count, so bumping it here updates every page.
 *
 * Verify the counts against the source, not the README:
 *   mcpTools  -> `pyrite mcp --help`, whose counts are generated from the live
 *                tool registry. The tiers are CUMULATIVE and include plugin
 *                tools: read 66, write = read + 31, admin = write + 9. Do not
 *                use the READ_TOOLS/WRITE_TOOLS/ADMIN_TOOLS dicts in
 *                tool_schemas.py — those are core tools only and undercount
 *                the exposed surface.
 *   extensionPoints -> public methods on PyritePlugin in pyrite/plugins/protocol.py
 *   extensions -> directories in extensions/
 *   tests -> python -m pytest --collect-only -q | tail -1
 */
export const release = {
  version: "0.26.4",
  date: "2026-11-18",
  url: "https://github.com/pyrite-wiki/pyrite/releases/tag/v0.26.4",
  /** Set true when a release carries fixes users should upgrade for. */
  security: false,
  securityNote: "",
  /** One line for the homepage banner. Keep it short: it sits beside the version. */
  bannerNote: "A create stores the type you named, and one unreadable KB no longer stops every command. Read the upgrade notes: -f key=a,b no longer splits on commas.",
  /** The headline for this release, from the 0.26.4 release notes. */
  headline:
    "Note typing and symlink identity: a create stores the type you named, a link to another entry file of the same KB is an alias of that entry, and a KB, folder or kb.yaml Pyrite cannot read no longer stops every command or empties the index: it is named, and its rows are kept.",
} as const;

export const counts = {
  /** Total tools exposed at the admin tier — the full surface. */
  mcpTools: 106,
  /** Cumulative per tier, plugin tools included. */
  mcpRead: 66,
  mcpWrite: 97,
  mcpAdmin: 106,
  /** Tools each tier adds on top of the one below it. */
  mcpWriteAdds: 31,
  mcpAdminAdds: 9,
  extensions: 5,
  extensionPoints: 20,
  entryTypes: 11,
  /** `pytest --collect-only` at v0.26.3: 26066/26092 collected (collected, not passing). NOT re-measured for v0.26.4. */
  tests: "26,000+",
} as const;

/**
 * What the project supports at this release, and what it marks experimental.
 * Source: the v0.26.0 README, SECURITY.md and docs/tutorials. Re-read them
 * each release — this list moves.
 */
export const status = {
  stage: "alpha",
  supportedFor: "one person and their agents, working locally",
  supported: [
    "Markdown files and git as the source of truth",
    "The index and search (keyword, semantic, hybrid)",
    "The CLI",
    "The core MCP tools, at the read, write and admin tiers",
    "The software-kb extension",
  ],
  experimental: [
    {
      name: "Multi-user",
      detail:
        "Accounts, per-KB permissions, anonymous readers and shared or internet-facing servers. They work, and every release closes more gaps, but they are not yet a boundary between people who should not see each other's data.",
    },
    {
      name: "Postgres backend",
      detail: "The SQLite index is the supported one.",
    },
    {
      name: "journalism-investigation extension",
      detail: "Its MCP tools are unsupported until the 0.28 plugin/API contract.",
    },
    {
      name: "Example plugins",
      detail:
        "zettelkasten, encyclopedia and social are reference code for plugin authors, not supported products.",
    },
  ],
} as const;

/**
 * Community figures as of v0.26.4 (tag 2026-11-18, measured 2026-12-01).
 * Measured, not asserted (RELEASING.md section 2a):
 *   mergedPrs/outsidePrs -> `gh pr list --state merged`, merged on or before
 *     the tag, bots (dependabot) excluded. outsidePrs = not by the maintainer.
 *   contributors -> merged-PR authors plus commit authors and Co-authored-by
 *     trailers at the tag (AI assistants and bots excluded), each mapped to one
 *     GitHub login: Saturday-boyi's commits are Gambit-Checkmate's (the same
 *     account owns that email); the co-author credit on sb123sb123's PRs for
 *     the name 张峻祎 is counted as sb123sb123 (not confirmed by the person).
 *   deletedAccounts -> people with code in the release whose GitHub account no
 *     longer exists (user id answers 404, so deleted, not renamed): they are
 *     counted but not linked.
 *   openPrs -> open on 2026-12-01.
 */
export const community = {
  /** People with code in the release, the maintainer included. */
  people: 60,
  outsideContributors: 59,
  /** The release the site last compared against, and its outside contributors. */
  previousVersion: "0.24.3",
  outsideContributorsAtPrevious: 6,
  mergedPrs: 729,
  outsidePrs: 279,
  /** Open PRs on 2026-12-01, and how many of them are from contributors. */
  openPrs: 17,
  openPrsFromContributors: 17,
  /** Outside contributors whose GitHub account has since been deleted. */
  deletedAccounts: 4,
  /** GitHub logins that resolve, most merged work first, then credited-only. */
  contributors: [
    "ANO3457",
    "makiaveli1",
    "sb123sb123",
    "prateeknitcse",
    "jinchuntan",
    "swastiktawate",
    "Mohit-Gaur75",
    "nosmile99",
    "berkay-byte",
    "AbelTomato",
    "AsyncLegs",
    "KingEmma7",
    "Lorenzo-grt",
    "sarankumar1325",
    "ayushkrsingh946",
    "deepit20",
    "Enard52",
    "fatihcvs",
    "hiyouwhatsapp",
    "jdotc1",
    "rahul05ranjan",
    "tnalbant",
    "Vamsi-2581",
    "zhongxiao-chang",
    "dbdefault",
    "DYNOSuprovo",
    "fate-lab",
    "fathirramadhan-web",
    "feliperzk",
    "gabbyb-cloud",
    "Gambit-Checkmate",
    "ijazabdullah127",
    "kudala-bharani",
    "masyarakatai",
    "Mr45401",
    "nightcityblade",
    "Nip27",
    "O1sumitkumar",
    "P-r-e-m-i-u-m",
    "Plastic-time",
    "pratham8499",
    "premiuslol",
    "Primaverah",
    "sbdhkfl",
    "ShivanshShukla",
    "Sinkleberg",
    "Sonike",
    "Uddoo",
    "xuu33030",
    "YaoSong808",
    "ZhaoYJ9",
    "zhengdaodeguL",
    "aazminu",
    "rupayon123",
    "qiaobochi040726-source",
  ],
} as const;
