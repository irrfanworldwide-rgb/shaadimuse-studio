# ShaadiMuse Studio

Next.js App Router and React invitation studio. Six occasion-specific pages, a filterable collection and a live wording preview. Client-entered wording stays in the browser and resets on reload. Paid orders can use the configured UPI gateway.

## Run in VS Code

Install Node.js 22.13 or newer. Extract the GitHub ZIP and open the folder containing package.json in VS Code. In Terminal run:

```sh
npm install
npm run dev
```

Open http://localhost:3000. Stop with Ctrl+C. For production:

```sh
npm run build
npm start
```

Set NEXT_PUBLIC_SITE_URL to your final HTTPS domain before building for production to enable canonical URLs and populate the sitemap. The preview uses six lightweight vector illustrations created for the storefront.

The studio includes /collection, /studio, /guide, /help, /contact, /delivery, /privacy, /terms and /refunds. The editor saves a design-specific draft when requested using browser local storage. The contact page links to the studio Pinterest profile. Review policy text and add verified merchant contact details before checkout goes live.

## Complete order and delivery edition

Use Node 22.13+ (Node 24 LTS recommended), npm ci, npm run dev. Production: npm run build, npm start. This edition supersedes the earlier preview-only notes. The gateway software is a separate service maintained at https://github.com/mynkdev-21/upi-gateway . Configure its HTTPS Laravel/MySQL installation with the upstream production installer, scheduler, queue and merchant payment accounts. Use the merchant dashboard for transaction review. A plain UPI account needs manual payment review; supported provider verification can automate it.

Deploy this Next.js application on a Node server with a persistent private disk. SQLite stores orders in ORDER_DATA_DIR. Back up this directory. Use one application instance sharing this persistent data store; ephemeral serverless storage is unsuitable. Keep private/art available to the Node process. Node SQLite requires Node 22.13 or later.

1. Copy .env.example to .env.local. Set NEXT_PUBLIC_SITE_URL to the public HTTPS storefront origin with no trailing slash. Set UPI_GATEWAY_URL to your hosted gateway origin.
2. In the gateway merchant dashboard allow the storefront hostname for redirect. Set the webhook URL to https://YOUR-STOREFRONT/api/payment-webhook. Copy the corresponding credentials into UPI_API_KEY, UPI_API_SECRET and UPI_WEBHOOK_SECRET on the server.
3. Set UPI_MODE=sandbox for gateway tests. Rebuild and restart. Test checkout on the HTTPS storefront, return in the same browser and open My orders. Sandbox downloads include a test marking.
4. After merchant activation and verifying a sandbox order, switch to live credentials and UPI_MODE=live, rebuild and restart. Run one actual merchant-authorised transaction and verify settlement and both downloads. Never commit secrets.
5. Buyers can reopen My orders in the original browser for 90 days. Changing devices or clearing cookies requires studio assistance. Refund requests are reviewed by the merchant through the support contact. Confirm the public contact details and policy wording before launch.

An order stores the purchased design and wording. The receipt checks the gateway from the server, comparing both references, amount, currency, mode and paid state. A redirect, screenshot or UTR alone does not unlock a file. The webhook triggers the same status check. Delivery is on the order page; no email service is required.
