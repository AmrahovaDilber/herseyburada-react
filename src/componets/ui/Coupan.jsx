export default function Coupon({ handleApply, text, setText }) {
  return (
    <div className="w-full border border-stone-300 p-6 dark:border-stone-700">
      <label
        htmlFor="coupon-code"
        className="mb-4 block text-xs font-medium uppercase tracking-[0.15em] text-stone-900 dark:text-white"
      >
        Promo kod
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          onChange={(e) => setText(e.target.value)}
          value={text}
          type="text"
          id="coupon-code"
          placeholder="Kupon kodu"
          className="h-12 w-full border border-stone-300 bg-white px-4 text-sm text-stone-900 placeholder-stone-500 outline-none transition-colors duration-200 focus:border-stone-900 dark:border-stone-600 dark:bg-[#161616] dark:text-white dark:focus:border-white"
        />
        <button
          onClick={handleApply}
          id="apply-coupon"
          className="btn-brand h-12 shrink-0 !rounded-none !px-6 !py-0 text-xs uppercase tracking-[0.15em]"
        >
          Tətbiq et
        </button>
      </div>
      <p className="mt-4 text-sm text-stone-600 dark:text-stone-400">
        <span
          id="coupon-text"
          className="font-medium text-[#C2530A] dark:text-[#FF9130]"
        >
          &quot;BURADA&quot;
        </span>{" "}
        kodundan istifadə edərək çatdırılmanı pulsuz et
      </p>
    </div>
  );
}
