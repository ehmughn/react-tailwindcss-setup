#!/usr/bin/env node
/**
 * Setup script for React + Tailwind template.
 * Removes the .git folder and runs npm install.
 *
 * Usage: node setup.js
 */

import { existsSync, rmSync } from "fs";
import { execSync } from "child_process";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function main() {
  console.log("🚀 Setting up your React + Tailwind project...\n");

  // Remove .git folder
  const gitDir = join(__dirname, ".git");
  if (existsSync(gitDir)) {
    console.log("📁 Removing .git folder...");
    try {
      rmSync(gitDir, { recursive: true, force: true });
      console.log("✅ .git folder removed successfully!\n");
    } catch (error) {
      console.error(`❌ Error removing .git folder: ${error.message}`);
      process.exit(1);
    }
  } else {
    console.log("ℹ️  No .git folder found (already removed).\n");
  }

  // Run npm install
  console.log("📦 Installing dependencies (npm install)...");
  try {
    execSync("npm install", {
      cwd: __dirname,
      stdio: "inherit",
      shell: true,
    });
    console.log("\n✅ Dependencies installed successfully!");
  } catch (error) {
    console.error(`\n❌ Error running npm install: ${error.message}`);
    process.exit(1);
  }

  // Remove setup scripts
  console.log("🧹 Cleaning up setup scripts...");
  try {
    const setupJs = join(__dirname, "setup.js");
    const setupPy = join(__dirname, "setup.py");
    if (existsSync(setupJs)) rmSync(setupJs);
    if (existsSync(setupPy)) rmSync(setupPy);
    console.log("✅ Setup scripts removed!\n");
  } catch (error) {
    console.warn(`⚠️  Could not remove setup scripts: ${error.message}\n`);
  }

  console.log("=".repeat(50));
  console.log("🎉 Setup complete! You can now:");
  console.log("   1. Run 'npm run dev' to start development server");
  console.log("   2. Run 'git init' to initialize a new git repository");
  console.log("=".repeat(50));
}

main();
