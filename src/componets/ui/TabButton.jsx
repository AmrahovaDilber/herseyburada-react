export default function TabButton({label, activeTab, setActiveTab }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={activeTab === label}
      className={`relative -mb-px border-b px-1 py-3 text-xs font-medium uppercase tracking-[0.15em] transition-colors duration-200 sm:text-sm ${
        activeTab === label
          ? "border-stone-900 text-stone-900 dark:border-white dark:text-white"
          : "border-transparent text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
      }`}
      onClick={() => setActiveTab(label)}
    >
      {label}
    </button>
  );
}
