const fs = require('fs');
const path = require('path');


const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#4CAF50">
  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/>
  <path d="M18 8H6v2h12V8zm0 3H6v2h12v-2zm0 3H6v2h12v-2z"/>
</svg>`;


function createIcon(size, filename) {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
  <rect width="24" height="24" fill="#f5f5f5"/>
  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z" fill="#4CAF50"/>
  <path d="M18 8H6v2h12V8zm0 3H6v2h12v-2zm0 3H6v2h12v-2z" fill="#4CAF50"/>
</svg>`;
  
  fs.writeFileSync(path.join(__dirname, 'images', filename), svg);
}


createIcon(16, 'icons8-notes-24.png');
createIcon(48, 'icons8-notes-24.png');
createIcon(128, 'icons8-notes-24.png');
