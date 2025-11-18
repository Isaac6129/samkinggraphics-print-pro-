# Supabase Setup Guide - Step by Step

## Step 1: Create Supabase Account

1. **Open Supabase Website**
   - Go to: https://supabase.com
   - Click the green **"Start your project"** button

2. **Sign Up / Sign In**
   - Click **"Sign in with GitHub"** (recommended)
   - Or use email if you prefer
   - Authorize Supabase to access your GitHub account

## Step 2: Create New Project

1. **Click "New Project"**
   - You'll see a button that says **"+ New Project"**
   - Click it

2. **Fill in Project Details**
   ```
   Name: PrintShop Pro
   Database Password: [Create a STRONG password - SAVE THIS!]
   Region: [Choose closest to your location]
   Pricing Plan: Free
   ```

3. **Important: Save Your Password!**
   - Copy your database password to a safe place
   - You'll need it later
   - You cannot recover it if you lose it

4. **Click "Create new project"**
   - Wait 2-3 minutes for setup
   - You'll see a progress indicator

## Step 3: Run Database Schema

Once your project is ready:

1. **Open SQL Editor**
   - Look in the left sidebar
   - Click the **"SQL Editor"** icon (looks like `</>`)

2. **Create New Query**
   - Click **"+ New query"** button (top right)
   - You'll see an empty SQL editor

3. **Copy the Schema**
   - I'll provide the SQL schema in the next step
   - Copy ALL of it

4. **Paste and Run**
   - Paste the SQL into the editor
   - Click **"Run"** button (bottom right)
   - Wait for "Success" message

## Step 4: Get API Credentials

1. **Open Settings**
   - Click the **gear icon** (⚙️) in the left sidebar
   - Or click **"Project Settings"**

2. **Go to API Section**
   - Click **"API"** in the settings menu

3. **Copy Two Values**

   **a) Project URL**
   - Look for "Project URL" section
   - Copy the URL (looks like: `https://xxxxx.supabase.co`)
   
   **b) API Key**
   - Look for "Project API keys" section
   - Find the **"anon" "public"** key
   - Click the copy icon
   - This is a long string starting with `eyJ...`

## Step 5: Configure Your App

1. **Open .env.local file**
   - In your project folder
   - If it doesn't exist, copy `.env.local.example` to `.env.local`

2. **Add Your Credentials**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   NEXT_PUBLIC_APP_NAME=PrintShop Pro
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

3. **Save the file**

## Step 6: Restart Your App

1. **Stop the server** (Ctrl+C in terminal)
2. **Start it again**: `npm run dev`
3. **Open**: http://localhost:3000

## Step 7: Test the Connection

1. Go to **http://localhost:3000/admin**
2. Click **"Seed Data"** button
3. If successful, you'll see sample data loaded!

## Verification Checklist

- [ ] Supabase account created
- [ ] New project created
- [ ] Database password saved
- [ ] SQL schema executed successfully
- [ ] All 5 tables visible in Table Editor
- [ ] Project URL copied
- [ ] API key copied
- [ ] .env.local file updated
- [ ] App restarted
- [ ] Connection tested

## Need Help?

If you get stuck, check:
- Browser console (F12)
- Terminal output
- Supabase project logs (Settings → Logs)

