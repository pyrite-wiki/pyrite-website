import { readFileSync } from "node:fs";

// Markdown cannot import release.ts, so a doc writes %%version%% (or another
// key below) and this remark plugin fills it in from release.ts at build time.
// That keeps release.ts the only place a version or a count is stated.
//
// The file is read as text, not imported: astro.config.mjs runs before Vite
// can compile TypeScript, and older Node versions cannot import .ts. A missing
// field fails the build loudly instead of printing a stale or empty value.
const source = readFileSync(new URL("../data/release.ts", import.meta.url), "utf8");

function field(name, pattern) {
  const m = source.match(pattern);
  if (!m) throw new Error(`release-tokens: cannot find ${name} in src/data/release.ts`);
  return m[1];
}

const tokens = {
  version: field("version", /^\s*version:\s*"([^"]+)"/m),
  extensionPoints: field("extensionPoints", /^\s*extensionPoints:\s*(\d+)/m),
  mcpTools: field("mcpTools", /^\s*mcpTools:\s*(\d+)/m),
  mcpRead: field("mcpRead", /^\s*mcpRead:\s*(\d+)/m),
  mcpWriteAdds: field("mcpWriteAdds", /^\s*mcpWriteAdds:\s*(\d+)/m),
  mcpAdminAdds: field("mcpAdminAdds", /^\s*mcpAdminAdds:\s*(\d+)/m),
};

function walk(node) {
  if (node.type === "text" || node.type === "inlineCode") {
    node.value = node.value.replace(/%%(\w+)%%/g, (whole, key) => {
      if (!(key in tokens)) throw new Error(`Unknown release token ${whole}`);
      return tokens[key];
    });
  }
  if (node.children) node.children.forEach(walk);
}

export default function releaseTokens() {
  return (tree) => walk(tree);
}
