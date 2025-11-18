# ✅ Supabase Setup Checklist

Follow this checklist step by step. Check off each item as you complete it.

---

## 📋 CHECKLIST

### Part 1: Create Supabase Account & Project

- [ ] **1.1** Opened https://supabase.com in browser
- [ ] **1.2** Clicked "Start your project" or "Sign in"
- [ ] **1.3** Signed in with GitHub (or email)
- [ ] **1.4** Clicked "+ New Project" button
- [ ] **1.5** Entered project name: `PrintShop Pro`
- [ ] **1.6** Created a strong database password
- [ ] **1.7** **SAVED THE PASSWORD** (wrote it down!)
- [ ] **1.8** Selected closest region
- [ ] **1.9** Selected "Free" pricing plan
- [ ] **1.10** Clicked "Create new project"
- [ ] **1.11** Waited 2-3 minutes for project to be ready

---

### Part 2: Run Database Schema

- [ ] **2.1** Clicked "SQL Editor" in left sidebar (</> icon)
- [ ] **2.2** Clicked "+ New query" button
- [ ] **2.3** Opened `supabase/schema.sql` file in code editor
- [ ] **2.4** Selected all content (Ctrl+A)
- [ ] **2.5** Copied all content (Ctrl+C)
- [ ] **2.6** Pasted into Supabase SQL Editor (Ctrl+V)
- [ ] **2.7** Clicked "Run" button (bottom right)
- [ ] **2.8** Saw "Success. No rows returned" message

---

### Part 3: Verify Tables

- [ ] **3.1** Clicked "Table Editor" in left sidebar
- [ ] **3.2** Saw `customers` table
- [ ] **3.3** Saw `designs` table
- [ ] **3.4** Saw `print_jobs` table
- [ ] **3.5** Saw `transactions` table
- [ ] **3.6** Saw `payments` table
- [ ] **3.7** Clicked on a table and saw sample data

---

### Part 4: Get API Credentials

- [ ] **4.1** Clicked gear icon (⚙️) in left sidebar
- [ ] **4.2** Clicked "API" in settings menu
- [ ] **4.3** Found "Project URL" section
- [ ] **4.4** Copied Project URL (looks like: https://xxxxx.supabase.co)
- [ ] **4.5** Found "Project API keys" section
- [ ] **4.6** Copied "anon public" key (long string starting with eyJ...)
- [ ] **4.7** Saved both values somewhere safe

---

### Part 5: Configure Your App

- [ ] **5.1** Opened `.env.local` file in code editor
- [ ] **5.2** Replaced `PASTE_YOUR_PROJECT_URL_HERE` with actual Project URL
- [ ] **5.3** Replaced `PASTE_YOUR_ANON_KEY_HERE` with actual anon key
- [ ] **5.4** Saved the `.env.local` file
- [ ] **5.5** Verified no extra spaces or quotes around the values

---

### Part 6: Restart App & Test

- [ ] **6.1** Stopped the dev server (Ctrl+C in terminal)
- [ ] **6.2** Started dev server again: `npm run dev`
- [ ] **6.3** Opened http://localhost:3000
- [ ] **6.4** Went to http://localhost:3000/admin
- [ ] **6.5** Clicked "Seed Data" button
- [ ] **6.6** Saw success message
- [ ] **6.7** Went to http://localhost:3000/customers
- [ ] **6.8** Saw sample customers loaded
- [ ] **6.9** Checked browser console (F12) - no errors

---

## 🎉 SUCCESS CRITERIA

You're done when:
- ✅ All 5 tables exist in Supabase
- ✅ Sample data is visible in Supabase Table Editor
- ✅ `.env.local` has your real credentials
- ✅ App connects to Supabase without errors
- ✅ You can see data in the app

---

## 🆘 TROUBLESHOOTING

### Problem: SQL query fails

**Solution:**
1. Make sure you copied the ENTIRE schema.sql file
2. Try running it in smaller chunks
3. Check for any error messages in Supabase

### Problem: Tables don't appear

**Solution:**
1. Refresh the Table Editor page
2. Check SQL Editor for error messages
3. Make sure the query said "Success"

### Problem: App can't connect to Supabase

**Solution:**
1. Check `.env.local` has correct values
2. Make sure there are no extra spaces
3. Make sure there are no quotes around the values
4. Restart the dev server
5. Check browser console for errors

### Problem: "anon key" not working

**Solution:**
1. Make sure you copied the "anon public" key, not the "service_role" key
2. The key should start with `eyJ`
3. It should be very long (hundreds of characters)

---

## 📞 NEED HELP?

If you're stuck:
1. Check the browser console (F12) for error messages
2. Check the terminal for error messages
3. Verify all credentials are correct
4. Make sure Supabase project is active (not paused)
5. Try refreshing the Supabase dashboard

---

## ✨ WHAT'S NEXT?

Once everything is working:
1. Explore the app features
2. Create your own customers and jobs
3. Test offline functionality
4. Customize the app for your business
5. Deploy to production (see DEPLOYMENT.md)

---

**Good luck! You've got this! 🚀**

