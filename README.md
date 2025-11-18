# 🖨️ SamkingGraphics Print Pro - Offline-First Print Management System

A comprehensive, offline-first Progressive Web App (PWA) for managing printing press and graphic design operations. Built with Next.js 14, TypeScript, Tailwind CSS, and Supabase.

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)](https://tailwindcss.com/)
[![PWA](https://img.shields.io/badge/PWA-Enabled-5A0FC8)](https://web.dev/progressive-web-apps/)

## 🚀 Features

### Core Functionality
- **📱 Offline-First Architecture** - Works seamlessly without internet connection
- **🔄 Automatic Sync** - Syncs data automatically when connection is restored
- **💼 Print Job Management** - Track jobs from submission to completion with status updates
- **🎨 Design Portfolio** - Upload and showcase design work with full-screen viewer
- **👥 Customer Management** - Maintain customer database with contact info and history
- **💰 Transaction Tracking** - Monitor payments, invoices, and balances
- **📊 Real-time Dashboard** - Get insights into business performance
- **📈 Reports & Analytics** - Track revenue, job status, and customer analytics
- **📱 Mobile-First Design** - Fully responsive with hamburger menu navigation
- **🎨 Beautiful UI** - Animated backgrounds, glass-morphism effects, and smooth transitions

### Technical Features
- **Progressive Web App (PWA)** - Installable on desktop and mobile devices
- **IndexedDB Storage** - Local database for offline data persistence
- **Service Workers** - Advanced caching strategies for offline functionality
- **Background Sync** - Queue operations when offline, sync when online
- **Responsive Design** - Mobile-first design that works on all screen sizes
- **TypeScript** - Full type safety throughout the application
- **Tailwind CSS** - Modern, utility-first styling with custom animations
- **Image Upload** - Device camera/gallery integration with base64 storage
- **Real-time Updates** - Live queries with Dexie.js React hooks
- **Network Detection** - Automatic online/offline status detection

## 📋 Prerequisites

- Node.js 18+ and npm 9+
- A Supabase account (free tier works)
- Modern web browser with PWA support

## 🛠️ Installation & Setup

### 1. Clone and Install Dependencies

```bash
cd APP_BUILD
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the database to be provisioned
3. Go to the SQL Editor in your Supabase dashboard
4. Copy the contents of `supabase/schema.sql` and run it
5. Go to Settings > API to get your project URL and anon key

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_APP_NAME=SamkingGraphics Print Pro
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Generate PWA Icons

You'll need to create icon files for the PWA. Place these in the `public` folder:
- `icon-72x72.png`
- `icon-96x96.png`
- `icon-128x128.png`
- `icon-144x144.png`
- `icon-152x152.png`
- `icon-192x192.png`
- `icon-384x384.png`
- `icon-512x512.png`
- `favicon.ico`

You can use a tool like [PWA Asset Generator](https://github.com/elegantapp/pwa-asset-generator) or create them manually.

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
APP_BUILD/
├── app/                      # Next.js app directory
│   ├── customers/           # Customer management pages
│   ├── designs/             # Design portfolio pages
│   ├── jobs/                # Print job pages
│   ├── transactions/        # Transaction pages
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   ├── providers.tsx        # App providers
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── layout/             # Layout components
│   └── ui/                 # UI components
├── lib/                     # Utility libraries
│   ├── db/                 # IndexedDB schema
│   ├── store/              # State management
│   ├── supabase/           # Supabase client
│   ├── sync/               # Sync service
│   └── utils.ts            # Utility functions
├── public/                  # Static assets
│   └── manifest.json       # PWA manifest
├── supabase/               # Supabase configuration
│   └── schema.sql          # Database schema
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
└── package.json            # Dependencies
```

## 📱 Using the Application

### Creating Your First Customer

1. Navigate to the Customers page
2. Click "Add Customer"
3. Fill in the customer details
4. Click "Add Customer" to save

### Creating a Print Job

1. Navigate to the Jobs page
2. Click "New Job"
3. Select a customer
4. Fill in job details (type, quantity, cost, etc.)
5. Click "Create Job"
6. A transaction will be automatically created

### Managing Transactions

1. Navigate to the Transactions page
2. View all invoices and payment status
3. Track pending balances and paid amounts

### Offline Usage

1. The app works completely offline after the first visit
2. All data is stored locally in IndexedDB
3. Changes are queued for sync when offline
4. When connection is restored, data syncs automatically
5. Check the sync status in the header (online/offline indicator)

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables in Vercel dashboard
5. Deploy!

```bash
# Or use Vercel CLI
npm install -g vercel
vercel
```

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import your repository
4. Build command: `npm run build`
5. Publish directory: `.next`
6. Add environment variables
7. Deploy!

### Build for Production

```bash
npm run build
npm start
```

## 🖥️ Optional Desktop Wrapper

### Using Electron

Create a simple Electron wrapper for a native desktop experience:

```bash
npm install --save-dev electron electron-builder
```

Create `electron/main.js`:

```javascript
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  win.loadURL('http://localhost:3000'); // or your production URL
}

app.whenReady().then(createWindow);
```

### Using Tauri (Rust-based, smaller bundle)

```bash
npm install --save-dev @tauri-apps/cli
npx tauri init
npx tauri dev
```

## 🔧 Configuration

### Customizing Sync Interval

Edit `lib/sync/sync-service.ts`:

```typescript
// Change sync interval (default: 30 seconds)
this.syncInterval = setInterval(() => {
  if (navigator.onLine && !this.isSyncing) {
    this.syncAll();
  }
}, 30000); // Change this value
```

### Customizing Cache Strategy

Edit `next.config.js` to modify PWA caching strategies.

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

## 📊 Database Backup

Regular backups are crucial. Supabase provides automatic backups, but you can also:

1. Use Supabase dashboard to download backups
2. Set up automated backups using Supabase CLI
3. Export data periodically

## 🔒 Security Considerations

1. **Row Level Security (RLS)** - Enabled on all tables
2. **Environment Variables** - Never commit `.env.local`
3. **API Keys** - Use Supabase anon key (safe for client-side)
4. **Authentication** - Implement Supabase Auth for production
5. **HTTPS** - Always use HTTPS in production

## 🐛 Troubleshooting

### Service Worker Not Registering

- Check browser console for errors
- Ensure you're using HTTPS (or localhost)
- Clear browser cache and reload

### Sync Not Working

- Check network tab for failed requests
- Verify Supabase credentials
- Check sync queue in IndexedDB

### PWA Not Installing

- Ensure manifest.json is valid
- Check all required icons exist
- Verify HTTPS is enabled

## 📝 License

MIT License - feel free to use this for your business!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ for printing press and graphic design businesses

