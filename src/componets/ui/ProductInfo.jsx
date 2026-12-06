function ProductInfo({ findProduct }) {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-light leading-tight tracking-tight text-stone-900 dark:text-[#fff] sm:text-4xl lg:text-5xl">
        {findProduct.product_name}
      </h1>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <div
          role="img"
          aria-label="Reytinq: 5 ulduzdan 3"
          className="inline-flex space-x-1 text-sm text-amber-400"
        >
          <i className="fa-solid fa-star" />
          <i className="fa-solid fa-star" />
          <i className="fa-solid fa-star" />
          <i className="fa-regular fa-star" />
          <i className="fa-regular fa-star" />
        </div>

        {findProduct.stockStatus && (
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-green-800 dark:text-green-400">
            <span className="h-1.5 w-1.5 rounded-full bg-green-700 dark:bg-green-400" aria-hidden="true" />
            {findProduct.stockStatus}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductInfo;
