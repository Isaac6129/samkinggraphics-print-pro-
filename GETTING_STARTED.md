# Getting Started with PrintShop Pro

Welcome to PrintShop Pro! This guide will help you get started quickly.

## What is PrintShop Pro?

PrintShop Pro is an offline-first Progressive Web App designed for printing press and graphic design businesses. It helps you:

- 📋 Manage print jobs from start to finish
- 👥 Track customers and their orders
- 💰 Handle invoicing and payments
- 🎨 Showcase your design portfolio
- 📊 Monitor business performance
- ⚡ Work offline without interruption

## Quick Navigation

### For First-Time Users
1. [Installation](#installation) - Set up the app
2. [Initial Setup](#initial-setup) - Configure your environment
3. [First Steps](#first-steps) - Start using the app

### For Developers
1. [Technical Setup](#technical-setup) - Development environment
2. [Architecture](#architecture) - How it works
3. [Customization](#customization) - Make it yours

### For Business Owners
1. [Business Setup](#business-setup) - Configure for your business
2. [Daily Workflow](#daily-workflow) - How to use it daily
3. [Best Practices](#best-practices) - Get the most out of it

## Installation

### Prerequisites

You need:
- A computer (Windows, Mac, or Linux)
- Node.js 18 or higher ([Download here](https://nodejs.org/))
- Internet connection (for initial setup)
- A Supabase account ([Sign up free](https://supabase.com))

### Quick Install

```bash
# 1. Navigate to project folder
cd APP_BUILD

# 2. Install dependencies
npm install

# 3. Copy environment file
cp .env.local.example .env.local

# 4. Edit .env.local with your Supabase credentials
# (See Initial Setup below)

# 5. Start the app
npm run dev

# 6. Open http://localhost:3000
```

**Detailed instructions**: See [INSTALLATION.md](INSTALLATION.md)

## Initial Setup

### Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign in with GitHub
4. Click "New Project"
5. Enter:
   - Name: PrintShop Pro
   - Database Password: (create a strong password)
   - Region: (choose closest to you)
6. Click "Create new project"
7. Wait 2-3 minutes

### Step 2: Set Up Database

1. In Supabase dashboard, click "SQL Editor"
2. Click "New Query"
3. Open `supabase/schema.sql` from your project
4. Copy all contents
5. Paste into Supabase SQL Editor
6. Click "Run"
7. Wait for "Success" message

### Step 3: Get API Credentials

1. In Supabase, click "Settings" (gear icon)
2. Click "API"
3. Copy these values:
   - **Project URL**
   - **anon public** key

### Step 4: Configure Environment

1. Open `.env.local` in a text editor
2. Add your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_APP_NAME=PrintShop Pro
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

3. Save the file

### Step 5: Add PWA Icons

Create or download icons and place in `public/` folder:
- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-384x384.png
- icon-512x512.png
- favicon.ico

**Quick option**: Use [RealFaviconGenerator](https://realfavicongenerator.net/)

## First Steps

### 1. Start the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 2. Load Sample Data

1. Go to Admin page (click "Admin" in navigation)
2. Click "Seed Data" button
3. Wait for success message
4. You now have sample customers, jobs, and transactions!

### 3. Explore the Interface

#### Dashboard
- Overview of your business
- Quick statistics
- Recent activity
- Quick action buttons

#### Jobs
- View all print jobs
- Create new jobs
- Track job status
- Update job details

#### Designs
- Browse design portfolio
- Filter by category
- Search designs
- View featured work

#### Customers
- View customer list
- Add new customers
- Search customers
- View customer details

#### Transactions
- View all transactions
- Track payments
- Monitor balances
- Generate invoices

#### Reports
- Business analytics
- Revenue tracking
- Job statistics
- Performance metrics

#### Admin
- Manage data
- Export/import
- System settings
- Database tools

### 4. Create Your First Job

1. Click "Jobs" in navigation
2. Click "Create New Job"
3. Select a customer
4. Fill in job details:
   - Title (e.g., "Business Cards")
   - Description
   - Job type
   - Quantity
   - Paper type and size
   - Color mode
   - Finish type
5. Set priority and due date
6. Enter estimated cost
7. Click "Create Job"

Success! Your first job is created.

### 5. Record a Payment

1. Go to "Transactions"
2. Find the transaction for your job
3. Click on it (or create payment flow)
4. Enter payment amount
5. Select payment method
6. Save

The system automatically:
- Calculates balance
- Updates payment status
- Generates receipt if fully paid

### 6. Test Offline Mode

1. Open browser DevTools (F12)
2. Go to Network tab
3. Select "Offline" from dropdown
4. Try creating a customer or job
5. It works! Data is saved locally
6. Go back online
7. Watch data sync automatically

## Technical Setup

### Development Environment

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run tests
npm test

# Lint code
npm run lint
```

### Project Structure

```
APP_BUILD/
├── app/              # Next.js pages
├── components/       # React components
├── lib/             # Core libraries
│   ├── db/          # Database layer
│   ├── sync/        # Sync service
│   └── supabase/    # Backend
├── public/          # Static files
└── supabase/        # Database schema
```

### Key Technologies

- **Next.js 14**: React framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Dexie**: IndexedDB wrapper
- **Supabase**: Backend
- **Zustand**: State management
- **next-pwa**: PWA functionality

## Architecture

### Offline-First Design

```
User Action
    ↓
Local Database (IndexedDB)
    ↓
Sync Queue (if offline)
    ↓
Background Sync (when online)
    ↓
Cloud Database (Supabase)
```

### Data Flow

1. User creates/updates data
2. Saved to IndexedDB immediately
3. Added to sync queue
4. Synced to Supabase when online
5. Conflicts resolved automatically

### Caching Strategy

- **App Shell**: Cache first
- **Images**: Cache first
- **API Calls**: Network first
- **Static Assets**: Cache first

## Customization

### Change App Name

Edit `.env.local`:
```env
NEXT_PUBLIC_APP_NAME=Your Business Name
```

### Change Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    50: '#your-color',
    // ... more shades
  }
}
```

### Add Your Logo

Replace icons in `public/` folder with your logo.

### Customize Dashboard

Edit `app/page.tsx` to change dashboard layout and content.

## Business Setup

### 1. Add Your Customers

1. Go to Customers page
2. Click "Add Customer"
3. Enter customer details
4. Save

Repeat for all your customers.

### 2. Add Your Designs

1. Go to Designs page
2. Add your portfolio items
3. Categorize them
4. Mark featured designs

### 3. Configure Settings

1. Go to Admin page
2. Set your preferences
3. Configure business details

### 4. Start Taking Orders

You're ready to manage real print jobs!

## Daily Workflow

### Morning Routine

1. Open the app
2. Check pending jobs
3. Review due dates
4. Plan the day

### During the Day

1. Create jobs as orders come in
2. Update job statuses
3. Record payments
4. Communicate with customers

### Evening Routine

1. Update all job statuses
2. Record day's payments
3. Review reports
4. Sync data
5. Export backup

## Best Practices

### Data Management

- ✅ Sync regularly
- ✅ Export backups weekly
- ✅ Keep customer info updated
- ✅ Archive old jobs monthly

### Job Management

- ✅ Set realistic due dates
- ✅ Update statuses promptly
- ✅ Add detailed notes
- ✅ Track actual costs

### Payment Tracking

- ✅ Record payments immediately
- ✅ Issue receipts
- ✅ Follow up on pending payments
- ✅ Reconcile daily

### Customer Service

- ✅ Respond quickly
- ✅ Keep customers informed
- ✅ Deliver on time
- ✅ Maintain quality

## Tips & Tricks

### Keyboard Shortcuts

- `Ctrl/Cmd + K`: Quick search (future feature)
- `F5`: Refresh and sync
- `Ctrl/Cmd + P`: Print (browser)

### Quick Actions

- Use dashboard quick action buttons
- Bookmark frequently used pages
- Install as PWA for faster access

### Offline Work

- App works fully offline
- Changes sync automatically
- Check sync status in header
- Manual sync available

### Performance

- Clear old data periodically
- Optimize images
- Use search and filters
- Archive completed jobs

## Troubleshooting

### App Won't Start

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

### Data Not Syncing

1. Check internet connection
2. Verify Supabase credentials
3. Check browser console for errors
4. Try manual sync

### PWA Won't Install

1. Ensure all icons exist
2. Use HTTPS (or localhost)
3. Check manifest.json
4. Try different browser

### Slow Performance

1. Clear browser cache
2. Archive old data
3. Check internet speed
4. Update browser

## Getting Help

### Documentation

- [README.md](README.md) - Full documentation
- [QUICKSTART.md](QUICKSTART.md) - Quick setup
- [FEATURES.md](FEATURES.md) - Feature details
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment guide
- [INSTALLATION.md](INSTALLATION.md) - Installation help

### Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind Docs](https://tailwindcss.com/docs)

### Support

- Check browser console
- Review error messages
- Verify configuration
- Contact support

## What's Next?

### Learn More

- Explore all features
- Read feature documentation
- Watch tutorials (coming soon)
- Join community (coming soon)

### Deploy to Production

When ready, deploy your app:
- See [DEPLOYMENT.md](DEPLOYMENT.md)
- Choose hosting platform
- Configure domain
- Go live!

### Customize Further

- Add your branding
- Customize workflows
- Add custom features
- Integrate with other tools

## Success Checklist

- [ ] App installed and running
- [ ] Supabase configured
- [ ] Sample data loaded
- [ ] All pages accessible
- [ ] Offline mode tested
- [ ] First job created
- [ ] First payment recorded
- [ ] PWA installed
- [ ] Team trained
- [ ] Ready for production

## Congratulations! 🎉

You're now ready to use PrintShop Pro to manage your printing business!

Remember:
- ✅ Work offline anytime
- ✅ Data syncs automatically
- ✅ Everything is backed up
- ✅ Business insights available
- ✅ Scales with your growth

Happy printing! 🖨️

