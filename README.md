# Print X Packaging

Public packaging catalog, Shopping Bag design studio, and staff dashboard. Requires Node.js 22.13 or newer. There are no npm dependencies.

```sh
ADMIN_EMAIL=owner@example.com ADMIN_PASSWORD='your unique password of at least 12 characters' npm start
```

Supply production credentials through your hosting environment. The bootstrap creates the admin on first run. Open `http://localhost:3000/admin` to sign in, `/` for the catalog, and `/studio` for the Shopping Bag designer.

Set `DATA_DIR` to a writable, persistent directory outside the deployed files. Back up the SQLite database using a SQLite-aware backup. Use a single app instance and set `SECURE_COOKIES=true` behind HTTPS. If the reverse proxy rewrites Host, include the public URL in the comma-separated `APP_ORIGINS` value. Set `INTEGRATION_ENCRYPTION_KEY` to 32 random bytes encoded as base64 before storing gateway or courier credentials. Protect and retain the key for future access to encrypted settings.

Update product and contact details under Catalog & customization. Add confirmed contact channels before publishing. Pricing policies default to rotated sheets where they fit, the smallest fitting press, prorated rates, one print run per job, one handle charge per bag, a die charge per estimate and a zero autolock surcharge. Edit any of those policies in staff settings.

The studio previews uploaded artwork in the browser. Staff record manual payments and refunds. Gateway and courier configuration stores encrypted credentials and remains unverified until a live integration is implemented.

Use Catalog & customization to create product types and upload past-work posts. Draft photos remain private until publication. Each post can have up to four photos. Browsers optimize photos before upload. Product types beyond Shopping Bag can use editable quantity pricing with a minimum, per-unit rate and setup fee. Keep online pricing disabled for products that need a different calculator until their production formula is available.

Studio orders are saved as pending and unpaid using a server-calculated price. Staff confirm artwork and delivery separately. Image uploads in the Shopping Bag Studio remain local to the customer's browser. Uploaded portfolio photos are stored in the same persistent SQLite database as staff data.

## Hostinger Node.js deployment

Connect the GitHub repository on branch `main`, with the repository root as the app root. Choose Node.js 22.13 or later, npm, build command `npm run build`, and entry file `start.cjs`. Leave the output directory empty when the interface permits it. Hostinger's assigned `PORT` is used automatically. Configure `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `DATA_DIR`, `SECURE_COOKIES=true`, and `APP_ORIGINS=https://printxpackaging.com` in hPanel. Keep the persistent data directory outside the release. On the first successful start, check `/api/health`, `/studio` and `/admin`.

The public catalog lists product types directly. Published photo collections appear in the corresponding product tile and replace the included illustrative photos. The four additional starter product types are editable in Catalog & customization. Scheduled promotion banners appear in the homepage slider.
