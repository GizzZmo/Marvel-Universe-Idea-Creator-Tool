# Contributing to M.A.V.E.R.I.C.K.

First off, thank you for considering contributing to M.A.V.E.R.I.C.K.! It's people like you that make this tool a great resource for Marvel fans and creative enthusiasts.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Process](#development-process)
- [Style Guidelines](#style-guidelines)
- [Commit Messages](#commit-messages)
- [Pull Request Process](#pull-request-process)

---

## Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

---

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally
   ```bash
   git clone https://github.com/YOUR_USERNAME/Marvel-Universe-Idea-Creator-Tool.git
   cd Marvel-Universe-Idea-Creator-Tool
   ```
3. **Install dependencies**
   ```bash
   npm install
   ```
4. **Create a branch** for your changes
   ```bash
   git checkout -b feature/your-feature-name
   ```

---

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce** the issue
- **Expected behavior** vs **actual behavior**
- **Screenshots** if applicable
- **Environment details** (OS, Node version, browser)

**Bug Report Template:**

```markdown
## Description
A clear description of the bug.

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

## Expected Behavior
What you expected to happen.

## Actual Behavior
What actually happened.

## Environment
- OS: [e.g., Windows 11, macOS 14]
- Node.js: [e.g., 18.17.0]
- Browser: [e.g., Chrome 120]

## Screenshots
If applicable, add screenshots.
```

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Clear title and description**
- **Use case** - why is this enhancement needed?
- **Proposed solution** - how would it work?
- **Alternatives considered** - other approaches you've thought about

### Contributing Code

Looking for ways to contribute? Check out:

- Issues labeled `good first issue`
- Issues labeled `help wanted`
- The project roadmap in discussions

---

## Development Process

### Setting Up Development Environment

1. Ensure you have Node.js 18+ installed
2. Install dependencies: `npm install`
3. Create `.env.local` with your Gemini API key
4. Start the dev server: `npm run dev`
5. Open `http://localhost:3000`

### Making Changes

1. **Create a feature branch** from `main`
   ```bash
   git checkout -b feature/amazing-feature
   ```

2. **Make your changes**
   - Follow the style guidelines
   - Add tests if applicable
   - Update documentation

3. **Test your changes**
   ```bash
   npm run build
   ```

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

---

## Style Guidelines

### TypeScript Style

- Use **TypeScript strict mode**
- Prefer **interfaces** over type aliases for object shapes
- Use **async/await** over promises
- Use **signals** for reactive state in Angular
- Follow **Angular style guide** conventions

### Code Formatting

- **Indentation**: 2 spaces
- **Line length**: Max 120 characters (soft limit)
- **Quotes**: Single quotes for strings
- **Semicolons**: Required
- **Trailing commas**: Use in multi-line objects/arrays

### Naming Conventions

- **Files**: `kebab-case.ts`
- **Classes**: `PascalCase`
- **Interfaces**: `PascalCase`
- **Functions**: `camelCase`
- **Constants**: `UPPER_SNAKE_CASE` or `camelCase` based on context
- **Signals**: `camelCase` (same as regular variables)

### Angular-Specific

- Use **standalone components**
- Use **OnPush change detection**
- Prefer **signals** over observables for simple state
- Use **computed** for derived state
- Use **effect** sparingly and only when necessary

### Comments

- Write **self-documenting code** when possible
- Add **JSDoc comments** for public APIs
- Explain **why**, not **what** in comments
- Remove **commented-out code** before committing

---

## Commit Messages

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Code style changes (formatting, missing semicolons, etc.)
- `refactor`: Code refactoring without adding features or fixing bugs
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks, dependency updates
- `ci`: CI/CD changes

### Examples

```bash
feat(character): add ability to generate team rosters

fix(comic): resolve panel ordering issue in full comic mode

docs(readme): update installation instructions

style(app): improve terminal aesthetic consistency

refactor(service): simplify Gemini API error handling

chore(deps): update Angular to 21.1.0
```

### Scope

The scope should indicate the area of change:
- `character`, `plot`, `style`, `intel`, `art`, `comic`, `video`
- `service`, `model`, `data`, `ui`
- `build`, `ci`, `deps`

---

## Pull Request Process

### Before Submitting

- [ ] Code follows the style guidelines
- [ ] Build passes: `npm run build`
- [ ] Self-review completed
- [ ] Documentation updated (if needed)
- [ ] No console errors or warnings
- [ ] Changes are focused and atomic

### Submitting a Pull Request

1. **Push your branch** to your fork

2. **Open a Pull Request** from your fork to our `main` branch

3. **Fill out the PR template** with:
   - Description of changes
   - Related issue number (if applicable)
   - Type of change (bug fix, feature, docs, etc.)
   - Testing done
   - Screenshots (for UI changes)

4. **Request review** from maintainers

5. **Address feedback** from reviewers

6. **Wait for approval** and merge

### PR Title Format

Use the same format as commit messages:

```
feat(character): add ability to generate team rosters
```

### PR Description Template

```markdown
## Description
Brief description of what this PR does.

## Related Issue
Fixes #123

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Refactoring
- [ ] Performance improvement

## Testing
Describe the testing you've done.

## Screenshots
If applicable, add screenshots.

## Checklist
- [ ] Code follows style guidelines
- [ ] Build passes
- [ ] Documentation updated
- [ ] No new warnings
```

---

## Code Review Process

### What We Look For

- **Functionality**: Does it work as intended?
- **Code quality**: Is it readable and maintainable?
- **Performance**: Does it introduce performance issues?
- **Security**: Are there any security concerns?
- **Testing**: Is it adequately tested?
- **Documentation**: Is it well documented?

### Review Timeline

- Initial review: Within 2-3 days
- Follow-up reviews: Within 1-2 days
- Merge: After approval from at least one maintainer

---

## Additional Resources

- [Angular Style Guide](https://angular.io/guide/styleguide)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Flow](https://guides.github.com/introduction/flow/)

---

## Questions?

If you have questions about contributing:

1. Check this guide
2. Search existing issues and discussions
3. Create a new discussion in the Q&A category
4. Reach out to maintainers

---

## Recognition

Contributors will be recognized in:
- The project README
- Release notes
- Our contributors page

Thank you for contributing to M.A.V.E.R.I.C.K.! 🦸‍♂️🦸‍♀️
