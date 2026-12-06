export function StatCard({ iconSrc, value, description }) {
  return (
    <div className="group flex min-h-[230px] cursor-pointer flex-col items-center rounded-xl bg-white px-4 py-6 text-center shadow-card ring-1 ring-black/5 transition-all duration-300 hover:shadow-card-hover dark:bg-[#202020] dark:ring-white/10">
      <div className="mb-6 flex size-[72px] shrink-0 items-center justify-center rounded-full bg-[#FF7518]/20">
        <div className="flex size-[54px] items-center justify-center rounded-full bg-black transition-colors duration-300 group-hover:bg-[#FF7518]">
          <figure className="size-[34px] px-[3px] py-[3px]">
            <img src={iconSrc} alt="" />
          </figure>
        </div>
      </div>
      <span className="mb-2 text-[32px] font-semibold tracking-tight text-stone-900 dark:text-white">
        {value}
      </span>
      <p className="text-sm text-stone-500 dark:text-stone-400">{description}</p>
    </div>
  );
}
