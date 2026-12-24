function RoundedIconBtn({Icon, label, href, onClick, type = "button", disabled = false}) {
  const className = "group min-h-11 border border-green-700 flex shadow-md justify-center rounded-full px-4 sm:px-6 transition-all py-2 sm:py-2.5 bg-green-600 hover:cursor-pointer hover:bg-green-700 w-full items-center disabled:opacity-60 disabled:cursor-not-allowed";

  if (href) {
    return (
      <a href={href} className={className}>
        <span className="text-sm sm:text-base font-medium text-white">{label}</span>
        <Icon className="text-white w-4 h-4 sm:w-4 sm:h-4 ml-2 sm:ml-3 mr-1 font-semibold transform transition-transform group-hover:translate-x-1" />
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={className}>
      <span className="text-sm sm:text-base font-medium text-white">{label}</span>
      <Icon className="text-white w-4 h-4 sm:w-4 sm:h-4 ml-2 sm:ml-3 mr-1 font-semibold transform transition-transform group-hover:translate-x-1" />
    </button>
  );
}

export default RoundedIconBtn;
