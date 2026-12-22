# Built-in content

Copied from the public pages and APIs of https://24pestcontrol.com on 21 Dec 2026:

| File | Content |
| --- | --- |
| `services.json` | 30 active services. The text of the 6 core services is left blank here because it lives in `lib/content/services.ts` |
| `locations.json` | 56 service locations |
| `testimonials.json` | Published customer reviews |
| `faqs.json` | Homepage FAQs |
| `clients.json` | Client logos |
| `menu.json` | Extra menu links |

The website uses these files when `MONGODB_URI` is not set or the database cannot be reached.
`npm run seed` copies them into an empty database; after that, edit content in the admin panel, not here.
Nothing here was invented: if a review or claim is not true, delete it rather than edit it.
