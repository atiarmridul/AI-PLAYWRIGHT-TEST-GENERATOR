import fs from 'node:fs';

// commit-msg hook passes the temporary file path as the first argument.
const commitMessageFile = process.argv[2];

if (!commitMessageFile) {
  console.error('Missing commit message file path.');
  process.exit(1);
}

const commitMessage = fs.readFileSync(commitMessageFile, 'utf8');
const subjectLine = commitMessage
  .split('\n')
  .find((line) => line.trim().length > 0)
  ?.trim();

if (!subjectLine) {
  console.error('Commit message must include a subject line.');
  process.exit(1);
}

const conventionalCommitPattern =
  // Enforce: type(scope)?: summary, with optional breaking-change "!" marker.
  /^(revert: )?(feat|fix|docs|style|refactor|perf|test|build|ci|chore)(\([a-z0-9][a-z0-9./_-]*\))?!?: .{1,72}$/;

if (!conventionalCommitPattern.test(subjectLine)) {
  console.error(
    [
      'Invalid commit message subject.',
      'Expected format: type(scope): summary',
      'Allowed types: feat, fix, docs, style, refactor, perf, test, build, ci, chore',
      'Example: feat(auth): add login retry for flaky network state',
    ].join('\n'),
  );
  process.exit(1);
}
