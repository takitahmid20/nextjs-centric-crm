import { spawn } from 'child_process';

const rawArgs = process.argv.slice(2);
const filteredArgs = [];

for (let i = 0; i < rawArgs.length; i++) {
  const arg = rawArgs[i];
  if (arg === '--host') {
    // Skip '--host' and its value if it follows and doesn't start with a dash
    if (i + 1 < rawArgs.length && !rawArgs[i + 1].startsWith('-')) {
      i++;
    }
  } else if (arg.startsWith('--host=')) {
    // Skip '--host=0.0.0.0' or similar
    continue;
  } else {
    filteredArgs.push(arg);
  }
}

// NextJS expects '-p' or '--port' and '-H' or '--hostname'
if (!filteredArgs.includes('-p') && !filteredArgs.includes('--port')) {
  filteredArgs.push('-p', '3000');
}
if (!filteredArgs.includes('-H') && !filteredArgs.includes('--hostname')) {
  filteredArgs.push('-H', '0.0.0.0');
}

console.log('Starting Next.js via dev-wrapper with args:', filteredArgs);

const child = spawn('npx', ['next', 'dev', ...filteredArgs], {
  stdio: 'inherit',
  shell: true
});

child.on('close', (code) => {
  process.exit(code || 0);
});

child.on('error', (err) => {
  console.error('Failed to start next dev process:', err);
  process.exit(1);
});
