export const TimeBox = ({ value, label }) => (
  <div className="flex h-[68px] w-[68px] flex-col items-center justify-center rounded-xl bg-white/10 text-white">
    <span className="text-lg font-semibold">{String(value).padStart(2, "0")}</span>
    <span className="text-[11px] opacity-70">{label}</span>
  </div>
);
