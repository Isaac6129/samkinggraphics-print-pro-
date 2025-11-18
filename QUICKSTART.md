# Quick Start Guide - PrintShop Pro

Get up and running with PrintShop Pro in 10 minutes!

## Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier is fine)
- A modern web browser

## Step 1: Install Dependencies (2 minutes)

```bash
cd APP_BUILD
npm install
```

If you encounter PowerShell execution policy errors on Windows, use:

```bash
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Or run commands directly with node:

```bash
node "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" install
```

## Step 2: Set Up Supabase (3 minutes)

### Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign in with GitHub
4. Click "New Project"
5. Fill in:
   - **Name**: PrintShop Pro
   - **Database Password**: (create a strong password)
   - **Region**: Choose closest to you
6. Click "Create new project"
7. Wait 2-3 minutes for setup

### Set Up Database

1. In Supabase dashboard, click "SQL Editor"
2. Click "New Query"
3. Open `supabase/schema.sql` from your project
4. Copy all contents
5. Paste into Supabase SQL Editor
6. Click "Run" (bottom right)
7. Wait for "Success" message

### Get API Credentials

1. Click "Settings" (gear icon) in sidebar
2. Click "API"
3. Copy these values:
   - **Project URL** (under "Project URL")
   - **anon public** key (under "Project API keys")

## Step 3: Configure Environment (1 minute)

1. Copy the example environment file:

```bash
cp .env.local.example .env.local
```

2. Edit `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_APP_NAME=PrintShop Pro
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Step 4: Create PWA Icons (2 minutes)

You need icons for the PWA. Quick option - use placeholder images:

Create a simple script to generate placeholders or download icons from:
- [RealFaviconGenerator](https://realfavicongenerator.net/)
- [PWA Asset Generator](https://github.com/elegantapp/pwa-asset-generator)

Or use online tools to create from a logo:
1. Upload your logo to [favicon.io](https://favicon.io/)
2. Download the generated icons
3. Place in `public/` folder

Required files in `public/`:
- `icon-72x72.png`
- `icon-96x96.png`
- `icon-128x128.png`
- `icon-144x144.png`
- `icon-152x152.png`
- `icon-192x192.png`
- `icon-384x384.png`
- `icon-512x512.png`
- `favicon.ico`

**Quick Workaround**: Create a simple colored square in any image editor and save in different sizes.

## Step 5: Start Development Server (1 minute)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 6: Seed Sample Data (1 minute)

1. Navigate to [http://localhost:3000/admin](http://localhost:3000/admin)
2. Click "Seed Data" button
3. Wait for success message
4. Explore the app with sample data!

## What's Next?

### Explore the Features

1. **Dashboard** - Overview of your business
2. **Jobs** - Create and manage print jobs
3. **Designs** - Browse the design portfolio
4. **Customers** - Manage customer database
5. **Transactions** - Track payments and invoices
6. **Reports** - View business analytics
7. **Admin** - Manage system data

### Test Offline Functionality

1. Open the app in your browser
2. Open DevTools (F12)
3. Go to Network tab
4. Select "Offline" from throttling dropdown
5. Try creating a customer or job
6. Go back online
7. Watch data sync automatically!

### Install as PWA

#### On Desktop (Chrome/Edge)

1. Look for install icon in address bar
2. Click "Install PrintShop Pro"
3. App opens in its own window
4. Access from Start Menu/Applications

#### On Mobile

1. Open in Chrome/Safari
2. Tap menu (three dots)
3. Tap "Add to Home Screen"
4. Tap "Add"
5. App appears on home screen

## Common Issues & Solutions

### Issue: npm install fails

**Solution**: Try clearing npm cache:
```bash
npm cache clean --force
npm install
```

### Issue: Service Worker not registering

**Solution**: 
- Ensure you're using HTTPS or localhost
- Clear browser cache (Ctrl+Shift+Delete)
- Hard reload (Ctrl+Shift+R)

### Issue: Supabase connection fails

**Solution**:
- Verify credentials in `.env.local`
- Check Supabase project is active
- Ensure no typos in URL or key
- Check browser console for errors

### Issue: PWA won't install

**Solution**:
- Ensure all icon files exist
- Check manifest.json is valid
- Use HTTPS (or localhost for testing)
- Try different browser

### Issue: Data not syncing

**Solution**:
- Check internet connection
- Verify Supabase credentials
- Check browser console for errors
- Try manual sync from header

## Development Tips

### Hot Reload

Next.js has hot reload enabled by default. Just save your files and see changes instantly!

### Browser DevTools

- **Application Tab**: View IndexedDB, Service Workers, Cache
- **Network Tab**: Monitor API calls and sync
- **Console Tab**: See logs and errors

### Database Inspection

View local data:
1. Open DevTools (F12)
2. Go to Application tab
3. Expand IndexedDB
4. Click PrintShopDB
5. Browse tables

### Testing Offline

1. Use DevTools Network tab "Offline" mode
2. Or disconnect internet
3. Or use Chrome DevTools Application > Service Workers > Offline checkbox

## Next Steps

### Customize the App

1. Edit `tailwind.config.ts` for colors
2. Update `public/manifest.json` for app name
3. Replace placeholder icons with your logo
4. Modify `app/page.tsx` for custom dashboard

### Add Real Data

1. Go to Customers page
2. Click "Add Customer"
3. Fill in real customer info
4. Create actual print jobs
5. Track real transactions

### Deploy to Production

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

Quick deploy to Vercel:
```bash
npm install -g vercel
vercel
```

## Getting Help

### Documentation

- [README.md](README.md) - Full documentation
- [FEATURES.md](FEATURES.md) - Feature details
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment guide

### Support

- Check browser console for errors
- Review Supabase logs
- Open GitHub issue
- Contact support

## Congratulations! 🎉

You now have a fully functional offline-first print management system!

### What You Can Do Now

✅ Create and manage print jobs
✅ Track customers and orders
✅ Monitor transactions and payments
✅ View business reports
✅ Work offline seamlessly
✅ Install as desktop/mobile app

### Recommended Workflow

1. **Morning**: Sync data, review pending jobs
2. **During Day**: Create jobs, update statuses, record payments
3. **Evening**: Review reports, sync data, backup

Enjoy using PrintShop Pro! 🚀

