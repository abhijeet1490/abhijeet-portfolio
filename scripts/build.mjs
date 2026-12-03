import { cp, mkdir, rm, stat } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
const files = ['index.html', 'styles.css', 'main.js', 'assets', 'robots.txt', '404.html'];

// Validate inputs before replacing only this project's generated output.
await Promise.all(files.map((file) => stat(new URL(file, root))));
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of files) {
  await cp(new URL(file, root), new URL(file, output), { recursive: true });
}
console.log('Built portfolio → dist/ (static assets; no runtime dependencies)');
