# Verdantia Farms website

A React (Vite) site. Customers see the vegetables, choose quantities, fill in a short form, and see a confirmation. Each order is emailed to you. There are no accounts and no payments.

## Before you publish

1. **Get an email key.** Go to https://web3forms.com, enter the email address that should receive orders, and copy the access key they send you. It's free and needs no server.
2. **Edit `src/config.js`.** Set the phone number, email, contact hours, currency and the key. `npm run build` warns until these are set.
3. **Edit `src/products.js`.** Set the names, prices, units and availability (`available`, `limited` or `out`).
4. **Replace the photos** in `public/photos` with your own, keeping the same file names. The current ones are public-domain stock photos (see `CREDITS.txt`).

## Commands

    npm install
    npm run dev       # preview while editing
    npm run build     # creates the dist folder

Upload the contents of `dist` to any static host (Netlify, Cloudflare Pages, GitHub Pages or ordinary web hosting). `.work` holds scratch files from setup and can be deleted.
