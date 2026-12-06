import { StatsGrid } from "../componets/ui/StatsGrid";
import { AboutSection } from "../componets/ui/AboutSection";
import Services from "../componets/ui/Services";
import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <main className="w-full mx-auto pt-8 font-poppins">
      <nav className="mb-8 flex items-center gap-3 text-sm text-stone-500 dark:text-stone-400">
        <Link to="/" className="transition-colors hover:text-[#FF7518]">
          Ana Səhifə
        </Link>
        <span>/</span>
        <Link to="/about" className="font-semibold text-stone-900 dark:text-white">
          Haqqımızda
        </Link>
      </nav>
      <AboutSection />
      <StatsGrid />
      <Services />
    </main>
  );
}
