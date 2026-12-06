import ContactInfoCard from "../componets/ui/ContactInfoCard";
import ContactForm from "../componets/ui/ContactForm";
import { Link } from "react-router-dom";
import { contactInfo } from "../data/categoriesData";



const ContactPage = () => {
  return (
    <main className="py-8">
      <nav className="mb-8 flex items-center gap-3 text-sm text-stone-500 dark:text-stone-400">
        <Link to="/" className="transition-colors hover:text-[#FF7518]">
          Ana Səhifə
        </Link>
        <span>/</span>
        <Link to="/contact" className="font-semibold text-stone-900 dark:text-white">
          Əlaqə
        </Link>
      </nav>
      <div className="mb-10">
        <span className="mb-3 inline-block rounded-full bg-[#FF7518]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#FF7518]">
          Bizimlə əlaqə
        </span>
        <h1 className="text-3xl font-semibold tracking-tight text-stone-900 md:text-4xl dark:text-white">
          Sizə necə kömək edə bilərik?
        </h1>
      </div>
      <div className="flex flex-col gap-8 md:flex-row">
        <div className="w-full space-y-8 rounded-xl bg-white px-6 py-10 shadow-card ring-1 ring-black/5 md:w-[360px] md:px-8 dark:bg-[#202020] dark:ring-white/10">
          {contactInfo.map((item, index) => (
            <ContactInfoCard
              key={index}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
        <div className="flex-1">
          <ContactForm />
        </div>
      </div>
    </main>
  );
};

export default ContactPage;
