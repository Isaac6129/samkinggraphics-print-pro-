# Deployment Guide - PrintShop Pro

This guide provides step-by-step instructions for deploying PrintShop Pro to production.

## Pre-Deployment Checklist

- [ ] Supabase project created and configured
- [ ] Database schema applied (`supabase/schema.sql`)
- [ ] Environment variables configured
- [ ] PWA icons generated and placed in `/public`
- [ ] Application tested locally
- [ ] All features working offline

## Option 1: Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Step 1: Prepare Your Repository

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit"

# Push to GitHub
git remote add origin your-github-repo-url
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

### Step 3: Add Environment Variables

In Vercel dashboard, go to Settings > Environment Variables and add:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_APP_NAME=PrintShop Pro
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

### Step 4: Deploy

Click "Deploy" and wait for the build to complete.

### Step 5: Configure Custom Domain (Optional)

1. Go to Settings > Domains
2. Add your custom domain
3. Follow DNS configuration instructions

## Option 2: Deploy to Netlify

### Step 1: Prepare Your Repository

Same as Vercel - push your code to GitHub.

### Step 2: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com) and sign in
2. Click "New site from Git"
3. Choose your repository
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`

### Step 3: Add Environment Variables

In Netlify dashboard, go to Site settings > Build & deploy > Environment and add the same variables as Vercel.

### Step 4: Deploy

Click "Deploy site" and wait for completion.

## Option 3: Self-Hosted with Docker

### Step 1: Create Dockerfile

Create `Dockerfile` in project root:

```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

### Step 2: Create docker-compose.yml

```yaml
version: '3.8'
services:
  printshop:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_SUPABASE_URL=${NEXT_PUBLIC_SUPABASE_URL}
      - NEXT_PUBLIC_SUPABASE_ANON_KEY=${NEXT_PUBLIC_SUPABASE_ANON_KEY}
      - NEXT_PUBLIC_APP_NAME=PrintShop Pro
      - NEXT_PUBLIC_APP_URL=https://your-domain.com
    restart: unless-stopped
```

### Step 3: Deploy

```bash
docker-compose up -d
```

## Option 4: VPS Deployment (Ubuntu/Debian)

### Step 1: Set Up Server

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2 for process management
sudo npm install -g pm2
```

### Step 2: Clone and Build

```bash
# Clone repository
git clone your-repo-url /var/www/printshop
cd /var/www/printshop

# Install dependencies
npm install

# Create .env.local
nano .env.local
# Add your environment variables

# Build
npm run build
```

### Step 3: Start with PM2

```bash
pm2 start npm --name "printshop" -- start
pm2 save
pm2 startup
```

### Step 4: Configure Nginx

```bash
sudo apt install nginx

# Create Nginx config
sudo nano /etc/nginx/sites-available/printshop
```

Add this configuration:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/printshop /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 5: Set Up SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## Post-Deployment Steps

### 1. Test PWA Installation

1. Visit your deployed site
2. Look for "Install" prompt in browser
3. Install and test offline functionality

### 2. Test Offline Sync

1. Open the app
2. Turn off internet
3. Create a customer or job
4. Turn internet back on
5. Verify data syncs to Supabase

### 3. Monitor Performance

- Use Vercel Analytics or Google Analytics
- Monitor Supabase dashboard for database performance
- Check error logs regularly

### 4. Set Up Monitoring

```bash
# For PM2 deployments
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 7
```

## Updating the Application

### Vercel/Netlify

Simply push to your main branch - automatic deployment!

```bash
git add .
git commit -m "Update feature"
git push origin main
```

### Self-Hosted

```bash
cd /var/www/printshop
git pull
npm install
npm run build
pm2 restart printshop
```

## Backup Strategy

### 1. Database Backups

Supabase provides automatic backups, but also:

```bash
# Manual backup using Supabase CLI
supabase db dump -f backup.sql
```

### 2. Code Backups

- Keep code in Git repository
- Regular commits and pushes
- Tag releases: `git tag -a v1.0.0 -m "Release 1.0.0"`

## Troubleshooting

### Build Fails

- Check Node.js version (must be 18+)
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check for TypeScript errors: `npm run lint`

### PWA Not Working

- Ensure HTTPS is enabled
- Check service worker registration in browser console
- Verify manifest.json is accessible

### Sync Issues

- Verify Supabase credentials
- Check CORS settings in Supabase
- Monitor network requests in browser DevTools

## Performance Optimization

### 1. Enable Compression

In `next.config.js`:

```javascript
module.exports = {
  compress: true,
  // ... other config
}
```

### 2. Optimize Images

- Use WebP format
- Compress images before upload
- Use Next.js Image component

### 3. Database Optimization

- Add indexes for frequently queried fields (already done in schema)
- Monitor slow queries in Supabase dashboard
- Consider connection pooling for high traffic

## Security Hardening

### 1. Environment Variables

- Never commit `.env.local`
- Use different keys for development and production
- Rotate keys periodically

### 2. Supabase Security

- Enable Row Level Security (RLS) - already configured
- Set up proper authentication
- Monitor API usage

### 3. Server Security (VPS)

```bash
# Set up firewall
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable

# Keep system updated
sudo apt update && sudo apt upgrade -y
```

## Scaling Considerations

### Horizontal Scaling

- Use load balancer (Nginx, HAProxy)
- Deploy multiple instances
- Use Redis for session management

### Database Scaling

- Supabase handles this automatically
- Consider read replicas for high traffic
- Implement caching strategy

---

Need help? Check the main README.md or open an issue on GitHub.

