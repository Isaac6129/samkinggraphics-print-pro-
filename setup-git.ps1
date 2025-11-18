# SamkingGraphics Print Pro - Git Setup Script
# This script helps you set up Git and push to GitHub

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  SamkingGraphics Print Pro" -ForegroundColor Cyan
Write-Host "  Git Setup & GitHub Upload" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Git is installed
Write-Host "Checking if Git is installed..." -ForegroundColor Yellow
try {
    $gitVersion = git --version
    Write-Host "✓ Git is installed: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Git is not installed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Git first:" -ForegroundColor Yellow
    Write-Host "1. Go to: https://git-scm.com/download/win" -ForegroundColor White
    Write-Host "2. Download and install Git" -ForegroundColor White
    Write-Host "3. Restart PowerShell" -ForegroundColor White
    Write-Host "4. Run this script again" -ForegroundColor White
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit
}

Write-Host ""

# Check if already initialized
if (Test-Path ".git") {
    Write-Host "✓ Git repository already initialized" -ForegroundColor Green
} else {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
    Write-Host "✓ Git repository initialized" -ForegroundColor Green
}

Write-Host ""

# Configure Git user (if not already configured)
$userName = git config --global user.name
$userEmail = git config --global user.email

if (-not $userName) {
    Write-Host "Git user not configured. Let's set it up!" -ForegroundColor Yellow
    Write-Host ""
    $name = Read-Host "Enter your name (e.g., John Doe)"
    git config --global user.name "$name"
    Write-Host "✓ Name set to: $name" -ForegroundColor Green
} else {
    Write-Host "✓ Git user name: $userName" -ForegroundColor Green
}

if (-not $userEmail) {
    Write-Host ""
    $email = Read-Host "Enter your email (e.g., john@example.com)"
    git config --global user.email "$email"
    Write-Host "✓ Email set to: $email" -ForegroundColor Green
} else {
    Write-Host "✓ Git user email: $userEmail" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Ready to commit your code!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Ask if user wants to commit now
$commit = Read-Host "Do you want to commit your code now? (y/n)"

if ($commit -eq "y" -or $commit -eq "Y") {
    Write-Host ""
    Write-Host "Adding all files to Git..." -ForegroundColor Yellow
    git add .
    Write-Host "✓ Files added" -ForegroundColor Green
    
    Write-Host ""
    Write-Host "Creating commit..." -ForegroundColor Yellow
    git commit -m "Initial commit: SamkingGraphics Print Pro - Complete offline-first PWA"
    Write-Host "✓ Commit created" -ForegroundColor Green
    
    Write-Host ""
    Write-Host "Renaming branch to main..." -ForegroundColor Yellow
    git branch -M main
    Write-Host "✓ Branch renamed to main" -ForegroundColor Green
    
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "  Next Steps:" -ForegroundColor Cyan
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "1. Create a GitHub repository:" -ForegroundColor Yellow
    Write-Host "   - Go to: https://github.com/new" -ForegroundColor White
    Write-Host "   - Name: samkinggraphics-print-pro" -ForegroundColor White
    Write-Host "   - Click 'Create repository'" -ForegroundColor White
    Write-Host ""
    Write-Host "2. Copy your repository URL (looks like):" -ForegroundColor Yellow
    Write-Host "   https://github.com/YOUR_USERNAME/samkinggraphics-print-pro.git" -ForegroundColor White
    Write-Host ""
    
    $repoUrl = Read-Host "Paste your GitHub repository URL here"
    
    if ($repoUrl) {
        Write-Host ""
        Write-Host "Connecting to GitHub..." -ForegroundColor Yellow
        git remote add origin $repoUrl
        Write-Host "✓ Connected to GitHub" -ForegroundColor Green
        
        Write-Host ""
        Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
        Write-Host "(You may be prompted to sign in to GitHub)" -ForegroundColor Cyan
        git push -u origin main
        
        Write-Host ""
        Write-Host "========================================" -ForegroundColor Green
        Write-Host "  SUCCESS! Code uploaded to GitHub!" -ForegroundColor Green
        Write-Host "========================================" -ForegroundColor Green
        Write-Host ""
        Write-Host "Next: Deploy to Vercel for global access" -ForegroundColor Yellow
        Write-Host "1. Go to: https://vercel.com" -ForegroundColor White
        Write-Host "2. Sign in with GitHub" -ForegroundColor White
        Write-Host "3. Import your repository" -ForegroundColor White
        Write-Host "4. Add environment variables" -ForegroundColor White
        Write-Host "5. Deploy!" -ForegroundColor White
        Write-Host ""
    }
} else {
    Write-Host ""
    Write-Host "No problem! When you're ready, run these commands:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "git add ." -ForegroundColor White
    Write-Host "git commit -m 'Initial commit'" -ForegroundColor White
    Write-Host "git branch -M main" -ForegroundColor White
    Write-Host "git remote add origin YOUR_GITHUB_URL" -ForegroundColor White
    Write-Host "git push -u origin main" -ForegroundColor White
    Write-Host ""
}

Write-Host ""
Write-Host "For detailed instructions, see: GITHUB_DEPLOYMENT_GUIDE.md" -ForegroundColor Cyan
Write-Host ""
Read-Host "Press Enter to exit"

