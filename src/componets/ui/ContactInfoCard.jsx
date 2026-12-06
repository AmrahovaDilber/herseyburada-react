const ContactInfoCard = ({ icon, title, description }) => {
  return (
    <div className="border-b border-stone-200 pb-8 last:border-b-0 last:pb-0 dark:border-stone-700">
      <div className="mb-4 flex items-center">
        <div className="mr-4 flex size-12 items-center justify-center rounded-full bg-[#ff7518] text-white shadow-sm">
          <i className={`fa-solid ${icon} text-[18px]`} />
        </div>
        <p className="text-lg font-semibold text-stone-900 dark:text-white">{title}</p>
      </div>
      <div className="space-y-2 text-sm text-stone-600 dark:text-stone-300">
        {description}
      </div>
    </div>
  );
};

export default ContactInfoCard;
