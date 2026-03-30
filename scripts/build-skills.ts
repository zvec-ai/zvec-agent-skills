#!/usr/bin/env bun
/**
 * Skill build script
 * Compiles templates and code examples from src/<skill>/ into skills/<skill>/ output directory
 */

import { readdir, readFile, writeFile, mkdir, copyFile } from "fs/promises";
import { existsSync } from "fs";
import { join, dirname, basename } from "path";

interface SnippetMap {
  [key: string]: string;
}

interface CodeFiles {
  python: SnippetMap;
  typescript: SnippetMap;
}

/**
 * Extract code snippets from code files
 * Format: // @snippet:name or # @snippet:name to // @end or # @end
 */
async function extractSnippets(filePath: string): Promise<SnippetMap> {
  const content = await readFile(filePath, "utf-8");
  const snippets: SnippetMap = {};
  
  const isPython = filePath.endsWith(".py");
  const startMarker = isPython ? "# @snippet:" : "// @snippet:";
  const endMarker = isPython ? "# @end" : "// @end";
  
  const lines = content.split("\n");
  let currentSnippet: string | null = null;
  let currentContent: string[] = [];
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed.startsWith(startMarker)) {
      currentSnippet = trimmed.substring(startMarker.length).trim();
      currentContent = [];
    } else if (trimmed === endMarker && currentSnippet) {
      snippets[currentSnippet] = currentContent.join("\n").trim();
      currentSnippet = null;
      currentContent = [];
    } else if (currentSnippet) {
      currentContent.push(line);
    }
  }
  
  return snippets;
}

/**
 * Process template files, replace {{CODE:snippet-name}} placeholders
 */
async function processTemplate(
  templatePath: string,
  snippets: SnippetMap,
  lang: "python" | "typescript"
): Promise<string> {
  let content = await readFile(templatePath, "utf-8");
  
  // Replace {{LANG}} placeholder
  content = content.replace(/\{\{LANG\}\}/g, lang === "python" ? "python" : "typescript");
  
  // Replace {{CODE:snippet-name}} placeholder
  const codeRegex = /\{\{CODE:([^}]+)\}\}/g;
  content = content.replace(codeRegex, (match, snippetName) => {
    const snippet = snippets[snippetName.trim()];
    if (!snippet) {
      console.warn(`  Warning: Snippet '${snippetName}' not found`);
      return match;
    }
    
    // Wrap in code block
    const langTag = lang === "python" ? "python" : "typescript";
    return `\`\`\`${langTag}\n${snippet}\n\`\`\``;
  });
  
  return content;
}

/**
 * Build a single skill
 */
async function buildSkill(skillName: string): Promise<void> {
  console.log(`Building skill: ${skillName}`);
  
  const srcDir = join(process.cwd(), "src", skillName);
  const outputDir = join(process.cwd(), "skills", skillName);
  
  // Ensure output directory exists
  await mkdir(outputDir, { recursive: true });
  
  // Read code snippets
  const codeFiles: CodeFiles = {
    python: {},
    typescript: {},
  };
  
  const pythonCodePath = join(srcDir, "code", "python", "examples.py");
  const typescriptCodePath = join(srcDir, "code", "typescript", "examples.ts");
  
  if (existsSync(pythonCodePath)) {
    codeFiles.python = await extractSnippets(pythonCodePath);
    console.log(`  Extracted ${Object.keys(codeFiles.python).length} Python snippets`);
  }
  
  if (existsSync(typescriptCodePath)) {
    codeFiles.typescript = await extractSnippets(typescriptCodePath);
    console.log(`  Extracted ${Object.keys(codeFiles.typescript).length} TypeScript snippets`);
  }
  
  // Copy SKILL.md
  const skillMdPath = join(srcDir, "SKILL.md");
  if (existsSync(skillMdPath)) {
    const skillContent = await readFile(skillMdPath, "utf-8");
    
    // Generate topic list
    const templatesDir = join(srcDir, "templates");
    let topicsSection = "\n## Available Topics\n\n";
    
    if (existsSync(templatesDir)) {
      const templates = await readdir(templatesDir);
      
      // Python topics
      topicsSection += "### Python\n\n";
      for (const template of templates.filter((f) => f.endsWith(".md"))) {
        const topicName = basename(template, ".md");
        const topicTitle = topicName.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
        topicsSection += `- [${topicTitle}](./${topicName}/python.md)\n`;
      }
      
      // Node.js topics
      topicsSection += "\n### Node.js\n\n";
      for (const template of templates.filter((f) => f.endsWith(".md"))) {
        const topicName = basename(template, ".md");
        const topicTitle = topicName.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
        topicsSection += `- [${topicTitle}](./${topicName}/typescript.md)\n`;
      }
      
      // General documents
      const generalDir = join(srcDir, "general");
      if (existsSync(generalDir)) {
        const generalFiles = await readdir(generalDir);
        if (generalFiles.length > 0) {
          topicsSection += "\n### General\n\n";
          for (const file of generalFiles.filter((f) => f.endsWith(".md"))) {
            const docName = basename(file, ".md");
            const docTitle = docName.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
            topicsSection += `- [${docTitle}](./${docName}.md)\n`;
          }
        }
      }
    }
    
    await writeFile(join(outputDir, "SKILL.md"), skillContent + topicsSection);
    console.log(`  Generated SKILL.md`);
  }
  
  // Process templates
  const templatesDir = join(srcDir, "templates");
  if (existsSync(templatesDir)) {
    const templates = await readdir(templatesDir);
    
    for (const template of templates.filter((f) => f.endsWith(".md"))) {
      const templatePath = join(templatesDir, template);
      const topicName = basename(template, ".md");
      const topicDir = join(outputDir, topicName);
      
      await mkdir(topicDir, { recursive: true });
      
      // Generate Python version
      const pythonContent = await processTemplate(templatePath, codeFiles.python, "python");
      await writeFile(join(topicDir, "python.md"), pythonContent);
      
      // Generate TypeScript version
      const tsContent = await processTemplate(templatePath, codeFiles.typescript, "typescript");
      await writeFile(join(topicDir, "typescript.md"), tsContent);
      
      console.log(`  Generated ${topicName}/{python.md, typescript.md}`);
    }
  }
  
  // Copy general documents
  const generalDir = join(srcDir, "general");
  if (existsSync(generalDir)) {
    const generalFiles = await readdir(generalDir);
    
    for (const file of generalFiles.filter((f) => f.endsWith(".md"))) {
      const srcPath = join(generalDir, file);
      const destPath = join(outputDir, file);
      await copyFile(srcPath, destPath);
      console.log(`  Copied ${file}`);
    }
  }
  
  console.log(`  Done!`);
}

/**
 * Main function
 */
async function main(): Promise<void> {
  const srcDir = join(process.cwd(), "src");
  
  if (!existsSync(srcDir)) {
    console.error("Error: src/ directory not found");
    process.exit(1);
  }
  
  const skills = await readdir(srcDir);
  
  console.log("Building skills...\n");
  
  for (const skill of skills) {
    const skillPath = join(srcDir, skill);
    const stat = await import("fs").then((fs) => fs.statSync(skillPath));
    
    if (stat.isDirectory()) {
      await buildSkill(skill);
      console.log();
    }
  }
  
  console.log("All skills built successfully!");
}

main().catch((error) => {
  console.error("Build failed:", error);
  process.exit(1);
});
