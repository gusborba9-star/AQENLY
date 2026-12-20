import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const ignored = new Set([".git", "node_modules", ".next", "dist", "build", "coverage"]);
const markdownFiles = [];
const textFiles = [];
const textExtensions = new Set([
  ".md", ".js", ".mjs", ".cjs", ".ts", ".tsx", ".jsx",
  ".json", ".yml", ".yaml", ".toml", ".sql", ".sh",
  ".env", ".txt", ".example", ".pem", ".key", ".crt"
]);

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      walk(absolute);
      continue;
    }
    if (!entry.isFile()) continue;
    const extension = path.extname(entry.name).toLowerCase();
    if (extension === ".md") markdownFiles.push(absolute);
    if (textExtensions.has(extension) || entry.name.startsWith(".env")) textFiles.push(absolute);
  }
}

walk(root);

const errors = [];
const requiredFiles = [
  "README.md",
  "BLUEPRINT.md",
  "ROADMAP.md",
  "docs/foundation/README.md",
  "docs/foundation/DOMAIN-MODEL.md",
  "docs/foundation/LOGICAL-DATA-DICTIONARY.md",
  "docs/foundation/ENTITY-RELATIONSHIP-AND-OWNERSHIP.md",
  "docs/foundation/AUTHORIZATION-MATRIX.md",
  "docs/foundation/DOMAIN-CONTRACTS-AND-EVENTS.md",
  "docs/foundation/INTELLIGENCE-SPECIFICATION.md",
  "docs/foundation/ASSESSMENT-VALIDATION.md",
  "docs/foundation/CONTENT-QUALITY.md",
  "docs/foundation/DOCUMENT-INTELLIGENCE.md",
  "docs/foundation/DOCUMENT-PIPELINE-OPERATING-MODEL.md",
  "docs/foundation/SEARCH-AND-RETRIEVAL-OPERATING-MODEL.md",
  "docs/foundation/AI-ORCHESTRATION-OPERATING-MODEL.md",
  "docs/foundation/AI-PROVIDER-ELIGIBILITY-AND-MINOR-SAFETY.md",
  "docs/foundation/BRAZIL-DIGITAL-CHILD-PROTECTION.md",
  "docs/foundation/OPENROUTER-AI-GATEWAY.md",
  "docs/foundation/IDENTITY-GUARDIAN-OPERATING-MODEL.md",
  "docs/foundation/AI-EVALUATION-AND-UNIT-ECONOMICS.md",
  "docs/foundation/BUILD-READINESS-AND-FIRST-INCREMENT.md",
  "docs/foundation/AI-GOVERNANCE.md",
  "docs/foundation/DATA-GOVERNANCE.md",
  "docs/foundation/TENANCY-AUTHORIZATION.md",
  "docs/foundation/THREAT-MODEL.md",
  "docs/foundation/SOURCE-REGISTRY-AND-RIGHTS.md",
  "docs/foundation/COMPETITIVE-GAP-REGISTER.md",
  "docs/foundation/DELIVERY-GOVERNANCE.md",
  "docs/foundation/REQUIREMENTS-TRACEABILITY.md",
  "docs/foundation/RISK-REGISTER.md",
  "docs/foundation/REPOSITORY-POLICY.md",
  "docs/architecture/README.md",
  "docs/architecture/TECHNOLOGY-BASELINE-ADR.md",
  "docs/architecture/ENVIRONMENT-AND-DELIVERY-TOPOLOGY.md",
  "docs/architecture/DECISION-FRAMEWORK.md",
  "docs/workspaces/README.md",
  "docs/workspaces/WORKSPACE-SPECIFICATION.md",
  "docs/workspaces/ACCEPTANCE-MATRIX.md",
  "docs/workspaces/EXAMS-SPECIFICATION.md",
  "docs/workspaces/ADMISSIONS-SPECIFICATION.md",
  "docs/workspaces/ACADEMIC-SPECIFICATION.md",
  "docs/workspaces/DRIVING-SPECIFICATION.md",
  "docs/workspaces/PROFESSIONAL-SPECIFICATION.md"
];

for (const relative of requiredFiles) {
  if (!fs.existsSync(path.join(root, relative))) {
    errors.push(`Missing required document: ${relative}`);
  }
}

