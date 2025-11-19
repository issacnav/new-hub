# PowerShell script to set up and push to GitHub
# Make sure Git is installed and you're authenticated with GitHub

Write-Host "Setting up Git repository for physiohub..." -ForegroundColor Green

# Initialize git repository
Write-Host "`nInitializing Git repository..." -ForegroundColor Yellow
git init

# Add all files
Write-Host "`nAdding files to Git..." -ForegroundColor Yellow
git add .

# Create initial commit
Write-Host "`nCreating initial commit..." -ForegroundColor Yellow
git commit -m "Initial commit: PhysioHub application"

# Check if GitHub CLI is available
$ghAvailable = Get-Command gh -ErrorAction SilentlyContinue
if ($ghAvailable) {
    Write-Host "`nGitHub CLI detected. Creating repository on GitHub..." -ForegroundColor Yellow
    gh repo create physiohub --public --source=. --remote=origin --push
    Write-Host "`nRepository created and pushed to GitHub!" -ForegroundColor Green
} else {
    Write-Host "`nGitHub CLI not found. Please follow these steps:" -ForegroundColor Yellow
    Write-Host "1. Go to https://github.com/new and create a new repository named 'physiohub'" -ForegroundColor Cyan
    Write-Host "2. DO NOT initialize it with a README, .gitignore, or license" -ForegroundColor Cyan
    Write-Host "3. Then run these commands:" -ForegroundColor Cyan
    Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/physiohub.git" -ForegroundColor White
    Write-Host "   git branch -M main" -ForegroundColor White
    Write-Host "   git push -u origin main" -ForegroundColor White
}

Write-Host "`nDone!" -ForegroundColor Green

