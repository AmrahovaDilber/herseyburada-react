import { useContextApp } from "../../context/AppContext";

const FilterProductCategories = () => {
  const { allData, selectedCategories, handleCategoryChange } = useContextApp();

  return (
    <div>
      <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-stone-900 dark:text-white">
        Kateqoriyalar
      </h2>
      <ul className="max-h-[240px] space-y-0.5 overflow-y-auto pr-1">
        {allData.kateqoriyalar.map((category) => {
          const isActive = selectedCategories.includes(category.kateqoriya_adı);
          return (
            <li key={category.kateqoriya_id}>
              <label
                className={`flex cursor-pointer items-center py-1.5 transition-colors duration-200 ${
                  isActive
                    ? "text-stone-950 dark:text-white"
                    : "hover:text-stone-950 dark:hover:text-white"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={() => handleCategoryChange(category.kateqoriya_adı)}
                  className="mr-3 h-4 w-4 cursor-pointer accent-[#FF7518]"
                />
                <span
                  className={`text-sm transition-colors duration-200 ${
                    isActive
                      ? "font-medium text-stone-950 dark:text-white"
                      : "text-stone-600 dark:text-stone-300"
                  }`}
                >
                  {category.kateqoriya_adı}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default FilterProductCategories;
