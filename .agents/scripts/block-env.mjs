import fs from 'node:fs';

const rawInput = fs.readFileSync(0, 'utf8').trim();
const input = rawInput ? JSON.parse(rawInput) : {};
const toolArgs = JSON.stringify(input.toolCall?.args ?? {});

// Matches .env or .env.* (e.g. .env.local, .env.production)
// Excludes .env.example / .env.template so templates remain readable
const envPattern = /(^|[\\/\s"'`=:])\.env(\.(?!example\b|template\b)[A-Za-z0-9_.-]+)?(?=$|[\\/\s"'`:,;])/i;

if (envPattern.test(toolArgs)) {
  process.stdout.write(
    JSON.stringify({
      decision: 'deny',
      reason: 'Access to .env files (read, edit, or search) is blocked by project hook.',
    }),
  );
} else {
  process.stdout.write(JSON.stringify({ decision: 'allow' }));
}
