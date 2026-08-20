import { execSync } from 'child_process';
import path from 'path';

const gitExe = path.resolve('scratch/mingit/cmd/git.exe');

try {
  console.log('Extracting valid token...');
  const psOutput = execSync('powershell -ExecutionPolicy Bypass -File scripts/read_cred2.ps1', { encoding: 'utf8' });
  const match = psOutput.match(/GH_TOKEN:(.+)/);
  
  if (match && match[1] && match[1].trim()) {
    const token = match[1].trim();
    console.log('Valid GitHub OAuth Token acquired!');
    
    const remoteUrl = `https://${token}@github.com/Mohisvst29/herfa.git`;
    console.log('Pushing main branch to https://github.com/Mohisvst29/herfa.git ...');
    
    const pushOutput = execSync(`"${gitExe}" push "${remoteUrl}" main --force`, { encoding: 'utf8' });
    console.log('Git Push Output:', pushOutput);
    console.log('SUCCESSFULLY PUSHED ALL CODE TO GITHUB REPOSITORY!');
  } else {
    console.error('Failed to extract token.');
  }
} catch (e) {
  console.error('Push error:', e.message, e.stdout, e.stderr);
}
