# Hotel Sri Rama

Mobile-first digital Andhra menu. Serve this directory with `python3 -m http.server 3000` and open http://localhost:3000. No build step or account is required. For deployment, publish index.html, style.css, both JavaScript files and assets/ together on a static HTTPS host.

## Sample content

The 16 dishes, prices in INR, dietary labels and descriptions in [menu.js](menu.js) are examples. Confirm all details with the restaurant before customer use. The food images are AI-generated illustrations. IDs 0–15 correspond to the four rows of assets/dishes.webp in reading order. Keep IDs stable for saved orders. Change the storage key when replacing the catalog with unrelated items. Category buttons follow the catalog automatically. New IDs above 15 use the general thali image unless an optional seventh field specifies a photo index from 0 to 15. Fonts are bundled under the included OFL licenses.

## Authentication and request flow

The original commit (0e8f0a4) contained only a heading. This implementation is a public static menu.

1. The browser requests [index.html](index.html), [style.css](style.css), local images and fonts, then executes menu.js and [app.js](app.js) in order. All assets come from the same host.
2. app.js reads the browser's localStorage key `sri-rama.menu.v1`. It accepts known dish IDs and quantities from 1 to 99. The render function builds cards and filters them locally. Search terms stay in memory.
3. The click handler updates a Set of favorite IDs and a Map of quantities. The save function serializes them as JSON, for example `{"favorites":[2],"cart":{"0":2}}`. Reloading on the same browser and origin restores them. If storage is blocked, selections still work in memory. Anyone using the same browser profile can see or change the data.
4. updateOrder computes totals from menu.js. The order dialog is for showing staff in person. There is no checkout, order submission or payment API.

There is no login form, auth middleware, session endpoint, password, API key, cookie set by the application, or access or refresh token. The preview host may require its own sign-in. GitHub credentials are separate from the website. Never store secrets in this catalog or localStorage. A future ordering service should validate dish IDs and quantities and compute prices on the server.

## Manual checks

At phone and desktop widths, select a category, search for biryani and turn on Veg only. Only Veg Biryani should remain. Save a favorite and add a dish, reload, and verify both survive. Change quantities in My order and verify the total and badge. Remove the last item and check the empty order.
