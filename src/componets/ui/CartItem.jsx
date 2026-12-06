import { useContextApp } from "../../context/AppContext";
export default function CartItem({ product, count, setCount, updateProductCount, subtotal }) {
  const { removeFromCart } = useContextApp();

  const handleIncrement = () => {
    const newCount = count + 1;
    setCount(newCount);
    updateProductCount?.(product.product_id, newCount);
  };

  const handleDecrement = () => {
    if (count > 1) {
      const newCount = count - 1;
      setCount(newCount);
      updateProductCount?.(product.product_id, newCount);
    }
  }

  const handleRemove = () => {
    removeFromCart(product.product_id);
  };

  console.log(`Rendering CartItem for product ${product.product_id}: count=${count}, subtotal=${subtotal}`);

  const stepBtn =
    "flex h-9 w-9 items-center justify-center text-lg text-stone-800 transition-colors duration-200 hover:bg-stone-100 dark:text-stone-100 dark:hover:bg-stone-800";

  return (
    <div className="grid grid-cols-2 items-center gap-x-4 gap-y-4 border-b border-stone-200 py-6 text-stone-900 sm:grid-cols-[2fr_1fr_1fr_1fr_1fr] dark:border-stone-800 dark:text-white">
      <div className="col-span-2 flex items-center gap-4 sm:col-span-1">
        <img
          src={product.image_url}
          alt={product.product_name}
          className="h-24 w-20 shrink-0 rounded-xl bg-stone-100 object-cover sm:h-28 sm:w-24 dark:bg-[#1c1c1c]"
        />
        <span className="line-clamp-2 text-left text-sm font-medium leading-snug text-stone-900 sm:text-base dark:text-white">
          {product.product_name}
        </span>
      </div>
      <div className="text-sm text-stone-700 sm:text-base dark:text-stone-300">
        ${parseFloat(product.original_price).toFixed(2)}
      </div>
      <div className="inline-flex w-fit items-center justify-self-end border border-stone-300 sm:justify-self-start dark:border-stone-600">
        <button
          onClick={handleDecrement}
          aria-label="Sayı azalt"
          className={stepBtn}
        >
          −
        </button>
        <input
          type="text"
          inputMode="numeric"
          aria-label="Kəmiyyət"
          min="1"
          value={count}
          onChange={(e) => {
            const newCount = Math.max(1, parseInt(e.target.value) || 1);
            setCount(newCount);
            updateProductCount?.(product.product_id, newCount);
          }}
          className="h-9 w-10 border-x border-stone-300 bg-transparent text-center text-sm font-medium text-stone-900 outline-none dark:border-stone-600 dark:text-white"
        />
        <button
          onClick={handleIncrement}
          aria-label="Sayı artır"
          className={stepBtn}
        >
          +
        </button>
      </div>

      <div className="text-left text-base font-medium text-stone-900 sm:text-center dark:text-white">
        ${subtotal}
      </div>
      <div className="text-right sm:text-center">
        <button
          onClick={handleRemove}
          aria-label={`${product.product_name} məhsulunu səbətdən sil`}
          className="text-sm text-stone-700 underline underline-offset-4 transition-colors duration-200 hover:text-red-700 dark:text-stone-300 dark:hover:text-red-400"
        >
          Sil
        </button>
      </div>
    </div>
  );
}
