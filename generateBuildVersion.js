import { existsSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const versionFile = join(process.cwd(), 'build-version.json');
const outputFile = join(process.cwd(), 'src', 'buildVersion.js');

const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

let versionData = { date: today, buildNumber: 1 };

// Check if version file exists and increment build number
if (existsSync(versionFile)) {
  const savedVersion = JSON.parse(readFileSync(versionFile, 'utf8'));
  versionData.buildNumber = savedVersion.buildNumber + 1;
}

// Save updated build number
writeFileSync(versionFile, JSON.stringify(versionData, null, 2));

// Only update major manually when needed
const major = 0;

function getVersionFromBuild(buildNumber, major) {
  const minor = Math.floor(buildNumber / 10);
  const patch = buildNumber % 10;
  return `v${major}.${minor}.${patch}`;
}

const formattedVersion = getVersionFromBuild(versionData.buildNumber, major);

// Write version to JS file
writeFileSync(outputFile, `export const BUILD_VERSION = '${formattedVersion}';\n`);