# GitHub Setup Guide — Shaas.ai

**Goal:** Get the complete shaas.ai prototype on GitHub, ready to clone and run.

---

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `shaas-ai`
3. Description: `Making invisible thinking visible — visual prototype`
4. Choose: Public (so it's accessible)
5. **Do NOT** initialize with README (we have one)
6. Click **Create repository**

You'll see instructions. Copy the SSH or HTTPS URL.

---

## Step 2: Clone & Setup Locally

On your machine (Mac/Linux):

```bash
# Clone the empty repository
git clone https://github.com/YOUR_USERNAME/shaas-ai.git
cd shaas-ai

# Configure git
git config user.email "your@email.com"
git config user.name "Your Name"
```

Windows: Same commands in PowerShell or Git Bash.

---

## Step 3: Download All Files

Download all files from `/mnt/user-data/outputs/` (except the old FOUNDATION files and other unneeded docs).

**Files to download:**
```
package.json
next.config.ts
tsconfig.json
tailwind.config.ts
postcss.config.js
.gitignore
README.md
BUILD_STATUS.md
PREVIEW_GUIDE.md
IMPLEMENTATION_SUMMARY.md
DELIVERY_CHECKLIST.md

src/
  ├── app/
  │   ├── layout.tsx
  │   ├── globals.css
  │   ├── page.tsx
  │   ├── thinking/page.tsx
  │   ├── work/page.tsx
  │   ├── writing/page.tsx
  │   ├── about/page.tsx
  │   ├── valor/page.tsx
  │   └── connect/page.tsx
  └── components/
      ├── Navigation.tsx
      └── Footer.tsx
```

Place them in your cloned `shaas-ai/` directory exactly as shown.

---

## Step 4: Organize Structure

Your directory should look like:

```
shaas-ai/
├── .git/                    (created by clone)
├── .gitignore
├── package.json
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── README.md
├── BUILD_STATUS.md
├── PREVIEW_GUIDE.md
├── IMPLEMENTATION_SUMMARY.md
├── DELIVERY_CHECKLIST.md
└── src/
    ├── app/
    │   ├── layout.tsx
    │   ├── globals.css
    │   ├── page.tsx
    │   ├── thinking/
    │   │   └── page.tsx
    │   ├── work/
    │   │   └── page.tsx
    │   ├── writing/
    │   │   └── page.tsx
    │   ├── about/
    │   │   └── page.tsx
    │   ├── valor/
    │   │   └── page.tsx
    │   └── connect/
    │       └── page.tsx
    └── components/
        ├── Navigation.tsx
        └── Footer.tsx
```

---

## Step 5: Add All Files to Git

```bash
cd shaas-ai

# Add all files
git add .

# Verify files are staged
git status
```

You should see all files listed as "new file".

---

## Step 6: First Commit

```bash
git commit -m "Initial commit: shaas.ai visual prototype

- 7 pages fully implemented (Home, Thinking, Work, Writing, About, VALOR, Connect)
- Design system with CSS custom properties
- Navigation and footer components
- GSAP animation framework
- Responsive layouts
- Ready for creative direction review"
```

---

## Step 7: Push to GitHub

```bash
# Push to GitHub
git branch -M main
git push -u origin main
```

First time? You may need to authenticate:
- **HTTPS:** Enter your GitHub username and personal access token
- **SSH:** Make sure SSH keys are set up

---

## Step 8: Verify on GitHub

Go to https://github.com/YOUR_USERNAME/shaas-ai

You should see:
- ✅ All files listed
- ✅ README.md displayed
- ✅ Proper folder structure
- ✅ src/app/ and src/components/ folders

---

## Step 9: Run Locally

```bash
# Navigate to project
cd shaas-ai

# Install dependencies
npm install

# Run development server
npm run dev
```

Open: http://localhost:3000

---

## If You Get Errors

### "permission denied: node_modules"
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### "next: command not found"
```bash
# Reinstall dependencies
npm install
```

### TypeScript errors about viewport
Edit `src/app/layout.tsx` and change:
```tsx
// FROM:
export const metadata: Metadata = {
  ...
  viewport: 'width=device-width, initial-scale=1',
}

// TO:
export const metadata: Metadata = {
  ...
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}
```

### Build errors about ref callbacks
The Thinking and Work pages use ref callbacks in arrays. If TypeScript complains, change:
```tsx
// FROM:
ref={(el) => { if (el) cardRefs.current[idx] = el }}

// TO:
ref={(el: HTMLDivElement | null) => { 
  if (el) cardRefs.current[idx] = el 
}}
```

---

## Pushing Future Changes

After the initial push, to add changes:

```bash
# Make changes
# ... edit files ...

# Stage changes
git add .

# Commit with message
git commit -m "Description of what changed"

# Push to GitHub
git push
```

---

## Repository Ready

Your GitHub repository is now:
- ✅ Complete with all source code
- ✅ Ready to clone on any machine
- ✅ Can be installed with `npm install`
- ✅ Can be run with `npm run dev`
- ✅ Can be deployed to Vercel (connect repo to Vercel)
- ✅ Ready for collaboration

---

## Next Steps

1. ✅ Set up GitHub repository (this guide)
2. ⏳ Run locally and experience the preview
3. ⏳ Evaluate creative direction (use PREVIEW_GUIDE.md)
4. ⏳ Document feedback and iterate
5. ⏳ Continue development based on feedback

---

## Need Help?

If GitHub setup is confusing:
- GitHub Docs: https://docs.github.com/en/repositories/creating-and-managing-repositories
- Push to existing repo: https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github

---

**Repository created:** ✅ Ready for development

**Next:** Clone, install, run, evaluate.
