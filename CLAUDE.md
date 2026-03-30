# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Overview

This repository contains AI Agent skills for Zvec vector database. Skills are documentation packages that help AI agents integrate Zvec into projects.

## Commands

```sh
# Build skills (compiles templates + code examples into skills/ output)
bun run build

# Validate code examples
npm run validate              # Both TypeScript and Python
npm run validate:typescript   # TypeScript only
npm run validate:python       # Python only
```

## Architecture

### Build System

The build process (`scripts/build-skills.ts`) transforms source files into distributable skills:

1. **Source location**: `src/<skill>/` contains templates, code examples, and general docs
2. **Output location**: `skills/<skill>/` contains the built skill files
3. **Template processing**: Templates in `src/<skill>/templates/*.md` contain `{{CODE:snippet-name}}` placeholders
4. **Code snippets**: Code files in `src/<skill>/code/{typescript,python}/` define snippets with `@snippet:name` and `@end` markers
5. **Build output**: Each template generates two files: `skills/<skill>/<topic>/python.md` and `typescript.md`

### Directory Structure

```
src/<skill>/
├── SKILL.md           # Main skill description (copied to output with topic list appended)
├── templates/         # Markdown templates with {{CODE:*}} placeholders
├── code/
│   ├── typescript/    # .ts files with @snippet markers
│   └── python/        # .py files with @snippet markers
└── general/           # Language-agnostic docs (copied directly to output)

skills/<skill>/        # Built output (generated, don't edit directly)
```

### Code Snippet Format

In code files, define snippets like this:

```typescript
// @snippet:example-name
const code = "here";
// @end
```

```python
# @snippet:example-name
code = "here"
# @end
```

Reference in templates: `{{CODE:example-name}}`

## Adding a New Topic

1. Create a new template in `src/zvec/templates/<topic-name>.md`
2. Add code snippets to `src/zvec/code/python/examples.py` and `src/zvec/code/typescript/examples.ts`
3. Reference snippets in template using `{{CODE:snippet-name}}`
4. Run `bun run build` to generate output

## Code Style

- Python: PEP 8 style
- TypeScript: Use strict mode with ESNext modules
