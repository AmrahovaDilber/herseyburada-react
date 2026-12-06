import { useContextApp } from "../../context/AppContext";

const colors = [
  { bgColorClass: "bg-white-600", name: "Ağ" },
  { bgColorClass: "bg-black", name: "Qara" },
  { bgColorClass: "bg-gray-500", name: "Boz" },
  { bgColorClass: "bg-red-600", name: "Qırmızı" },
  { bgColorClass: "bg-blue-600", name: "Mavi" },
  { bgColorClass: "bg-orange-500", name: "Narinci" },
  { bgColorClass: "bg-green-600", name: "Yaşıl" },
  { bgColorClass: "bg-yellow-600", name: "Sarı" },
];

const FilterByColor = () => {
  const { handleColorChange, selectedColors } = useContextApp();

  return (
    <div>
      <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-stone-900 dark:text-white">
        Rəng
      </h2>
      <ul className="flex flex-wrap gap-2">
        {colors.map(({ bgColorClass, name }) => {
          const isSelected = selectedColors.includes(name);
          return (
            <li key={name}>
              <label
                className={`flex cursor-pointer items-center gap-2 border py-1.5 pl-2 pr-3 text-sm transition-colors duration-200 ${
                  isSelected
                    ? "border-stone-900 bg-stone-900 text-white dark:border-white dark:bg-white dark:text-stone-900"
                    : "border-stone-200 text-stone-700 hover:border-stone-900 dark:border-stone-700 dark:text-stone-300 dark:hover:border-white"
                }`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={isSelected}
                  onChange={() => handleColorChange(name)}
                />
                <span
                  className={`inline-block h-4 w-4 rounded-full border border-stone-300 ${bgColorClass} ${
                    name === "Ağ" ? "bg-white" : ""
                  }`}
                />
                {name}
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default FilterByColor;
