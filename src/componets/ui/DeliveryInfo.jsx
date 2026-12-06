function DeliveryInfo() {
  return (
    <div className="w-full divide-y divide-stone-200 border-y border-stone-200 dark:divide-stone-700 dark:border-stone-700">
      <div className="flex items-start gap-4 py-5">
        <div className="flex h-6 w-6 shrink-0 items-center justify-center text-stone-900 dark:text-white">
          <i className="fa-solid fa-truck text-lg" aria-hidden="true" />
        </div>
        <div>
          <h4 className="text-sm font-medium text-stone-900 dark:text-white">
            Pulsuz Çatdırılma{" "}
          </h4>
          <p className="mt-1 text-sm text-stone-600 dark:text-[#c7c6c6]">
            Çatdırılma Mövcudluğu üçün poçt kodunuzu daxil edin
          </p>
        </div>
      </div>
      <div className="flex items-start gap-4 py-5">
        <div className="flex h-6 w-6 shrink-0 items-center justify-center">
          <img src="/Icon-return.svg" alt="" className="h-6 w-6 dark:rounded-full dark:bg-[#fff] dark:p-0.5" />
        </div>
        <div>
          <h4 className="text-sm font-medium text-stone-900 dark:text-white">Geri Çatdırılma</h4>
          <p className="mt-1 text-sm text-stone-600 dark:text-[#c7c6c6]">
            30 Gün ərzində Pulsuz Çatdırılma. Təfərrüatlar
          </p>
        </div>
      </div>
    </div>
  );
}

export default DeliveryInfo;
