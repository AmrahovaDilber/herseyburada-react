export default function TitleSubtitle({ title, subtitle, children }) {
  return (
    <div className="mb-6 md:mb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <div className="mb-3 flex items-center gap-3">
            
            <span className="text-sm font-medium text-[#FF7518]">
              {subtitle || "Hərşeyburada"}
            </span>
          </div>
          <p className="text-2xl font-semibold tracking-tight text-stone-900 md:text-3xl dark:text-white">
            {title}
          </p>
        </div>
        <div className="self-end md:self-auto">{children}</div>
      </div>
    </div>
  );
}
