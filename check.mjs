import fs from 'fs';
const dir = fs.readdirSync('src/assets');
for (const file of dir) {
  if (file.endsWith('.jpg')) {
    const size = fs.statSync(`src/assets/${file}`).size;
    console.log(`${file}: ${size} bytes`);
  }
}
