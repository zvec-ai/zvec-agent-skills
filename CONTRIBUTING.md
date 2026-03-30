# Contributing Guide

Thank you for your interest in Zvec Assistant! We welcome contributions of all kinds.

## How to Contribute

### Reporting Issues

If you find a bug or have a suggestion for improvement, please submit via GitHub Issues:

1. Check if a similar issue already exists
2. Create a new Issue with detailed description:
   - Problem description
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Environment information (OS, Python/Node.js version, etc.)

### Submitting Code

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/zvec-assistant.git
   cd zvec-assistant
   ```

2. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make changes**
   - Ensure documentation is accurate
   - Test code examples
   - Maintain consistent style

4. **Commit changes**
   ```bash
   git add .
   git commit -m "feat: add new feature description"
   ```

5. **Push and create Pull Request**
   ```bash
   git push origin feature/your-feature-name
   ```

### Commit Convention

**Commit Message format:**
```
<type>: <subject>

<body>
```

**Type options:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation update
- `style`: Formatting (no functional changes)
- `refactor`: Code refactoring
- `test`: Testing related
- `chore`: Build/tooling related

**Example:**
```
feat: add sparse vector search example

- Add BM25 sparse vector usage example
- Update SKILL.md related sections
```

## Documentation Standards

### SKILL.md Writing Principles

1. **Accuracy**: All API usage must be consistent with official documentation
2. **Completeness**: Cover common scenarios and edge cases
3. **Readability**: Use clear English, appropriate tables and lists
4. **Practicality**: Provide runnable code examples

### Code Example Standards

1. **Completeness**: Example code should be runnable
2. **Comments**: Add English comments for key steps
3. **Error handling**: Show error handling appropriately (optional)
4. **Best practices**: Demonstrate recommended usage patterns

## Changelog

Please update the changelog section in README.md for major changes.

## Code of Conduct

- Be respectful and kind to others
- Accept constructive criticism
- Focus on what's best for the community

## Contact Us

If you have questions, feel free to discuss via GitHub Discussions.
