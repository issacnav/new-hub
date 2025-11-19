# Setting up PhysioHub on GitHub

## Prerequisites

1. **Install Git** (if not already installed):
   - Download from: https://git-scm.com/download/win
   - During installation, make sure to select "Add Git to PATH"

2. **Authenticate with GitHub**:
   - You can use GitHub CLI (`gh auth login`) or
   - Use HTTPS with a Personal Access Token, or
   - Set up SSH keys

## Quick Setup (if you have GitHub CLI installed)

Simply run:
```powershell
.\setup-github.ps1
```

## Manual Setup

### Step 1: Initialize Git Repository

Open PowerShell in this directory and run:

```powershell
git init
git add .
git commit -m "Initial commit: PhysioHub application"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `physiohub`
3. Choose Public or Private
4. **DO NOT** initialize with README, .gitignore, or license
5. Click "Create repository"

### Step 3: Connect and Push

After creating the repository, GitHub will show you commands. Use these:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/physiohub.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Alternative: Using GitHub CLI

If you have GitHub CLI installed:

```powershell
gh repo create physiohub --public --source=. --remote=origin --push
```

This will create the repository and push your code in one command.

