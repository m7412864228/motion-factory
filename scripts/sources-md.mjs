#!/usr/bin/env node
// Regenerate docs/SOURCES.md from public/photos/sources.json.
import fs from 'node:fs';

const src = JSON.parse(fs.readFileSync('public/photos/sources.json', 'utf8'));
const rows = src
  .map(
    (p) =>
      `| ${p.id} | ${p.title || '(untitled)'} | ${p.author || 'unknown'} | ${p.license}${p.licenseUrl ? ` ([deed](${p.licenseUrl}))` : ''} | [source](${p.descriptionPage}) |`
  )
  .join('\n');

const md = `# Photo sources

Every image in \`public/photos/\` with its author, licence and original page. Regenerate with \`npm run sources\`.
A video is not finished until this table matches the photos actually used.

| # | File on the source site | Author | Licence | Page |
|---|---|---|---|---|
${rows}
`;
fs.writeFileSync('docs/SOURCES.md', md);
console.log('docs/SOURCES.md updated:', src.length, 'photos');
