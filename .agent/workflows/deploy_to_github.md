---
description: How to push this project to a new GitHub repository
---

# Deploying to GitHub

This guide explains how to initialize a Git repository and push your code to GitHub.

## Prerequisites
1.  **GitHub Account**: You need an account at [github.com](https://github.com).
2.  **Git Installed**: Ensure Git is installed on your machine (`git --version`).

## Step 1: Create a Repository on GitHub
1.  Go to [github.com/new](https://github.com/new).
2.  Enter a **Repository name** (e.g., `workout-app`).
3.  Choose **Public** or **Private**.
4.  **Do not** initialize with README, .gitignore, or License (we have these locally).
5.  Click **Create repository**.
6.  Copy the HTTPS or SSH URL (e.g., `https://github.com/username/workout-app.git`).

## Step 2: Initialize Git Locally
Open your terminal in the project folder and run:

```powershell
# Initialize a new git repo
git init

# Add all files to staging
git add .

# Commit the files
git commit -m "Initial commit"
```

## Step 3: Link to GitHub
Replace `YOUR_REPO_URL` with the URL you copied in Step 1.

```powershell
# Add the remote repository
git remote add origin YOUR_REPO_URL

# Rename branch to main (standard practice)
git branch -M main

# Push your code
git push -u origin main
```

## Step 4: Verify
Refresh your GitHub repository page. You should see your code!

## Common Commands for Future Updates
When you make changes in the future, run:

```powershell
git add .
git commit -m "Description of changes"
git push
```
