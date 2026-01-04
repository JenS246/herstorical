const fs = require('fs');
let content = fs.readFileSync('src/data/images.js', 'utf8');

// IDs of broken images to remove
const brokenIds = [17, 22, 23, 24, 25, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 75];

// Extract the array part
const arrayMatch = content.match(/export const imageDatabase = \[([\s\S]*?)\];/);
if (!arrayMatch) {
  console.error('Could not find imageDatabase array');
  process.exit(1);
}

// Parse the entries - split by objects
const arrayContent = arrayMatch[1];
const entries = [];
let depth = 0;
let currentEntry = '';
let inString = false;
let escaped = false;

for (let i = 0; i < arrayContent.length; i++) {
  const char = arrayContent[i];
  
  if (escaped) {
    currentEntry += char;
    escaped = false;
    continue;
  }
  
  if (char === '\\') {
    escaped = true;
    currentEntry += char;
    continue;
  }
  
  if (char === '"') {
    inString = !inString;
  }
  
  if (!inString) {
    if (char === '{') {
      if (depth === 0) currentEntry = '';
      depth++;
    } else if (char === '}') {
      depth--;
      if (depth === 0) {
        currentEntry += char;
        entries.push(currentEntry.trim());
        currentEntry = '';
        continue;
      }
    }
  }
  
  if (depth > 0) {
    currentEntry += char;
  }
}

console.log('Found ' + entries.length + ' entries');

// Filter out broken IDs
const filteredEntries = entries.filter(entry => {
  const idMatch = entry.match(/id:\s*(\d+)/);
  if (idMatch) {
    const id = parseInt(idMatch[1]);
    return !brokenIds.includes(id);
  }
  return true;
});

console.log('Kept ' + filteredEntries.length + ' entries');
console.log('Removed ' + (entries.length - filteredEntries.length) + ' broken entries');

// Reconstruct the file
const beforeArray = content.substring(0, content.indexOf('export const imageDatabase = [') + 'export const imageDatabase = ['.length);
const afterArray = content.substring(content.indexOf('];'));

const newContent = beforeArray + '\n  ' + filteredEntries.join(',\n  ') + '\n' + afterArray;

fs.writeFileSync('src/data/images.js', newContent);
console.log('File updated successfully');


