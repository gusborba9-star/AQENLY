import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const ignored = new Set([".git", "node_modules", ".next", "dist", "build"]);
const markdownFiles = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(absolute);
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      markdownFiles.push(absolute);
    }
  }
}

walk(root);

const errors = [];
const requiredFiles = [
  "README.md",
  "BLUEPRINT.md",
  "ROADMAP.md",
  "docs/foundation/README.md",
  "docs/workspaces/ACCEPTANCE-MATRIX.md",
  "docs/foundation/DOMAIN-MODEL.md",
  "docs/foundation/INTELLIGENCE-SPECIFICATION.md",
  "docs/foundation/CONTENT-QUALITY.md",
  "docs/foundation/AI-GOVERNANCE.md",
  "docs/foundation/DELIVERY-GOVERNANCE.md",
  "docs/foundation/REQUIREMENTS-TRACEABILITY.md",
  "docs/foundation/RISK-REGISTER.md",
  "docs/foundation/REPOSITORY-POLICY.md"
];

for (const relative of requiredFiles) {
  if (!fs.existsSync(path.join(root, relative))) {
    errors.push(`Missing required document: ${relative}`);
  }
}

for (const file of markdownFiles) {
  const content = fs.readFileSync(file, "utf8");
  const relativeFile = path.relative(root, file);

  // Check local Markdown links. External URLs and pure page anchors are intentionally skipped.
  const linkPattern = /!?\[[^\]]*\]\(([^)]+)\)/g;
  for (const match of content.matchAll(linkPattern)) {
    let target = match[1].trim();
    target = target.replace(/^<([^>]+)>.*$/, "$1");
    target = target.split(/\s+["']/)[0].trim();
    if (!target || /^(https?:|mailto:|tel:|data:)/i.test(target) || target.startsWith("#")) continue;

    const decoded = decodeURIComponent(target.split("#")[0]);
    if (!decoded) continue;
    const resolved = path.resolve(path.dirname(file), decoded);
    let exists = fs.existsSync(resolved);
    if (exists && fs.statSync(resolved).isDirectory()) {
      exists = fs.existsSync(path.join(resolved, "README.md")) || fs.existsSync(path.join(resolved, "index.md"));
    }
    if (!exists) errors.push(`Broken local link in ${relativeFile}: ${target}`);
  }

  const secretPatterns = [
    /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
    /\bAKIA[0-9A-Z]{16}\b/,
    /\bgh[pousr]_[A-Za-z0-9]{30,}\b/,
    /\bxox[baprs]-[A-Za-z0-9-]{20,}\b/
  ];
  for (const pattern of secretPatterns) {
    if (pattern.test(content)) errors.push(`Potential credential pattern in ${relativeFile}: ${pattern}`);
  }
}

const blueprint = fs.existsSync(path.join(root, "BLUEPRINT.md"))
  ? fs.readFileSync(path.join(root, "BLUEPRINT.md"), "utf8")
  : "";
const requiredWorkspaces = [
  "AQENLY Exams",
  "AQENLY Admissions",
  "AQENLY Academic",
  "AQENLY Driving",
  "AQENLY Professional"
];
for (const workspace of requiredWorkspaces) {
  if (!blueprint.includes(workspace)) errors.push(`Blueprint is missing required Workspace: ${workspace}`);
}
if (!blueprint.includes("initial public product launch")) {
  errors.push("Blueprint must preserve the five-Workspace initial-launch invariant.");
}

if (errors.length) {
  console.error("AQENLY documentation validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`AQENLY documentation validation passed: ${markdownFiles.length} Markdown files checked.`);
