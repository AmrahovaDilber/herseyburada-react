import { useState } from "react";

const colors = [
  { bgColorClass: "bg-white", name: "Ağ" },
  { bgColorClass: "bg-black", name: "Qara" },
  { bgColorClass: "bg-gray-500", name: "Boz" },
  { bgColorClass: "bg-red-600", name: "Qırmızı" },
  { bgColorClass: "bg-blue-600", name: "Mavi" },
  { bgColorClass: "bg-orange-500", name: "Narinci" },
  { bgColorClass: "bg-green-600", name: "Yaşıl" },
  { bgColorClass: "bg-yellow-600", name: "Sarı" },
];

function ProductOptions({ findProduct }) {
  const [selectedColor, setSelectedColor] = useState(findProduct.colors[0] || "");

  const handleColorChange = (colorName) => {
    if (findProduct.colors.includes(colorName)) {
      setSelectedColor(colorName);
    }
  };


  const availableColors = colors.filter(color => findProduct.colors.includes(color.name));

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="text-xs font-medium uppercase tracking-[0.15em] text-stone-600 dark:text-stone-400">
          Rəng
          {selectedColor ? (
            <span className="ml-2 normal-case tracking-normal text-stone-900 dark:text-white">
              {selectedColor}
            </span>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-2">
          {availableColors.map((color, index) => {
            const isSelected = selectedColor === color.name;

            return (
              <button
                type="button"
                key={index}
                aria-label={color.name}
                aria-pressed={isSelected}
                className={`flex h-11 w-11 items-center justify-center border transition-colors duration-200 ${
                  isSelected
                    ? "border-stone-900 dark:border-white"
                    : "border-stone-200 hover:border-stone-500 dark:border-stone-700 dark:hover:border-stone-400"
                }`}
                onClick={() => handleColorChange(color.name)}
              >
                <span
                  className={`block h-7 w-7 border border-stone-300 dark:border-stone-600 ${color.bgColorClass}`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <div className="text-xs font-medium uppercase tracking-[0.15em] text-stone-600 dark:text-stone-400">
          Ölçülər
        </div>
        <div className="flex flex-wrap gap-2">
          {findProduct.sizes.map((size, index) => (
            <div
              key={index}
              className="flex h-11 min-w-[44px] items-center justify-center border border-stone-200 px-3 text-sm text-stone-800 transition-colors duration-200 hover:border-stone-900 dark:border-stone-700 dark:text-[#fff] dark:hover:border-white"
            >
              {size}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductOptions;
