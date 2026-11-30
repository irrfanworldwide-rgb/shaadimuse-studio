# ShaadiMuse Studio

Next.js App Router and React invitation studio. Six occasion-specific pages, a filterable collection and a live wording preview. Client-entered wording stays in the browser and resets on reload. Payments are deferred.

## Run in VS Code

Install Node.js 22 LTS or newer. Extract the GitHub ZIP and open the folder containing package.json in VS Code. In Terminal run:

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
