# Hotel Sri Rama

Mobile-first digital Andhra menu. Serve this directory with `python3 -m http.server 3000` and open http://localhost:3000. No build step or account is required. For deployment, publish index.html, style.css, both JavaScript files and assets/ together on a static HTTPS host.

## Menu

[menu.js](menu.js) contains 94 dishes with suggested INR prices from ₹99 to ₹319. The sections are Starters (30), Biryanis (21), Meals (20) and Flavoured Rice (23). The vegetarian filter includes 45 dishes. Egg dishes are non-vegetarian.

Keep dish IDs stable across price changes. Each ID matches a local WebP under assets/food/. Images are AI-generated illustrations. Confirm prices and dietary labels with the restaurant before customer use. Fonts are bundled under the included OFL licenses.

## Authentication and request flow

The original commit (0e8f0a4) contained only a heading. This implementation is a public static menu.

1. The browser requests [index.html](index.html), [style.css](style.css), local images and fonts, then executes menu.js and [app.js](app.js) in order. All assets come from the same host.
2. menu.js stores all dish IDs, names, prices, categories and vegetarian flags in localStorage under `sri-rama.catalog.v1`. It refreshes the cache whenever the bundled menu differs. Images load separately. The menu works in memory if storage is unavailable. Then app.js reads the browser's localStorage key `sri-rama.menu.v2`. It accepts known dish IDs and quantities from 1 to 99. The render function builds cards and filters them locally. Search terms stay in memory.
3. The click handler updates a Set of favorite IDs and a Map of quantities. The save function serializes them as JSON, for example `{"favorites":[2],"cart":{"0":2}}`. Reloading on the same browser and origin restores them. If storage is blocked, selections still work in memory. Anyone using the same browser profile can see or change the data.
4. updateOrder computes totals from menu.js. The order dialog is for showing staff in person. There is no checkout, order submission or payment API.

There is no login form, auth middleware, session endpoint, password, API key, cookie set by the application, or access or refresh token. The preview host may require its own sign-in. GitHub credentials are separate from the website. Never store secrets in this catalog or localStorage. A future ordering service should validate dish IDs and quantities and compute prices on the server.

## Manual checks

At phone and desktop widths, select a category, search for biryani and turn on Veg only. Eight vegetarian biryanis should remain. Save a favorite and add a dish, reload, and verify both survive. Change quantities in My order and verify the total and badge. Remove the last item and check the empty order.
