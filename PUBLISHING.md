# Publishing to npm

## Quick Start

### 1. Login to npm
```bash
npm login
```

### 2. Update package.json
Make sure to update:
- `name` - Should be unique on npm (check availability at npmjs.com)
- `author` - Your name/username
- `repository.url` - Your GitHub repo URL
- `version` - Use semantic versioning (1.0.0 for first release)

### 3. Build and test
```bash
bun run build
bun test
```

### 4. Publish
```bash
npm publish
```

## Detailed Steps

### Before Publishing Checklist

1. **Choose a package name**
   - Current name: `@zaraz/react`
   - If `@zaraz` scope is taken, you'll need to change it
   - Options:
     - `@your-username/zaraz-react`
     - `zaraz-react-sdk`
     - `cloudflare-zaraz-react`
   - Check availability: `npm view <package-name>`

2. **Update package.json**
   ```json
   {
     "name": "@your-scope/zaraz-react",  // Change this
     "version": "1.0.0",
     "author": "Your Name <your@email.com>",
     "repository": {
       "type": "git",
       "url": "https://github.com/YOUR-USERNAME/njs-zaraz.git"
     }
   }
   ```

3. **Run pre-publish checks**
   ```bash
   # This runs automatically before publish, but good to test:
   bun run build
   bun run lint
   bun run type-check
   bun test
   ```

### Publishing

**First-time publish:**
```bash
npm publish --access public
```

Note: Scoped packages (like `@username/package`) are private by default. Use `--access public` to make them public.

**Subsequent updates:**
```bash
# Update version first
npm version patch  # 1.0.0 -> 1.0.1
# or
npm version minor  # 1.0.0 -> 1.1.0
# or
npm version major  # 1.0.0 -> 2.0.0

# Then publish
npm publish
```

### After Publishing

Verify your package:
```bash
npm view <your-package-name>
```

Install it to test:
```bash
npm install <your-package-name>
```

Check it on npm: `https://www.npmjs.com/package/<your-package-name>`

## Common Issues

### Issue: Package name already taken
**Solution:** Change the `name` in package.json to something unique

### Issue: 403 Forbidden
**Solutions:**
- You're not logged in: `npm login`
- You don't own the scope: Use `@your-username/package-name`
- Package is private: Add `--access public`

### Issue: Need to unpublish
```bash
npm unpublish <package-name> --force
```
⚠️ Only works within 72 hours of publishing!

### Issue: Want to test publish first
```bash
npm publish --dry-run
```
This shows what would be published without actually publishing.

## Package Scope Options

If `@zaraz` is taken, you can:

1. **Use your username as scope:**
   ```json
   "name": "@your-username/zaraz-react"
   ```

2. **Use a non-scoped name:**
   ```json
   "name": "zaraz-react-sdk"
   ```

3. **Use a descriptive name:**
   ```json
   "name": "cloudflare-zaraz-react"
   ```

## Semantic Versioning

- **MAJOR** (1.0.0 → 2.0.0): Breaking changes
- **MINOR** (1.0.0 → 1.1.0): New features, backward compatible
- **PATCH** (1.0.0 → 1.0.1): Bug fixes

## Best Practices

1. ✅ Always test before publishing: `bun test`
2. ✅ Build before publishing: `bun run build`
3. ✅ Update CHANGELOG.md for each version
4. ✅ Use semantic versioning
5. ✅ Tag releases in git: `git tag v1.0.0`
6. ✅ Test the package after publishing
7. ✅ Never publish secrets or .env files (already in .gitignore)

## Automation

To make publishing easier, you can add to package.json:

```json
{
  "scripts": {
    "release:patch": "npm version patch && npm publish && git push --follow-tags",
    "release:minor": "npm version minor && npm publish && git push --follow-tags",
    "release:major": "npm version major && npm publish && git push --follow-tags"
  }
}
```

Then just run:
```bash
bun run release:patch
```

## Need Help?

- Check package availability: `npm view <package-name>`
- See what files will be published: `npm pack --dry-run`
- Validate package.json: `npm pkg fix`
