#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

const SKILL_NAME = 'zvec';
const SOURCE_DIR = path.join(__dirname, '..', 'skills', SKILL_NAME);

function getTargetDirs() {
  const home = os.homedir();
  return [
    path.join(home, '.claude', 'skills'),
    path.join(home, '.qoder', 'skills'),
    path.join(home, '.config', 'claude', 'skills'),
  ];
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) {
    console.error(`Source directory not found: ${src}`);
    return false;
  }

  fs.mkdirSync(dest, { recursive: true });

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }

  return true;
}

function install() {
  console.log(`Installing ${SKILL_NAME} skill...`);

  if (!fs.existsSync(SOURCE_DIR)) {
    console.error(`Skill source not found: ${SOURCE_DIR}`);
    console.log('Skipping automatic installation.');
    process.exit(0);
  }

  const targetDirs = getTargetDirs();
  let installed = false;

  for (const targetDir of targetDirs) {
    const skillDir = path.join(targetDir, SKILL_NAME);

    try {
      if (copyDir(SOURCE_DIR, skillDir)) {
        console.log(`✓ Installed to: ${skillDir}`);
        installed = true;
      }
    } catch (err) {
      console.warn(`Failed to install to ${targetDir}: ${err.message}`);
    }
  }

  if (installed) {
    console.log(`\n${SKILL_NAME} skill installed successfully!`);
    console.log('Restart your AI assistant to use the skill.');
  } else {
    console.log('\nCould not install automatically.');
    console.log('Please manually copy the skill directory:');
    console.log(`  cp -r ${SOURCE_DIR} ~/.claude/skills/`);
    console.log('  or');
    console.log(`  cp -r ${SOURCE_DIR} ~/.qoder/skills/`);
  }
}

install();
