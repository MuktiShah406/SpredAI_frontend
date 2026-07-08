const fs = require('fs');
const path = require('path');

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Remove dark: classes
      let newContent = content.replace(/dark:[a-zA-Z0-9\-\/\[\]:]+/g, '');
      
      // Cleanup multiple spaces in className strings, avoiding breaking string semantics overall if possible, 
      // but simple double space removal is fine.
      newContent = newContent.replace(/  +/g, ' ');
      
      if (content !== newContent) {
        fs.writeFileSync(fullPath, newContent);
      }
    }
  }
}
walk('./src');
