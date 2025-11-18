# PWA Icons Setup

## Quick Fix - Create Icons

The app needs these icon files in the `public/` folder:

- `icon-192x192.png` - 192x192 pixels
- `icon-512x512.png` - 512x512 pixels  
- `favicon.ico` - 32x32 pixels

## Option 1: Use Online Tool (Easiest)

1. Go to https://realfavicongenerator.net/
2. Upload your logo or use the `icon.svg` file in this folder
3. Download the generated icons
4. Copy them to the `public/` folder

## Option 2: Use Figma/Photoshop

1. Create a 512x512px image with your logo
2. Export as PNG at 512x512 (save as `icon-512x512.png`)
3. Resize to 192x192 and export (save as `icon-192x192.png`)
4. Resize to 32x32 and export as ICO (save as `favicon.ico`)

## Option 3: Use the SVG (Temporary)

For now, I've created a simple `icon.svg` file. You can:
1. Open it in a browser
2. Take a screenshot
3. Resize and save as PNG files

## Temporary Workaround

The app will work fine without these icons. The warnings are cosmetic.
You can add proper icons later when you have your company logo ready.

## What Each Icon Does

- **favicon.ico** - Shows in browser tab
- **icon-192x192.png** - Used when installing PWA on mobile
- **icon-512x512.png** - Used for splash screen and app icon