// Validate local Markdown links. External URLs and page-only anchors are intentionally skipped.
for (const file of markdownFiles) {
  const content = fs.readFileSync(file, "utf8");
  const relativeFile = path.relative(root, file);
  const linkPattern = /!?\[[^\]]*\]\(([^)]+)\)/g;

  for (const match of content.matchAll(linkPattern)) {
    let target = match[1].trim();
    target = target.replace(/^<([^>]+)>.*$/, "$1");
    target = target.split(/\s+["']/)[0].trim();
    if (!target || /^(https?:|mailto:|tel:|data:)/i.test(target) || target.startsWith("#")) continue;

    let decoded;
    try {
      decoded = decodeURIComponent(target.split("#")[0]);
    } catch {
      errors.push(`Invalid encoded local link in ${relativeFile}: ${target}`);
      continue;
    }
    if (!decoded) continue;
    const resolved = path.resolve(path.dirname(file), decoded);
    let exists = fs.existsSync(resolved);
    if (exists && fs.statSync(resolved).isDirectory()) {
      exists = fs.existsSync(path.join(resolved, "README.md")) || fs.existsSync(path.join(resolved, "index.md"));
    }
    if (!exists) errors.push(`Broken local link in ${relativeFile}: ${target}`);
  }
}

// Basic pattern checks are a guardrail, not a substitute for GitHub secret scanning or a dedicated scanner.
const secretPatterns = [
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bgh[pousr]_[A-Za-z0-9]{30,}\b/,
  /\bxox[baprs]-[A-Za-z0-9-]{20,}\b/,
  /\bsk_live_[A-Za-z0-9]{16,}\b/,
  /\bwhsec_[A-Za-z0-9]{16,}\b/
];

for (const file of textFiles) {
  const content = fs.readFileSync(file, "utf8");
  const relativeFile = path.relative(root, file);
  for (const pattern of secretPatterns) {
    if (pattern.test(content)) {
      errors.push(`Potential credential pattern in ${relativeFile}: ${pattern}`);
    }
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

const workspaceIndex = fs.existsSync(path.join(root, "docs/workspaces/README.md"))
  ? fs.readFileSync(path.join(root, "docs/workspaces/README.md"), "utf8")
  : "";
const requiredWorkspaceSpecs = [
  "EXAMS-SPECIFICATION.md",
  "ADMISSIONS-SPECIFICATION.md",
  "ACADEMIC-SPECIFICATION.md",
  "DRIVING-SPECIFICATION.md",
  "PROFESSIONAL-SPECIFICATION.md"
];
for (const spec of requiredWorkspaceSpecs) {
  if (!workspaceIndex.includes(spec)) errors.push(`Workspace index is missing detailed specification link: ${spec}`);
}

const foundationIndex = fs.existsSync(path.join(root, "docs/foundation/README.md"))
  ? fs.readFileSync(path.join(root, "docs/foundation/README.md"), "utf8")
  : "";
const requiredFoundationLinks = [
  "ENTITY-RELATIONSHIP-AND-OWNERSHIP.md",
  "AUTHORIZATION-MATRIX.md",
  "DOMAIN-CONTRACTS-AND-EVENTS.md",
  "DOCUMENT-PIPELINE-OPERATING-MODEL.md",
  "SEARCH-AND-RETRIEVAL-OPERATING-MODEL.md",
  "AI-ORCHESTRATION-OPERATING-MODEL.md",
  "AI-PROVIDER-ELIGIBILITY-AND-MINOR-SAFETY.md",
  "BRAZIL-DIGITAL-CHILD-PROTECTION.md",
  "OPENROUTER-AI-GATEWAY.md",
  "IDENTITY-GUARDIAN-OPERATING-MODEL.md",
  "AI-EVALUATION-AND-UNIT-ECONOMICS.md",
  "BUILD-READINESS-AND-FIRST-INCREMENT.md"
];
for (const spec of requiredFoundationLinks) {
  if (!foundationIndex.includes(spec)) errors.push(`Foundation index is missing required specification link: ${spec}`);
}

if (errors.length) {
  console.error("AQENLY repository validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `AQENLY repository validation passed: ${markdownFiles.length} Markdown files and ${textFiles.length} text files checked; ${requiredFiles.length} required documents present.`
);
