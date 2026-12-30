# Editing the portfolio
Open index.html in your browser. No installation is required.
Edit content.js in a text editor and refresh the browser to preview.
Keep quotes and commas intact. Each project row contains title, sector, summary, technologies, context, contribution and workflow steps separated by |.
Add credentials by copying an image into images/ and adding a row with issuer, title and filename. An optional fourth field sets a separate full-size image.
Remove both the row and the corresponding image files before publishing anything you want to keep private. Check certificate IDs, QR codes, photos, dates and employer project descriptions before publishing.
To update the portrait, replace images/vinod.jpg with a centered photo.
The companies list groups role entries by zero-based index. Keep those indices in sync when reordering roles. Edit deliveryViews to update the five LMD workflow diagrams and contextLinks for the project references.

Edit publications in content.js for the paper link and summary. Credentials are grouped by issuer automatically. Edit issuers in app.js to promote another issuer to a separate group.
Edit migration in content.js for the toolkit tabs. Update education and logos in the same file.
Institutional marks identify the organizations. Sources
https://mits.ac.in/images/mits-favicon.png
https://jntua.ac.in/logos/jntua-logo.webp
https://web.asia.edu.tw/uploads/site/favicon/60f8fedc367376dcee000022/AsiaLogo.png
https://commons.wikimedia.org/wiki/File:IBM_logo.svg
https://commons.wikimedia.org/wiki/File:Accenture.svg
For a different cover photo, put a wide image in images/ and update the cover path in content.js. Set cover to an empty string to hide it.
The ai list contains credential filenames without extensions and link-only IDs. Use verification for public issuer URLs. Entries in linkOnly have no local image.
Edit contact.email and contact.phones in content.js. Each phone number becomes a separate tap-to-call link.

Optional analytics: umamiWebsiteId in content.js is configured for production. Clear it to disable tracking. Use only the public website ID for vinodkumar1306.github.io. Never store account passwords or API keys here. Use a personal Umami dashboard with sharing disabled. Local previews skip the tracker.

