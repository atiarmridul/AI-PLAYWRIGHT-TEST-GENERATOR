import * as childProcess from 'node:child_process';
import * as fs from 'node:fs';

const OUTPUT_PATH = 'docs/file-inventory.md';
const CHECK_MODE = process.argv.includes('--check');

const markdown = buildMarkdown(getTrackedFiles());

if (CHECK_MODE) {
  const current = readCurrentOutput();

  if (current === markdown) {
    console.log(`File inventory check passed (${OUTPUT_PATH} is up to date).`);
    process.exit(0);
  }

  console.error('File inventory check failed.\n');
  console.error(`Expected ${OUTPUT_PATH} to match current git-tracked files.`);
  console.error(`Run: npm run docs:files:update`);
  process.exit(1);
}

fs.writeFileSync(OUTPUT_PATH, markdown, 'utf8');
console.log(`Updated ${OUTPUT_PATH}.`);

function buildMarkdown(files) {
  const lines = [
    '# File Inventory',
    '',
    'Auto-generated inventory of all git-tracked files in this repository.',
    '',
    '- Source: `git ls-files`',
    '- Update: `npm run docs:files:update`',
    '- Check: `npm run docs:files:check`',
    '',
  ];

  const grouped = groupFiles(files);

  for (const [section, sectionFiles] of grouped) {
    lines.push(`## ${section}`);
    lines.push('');

    for (const file of sectionFiles) {
      lines.push(`- \`${file}\``);
    }

    lines.push('');
  }

  return `${lines.join('\n').trimEnd()}\n`;
}

function groupFiles(files) {
  const groupedMap = new Map();

  for (const file of files) {
    const slashIndex = file.indexOf('/');
    const section = slashIndex === -1 ? 'Root' : file.slice(0, slashIndex);

    if (!groupedMap.has(section)) {
      groupedMap.set(section, []);
    }

    groupedMap.get(section).push(file);
  }

  for (const sectionFiles of groupedMap.values()) {
    sectionFiles.sort((a, b) => a.localeCompare(b));
  }

  const sortedSections = Array.from(groupedMap.keys()).sort((a, b) => {
    if (a === 'Root') return -1;
    if (b === 'Root') return 1;
    return a.localeCompare(b);
  });

  return sortedSections.map((section) => [section, groupedMap.get(section)]);
}

function getTrackedFiles() {
  const output = childProcess.execSync('git ls-files', {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  return output
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function readCurrentOutput() {
  try {
    return fs.readFileSync(OUTPUT_PATH, 'utf8');
  } catch {
    return '';
  }
}
