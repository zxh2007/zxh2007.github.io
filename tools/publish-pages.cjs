'use strict';

const { execFileSync, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const Hexo = require('hexo');

const project = path.resolve(__dirname, '..');

async function publish() {
  const site = new Hexo(project);
  await site.init();
  const { repo, branch } = site.config.deploy;
  if (!repo || !branch) throw new Error('请在 _config.yml 中设置 deploy.repo 和 deploy.branch。');

  await site.call('generate', {});
  await site.exit();
  const output = path.resolve(site.public_dir);
  for (const file of ['index.html', '.nojekyll']) {
    if (!fs.existsSync(path.join(output, file))) throw new Error(`发布文件缺失：${file}`);
  }

  const tempRoot = fs.realpathSync(os.tmpdir());
  const scratch = fs.mkdtempSync(path.join(tempRoot, 'latent-space-pages-'));
  const repository = path.join(scratch, 'pages.git');
  const gitFlags = [`--git-dir=${repository}`, `--work-tree=${output}`];
  const run = args => execFileSync('git', [...gitFlags, ...args], { cwd: output, stdio: 'inherit' });

  try {
    // Fetch the current Pages tip so the next push can only advance its history.
    execFileSync('git', ['clone', '--bare', '--single-branch', '--depth', '1', '--branch', branch, '--', repo, repository], { stdio: 'inherit' });
    run(['read-tree', 'HEAD']);
    run(['add', '--all', '--force', '--', '.']);

    const preserved = execFileSync('git', [...gitFlags, 'ls-tree', '--name-only', 'HEAD', '--', 'CNAME', '.github'], { cwd: output, encoding: 'utf8' }).trim();
    if (preserved) run(['restore', '--source=HEAD', '--staged', '--', ...preserved.split(/\r?\n/)]);

    const diff = spawnSync('git', [...gitFlags, 'diff', '--cached', '--quiet'], { cwd: output, stdio: 'inherit' });
    if (diff.status === 0) {
      console.log('GitHub Pages 文件已是最新版本。');
      return;
    }
    if (diff.status !== 1) throw diff.error || new Error('无法检查发布提交的差异。');

    run(['commit', '-m', 'Publish Latent Space']);
    run(['push', 'origin', `HEAD:refs/heads/${branch}`]);
  } finally {
    if (path.dirname(path.resolve(scratch)) === tempRoot) fs.rmSync(scratch, { recursive: true, force: true });
  }
}

publish().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
