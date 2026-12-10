// Licence gate (iron rule 28): every package that ships with the site must be
// under an allow-listed licence; build-only tools may not be strong copyleft.
import { existsSync, readFileSync } from 'node:fs';

const SHIPPED_ALLOWED = /^(MIT|ISC|Apache-2\.0|BSD-2-Clause|BSD-3-Clause|0BSD|OFL-1\.1|CC0-1\.0|Unlicense|BlueOak-1\.0\.0)$/;
const COPYLEFT = /\b(A?GPL|SSPL|EUPL|OSL|CC-BY-SA)\b/;

/** Reads the licence of a package from the lockfile entry or its package.json. */
function readLicense(path, entry) {
  if (entry.license) return String(entry.license);
  const manifest = `${path}/package.json`;
  if (!existsSync(manifest)) return 'UNKNOWN (not installed)';
  return String(JSON.parse(readFileSync(manifest, 'utf8')).license ?? 'UNKNOWN');
}

/** Splits an SPDX expression into licence ids: "(MIT OR GPL-2.0)" -> ["MIT", "GPL-2.0"]. */
function licenseIds(expression) {
  return expression.replace(/[()]/g, '').split(/\s+(?:OR|AND)\s+/);
}

/** A shipped package passes when at least one offered licence is allow-listed. */
function isShippedAllowed(expression) {
  return licenseIds(expression).some((id) => SHIPPED_ALLOWED.test(id));
}

/** A build tool fails only when every offered licence is strong copyleft. */
function isBuildToolAllowed(expression) {
  return licenseIds(expression).some((id) => !COPYLEFT.test(id));
}

const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
const failures = [];
let shipped = 0;
let buildOnly = 0;

for (const [path, entry] of Object.entries(lock.packages)) {
  if (!path) continue; // the project itself
  const license = readLicense(path, entry);
  const isBuildOnly = entry.dev || entry.devOptional;
  if (isBuildOnly) buildOnly += 1;
  else shipped += 1;
  const allowed = isBuildOnly ? isBuildToolAllowed(license) : isShippedAllowed(license);
  if (!allowed) failures.push(`${isBuildOnly ? 'build' : 'shipped'}  ${path}  ${license}`);
}

if (failures.length > 0) {
  console.error(`Licence check failed:\n${failures.join('\n')}`);
  process.exit(1);
}
console.log(`Licence check passed: ${shipped} shipped, ${buildOnly} build-only packages.`);
