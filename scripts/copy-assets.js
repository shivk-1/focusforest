import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const currentFile = fileURLToPath(import.meta.url);
const currentDir = dirname(currentFile);

function normalizeHtmlPaths(filePath) {
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace(/src="\/assets\//g, 'src="./assets/');
    content = content.replace(/href="\/assets\//g, 'href="./assets/');
    content = content.replace(/src="\.\.\/\.\.\/assets\//g, 'src="./assets/');
    content = content.replace(/href="\.\.\/\.\.\/assets\//g, 'href="./assets/');
    content = content.replace(/src="\.\.\/assets\//g, 'src="./assets/');
    content = content.replace(/href="\.\.\/assets\//g, 'href="./assets/');
    fs.writeFileSync(filePath, content);
    return true;
  }
  return false;
}

function relocateHtmlFiles() {
  const filesToMove = [
    { src: path.join(currentDir, '../dist/src/popup/index.html'), dest: path.join(currentDir, '../dist/popup.html') },
    { src: path.join(currentDir, '../dist/src/newtab/index.html'), dest: path.join(currentDir, '../dist/newtab.html') }
  ];
  
  filesToMove.forEach(({ src, dest }) => {
    if (fs.existsSync(src)) {
      const targetDir = path.dirname(dest);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      fs.copyFileSync(src, dest);
      normalizeHtmlPaths(dest);
      console.log(`Moved ${path.basename(src)} to ${path.basename(dest)}`);
      try {
        fs.unlinkSync(src);
      } catch (e) {
      }
    }
  });
  
  const existingFiles = [
    path.join(currentDir, '../dist/popup.html'),
    path.join(currentDir, '../dist/newtab.html')
  ];
  
  existingFiles.forEach(filePath => {
    if (normalizeHtmlPaths(filePath)) {
      console.log(`Fixed paths in ${path.basename(filePath)}`);
    }
  });
}

function transferIcons() {
  const sourceDir = path.join(currentDir, '../icons');
  const targetDir = path.join(currentDir, '../dist/icons');
  
  if (fs.existsSync(sourceDir)) {
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    
    const files = fs.readdirSync(sourceDir);
    let count = 0;
    files.forEach(file => {
      const srcPath = path.join(sourceDir, file);
      const destPath = path.join(targetDir, file);
      if (fs.statSync(srcPath).isFile() && file.endsWith('.png')) {
        fs.copyFileSync(srcPath, destPath);
        count++;
      }
    });
    if (count > 0) {
      console.log(`Copied ${count} icon(s) successfully`);
    } else {
      console.warn('No PNG icons found in icons directory. Please create icon16.png, icon48.png, and icon128.png');
    }
  } else {
    console.warn('Icons directory not found. Please create placeholder icons.');
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
  }
}

function transferManifest() {
  const srcPath = path.join(currentDir, '../manifest.json');
  const destPath = path.join(currentDir, '../dist/manifest.json');
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log('Manifest copied successfully');
  }
}

function transferBlocked() {
  const srcPath = path.join(currentDir, '../blocked.html');
  const destPath = path.join(currentDir, '../dist/blocked.html');
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log('Blocked.html copied successfully');
  }
}

function transferImages() {
  const sourceDir = path.join(currentDir, '../public/images');
  const targetDir = path.join(currentDir, '../dist/images');
  
  if (fs.existsSync(sourceDir)) {
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    
    const files = fs.readdirSync(sourceDir);
    let count = 0;
    files.forEach(file => {
      const srcPath = path.join(sourceDir, file);
      const destPath = path.join(targetDir, file);
      if (fs.statSync(srcPath).isFile()) {
        fs.copyFileSync(srcPath, destPath);
        count++;
      }
    });
    if (count > 0) {
      console.log(`Copied ${count} image(s) successfully`);
    }
  }
}

relocateHtmlFiles();
transferIcons();
transferManifest();
transferBlocked();
transferImages();

