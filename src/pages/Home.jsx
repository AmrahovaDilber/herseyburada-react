import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useContextApp } from "../context/AppContext";
import data from "../data/categoriesData";
import PinCard from "../componets/ui/PinCard";
import Slider from "../componets/ui/Slider";
import Services from "../componets/ui/Services";

const PAGE_SIZE = 30;

const interleave = (groups) => {
  const result = [];
  const longest = Math.max(0, ...groups.map((g) => g.length));
  for (let i = 0; i < longest; i++) {
    groups.forEach((g) => g[i] && result.push(g[i]));
  }
  return result;
};

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto max-w-7xl px-4 xl:px-0 ${className}`}>{children}</div>
);

export default function Home() {
  const { products, query, sortedDiscountedProducts, sortedSellerProducts } =
    useContextApp();
  const [active, setActive] = useState("Hamısı");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const categories = useMemo(
    () =>
      data.kateqoriyalar.map((cat) => {
        const items = cat.subkateqoriyalar.flatMap((sub) => sub.məhsullar);
        return {
          name: cat.kateqoriya_adı,
          ids: new Set(items.map((p) => p.product_id)),
          image: items.find((p) => p.image_url)?.image_url,
        };
      }),
    []
  );

  const tabs = [
    "Hamısı",
    "Endirimlər",
    "Ən çox satılanlar",
    ...categories.map((c) => c.name),
  ];

  const feed = useMemo(() => {
    let list;
    if (active === "Hamısı") {
      list = interleave(
        categories.map((c) => products.filter((p) => c.ids.has(p.product_id)))
      );
    } else if (active === "Endirimlər") {
      list = sortedDiscountedProducts;
    } else if (active === "Ən çox satılanlar") {
      list = sortedSellerProducts;
    } else {
      const cat = categories.find((c) => c.name === active);
      list = products.filter((p) => cat.ids.has(p.product_id));
    }
    const q = query.trim().toLowerCase();
    return q
      ? list.filter((p) => p.product_name.toLowerCase().includes(q))
      : list;
  }, [active, products, query, categories, sortedDiscountedProducts, sortedSellerProducts]);

  const selectTab = (tab) => {
    setActive(tab);
    setVisible(PAGE_SIZE);
  };

  const goToFeed = (tab) => {
    selectTab(tab);
    document.getElementById("feed")?.scrollIntoView({ behavior: "smooth" });
  };

  const tiles = [
    { title: "Yeniliklər", tab: "Hamısı", image: products[0]?.image_url },
    {
      title: "Ən çox satılanlar",
      tab: "Ən çox satılanlar",
      image: sortedSellerProducts[0]?.image_url,
    },
    {
      title: "Endirimlər",
      tab: "Endirimlər",
      image: sortedDiscountedProducts[0]?.image_url,
    },
  ];

  return (
    <div className="pb-16">
      <Slider />

      <Container className="py-16">
        <h2 className="mb-8 text-center text-2xl font-light tracking-tight text-stone-900 dark:text-white">
          Kateqoriyaya görə al
        </h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((cat) => (
            <li key={cat.name}>
              <Link to={`/products/${cat.name}`} className="group block">
                <div className="aspect-[3/4] overflow-hidden bg-stone-100 dark:bg-[#1c1c1c]">
                  {cat.image && (
                    <img
                      src={cat.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <span className="mt-3 block text-center text-xs font-medium uppercase tracking-[0.15em] text-stone-800 underline underline-offset-4 dark:text-stone-200">
                  {cat.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      <Container>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {tiles.map((tile) => (
            <button
              key={tile.title}
              onClick={() => goToFeed(tile.tab)}
              className="group relative block aspect-[4/5] overflow-hidden bg-stone-200 text-left dark:bg-[#1c1c1c]"
            >
              {tile.image && (
                <img
                  src={tile.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <span className="absolute inset-0 bg-black/30" />
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-4 text-center text-white">
                <span className="text-3xl font-light tracking-tight">
                  {tile.title}
                </span>
                <span className="bg-white px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-stone-900 transition-colors group-hover:bg-[#FF7518]">
                  Bax
                </span>
              </span>
            </button>
          ))}
        </div>
      </Container>

      <Container className="pt-20">
        <section id="feed" className="scroll-mt-32">
          <h2 className="mb-6 text-center text-2xl font-light tracking-tight text-stone-900 dark:text-white">
            Sizin üçün seçdiklərimiz
          </h2>
          <div className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => selectTab(tab)}
                aria-pressed={active === tab}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  active === tab
                    ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
                    : "bg-stone-100 text-stone-800 hover:bg-stone-200 dark:bg-[#252525] dark:text-stone-200 dark:hover:bg-[#2f2f2f]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {feed.length === 0 ? (
            <p className="py-24 text-center text-stone-600 dark:text-stone-400">
              Heç nə tapılmadı
            </p>
          ) : (
            <div className="columns-2 gap-4 md:columns-3 lg:columns-4 xl:columns-5">
              {feed.slice(0, visible).map((product) => (
                <PinCard key={product.product_id} product={product} />
              ))}
            </div>
          )}

          {visible < feed.length && (
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="border border-stone-900 px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-stone-900 transition-colors hover:bg-stone-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-stone-900"
              >
                Daha çox göstər
              </button>
            </div>
          )}
        </section>
      </Container>

      <section className="relative mt-24 flex min-h-[320px] items-center justify-center overflow-hidden">
        <img
          src="/about.jpg"
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative px-4 py-16 text-center text-white">
          <h2 className="text-3xl font-light tracking-tight">Hər şey bir yerdə</h2>
          <p className="mx-auto mt-3 max-w-md text-white/90">
            Geniş çeşid, rahat sifariş və 30 gün ərzində pulun geri qaytarılması.
          </p>
          <Link
            to="/about"
            className="mt-8 inline-block bg-white px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-stone-900 transition-colors hover:bg-[#FF7518]"
          >
            Haqqımızda
          </Link>
        </div>
      </section>

      <Container>
        <Services />
      </Container>
    </div>
  );
}
