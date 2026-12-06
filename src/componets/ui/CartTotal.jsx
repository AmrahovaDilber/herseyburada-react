export default function CartTotal({ subtotal, isCouponApplied }) {
  const shippingCost = isCouponApplied ? 0 : 25.0;
  const total = parseFloat(subtotal) + shippingCost;

  return (
    <div className="w-full border border-stone-300 p-6 sm:p-8 dark:border-stone-700">
      <h3 className="mb-6 text-xs font-medium uppercase tracking-[0.15em] text-stone-900 dark:text-white">
        Səbət cəmi
      </h3>
      <div className="flex justify-between border-b border-stone-200 pb-4 dark:border-stone-800">
        <span className="text-sm text-stone-600 dark:text-stone-400">Cəmi</span>
        <span
          id="subtotal"
          className="text-sm text-stone-900 dark:text-stone-100"
        >
          ${subtotal}
        </span>
      </div>
      <div className="flex justify-between border-b border-stone-200 py-4 dark:border-stone-800">
        <span className="text-sm text-stone-600 dark:text-stone-400">Çatdırılma</span>
        <span
          id="shipping"
          className={`text-sm ${
            isCouponApplied
              ? "font-medium text-emerald-700 dark:text-emerald-400"
              : "text-stone-900 dark:text-stone-100"
          }`}
        >
          ${shippingCost.toFixed(2)}
        </span>
      </div>
      <div className="flex items-baseline justify-between pt-4">
        <span className="text-xs font-medium uppercase tracking-[0.15em] text-stone-900 dark:text-white">
          Ümumi cəm
        </span>
        <span
          id="total"
          className="text-2xl font-light text-stone-900 dark:text-white"
        >
          ${total.toFixed(2)}
        </span>
      </div>
    </div>
  );
}
