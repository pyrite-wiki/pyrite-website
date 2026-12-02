/**
 * Current Pyrite release, plus the figures the site quotes about the project.
 *
 * Update this file as part of cutting a release — it is the only place the
 * site states a version or a count, so bumping it here updates every page.
 *
 * Verify the counts against the source, not the README:
 *   mcpTools  -> `pyrite mcp --help`, whose counts are generated from the live
 *                tool registry. The tiers are CUMULATIVE and include plugin
 *                tools: read 66, write = read + 35, admin = write + 9. Do not
 *                use the READ_TOOLS/WRITE_TOOLS/ADMIN_TOOLS dicts in
 *                tool_schemas.py — those are core tools only and undercount
 *                the exposed surface.
 *   extensionPoints -> public methods on PyritePlugin in pyrite/plugins/protocol.py
 *   extensions -> directories in extensions/
 *   tests -> python -m pytest --collect-only -q | tail -1
 */
export const release = {
  version: "0.26.5",
  date: "2026-12-01",
  url: "https://github.com/pyrite-wiki/pyrite/releases/tag/v0.26.5",
  /** Set true when a release carries fixes users should upgrade for. */
  security: true,
  securityNote:
    "Upgrade if you run Pyrite as a server, over MCP on HTTP, or with anyone else's agents or accounts. A network caller is told no server path and never sees git's own output, a commit holds only the KB's own content, only a task's holder can complete or remove it, and export writes stay inside the folder you chose.",
  /** One line for the homepage banner. Keep it short: it sits beside the version. */
  bannerNote: "Security release: upgrade. A network caller sees no server path or git output, and a commit holds only the KB's own content. Read the upgrade notes.",
  /** The headline for this release, from the 0.26.5 release notes. */
  headline:
    "A security release: a network caller is told no server filesystem path and sees Pyrite's own classification of a git outcome, never git's output; a commit holds only the KB's own content and says what it left out; every write and removal of a task file meets the holder rule; and `pyrite task start`, `task park` and `search --batch` are new.",
} as const;

export const counts = {
  /** Total tools exposed at the admin tier — the full surface. */
  mcpTools: 110,
  /** Cumulative per tier, plugin tools included. */
  mcpRead: 66,
  mcpWrite: 101,
  mcpAdmin: 110,
  /** Tools each tier adds on top of the one below it. */
  mcpWriteAdds: 35,
  mcpAdminAdds: 9,
  extensions: 5,
  extensionPoints: 20,
  entryTypes: 11,
  /** `pytest --collect-only` at v0.26.5: 39183/39209 collected (collected, not passing). */
  tests: "39,000+",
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
      name: "Web UI and pyrite serve",
      detail: "Outside the supported single-operator CLI and MCP surface.",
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
 * Community figures as of v0.26.5 (tag 2026-12-01, measured 2026-12-01).
 * Measured, not asserted (RELEASING.md section 2a):
 *   mergedPrs/outsidePrs -> `gh pr list --state merged`, merged on or before
 *     the tag, bots (dependabot) excluded. outsidePrs = not by the maintainer.
 *   contributors -> merged-PR authors plus commit authors and Co-authored-by
 *     trailers at the tag (AI assistants and bots excluded), each mapped to one
 *     GitHub login: Saturday-boyi's commits are Gambit-Checkmate's (the same
 *     account owns that email); the co-author credit on sb123sb123's PRs for
 *     the name 张峻祎 is counted as sb123sb123 (not confirmed by the person).
 *   Cutoff: PRs merged by the tagged commit's time (2026-12-01T22:29:30Z).
 *   One credited co-author ("Rudra", a trailer on #1820) has no resolvable
 *   login and is NOT counted.
 *   deletedAccounts -> people with code in the release whose GitHub account no
 *     longer exists (user id answers 404, so deleted, not renamed): they are
 *     counted but not linked.
 *   openPrs -> open on 2026-12-01.
 */
export const community = {
  /** People with code in the release, the maintainer included. */
  people: 87,
  outsideContributors: 86,
  /** The release the site last compared against, and its outside contributors. */
  previousVersion: "0.24.3",
  outsideContributorsAtPrevious: 6,
  mergedPrs: 876,
  outsidePrs: 370,
  /** Open PRs on 2026-12-01, and how many of them are from contributors. */
  openPrs: 17,
  openPrsFromContributors: 17,
  /** Outside contributors whose GitHub account has since been deleted. */
  deletedAccounts: 5,
  /** GitHub logins that resolve, most merged work first, then credited-only. */
  contributors: [
    "ANO3457",
    "makiaveli1",
    "sb123sb123",
    "daichunghy",
    "prateeknitcse",
    "Mohit-Gaur75",
    "flipcyde101",
    "jinchuntan",
    "swastiktawate",
    "Lorenzo-grt",
    "nosmile99",
    "yunusarda-sudo",
    "DhyaanKanoja11",
    "berkay-byte",
    "AbelTomato",
    "KingEmma7",
    "onmyownpace",
    "AsyncLegs",
    "sarankumar1325",
    "zhongxiao-chang",
    "ayushkrsingh946",
    "deepit20",
    "Enard52",
    "fatihcvs",
    "hiyouwhatsapp",
    "jdotc1",
    "maoji-y",
    "O1sumitkumar",
    "prascli",
    "rahul05ranjan",
    "tnalbant",
    "Vamsi-2581",
    "Gambit-Checkmate",
    "Aadithya-kl",
    "ashutoshpalhare",
    "Burakceliks",
    "Crazy-ChenMiLin",
    "dbdefault",
    "DEMONCODEX",
    "fate-lab",
    "fathirramadhan-web",
    "feliperzk",
    "gabbyb-cloud",
    "harshacreate",
    "Hdosseh1",
    "ijazabdullah127",
    "jay23606",
    "kudala-bharani",
    "masyarakatai",
    "Mr-Neutr0n",
    "Mr45401",
    "MurphyforCrystal",
    "nightcityblade",
    "Nip27",
    "P-r-e-m-i-u-m",
    "pawangopallavudya-commits",
    "Plastic-time",
    "pratham8499",
    "premiuslol",
    "Primaverah",
    "qwist1233-cpu",
    "Sandro850",
    "sbdhkfl",
    "ShivanshShukla",
    "Sinkleberg",
    "Sonike",
    "Src-Bhavesh",
    "Uddoo",
    "xevansmithx-del",
    "xuu33030",
    "YaoSong808",
    "yogeshchoudhary555",
    "ZhaoYJ9",
    "zhengdaodeguL",
    "DYNOSuprovo",
    "aazminu",
    "Guilherme-M-Mateus",
    "hansazilinon-art",
    "lyshuen",
    "qiaobochi040726-source",
    "rupayon123",
  ],
} as const;
