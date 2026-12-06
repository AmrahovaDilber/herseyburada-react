import { Link } from "react-router-dom";
import { IoMdHeartEmpty, IoMdHeart } from "react-icons/io";
import { IoCartOutline, IoCheckmark } from "react-icons/io5";
import { useContextApp } from "../../context/AppContext";

const RATIOS = [
  "aspect-[3/4]",
  "aspect-[4/5]",
  "aspect-[2/3]",
  "aspect-square",
  "aspect-[3/4]",
  "aspect-[4/5]",
  "aspect-[2/3]",
];

export default function PinCard({ product }) {
  const {
    addToCart,
    removeFromCart,
    addToFavorites,
    removeFromFavorites,
    isFavorited,
    isInCart,
  } = useContextApp();

  const ratio = RATIOS[Number(product.product_id) % RATIOS.length];
  const favorited = isFavorited(product.product_id);
  const inCart = isInCart(product.product_id);

  return (
    <div className="group mb-5 break-inside-avoid">
      <div
        className={`relative ${ratio} overflow-hidden rounded-2xl bg-stone-100 dark:bg-[#1c1c1c]`}
      >
        <Link to={`/productdetails/${product.slug}`} className="absolute inset-0">
          <img
            src={product.image_url}
            alt={product.product_name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </Link>

        <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-200 group-hover:bg-black/20" />

        {product.discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-[#FF7518] transition-opacity duration-200 group-hover:opacity-0">
            -{product.discount.toFixed(0)}%
          </span>
        )}

        <button
          onClick={() =>
            inCart
              ? removeFromCart(product.product_id)
              : addToCart(product.product_id)
          }
          className={`absolute right-3 top-3 flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${
            inCart
              ? "bg-stone-900 text-white"
              : "bg-[#FF7518] text-stone-950 hover:bg-[#e8670f]"
          }`}
        >
          {inCart ? <IoCheckmark size={16} /> : <IoCartOutline size={16} />}
          {inCart ? "Səbətdə" : "Səbətə at"}
        </button>

        <button
          onClick={() =>
            favorited
              ? removeFromFavorites(product.product_id)
              : addToFavorites(product.product_id)
          }
          aria-label="Sevimlilər"
          className={`absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-white text-[20px] transition-opacity duration-200 ${
            favorited
              ? "text-red-500 opacity-100"
              : "text-stone-800 opacity-0 group-hover:opacity-100"
          }`}
        >
          {favorited ? <IoMdHeart /> : <IoMdHeartEmpty />}
        </button>
      </div>

      <div className="px-1 pt-2.5">
        <p className="line-clamp-1 text-sm font-medium text-stone-900 dark:text-stone-100">
          {product.product_name}
        </p>
        <div className="mt-0.5 flex items-center gap-2 text-sm">
          <span className="font-medium text-stone-900 dark:text-white">
            ${product.price}
          </span>
          {product.original_price > product.price && (
            <span className="text-stone-400 line-through">
              ${product.original_price}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
