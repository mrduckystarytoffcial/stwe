# STENO HOSTS

Clean, responsive hosting storefront and Admin Panel for Cloud Storage (localized PKR), VPS Hosting, Windows RDP, and Cloud PS5, with Paymento crypto checkout.

## Environment Variables
- `PAYMENTO_API_KEY`: Your rotated Paymento API Key
- `PAYMENTO_SECRET_KEY`: Your rotated Paymento Secret Key

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. Import the repository on Vercel (Framework Preset: **Other**).
3. Add `PAYMENTO_API_KEY` and `PAYMENTO_SECRET_KEY` under **Settings -> Environment Variables**.
4. Click **Deploy**.

## Deploy on a VPS (Ubuntu/Debian)
```bash
sudo apt update && sudo apt install -y git nginx certbot python3-certbot-nginx
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
PAYMENTO_API_KEY="YOUR_KEY" PAYMENTO_SECRET_KEY="YOUR_SECRET" pm2 start server.js --name steno-hosts
pm2 save && pm2 startup
```
