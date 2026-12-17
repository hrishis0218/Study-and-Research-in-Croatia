// Validates src/data and keeps research/source-register.md in sync with it.
//   node scripts/check-data.mjs          check only (exit 1 on errors)
//   node scripts/check-data.mjs --write  also regenerate the Markdown register
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const at = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const load = (p) => JSON.parse(readFileSync(at(p), "utf8"));

const STALE_DAYS = 180;
const CONFIDENCE = ["verified", "institution-specific", "unresolved"];
const EVIDENCE = ["page-read", "unofficial-law-text", "search-excerpt"];
const TYPES = [
  "public-university",
  "private-university",
  "public-research-institute",
  "other-research-organisation",
];
const ROLES = [
  "degree-awarding",
  "doctoral-enrolling",
  "research-employer",
  "project-partner",
  "clinical-or-specialist-centre",
];
const STATUS = ["lead", "listed", "verified"];
const SOURCE_FIELDS = [
  "id", "topic", "applies_to", "authority", "source_url", "legal_reference",
  "procedure", "documents", "fees", "timing", "exceptions", "evidence",
  "confidence", "last_checked",
];

const errors = [];
const warnings = [];
const isHttps = (u) => typeof u === "string" && /^https:\/\/\S+$/.test(u);

function checkDate(label, value) {
  const time = Date.parse(`${value}T00:00:00Z`);
  const valid =
    /^\d{4}-\d{2}-\d{2}$/.test(value ?? "") &&
    !Number.isNaN(time) &&
    new Date(time).toISOString().slice(0, 10) === value;
  if (!valid) return errors.push(`${label}: invalid last_checked "${value}"`);
  const age = (Date.now() - time) / 86_400_000;
  if (age < -1) errors.push(`${label}: last_checked is in the future`);
  if (age > STALE_DAYS) warnings.push(`${label}: not checked for ${Math.floor(age)} days`);
}

function checkUnique(label, items) {
  const seen = new Set();
  for (const { id } of items) {
    if (seen.has(id)) errors.push(`${label}: duplicate id "${id}"`);
    seen.add(id);
  }
}

const sources = load("src/data/source-register.json");
const institutions = load("src/data/institutions.json");
checkUnique("sources", sources);
checkUnique("institutions", institutions);

for (const s of sources) {
  const label = `source ${s.id}`;
  for (const f of SOURCE_FIELDS) if (!s[f]) errors.push(`${label}: missing ${f}`);
  if (!isHttps(s.source_url)) errors.push(`${label}: source_url must be https`);
  if (!CONFIDENCE.includes(s.confidence)) errors.push(`${label}: bad confidence`);
  if (!EVIDENCE.includes(s.evidence)) errors.push(`${label}: bad evidence`);
  if (s.confidence === "verified" && s.evidence !== "page-read")
    errors.push(`${label}: "verified" requires reading the full source page`);
  checkDate(label, s.last_checked);
}

for (const i of institutions) {
  const label = `institution ${i.id}`;
  if (!i.name_en || !i.city) errors.push(`${label}: name_en and city are required`);
  if (!TYPES.includes(i.type)) errors.push(`${label}: bad type`);
  if (!STATUS.includes(i.status)) errors.push(`${label}: bad status`);
  if (!i.roles?.length || i.roles.some((r) => !ROLES.includes(r)))
    errors.push(`${label}: bad roles`);
  if (i.website !== null && !isHttps(i.website)) errors.push(`${label}: bad website`);
  if (i.status === "verified" && !i.website) errors.push(`${label}: verified needs a website`);
  if (i.status !== "lead") {
    if (!isHttps(i.source_url)) errors.push(`${label}: source_url must be https`);
    checkDate(label, i.last_checked);
  }
}

const md = [
  "# Source register",
  "",
  "Generated from `src/data/source-register.json`. Edit the JSON, then run `node scripts/check-data.mjs --write`.",
  "",
  "| Topic | Confidence | Evidence | Last checked |",
  "|---|---|---|---|",
  ...sources.map((s) => `| [${s.topic}](#${s.id}) | ${s.confidence} | ${s.evidence} | ${s.last_checked} |`),
  "",
  ...sources.flatMap((s) => [
    `<a id="${s.id}"></a>`,
    "",
    `## ${s.topic}`,
    "",
    `- **Confidence:** ${s.confidence} (${s.evidence}, ${s.last_checked})`,
    `- **Applies to:** ${s.applies_to}`,
    `- **Authority:** ${s.authority}`,
    `- **Source:** <${s.source_url}>`,
    `- **Legal reference:** ${s.legal_reference}`,
    `- **Procedure:** ${s.procedure}`,
    `- **Documents:** ${s.documents}`,
    `- **Fees and amounts:** ${s.fees}`,
    `- **Timing:** ${s.timing}`,
    `- **Exceptions and open points:** ${s.exceptions}`,
    "",
  ]),
].join("\n");

const mdPath = at("research/source-register.md");
if (process.argv.includes("--write")) writeFileSync(mdPath, md);
else if (!existsSync(mdPath) || readFileSync(mdPath, "utf8") !== md)
  errors.push("research/source-register.md is out of date; run with --write");

const verified = sources.filter((s) => s.confidence === "verified").length;
warnings.forEach((w) => console.warn(`warning: ${w}`));
errors.forEach((e) => console.error(`error: ${e}`));
console.log(
  `${sources.length} sources (${verified} verified), ${institutions.length} institutions, ` +
    `${errors.length} errors, ${warnings.length} warnings`,
);
process.exit(errors.length ? 1 : 0);
