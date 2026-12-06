export function AboutSection() {
  return (
    <section className="flex flex-col lg:flex-row justify-between items-center mb-16 lg:mb-28 gap-10 lg:gap-14">
      {/* Text Section */}
      <div className="w-full lg:w-1/2">
        <span className="mb-4 inline-block rounded-full bg-[#FF7518]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#FF7518]">
          Haqqımızda
        </span>
        <h1 className="mb-6 text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-4xl dark:text-white">
          Bizim <span className="text-[#ff9130]">hekayəmiz</span>
        </h1>

        <p className="mb-6 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300">
          <span className="font-semibold text-[#ff9130]">HərşeyBurada</span> — 2024-cü ildə qurulmuş və müasir texnologiyalarla təchiz edilmiş yeni nəsil onlayn alış-veriş platformasıdır. Məqsədimiz, müştərilərimizə geniş çeşiddə məhsullar təqdim edərək, rahat və sürətli alış-veriş təcrübəsi yaşatmaqdır. Biz bu layihəni təqdim edərək, hədəflərimizi sizinlə bölüşmək istəyirik.
        </p>

        <ul className="mb-6 space-y-3 text-base text-stone-700 sm:text-lg dark:text-stone-300">
          <li className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-card ring-1 ring-black/5 dark:bg-[#202020] dark:ring-white/10">
            <span className="mt-2 size-2.5 shrink-0 rounded-full bg-[#FF7518]" />
            Minlərlə məhsul seçimi ilə hər kəsə uyğun təkliflər.
          </li>
          <li className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-card ring-1 ring-black/5 dark:bg-[#202020] dark:ring-white/10">
            <span className="mt-2 size-2.5 shrink-0 rounded-full bg-[#FF7518]" />
            İstifadəçilər üçün asan, təhlükəsiz və sürətli alış-veriş imkanı.
          </li>
        </ul>

        <p className="text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300">
          <span className="font-semibold text-[#ff9130]">HərşeyBurada</span>, müştərilərinə ev əşyalarından modaya, elektronikadan gündəlik məhsullara qədər geniş məhsul çeşidi ilə mükəmməl alış-veriş təcrübəsi təqdim etməyi hədəfləyir.
        </p>
      </div>

      {/* Image Section */}
      <figure className="group relative w-full lg:w-1/2 h-[250px] sm:h-[350px] lg:h-[450px] xl:h-[560px]">
        <img
          className="relative h-full w-full rounded-xl object-cover shadow-sm transition duration-500 group-hover:-translate-y-1"
          src="/about.jpg"
          alt="HərşeyBurada haqqında şəkil"
        />
      </figure>
    </section>
  );
}
