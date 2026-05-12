# Zealand Chemicals & Tradings Ltd — Website

Modern rebuild of zealchem.co.nz on Next.js 14 + Tailwind CSS.

## Tech Stack
- **Framework**: Next.js 14 (App Router, fully static)
- **Styling**: Tailwind CSS v4
- **CMS/DB**: Supabase (optional — admin currently uses localStorage)
- **Deploy**: Vercel (free)

## Pages
| Route | Description |
|-------|-------------|
| `/` | Home — hero, welcome, product categories |
| `/about` | About Us — company history, key facts |
| `/cleaning-chemicals` | Product grid with all cleaning chemicals |
| `/pool-chemicals` | Product grid with all pool chemicals |
| `/packaging` | Full packaging product list |
| `/contact` | Contact details + map + enquiry form |
| `/admin` | Password-protected admin dashboard |

## Getting Started

```bash
npm install
npm run dev   # http://localhost:3000
```

## Environment Variables

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_ADMIN_PASSWORD=your_secure_password
```

## Admin Panel

Visit `/admin` — password is `NEXT_PUBLIC_ADMIN_PASSWORD` (default: `admin123`).

Manage: hero text, welcome message, product listings, contact info.

## Deploy to Vercel (free)

1. Push to GitHub
2. Import at [vercel.com](https://vercel.com)
3. Add env vars → Deploy ✅
