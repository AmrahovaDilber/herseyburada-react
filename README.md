# hərşeyburada

An Azerbaijani e-commerce storefront built with React, Vite and Tailwind CSS. The design combines a Pinterest-style masonry product feed with an editorial landing page (Everlane-style). The primary brand color is orange: `#FF7518`.

## Tech stack

- React 18, React Router 6
- Vite 5, Tailwind CSS 3
- Firebase (Auth, Firestore)
- Swiper (hero slider), react-hook-form, react-toastify, react-icons
- EmailJS (contact form), Google Generative AI (chat bot)

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build (dist/)
npm run preview   # preview the production build locally
npm run lint      # run ESLint
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/products/:slug/:subcategorySlug?` | Shop by category and subcategory |
| `/filter`, `/subcategories/:slug` | Filter page |
| `/productdetails/:slug` | Product detail |
| `/cartpage` | Cart |
| `/wishlist` | Wishlist |
| `/login`, `/signup` | Log in and sign up |
| `/about`, `/contact` | About, contact |
| `/gizliliksiyaseti`, `/istifadesertleri` | Privacy policy, terms of use |

## Design

- **Header:** black announcement bar on top, navigation on the left, centered logo, search and icons on the right, and a category row below. On mobile there is a menu button and a fixed bottom navigation bar.
- **Home:** full-width hero slider, a "Shop by category" row, three large tiles, a masonry product feed with category chips (All, Sales, Best sellers and each category), a mission banner and a services section.
- **Shop page:** a consistent product grid (2 columns on mobile, 3 on tablet, 4 on desktop) with a side filter panel (category, color, size, price).
- **Colors:** brand color `#FF7518`. Orange backgrounds use dark text (`stone-950`) and orange text on white uses the darker `#C2530A`, for contrast.
- **Accessibility:** visible keyboard focus on all interactive elements, `aria-label` on icon buttons, and `prefers-reduced-motion` support.
- **Dark mode:** toggled from the header (uses `dark:` classes).
- **Typography:** Plus Jakarta Sans.

Shared styles live in `src/assets/css/tailwind.css` (`btn-brand`, `arrow-btn`, `no-scrollbar`). Color and shadow tokens are in `tailwind.config.js`.

## Project structure

```
src/
  api/            data requests
  componets/
    common/       Header, Footer, NavLinks
    ui/           product cards, filters, cart, forms, etc.
  context/        AppContext (products, cart, wishlist, filters, user)
  data/           categories and product data
  firebase/       Firebase setup and auth helpers
  layouts/        AppLayout
  pages/          pages
  router/         routes
```

## Notes

- Products come from `src/data/categoriesData.jsx`.
- The Firebase config lives in `src/firebase/firebase.js`. The `REACT_APP_*` variables in `.env` are not read by Vite.
- `.env` is tracked by git. If it holds any secret keys, add it to `.gitignore` and remove it from tracking.
- The cart has no checkout button or page yet (`CheckOutPage.jsx` imports a component that does not exist and is not linked to a route).
