import fs from 'fs';
import path from 'path';
import git from 'isomorphic-git';
import http from 'isomorphic-git/http/node';

const dir = path.resolve('.');

async function pushRepo() {
  console.log('Listing branches...');
  const branches = await git.listBranches({ fs, dir });
  console.log('Local branches:', branches);

  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  console.log('Attempting push with ref HEAD to refs/heads/main...');

  try {
    const pushResult = await git.push({
      fs,
      http,
      dir,
      remote: 'origin',
      remoteRef: 'refs/heads/main',
      url: token ? `https://${token}@github.com/Mohisvst29/herfa.git` : 'https://github.com/Mohisvst29/herfa.git',
      onAuth: () => ({ username: token || '' }),
    });
    console.log('Push result:', pushResult);
  } catch (err) {
    console.error('Push error details:', err.message);
  }
}

pushRepo();
