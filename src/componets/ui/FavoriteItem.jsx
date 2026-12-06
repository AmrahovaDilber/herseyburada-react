import { useContextApp } from "../../context/AppContext";
import { Link } from "react-router-dom";
import { IoMdHeartEmpty, IoMdHeart } from "react-icons/io";

export default function FavoriteItem({ product,index }) {
  const {
    isFavorited,
    addToFavorites,
    removeFromFavorites,
    removeFromCart,
    addToCart,
  } = useContextApp();

  return (
    <div key={index} className="group">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-stone-100 dark:bg-[#1c1c1c]">
        <Link
          to={`/productdetails/${product.slug}`}
          className="absolute inset-0"
          aria-label={product.product_name}
        >
          <img
            src={product.image_url}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            alt={product.product_name}
          />
        </Link>

        {product.discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-[#C2530A]">
            -{product.discount}%
          </span>
        )}

        <div className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full bg-white text-stone-800">
          {!isFavorited(product.product_id) ? (
            <button
              onClick={() => addToFavorites(product.product_id)}
              aria-label="Sevimlilərə əlavə et"
              className="size-[22px]"
            >
              <IoMdHeartEmpty className="size-full" />
            </button>
          ) : (
            <button
              onClick={() => removeFromFavorites(product.product_id)}
              aria-label="Sevimlilərdən çıxar"
              className="size-[22px]"
            >
              <IoMdHeart className="size-full text-red-500" />
            </button>
          )}
        </div>
      </div>

      <div className="px-1 pt-3">
        <p className="line-clamp-1 text-sm font-medium text-stone-900 dark:text-stone-100">
          {product.product_name}
        </p>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-base font-semibold text-stone-900 dark:text-white">
            ${product.price}
          </span>
          <span className="text-sm text-stone-500 line-through dark:text-stone-400">
            ${product.original_price}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-2 text-xs text-stone-600 dark:text-stone-400">
          <div className="flex space-x-0.5" aria-hidden="true">
            {Array.from({ length: 5 }, (_, index) => (
              <i
                key={index}
                className="fa-regular fa-star text-yellow-500"
              ></i>
            ))}
          </div>
          {product.reviews.map((rew,index) => (
            <span key={index}>({rew.rating})</span>
          ))}
        </div>

        {product.isBasket ? (
          <button
            onClick={() => removeFromCart(product.product_id)}
            className="mt-3 w-full border border-stone-900 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-stone-900 transition-colors duration-200 hover:bg-stone-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-stone-900"
          >
            Səbətdən çıxar
          </button>
        ) : (
          <button
            onClick={() => addToCart(product.product_id)}
            className="btn-brand mt-3 w-full !rounded-none !px-4 !py-2.5 text-xs uppercase tracking-[0.15em]"
          >
            Səbətə at
          </button>
        )}
      </div>
    </div>
  );
}
