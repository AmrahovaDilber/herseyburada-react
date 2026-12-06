import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useContextApp } from "../context/AppContext";
import ProductItem from "../componets/ui/ProductItem";

export default function WishList() {
  const { fetchFavoritesProducts, favorites, products } = useContextApp();

  const [favoritesProducts, setFavoritesProducts] = useState([]);

  useEffect(() => {
    const fetchedProducts = fetchFavoritesProducts();
    setFavoritesProducts(fetchedProducts);
  }, [favorites, products, fetchFavoritesProducts]);

  return (
    <main className="min-h-screen py-10">
      <div className="container mx-auto md:px-0">
        <div className="mb-10 flex items-baseline gap-3">
          <h1 className="text-3xl font-light tracking-tight text-stone-900 md:text-4xl dark:text-white">
            Sevimlilər
          </h1>
          <span className="text-sm text-stone-600 dark:text-stone-400">
            ({favoritesProducts.length})
          </span>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 xl:grid-cols-5">
          {favoritesProducts.map((product, index) => (
            <ProductItem
              product={product}
              key={product.product_id}
              index={index}
            />
          ))}
        </div>
        {favoritesProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-5 border border-stone-200 px-4 py-20 text-center dark:border-stone-800">
            <i
              className="fas fa-heart text-3xl text-stone-300 dark:text-stone-600"
              aria-hidden="true"
            ></i>
            <p className="max-w-md text-lg font-light text-stone-800 dark:text-stone-100">
              Sevimlilər siyahınız boş görünür, amma mükəmməl seçimlər var!
            </p>
            <Link
              to="/"
              className="btn-brand !rounded-none text-xs uppercase tracking-[0.2em]"
            >
              Alışverişə başla
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
