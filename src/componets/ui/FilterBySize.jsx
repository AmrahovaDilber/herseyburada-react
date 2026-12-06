import { useContextApp } from "../../context/AppContext";

const sizes = [
  { size: "S", count: 6 },
  { size: "M", count: 20 },
  { size: "L", count: 7 },
  { size: "XL", count: 16 },
  { size: "2XL", count: 10 },
  { size: "3XL", count: 2 },
  { size: "4XL", count: 2 },
];

const FilterBySize = () => {
  const { selectedSizes, handleSizeChange } = useContextApp();

  return (
    <div>
      <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-stone-900 dark:text-white">
        Ölçü
      </h2>
      <ul className="flex flex-wrap gap-2">
        {sizes.map(({ size }) => {
          const isSelected = selectedSizes.includes(size);
          return (
            <li key={size}>
              <label
                className={`flex h-10 min-w-[46px] cursor-pointer items-center justify-center border px-3 text-sm transition-colors duration-200 ${
                  isSelected
                    ? "border-stone-900 bg-stone-900 text-white dark:border-white dark:bg-white dark:text-stone-900"
                    : "border-stone-200 bg-transparent text-stone-700 hover:border-stone-900 dark:border-stone-700 dark:text-stone-200 dark:hover:border-white"
                }`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={isSelected}
                  onChange={() => handleSizeChange(size)}
                />
                {size}
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default FilterBySize;
