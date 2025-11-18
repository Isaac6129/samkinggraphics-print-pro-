# Installation Guide - PrintShop Pro

## System Requirements

### Minimum Requirements
- **OS**: Windows 10/11, macOS 10.15+, or Linux (Ubuntu 20.04+)
- **Node.js**: Version 18.0 or higher
- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 500MB free space
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+, or Edge 90+

### Recommended Setup
- **Node.js**: Version 20.x LTS
- **RAM**: 16GB
- **Storage**: 2GB free space
- **Internet**: Stable connection for initial setup

## Pre-Installation Steps

### 1. Install Node.js

#### Windows
1. Download from [nodejs.org](https://nodejs.org/)
2. Run the installer
3. Follow the installation wizard
4. Verify installation:
   ```powershell
   node --version
   ```

#### macOS
Using Homebrew:
```bash
brew install node@20
```

Or download from [nodejs.org](https://nodejs.org/)

#### Linux (Ubuntu/Debian)
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 2. Verify Node.js Installation

```bash
node --version  # Should show v18.0.0 or higher
npm --version   # Should show 9.0.0 or higher
```

## Installation Methods

### Method 1: Standard Installation (Recommended)

```bash
# Navigate to project directory
cd APP_BUILD

# Install dependencies
npm install

# This will install all required packages:
# - Next.js and React
# - Supabase client
# - Dexie (IndexedDB)
# - Tailwind CSS
# - And all other dependencies
```

### Method 2: Windows PowerShell (If execution policy blocks npm)

If you get "running scripts is disabled" error:

#### Option A: Change Execution Policy (Recommended)
```powershell
# Run PowerShell as Administrator
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned

# Then run npm install
npm install
```

#### Option B: Use Node Directly
```powershell
node "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" install
```

### Method 3: Using Yarn (Alternative)

```bash
# Install Yarn globally
npm install -g yarn

# Install dependencies
yarn install
```

### Method 4: Using pnpm (Alternative)

```bash
# Install pnpm globally
npm install -g pnpm

# Install dependencies
pnpm install
```

## Post-Installation Verification

### 1. Check Installed Packages

```bash
npm list --depth=0
```

You should see all packages from package.json listed.

### 2. Verify Next.js Installation

```bash
npx next --version
```

Should show Next.js 14.x.x

### 3. Check for Vulnerabilities

```bash
npm audit
```

Fix any high-severity issues:
```bash
npm audit fix
```

## Common Installation Issues

### Issue 1: Network Timeout

**Error**: `npm ERR! network timeout`

**Solution**:
```bash
# Increase timeout
npm install --timeout=60000

# Or use a different registry
npm install --registry=https://registry.npmjs.org/
```

### Issue 2: Permission Errors (Linux/macOS)

**Error**: `EACCES: permission denied`

**Solution**:
```bash
# Don't use sudo! Instead, fix npm permissions:
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc

# Then retry
npm install
```

### Issue 3: Disk Space

**Error**: `ENOSPC: no space left on device`

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Free up space and retry
npm install
```

### Issue 4: Corrupted node_modules

**Error**: Various errors about missing modules

**Solution**:
```bash
# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue 5: Proxy Issues

**Error**: `proxy` or `ETIMEDOUT` errors

**Solution**:
```bash
# If behind a corporate proxy
npm config set proxy http://proxy.company.com:8080
npm config set https-proxy http://proxy.company.com:8080

# Or disable proxy
npm config delete proxy
npm config delete https-proxy
```

## Environment Setup

### 1. Create Environment File

```bash
# Copy example file
cp .env.local.example .env.local
```

### 2. Edit .env.local

Open `.env.local` in a text editor and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_APP_NAME=PrintShop Pro
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Get Supabase Credentials

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings > API
4. Copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - anon public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Database Setup

### 1. Set Up Supabase Database

1. Open Supabase dashboard
2. Go to SQL Editor
3. Click "New Query"
4. Copy contents of `supabase/schema.sql`
5. Paste and run

### 2. Verify Database Setup

Check that these tables exist:
- customers
- designs
- print_jobs
- transactions
- payments

## PWA Assets Setup

### Option 1: Use Placeholder Icons

Create simple colored squares in an image editor and save as:
- `public/icon-72x72.png`
- `public/icon-96x96.png`
- `public/icon-128x128.png`
- `public/icon-144x144.png`
- `public/icon-152x152.png`
- `public/icon-192x192.png`
- `public/icon-384x384.png`
- `public/icon-512x512.png`
- `public/favicon.ico`

### Option 2: Generate from Logo

Use online tools:
1. [RealFaviconGenerator](https://realfavicongenerator.net/)
2. Upload your logo
3. Download generated icons
4. Extract to `public/` folder

### Option 3: Use PWA Asset Generator

```bash
npx pwa-asset-generator logo.svg public/icons
```

## First Run

### 1. Start Development Server

```bash
npm run dev
```

### 2. Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000)

### 3. Seed Sample Data

1. Go to [http://localhost:3000/admin](http://localhost:3000/admin)
2. Click "Seed Data"
3. Wait for success message

### 4. Explore the App

- Dashboard: Overview
- Jobs: Print job management
- Designs: Portfolio
- Customers: Customer database
- Transactions: Payment tracking
- Reports: Analytics
- Admin: System management

## Production Build

### Test Production Build Locally

```bash
# Build the app
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000)

### Build Output

You should see:
```
✓ Compiled successfully
✓ Linting and checking validity of types
✓ Collecting page data
✓ Generating static pages
✓ Finalizing page optimization
```

## Troubleshooting Installation

### Check Node Version

```bash
node --version
```

Must be 18.0.0 or higher. If not:
```bash
# Update Node.js
# Windows: Download from nodejs.org
# macOS: brew upgrade node
# Linux: Use nvm or update via package manager
```

### Clear All Caches

```bash
# Clear npm cache
npm cache clean --force

# Clear Next.js cache
rm -rf .next

# Reinstall
npm install
```

### Verify Package Integrity

```bash
# Check for corrupted packages
npm install --package-lock-only

# Verify integrity
npm audit
```

### Check for Port Conflicts

If port 3000 is in use:

```bash
# Use different port
PORT=3001 npm run dev
```

Or kill process using port 3000:

**Windows**:
```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**macOS/Linux**:
```bash
lsof -ti:3000 | xargs kill -9
```

## Next Steps

After successful installation:

1. ✅ Read [QUICKSTART.md](QUICKSTART.md) for quick setup
2. ✅ Review [FEATURES.md](FEATURES.md) for feature details
3. ✅ Check [README.md](README.md) for full documentation
4. ✅ See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment options

## Getting Help

### Documentation
- README.md - Main documentation
- QUICKSTART.md - Quick start guide
- FEATURES.md - Feature documentation
- DEPLOYMENT.md - Deployment guide

### Common Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

### Support
- Check browser console for errors
- Review terminal output for warnings
- Verify all environment variables are set
- Ensure Supabase project is active

## Installation Checklist

- [ ] Node.js 18+ installed
- [ ] Project dependencies installed (`npm install`)
- [ ] Environment file created (`.env.local`)
- [ ] Supabase project created
- [ ] Database schema applied
- [ ] Supabase credentials added to `.env.local`
- [ ] PWA icons created/added
- [ ] Development server starts successfully
- [ ] App opens in browser
- [ ] Sample data seeded
- [ ] All pages accessible

## Success!

If you've completed all steps, you should have:
- ✅ All dependencies installed
- ✅ Environment configured
- ✅ Database set up
- ✅ App running locally
- ✅ Sample data loaded

You're ready to start using PrintShop Pro! 🎉

