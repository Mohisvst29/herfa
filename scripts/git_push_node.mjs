import fs from 'fs';
import path from 'path';
import git from 'isomorphic-git';
import http from 'isomorphic-git/http/node';

const dir = path.resolve('.');
const remoteUrl = 'https://github.com/Mohisvst29/herfa.git';

async function main() {
  console.log('Initializing git repository...');
  try {
    await git.init({ fs, dir });
    console.log('Repository initialized.');
  } catch (e) {
    console.log('Init message:', e.message);
  }

  // Set remote
  try {
    await git.addRemote({ fs, dir, remote: 'origin', url: remoteUrl, force: true });
    console.log('Set remote origin:', remoteUrl);
  } catch (e) {
    console.log('Remote note:', e.message);
  }

  console.log('Staging project files...');
  const ignoreList = ['.git', 'node_modules', '.next', '.gemini', 'tmp', 'scratch'];

  async function addFilesRecursively(currentDir, relativePath = '') {
    const entries = await fs.promises.readdir(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (ignoreList.includes(entry.name)) continue;
      const relPath = relativePath ? `${relativePath}/${entry.name}` : entry.name;
      const fullPath = path.join(currentDir, entry.name);

      if (entry.isDirectory()) {
        await addFilesRecursively(fullPath, relPath);
      } else if (entry.isFile()) {
        await git.add({ fs, dir, filepath: relPath });
      }
    }
  }

  await addFilesRecursively(dir);
  console.log('All files staged successfully.');

  console.log('Creating commit...');
  const sha = await git.commit({
    fs,
    dir,
    author: {
      name: 'Mohisvst29',
      email: 'mohisvst29@users.noreply.github.com',
    },
    message: 'Deploy Hirfa Luxury Heritage Store codebase with full 19-tab admin dashboard',
  });
  console.log('Git Commit SHA:', sha);
}

main().catch(err => console.error('Git execution error:', err));
