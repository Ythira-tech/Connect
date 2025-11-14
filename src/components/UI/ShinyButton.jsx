export const ShinyButton = ({ children, onClick, className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`relative inline-flex items-center justify-center px-8 py-4 overflow-hidden font-bold text-white rounded-2xl group ${className}`}
    >
      {/* Shine Layer */}
      <span className="absolute inset-0 w-full h-full transition duration-300 ease-out opacity-0 bg-gradient-to-br from-green-300 via-green-400 to-green-600 group-hover:opacity-100"></span>
      
      {/* Top Layer */}
      <span className="absolute top-0 left-0 w-full bg-gradient-to-b from-white to-transparent opacity-20 h-1/3"></span>
      
      {/* Bottom Layer */}
      <span className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-white to-transparent opacity-20"></span>
      
      {/* Button Content */}
      <span className="absolute bottom-0 left-0 w-full h-full transition-all duration-300 ease-in-out delay-150 bg-green-600 rounded-2xl group-hover:bg-green-700 group-hover:-translate-y-1 group-hover:scale-110"></span>
      
      <span className="absolute inset-0 w-full h-full border border-green-500 rounded-2xl"></span>
      
      <span className="relative z-10 font-semibold tracking-wide">{children}</span>
    </button>
  );
};