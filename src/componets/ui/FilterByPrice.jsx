import  { useState } from 'react';
import { useContextApp } from "../../context/AppContext";

const FilterByPrice = () => {
  const { handleFilterPrice } = useContextApp();
  const [priceRange, setPriceRange] = useState(2000);

  const handlePriceChange = (e) => {
    const newPrice = parseInt(e.target.value);
    setPriceRange(newPrice);
    handleFilterPrice(newPrice);
  };

  return (
    <div>
      <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-stone-900 dark:text-white">
        Qiymət
      </h2>
      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-stone-700 dark:text-stone-300">
            $0
          </span>
          <span className="h-px flex-1 mx-3 bg-stone-200 dark:bg-stone-700" />
          <span className="font-medium text-stone-900 dark:text-white">
            ${priceRange}
          </span>
        </div>
        <input
          type="range"
          aria-label="Maksimum qiymət"
          min={0}
          max={2000}
          value={priceRange}
          onChange={handlePriceChange}
          className="h-1 w-full cursor-pointer appearance-none bg-stone-300 accent-[#FF7518] dark:bg-stone-700"
        />
      </div>
    </div>
  );
};

export default FilterByPrice;
