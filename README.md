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
