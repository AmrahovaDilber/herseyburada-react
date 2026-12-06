import { useState } from "react";
import FilterByColor from "./FilterByColor";
import FilterByPrice from "./FilterByPrice";
import FilterBySize from "./FilterBySize";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import FilterProductSubCategories from "./FilterProductCategories ";

export default function ProductsSidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="md:hidden fixed bottom-20 left-4 z-40 flex items-center gap-2 bg-[#FF7518] px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-stone-950 transition-colors duration-200 hover:bg-[#e8670f]"
        aria-label="Filtrləri aç"
        aria-expanded={isOpen}
      >
        <HiOutlineMenuAlt3 className="w-5 h-5" />
        Filtrlər
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-[100vh] transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 w-[280px] md:w-[260px] md:shrink-0 overflow-y-auto md:sticky md:top-24 md:h-auto md:max-h-[calc(100vh-7rem)] md:self-start space-y-8 divide-y divide-stone-200 dark:divide-stone-800 border-r border-stone-200 dark:border-stone-800 p-5 md:border-r-0 md:p-0 md:pr-8 bg-white dark:bg-[#121212] z-50 transition-transform duration-300 ease-in-out [&>*:not(:first-child)]:pt-8`}
      >
        <div className="flex items-center justify-between md:hidden">
          <span className="text-xl font-light tracking-tight text-stone-900 dark:text-white">
            Filtrlər
          </span>
          <button
            onClick={toggleSidebar}
            className="p-1.5 text-stone-600 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
            aria-label="Filtrləri bağla"
          >
            ✕
          </button>
        </div>
        {/* Filters */}
        <FilterProductSubCategories />
        <FilterByPrice />
        <FilterByColor />
        <FilterBySize />
      </div>

      {/* Overlay for Mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={toggleSidebar}
          aria-label="Close Sidebar"
        ></div>
      )}
    </>
  );
}
