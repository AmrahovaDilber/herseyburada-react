import { Link } from "react-router-dom";
import { useContextApp } from "../../context/AppContext";
import { IoMdHeartEmpty, IoMdHeart } from "react-icons/io";
import { IoCartOutline, IoCheckmark } from "react-icons/io5";
import { FaStar } from "react-icons/fa";

export default function ProductItem({ product }) {
  const {
    addToCart,
    removeFromCart,
    addToFavorites,
    removeFromFavorites,
    isFavorited,
    isInCart,
  } = useContextApp();

  const reviews = product.reviews || [];
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length
      : 0;
  const favorited = isFavorited(product.product_id);
  const inCart = isInCart(product.product_id);

  return (
    <div className="group">
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-stone-100 dark:bg-[#1c1c1c]">
        <Link
          to={`/productdetails/${product.slug}`}
          className="absolute inset-0"
          aria-label={product.product_name}
        >
          <img
            src={product.image_url}
            alt={product.product_name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {product.discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-[#C2530A]">
            -{product.discount.toFixed(0)}%
          </span>
        )}

        <button
          onClick={() =>
            favorited
              ? removeFromFavorites(product.product_id)
              : addToFavorites(product.product_id)
          }
          aria-label={favorited ? "Sevimlilərdən çıxar" : "Sevimlilərə əlavə et"}
          aria-pressed={favorited}
          className={`absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white text-[20px] transition-opacity duration-200 focus-visible:opacity-100 ${
            favorited
              ? "text-red-500 opacity-100"
              : "text-stone-800 opacity-100 md:opacity-0 md:group-hover:opacity-100"
          }`}
        >
          {favorited ? <IoMdHeart /> : <IoMdHeartEmpty />}
        </button>
      </div>

      <div className="flex items-start justify-between gap-3 px-1 pt-3">
        <div className="min-w-0">
          <Link
            to={`/productdetails/${product.slug}`}
            className="line-clamp-1 text-sm font-medium text-stone-900 hover:text-[#C2530A] dark:text-stone-100 dark:hover:text-[#FF7518]"
          >
            {product.product_name}
          </Link>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-base font-semibold text-stone-900 dark:text-white">
              ${product.price}
            </span>
            {product.original_price > product.price && (
              <span className="text-sm text-stone-500 line-through dark:text-stone-400">
                ${product.original_price}
              </span>
            )}
          </div>
          {reviews.length > 0 && (
            <div className="mt-1 flex items-center gap-1 text-xs text-stone-600 dark:text-stone-400">
              <FaStar className="text-amber-400" />
              {averageRating.toFixed(1)}
              <span>({reviews.length})</span>
            </div>
          )}
        </div>

        <button
          onClick={() =>
            inCart
              ? removeFromCart(product.product_id)
              : addToCart(product.product_id)
          }
          aria-label={inCart ? "Səbətdən çıxar" : "Səbətə əlavə et"}
          aria-pressed={inCart}
          className={`flex size-10 shrink-0 items-center justify-center rounded-full text-lg transition-colors duration-200 ${
            inCart
              ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
              : "bg-[#FF7518] text-stone-950 hover:bg-[#e8670f]"
          }`}
        >
          {inCart ? <IoCheckmark /> : <IoCartOutline />}
        </button>
      </div>
    </div>
  );
}
