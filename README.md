# hərşeyburada

Azərbaycan dilində e-ticarət saytı. React, Vite və Tailwind CSS ilə yazılıb. Dizayn Pinterest-in masonry axını ilə redaksiya üslublu (Everlane tipli) landing şablonunu birləşdirir. Əsas brend rəngi narıncıdır: `#FF7518`.

## Texnologiyalar

- React 18, React Router 6
- Vite 5, Tailwind CSS 3
- Firebase (Auth, Firestore)
- Swiper (hero slayder), react-hook-form, react-toastify, react-icons
- EmailJS (əlaqə forması), Google Generative AI (çat bot)

## İşə salmaq

```bash
npm install
npm run dev       # inkişaf serveri
npm run build     # production build (dist/)
npm run preview   # build-i lokal yoxlamaq
npm run lint      # ESLint
```

## Səhifələr

| Marşrut | Səhifə |
| --- | --- |
| `/` | Ana səhifə |
| `/products/:slug/:subcategorySlug?` | Kateqoriya və alt kateqoriya üzrə mağaza |
| `/filter`, `/subcategories/:slug` | Filtr səhifəsi |
| `/productdetails/:slug` | Məhsul detalı |
| `/cartpage` | Səbət |
| `/wishlist` | Sevimlilər |
| `/login`, `/signup` | Giriş və qeydiyyat |
| `/about`, `/contact` | Haqqımızda, əlaqə |
| `/gizliliksiyaseti`, `/istifadesertleri` | Gizlilik siyasəti, istifadə şərtləri |

## Dizayn

- **Header:** üstdə qara elan zolağı, solda naviqasiya, mərkəzdə loqo, sağda axtarış və ikonlar, altda kateqoriya sırası. Mobildə menyu düyməsi və aşağıda sabit naviqasiya zolağı var.
- **Ana səhifə:** tam enli hero slayder, "Kateqoriyaya görə al" sırası, 3 böyük kafel, kateqoriya çipləri ilə masonry məhsul axını ("Hamısı", "Endirimlər", "Ən çox satılanlar" və kateqoriyalar), missiya banneri və xidmətlər.
- **Mağaza səhifəsi:** vahid məhsul şəbəkəsi (mobildə 2, planşetdə 3, masaüstündə 4 sütun) və yan filtr paneli (kateqoriya, rəng, ölçü, qiymət).
- **Rənglər:** brend rəngi `#FF7518`. Narıncı fonda tünd mətn (`stone-950`), ağ fonda narıncı mətn üçün daha tünd `#C2530A` istifadə olunur, kontrast üçün.
- **Əlçatanlıq:** bütün interaktiv elementlərdə görünən klaviatura fokusu, ikon düymələrində `aria-label`, `prefers-reduced-motion` dəstəyi.
- **Qaranlıq rejim:** header-dakı düymə ilə açılır (`dark:` sinifləri).
- **Şrift:** Plus Jakarta Sans.

Paylaşılan stillər `src/assets/css/tailwind.css` faylındadır (`btn-brand`, `arrow-btn`, `no-scrollbar`). Rəng və kölgə tokenləri `tailwind.config.js`-dədir.

## Layihə strukturu

```
src/
  api/            məlumat sorğuları
  componets/
    common/       Header, Footer, NavLinks
    ui/           məhsul kartları, filtrlər, səbət, formalar və s.
  context/        AppContext (məhsullar, səbət, sevimlilər, filtrlər, istifadəçi)
  data/           kateqoriyalar və məhsul məlumatları
  firebase/       Firebase qurulumu və giriş funksiyaları
  layouts/        AppLayout
  pages/          səhifələr
  router/         marşrutlar
```

## Qeydlər

- Məhsullar `src/data/categoriesData.jsx` faylından gəlir.
- Firebase konfiqurasiyası `src/firebase/firebase.js` faylındadır. `.env` faylındakı `REACT_APP_*` dəyişənləri Vite tərəfindən oxunmur.
- `.env` faylı git-də izlənir. Gizli açar saxlayırsa, onu `.gitignore`-a əlavə edib izləmədən çıxarmaq məsləhətdir.
- Səbətdə ödəniş düyməsi və səhifəsi hələ yoxdur (`CheckOutPage.jsx` mövcud olmayan komponenti import edir və marşruta bağlı deyil).
