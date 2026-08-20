import { execSync } from 'child_process';
import path from 'path';

const gitExe = path.resolve('scratch/mingit/cmd/git.exe');

try {
  execSync(`"${gitExe}" config user.name "Mohisvst29"`);
  execSync(`"${gitExe}" config user.email "mohisvst29@users.noreply.github.com"`);
  const status = execSync(`"${gitExe}" status --porcelain`).toString();
  console.log('Status before commit:', status);
  if (status.trim()) {
    execSync(`"${gitExe}" add .`);
    execSync(`"${gitExe}" commit -m "Deploy Hirfa Luxury Heritage Store codebase with full 19 tab admin dashboard"`);
    console.log('Committed successfully.');
  } else {
    console.log('Clean working tree.');
  }
} catch (e) {
  console.error('Commit error:', e.message);
}
