const sectionTitle =
  "text-2xl font-semibold mt-10 mb-4 border-l-4 border-[#FF7518] pl-4 text-stone-900 dark:text-white";
const paragraph =
  "mb-4 leading-relaxed text-base text-stone-600 dark:text-stone-300";

export default function TermsOfService() {
  return (
    <main className="min-h-screen py-10">
      <div className="max-w-3xl mx-auto mb-8">
        <p className="text-sm font-semibold tracking-wide text-[#FF7518]">
          Hüquqi
        </p>
      </div>
      <div className="max-w-3xl mx-auto rounded-xl bg-white dark:bg-[#202020] shadow-card ring-1 ring-black/5 dark:ring-white/10 p-6 sm:p-10">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6 text-stone-900 dark:text-white">
          İstifadə Şərtləri
        </h1>
        <p className={`${paragraph} text-lg`}>
          Bu istifadə şərtləri <strong>Herseyburada</strong> veb saytına giriş
          və istifadə ilə bağlı qaydaları müəyyən edir. Bu şərtləri qəbul
          edərək, saytımızın şərtləri ilə razı olduğunuzu təsdiqləyirsiniz.
        </p>
        <h2 className={sectionTitle}>Ümumi Qaydalar</h2>
        <p className={paragraph}>
          Veb saytımızı istifadə edərkən, bütün müvafiq qanunlara riayət
          etməlisiniz. Saytımızın hər hansı bir hissəsini izinsiz istifadə
          etməmək, onun təhlükəsizliyini pozmamaq və digər istifadəçilərin
          hüquqlarına hörmət etmək vacibdir.
        </p>
        <h2 className={sectionTitle}>Qadağalar</h2>
        <p className={paragraph}>
          Saytımızda hər hansı bir qeyri-qanuni fəaliyyətə yol verməmək, spam və
          ya digər zərərli proqramlardan istifadə etməmək qadağandır. Ayrıca,
          saytımızın və digər istifadəçilərin məlumatlarına izinsiz giriş
          qadağandır.
        </p>
        <h2 className={sectionTitle}>Məsuliyyət Məhdudiyyətləri</h2>
        <p className={paragraph}>
          Saytımızda təqdim edilən məlumatların doğruluğunu təmin etmək üçün
          çalışırıq, amma səhv və ya qeyri-dəqiq məlumatlardan məsuliyyət
          daşımırıq. Saytımızı istifadə etməklə, riskləri qəbul etdiyinizi başa
          düşürsünüz.
        </p>
        <h2 className={sectionTitle}>Dəyişikliklər</h2>
        <p className={paragraph}>
          Bu şərtlər hər zaman dəyişdirilə bilər. İstifadəçilərə şərtlərdəki
          dəyişikliklər barədə məlumat verəcəyik, amma siz də mütəmadi olaraq
          şərtləri yoxlamalısınız.
        </p>
        <h2 className={sectionTitle}>Əlaqə</h2>
        <p className={paragraph}>
          İstifadə şərtləri ilə bağlı hər hansı bir sualınız varsa, bizimlə
          əlaqə saxlamaqdan çəkinməyin. Əlaqə məlumatlarımızı veb saytımızın
          &quot;Əlaqə&quot; bölməsində tapa bilərsiniz.
        </p>
      </div>
    </main>
  );
}
