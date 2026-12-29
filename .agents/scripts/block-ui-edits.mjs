import fs from 'node:fs';

const rawInput = fs.readFileSync(0, 'utf8').trim();
const input = rawInput ? JSON.parse(rawInput) : {};
const toolName = input.toolCall?.name ?? '';
const toolArgs = input.toolCall?.args ?? {};
const serializedArgs = JSON.stringify(toolArgs);

// Matches apps/web/src/components/ui (with / or \ separators)
const uiPathPattern = /apps[\\/]+web[\\/]+src[\\/]+components[\\/]+ui(?=$|[\\/\s"'`:,;])/i;

if (toolName === 'write_file' || toolName === 'edit_file') {
  if (uiPathPattern.test(serializedArgs)) {
    process.stdout.write(
      JSON.stringify({
        decision: 'deny',
        reason: 'Modifying files in apps/web/src/components/ui is blocked by project hook.',
      }),
    );
    process.exit(0);
  }
}

if (toolName === 'run_command') {
  const commandLine = String(toolArgs.CommandLine ?? '');
  const mutatingCommandPattern =
    /\b(rm|del|erase|rmdir|rd|mv|move|ren|rename|cp|copy|touch|tee|Set-Content|Add-Content|Out-File|Remove-Item|Move-Item|Rename-Item|Copy-Item|New-Item|Clear-Content|sed\s+-i)\b|>{1,2}/i;
  const shadcnCliPattern = /\bshadcn(?:@[^\s]+)?\s+(add|init|update)\b/i;

  if (
    (uiPathPattern.test(commandLine) && mutatingCommandPattern.test(commandLine)) ||
    shadcnCliPattern.test(commandLine)
  ) {
    process.stdout.write(
      JSON.stringify({
        decision: 'deny',
        reason: 'Modifying apps/web/src/components/ui via shell or shadcn CLI is blocked by project hook.',
      }),
    );
    process.exit(0);
  }
}

process.stdout.write(JSON.stringify({ decision: 'allow' }));
