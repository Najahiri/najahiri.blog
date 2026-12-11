const fs = require('fs');
const path = require('path');

const _postsDirectory = './src/posts';

const files = fs.readdirSync(_postsDirectory);
const numbers = files
  .map(file => {
    const match = file.match(/^(\d+)\./);
    return match ? parseInt(match[1], 10) : 0;
  })
  .filter(n => !isNaN(n));

const nextNum = Math.max(0, ...numbers) + 1;

const tagSet = new Set();
files.forEach(file => {
  const fullPath = path.join(_postsDirectory, file);

  if (fs.statSync(fullPath).isFile() && path.extname(fullPath) === '.md') {
    const content = fs.readFileSync(fullPath, 'utf8');
    const tagMatches = content.match(/tags:\s*\n?([\s\S]*?)(?=\n---|\n[a-z]+:)/);

    if (tagMatches) {
      const tagsBlock = tagMatches[1];
      const tags = tagsBlock
        .split('\n')
        .map(line => line.replace(/[-\s*\[\]'"]/g, '').trim())
        .filter(t => t.length > 0); // Filter out empty or generic tags

      tags.forEach(t => tagSet.add(t));
    }
  }
});

const allTags = Array.from(tagSet).sort();
const tagListForTemplate = allTags.length > 0
  ? allTags.map(t => `  - ${t}`).join('\n')
  : '  - blog';

const today = new Date();
const dateString = today.getFullYear()
  + "-" + String(today.getMonth() + 1).padStart(2, '0')
  + "-" + String(today.getDate()).padStart(2, '0')
  + "T" + String(today.getHours()).padStart(2, '0')
  + ":" + String(today.getMinutes()).padStart(2, '0');


const template = `---
title: "TITLE FOR NEW POST ${nextNum}"
description: "Description for new post ${nextNum}"
date: ${dateString}
thumb: "AN_IMAGE_URL"
tags:
${tagListForTemplate}
---

CONTENT FOR NEW POST ${nextNum}
`;

// 4. Create the file
const fileName = `${nextNum}. RENAME_ME.md`;
const filePath = path.join(_postsDirectory, fileName);

if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, template);
  console.log(`Created: ${filePath}`);
} else {
  console.error(`ERROR: ${fileName} already exists!`);
}