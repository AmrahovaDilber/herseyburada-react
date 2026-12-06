import ProductInfo from "../ui/ProductInfo";
import ProductOptions from "../ui/ProductOptions";
import DeliveryInfo from "../ui/DeliveryInfo";
import { useParams } from "react-router-dom";
import { useContextApp } from "../../context/AppContext";
import { FaRegHeart } from "react-icons/fa";
import ReviewandDescription from "./ReviewAndDescription.jsx";

export default function ProductDetail() {
  const { products, addToCart, addToFavorites, isInCart, removeFromCart } =useContextApp();
  const { slug } = useParams();
  const findProduct = products.find((product) => product.slug === slug);

  return (
    <div className="flex flex-col dark:text-[#fff]">
      <div className="my-8 flex w-full max-w-7xl flex-col gap-8 lg:my-14 lg:flex-row lg:gap-16">
        <div className="w-full lg:w-1/2">
          <div className="relative overflow-hidden rounded-2xl bg-stone-100 dark:bg-[#1c1c1c] lg:sticky lg:top-36">
            {findProduct.discount > 0 && (
              <span className="absolute left-4 top-4 z-10 rounded-full bg-white px-3 py-1.5 text-xs font-medium leading-none text-[#C2530A]">
                -{findProduct.discount.toFixed(0)}%
              </span>
            )}
            <figure className="group flex aspect-[4/5] w-full items-center justify-center overflow-hidden">
              <img
                src={findProduct.image_url}
                alt={findProduct.product_name}
                className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.03]"
              />
            </figure>
          </div>
        </div>

        <div className="w-full space-y-8 lg:w-1/2 lg:pt-4">
          <ProductInfo findProduct={findProduct} />

          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-stone-200 pb-6 dark:border-stone-700">
            <div className="text-3xl font-medium tracking-tight text-stone-900 dark:text-white md:text-4xl">
              $
              {(
                findProduct.original_price -
                (findProduct.original_price * findProduct.discount) / 100
              ).toFixed(2)}
            </div>
            {findProduct.discount > 0 && (
              <>
                <div className="text-base text-stone-500 line-through dark:text-stone-400 md:text-lg">
                  ${findProduct.original_price}
                </div>
                <span className="text-sm font-medium text-[#C2530A] dark:text-[#FF7518]">
                  -{findProduct.discount.toFixed(0)}%
                </span>
              </>
            )}
          </div>

          <ProductOptions findProduct={findProduct} />

          <div className="flex flex-col gap-3">
            {isInCart(findProduct.product_id) ? (
              <button
                onClick={() => removeFromCart(findProduct.product_id)}
                className="btn-brand h-14 w-full"
              >
                Səbətdən Sil
              </button>
            ) : (
              <button
                onClick={() => addToCart(findProduct.product_id)}
                className="btn-brand h-14 w-full"
              >
                Səbətə Əlavə et
              </button>
            )}
            <button
              onClick={() => addToFavorites(findProduct.product_id)}
              className="flex h-14 w-full items-center justify-center gap-2 border border-stone-900 bg-transparent px-5 text-xs font-medium uppercase tracking-[0.2em] text-stone-900 transition-colors duration-200 hover:bg-stone-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-stone-900"
            >
              <FaRegHeart className="text-[16px]" aria-hidden="true" />
              Sevimlilərə Əlavə Et
            </button>
          </div>

          <DeliveryInfo />
        </div>
      </div>

      <ReviewandDescription findProduct={findProduct} />
    </div>
  );
}
