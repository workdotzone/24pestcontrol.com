# 24pestcontrol.com

Website of **24 Pest Control**: pest control for homes, housing societies and businesses in Mumbai, Thane and Navi Mumbai.

- Office: Shop 841, Samadhan Cooperative Housing Society, Siddharth Nagar, Bandra East, Mumbai, Maharashtra 400051
- Phone / WhatsApp: +91 94246 66660
- Hours: every day, 9 am – 9 pm
- Business details used across the site live in one place: [`lib/site.ts`](lib/site.ts)

This is a rebuild of the live site (Next.js 16, React 19, Tailwind CSS 4). The original source code could not be
recovered, so the design and content were rebuilt from the public website on 21 Dec 2026.

## Run it on your computer

```bash
npm install
npm run dev        # open http://localhost:3000
```

No settings are needed to try it: without a database the site uses the built-in content in
[`data/snapshot`](data/snapshot) (30 services, 56 locations, reviews, FAQs and client logos copied from the live site).

## Settings

Copy [`.env.example`](.env.example) to `.env.local` (or add the same names in Vercel → Settings → Environment Variables).

| Setting | What it does |
| --- | --- |
| `MONGODB_URI` | Database for services, reviews, FAQs, locations, blog, enquiries and the admin panel |
| `JWT_SECRET`, `ADMIN_SETUP_KEY` | Admin panel login at `/admin` (create the first admin at `/admin/login`) |
| `NEXT_PUBLIC_IMAGEKIT_*`, `IMAGEKIT_PRIVATE_KEY` | Image uploads from the admin panel |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `LEAD_EMAIL_TO` | Email alerts for new enquiries |
| `NEXT_PUBLIC_GTM_ID`, `GOOGLE_SITE_VERIFICATION` | Google Tag Manager and Search Console |

To fill a **new, empty** database with the built-in content: `MONGODB_URI="..." npm run seed`
(collections that already have data are skipped).

## Admin account

`JWT_SECRET` and `ADMIN_SETUP_KEY` must each be a random secret of at least 32 characters:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Open `/admin/login` and create the first admin with the setup key. Registration closes once the account exists.
Admin sessions expire after 12 hours and failed logins are rate-limited.

## Deploy

Import this repository in Vercel (framework: Next.js). Add the settings above, then deploy.
After a deploy, `npm run indexnow` tells Bing/Yandex about changed pages.

## SEO notes

The [`seo/`](seo) folder holds the SEO audit, the plan to separate 24 Pest Control from Eco-Friendly Pests,
and the business details checklist.

Still to do before the site can rank well:

- Rewrite the area pages, and the shorter service pages, in more detail using real 24 Pest Control jobs.
- Move images to 24 Pest Control's own ImageKit account.
