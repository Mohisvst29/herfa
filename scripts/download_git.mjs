import fs from 'fs';
import path from 'path';
import https from 'https';
import { execSync } from 'child_process';

const zipUrl = 'https://github.com/git-for-windows/git/releases/download/v2.45.2.windows.1/MinGit-2.45.2-64-bit.zip';
const zipPath = path.resolve('scratch/MinGit.zip');
const extractDir = path.resolve('scratch/mingit');

if (!fs.existsSync('scratch')) {
  fs.mkdirSync('scratch', { recursive: true });
}

console.log('Downloading MinGit portable...');

const file = fs.createWriteStream(zipPath);

function download(url) {
  https.get(url, (res) => {
    if (res.statusCode === 301 || res.statusCode === 302) {
      download(res.headers.location);
      return;
    }
    res.pipe(file);
    file.on('finish', () => {
      file.close(() => {
        console.log('Downloaded MinGit.zip successfully.');
        console.log('Extracting MinGit...');
        if (!fs.existsSync(extractDir)) {
          fs.mkdirSync(extractDir, { recursive: true });
        }
        try {
          execSync(`powershell -Command "Expand-Archive -Path '${zipPath}' -DestinationPath '${extractDir}' -Force"`);
          console.log('Extracted MinGit to', extractDir);
          const gitPath = path.join(extractDir, 'cmd', 'git.exe');
          const version = execSync(`"${gitPath}" --version`).toString();
          console.log('Portable Git installed successfully:', version.trim());
        } catch (e) {
          console.error('Extract error:', e.message);
        }
      });
    });
  }).on('error', (err) => {
    console.error('Download error:', err.message);
  });
}

download(zipUrl);
