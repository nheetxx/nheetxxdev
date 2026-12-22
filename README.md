<div align="center">

# nheetxx_

**Personal portfolio of Fajarin Naufal Al Ghazir**<br>
Information Systems student focused on cybersecurity, ethical hacking, responsible vulnerability disclosure, and web development.

[**fajarinnaufal.vercel.app**](https://fajarinnaufal.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-0B0D12?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-0B0D12?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-0B0D12?style=for-the-badge&logo=typescript&logoColor=3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0B0D12?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![Supabase](https://img.shields.io/badge/Supabase-0B0D12?style=for-the-badge&logo=supabase&logoColor=3ECF8E)
![Vercel](https://img.shields.io/badge/Vercel-0B0D12?style=for-the-badge&logo=vercel&logoColor=white)

<img src="https://raw.githubusercontent.com/nheetxx/nheetxxdev/readme-preview/preview.png" alt="Website preview" width="820">

The preview is refreshed automatically after a successful Vercel production deployment.

</div>

---

## About

This site brings together my background, selected projects, certificates, and recognition for responsible vulnerability reporting. It also includes a few interactive features:

- **Portfolio:** Certificates, security recognition and Hall of Fame links, followed by selected projects.
- **Dashboard:** Google PageSpeed Insights scores for mobile and desktop, plus my GitHub contribution activity from the past year.
- **Guestbook:** Visitors can post messages, reply, and react after signing in with Google or GitHub through Supabase Auth.

> **Account security**
>
> Your Google or GitHub password is handled by that provider and is never shared with this site. Guestbook messages and replies are public. Your display name and avatar may appear beside them. Only approve the sign-in if the provider asks for access you expect.

| Route | Content |
| --- | --- |
| `/` | Introduction, profile, and social links |
| `/about/` | Background, interests, and approach |
| `/portofolio/` | Certificates, recognition, and selected projects |
| `/experience/` | Education and cybersecurity learning journey |
| `/dashboard/` | PageSpeed scores and GitHub contribution activity |
| `/guestbook/` | Public messages, replies, and reactions |
| `/contact/` | Contact form and social links |

The legacy `/skillset/` route redirects to `/portofolio/`.

## Design

The interface uses JetBrains Mono with a dark, terminal-inspired palette and blue accents. Shared terminal-style panels keep the visual language consistent, while the responsive navigation adapts to smaller screens.

## How the data flows

```mermaid
flowchart LR
    V[Visitor's browser] --> N[Next.js on Vercel]
    N -->|server API route; key stays private| P[Google PageSpeed Insights]
    V -->|contribution activity| G[GitHub Contributions API]
    V -->|guestbook data and auth| DB[(Supabase)]
    DB -.->|OAuth| O[Google or GitHub]
```

PageSpeed requests go through a server-side API route and are cached for an hour. The PageSpeed API key is only read on the server. GitHub contribution activity and guestbook data are loaded by the browser from their respective services.

## Stack

| Layer | Tech | Used for |
| --- | --- | --- |
| Framework | Next.js, React, TypeScript | App Router pages, UI, and API routes |
| Styling | Tailwind CSS | Responsive interface |
| Backend and auth | Supabase | Guestbook data and Google/GitHub sign-in |
| External data | Google PageSpeed Insights, GitHub Contributions API | Dashboard metrics |
| Hosting | Vercel | Production deployment |

## Repo layout

```
.github/workflows/       CI workflow
public/images/           Profile and certificate images
src/app/                 App Router pages and API routes
src/components/          Page sections and shared UI
src/lib/data/            Profile, project, and page content
supabase/schema.sql      Guestbook tables, policies, and functions
```

## Run locally

```bash
git clone https://github.com/nheetxx/nheetxxdev.git
cd nheetxxdev
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To verify a production build, run:

```bash
npm run build
```

## Environment variables

Set these values in `.env.local` for local development and in your hosting provider's environment settings for deployment:

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public anon key for guestbook data and authentication |
| `PAGESPEED_API_KEY` | Google PageSpeed Insights API key; used server-side only |
| `CRON_SECRET` | Secret bearer token used to authorize the scheduled Supabase keepalive request |

Create the PageSpeed API key in Google Cloud after enabling the PageSpeed Insights API. Never commit `.env.local`, provider secrets, or the PageSpeed API key.

## Supabase keepalive

Vercel runs `/api/cron/supabase-keepalive/` every three days to make a small read-only request to the guestbook table. Set `CRON_SECRET` in the Vercel project's environment variables; Vercel sends it as a bearer token when invoking the cron route. The route uses the public anon key and does not need a Supabase service-role key.

This periodic request may help avoid inactivity pauses, but it does not guarantee that Supabase will keep a free project active. Check Supabase's current inactivity policy and project activity after deploying.

## Supabase setup

1. Create a Supabase project and add its URL and anon key to `.env.local`.
2. Apply [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor to set up the guestbook tables, access policies, reactions, and rate limit.
3. In **Authentication → Sign In / Providers**, enable Google and GitHub and configure each provider's OAuth credentials:
   - Create a Google OAuth client in Google Cloud, or a GitHub OAuth App in GitHub Developer Settings.
   - Set each provider's **Authorization callback URL** to the Supabase callback URL shown in its provider settings (usually `https://<project-ref>.supabase.co/auth/v1/callback`).
   - Add the provider's Client ID and Client Secret in Supabase. Keep secrets in Supabase settings; do not put them in the frontend or commit them.
4. In **Authentication → URL Configuration**, set the **Site URL** to your site's origin and add the app callback paths to **Redirect URLs**:
   - `http://localhost:3000/guestbook/` for local development
   - `https://fajarinnaufal.vercel.app/guestbook/` for production

   Add the corresponding `/guestbook/` URL for any custom or preview domain you use. This app redirect URL is different from the OAuth provider callback URL configured in Google or GitHub.

The guestbook enforces a 30-second cooldown between messages and replies per account. Each account can have one reaction per message; selecting the same reaction again removes it, and selecting a different one changes it.

## Privacy and security

- Google and GitHub handle sign-in; Supabase Auth manages the session. The site does not receive your provider password.
- Guestbook messages and replies are public. Your provider profile name and avatar may be displayed with your posts.
- The site uses the account only for guestbook identity and actions. Do not approve unexpected permissions or post information you want to keep private.
- Review or revoke provider access in your Google or GitHub account settings. Contact me if you need a guestbook message removed.
- The Supabase anon key is public by design; database access is controlled by Supabase policies. The PageSpeed API key stays server-side.

Found a security issue? Please report it privately via [LinkedIn](https://www.linkedin.com/in/fajarinnaufal) instead of opening a public issue.

## Contact

[GitHub](https://github.com/nheetxx) · [LinkedIn](https://www.linkedin.com/in/fajarinnaufal) · [Instagram](https://www.instagram.com/nheetxx) · [Guestbook](https://fajarinnaufal.vercel.app/guestbook/)
