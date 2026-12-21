# Revati Art and Crafts: Website

Premium e-commerce-ready website for **Revati Art and Crafts**, handmade fur wool rangoli.
Built with **Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion**, with a pluggable
backend (local JSON store for development, **Supabase / PostgreSQL + Storage** for production).

## Run locally

```bash
npm install
npm run images     # converts the photos in "./Revati Art and Crafts" into optimised WebP in public/
npm run dev        # http://localhost:4000  (development, hot reload)
# or
npm run build && npm start   # production mode on http://localhost:4000
```

* **Admin panel:** http://localhost:4000/admin
* **Default password:** `revati@admin` (set `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` in `.env.local`, and change both before going live)

On first run the catalogue (25 products, 6 categories, gallery) is seeded into `data/db.json`.
Delete that file (and `storage/`) to reset to the original catalogue.

## What's included

| Area | Details |
|---|---|
| Pages | Home, Shop (search · category filters · colour filter · sort), Product detail, Our Collection, Gallery (lightbox), About, Contact, Enquiry list |
| Product detail | Image gallery with hover-zoom, full-screen lightbox (swipe/keyboard), colours, material, dimensions (when provided), care, availability, related products |
| WhatsApp | Floating button with quick menu on every page (it also mentions the product being viewed), product enquiry, general, custom order, delivery & pricing, multi-product enquiry list. Every message is pre-filled with product name + code. |
| Enquiry tracking | Every WhatsApp click and contact-form submission is logged to the admin panel with status (New → Contacted → Order placed → Closed), private notes and CSV export |
| Admin | Dashboard, Products (add/edit/delete, multi-image upload with reordering, availability, featured), Categories, Enquiries, Gallery uploads, Banners & settings (hero slideshow, announcement, contact, social links, testimonials) |
| SEO | Per-page titles/descriptions, product metadata, Open Graph images, JSON-LD (Store, Product, BreadcrumbList), sitemap.xml, robots.txt, web manifest |
| Quality | Mobile-first, reduced-motion support, skip link, ARIA labels, optimised AVIF/WebP images, self-hosted fonts |

Prices are never displayed: every product shows **Price on Enquiry**. `products.price` is reserved for future checkout.

## English / मराठी

The site has an **EN | मराठी** switch in the header (in the menu on mobile). The choice is saved in a `lang` cookie, so it applies on every page and visit.

- Interface text lives in `src/lib/i18n.ts`: each entry is `[English, Marathi]`.
- Product and category content has optional Marathi fields (short/detailed description, features, material, care). Edit them in **Admin → Products / Categories**; anything left empty falls back to English. The announcement bar has a Marathi version under **Admin → Settings**.
- WhatsApp messages are sent in the visitor's language. The English product message is exactly the wording from the brief.
- The admin panel itself stays in English.
- On Supabase, re-run `supabase/schema.sql` to add the Marathi columns. It uses `add column if not exists`, so it is safe on an existing database.

## Product codes & photos

The reference for codes and photos is the **`Revati Art and Crafts`** folder inside this project (not uploaded to Git):

- `1` … `24`: one folder per design. Folder number = product code (**R-01 … R-24**), matching the "24 Design Collection" overview poster (`24 rangoli.png`). Each folder holds `<n>.png` (main photo), the coded poster and lifestyle scenes.
- `Common.png`: poster of the **Grand Festive Rangoli Set**, which is **R-25** on the website. The poster itself still prints "R-15", so re-edit it if you use it elsewhere.
- Folder 9's poster prints "R-06" by mistake; the pinwheel is **R-09** everywhere on the site.

After adding or replacing photos, run `npm run images`. It regenerates `public/products/r-xx/` (photo, scenes, close-up, poster) and the image list in `src/lib/product-images.json`.

## Going live (GitHub + Supabase + Netlify)

Hosting platforms have a read-only file system, so **production uses Supabase** for the catalogue, enquiries and uploaded photos. The site switches to Supabase automatically when `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set.

**1. Supabase (database + photo storage)**
1. Create a project at supabase.com. Pick the Mumbai region (`ap-south-1`) if available.
2. In the **SQL Editor**, paste all of `supabase/schema.sql` and click **Run**.
3. In **Storage**, create a bucket named `media` and set it to **Public**.
4. In **Project Settings → API**, copy the **Project URL** and the **service_role** key. Keep the key secret: never put it in code or share it.

**2. GitHub (code)**
1. Create an empty **private** repository on github.com, without a README.
2. Push this folder:
   ```bash
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```

**3. Netlify (hosting)**
1. **Add new site → Import an existing project → GitHub**, then pick the repository. The build settings come from `netlify.toml`.
2. Before the first deploy, open **Site configuration → Environment variables** and add:
   | Key | Value |
   |---|---|
   | `SUPABASE_URL` | Supabase Project URL |
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase service_role key |
   | `ADMIN_PASSWORD` | a strong admin password of your choice |
   | `ADMIN_SESSION_SECRET` | 32+ random characters |
   | `NEXT_PUBLIC_SITE_URL` | your Netlify URL, e.g. `https://revati-art.netlify.app` |
3. Deploy. Then open `/admin`, sign in, and click **Import starter catalogue** on the dashboard. This is a one-time step.
4. Optional: rename the site under **Site configuration → Change site name**, or add your own domain under **Domain management**. Update `NEXT_PUBLIC_SITE_URL` and redeploy if the address changes.

After that, every `git push` to `main` redeploys the site automatically.

Add Instagram / Facebook links in **Admin → Banners & Settings**. The social icons stay hidden until they are set.

## Project structure

```
src/
  app/(site)/        public pages (home, shop, product, collection, gallery, about, contact, enquiry)
  app/admin/         login + protected admin panel
  app/api/           enquiry logging, admin seed
  components/        UI (header, product card, gallery, lightbox, WhatsApp, motion helpers, admin/)
  lib/db/            Repo interface + local JSON and Supabase implementations
  lib/actions.ts     admin server actions (all re-check the admin session)
  lib/seed.ts        starter catalogue
scripts/prepare-images.mjs   image pipeline
supabase/schema.sql          database schema
```

## Ready for later

The data layer and types are already split so that checkout, online payments, customer accounts,
order management and shipment tracking can be added as new tables and routes without reworking the
catalogue. The enquiry list (`/enquiry`) is already a basket and can become the checkout cart.
