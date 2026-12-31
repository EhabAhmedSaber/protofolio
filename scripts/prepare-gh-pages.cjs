const fs = require('fs');
const path = require('path');

const distDir = path.resolve(__dirname, '..', 'dist');
const docsDir = path.join(distDir, 'docs');

// Remove stale docs folder inside dist if present
if (fs.existsSync(docsDir)) {
  fs.rmSync(docsDir, { recursive: true, force: true });
}

// Copy all built files (excluding docs itself) into dist/docs so GitHub Pages works
// whether Pages Source folder is set to `/ (root)` or `/docs`.
const entries = fs.readdirSync(distDir, { withFileTypes: true });
fs.mkdirSync(docsDir, { recursive: true });

for (const entry of entries) {
  if (entry.name === 'docs') continue;
  const srcPath = path.join(distDir, entry.name);
  const destPath = path.join(docsDir, entry.name);
  fs.cpSync(srcPath, destPath, { recursive: true });
}

console.log('Prepared dist/ and dist/docs/ for GitHub Pages.');
