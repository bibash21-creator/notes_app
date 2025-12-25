import { FaSearch } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";

export default function SearchBar({
  value,
  onChange,
  onClearSearch,
  handleSearch,
}) {
  return (
    <div className="w-80 flex items-center px-4 py-2 rounded-lg bg-white/70 backdrop-blur-md border border-slate-200 shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-400 transition-all duration-300">
      {/* Input */}
      <input
        type="text"
        placeholder="Search notes..."
        className="w-full text-sm text-slate-700 bg-transparent outline-none placeholder-slate-400"
        value={value}
        onChange={onChange}
      />

      {/* Clear button */}
      {value && (
        <IoMdClose
          className="text-lg text-slate-400 cursor-pointer hover:text-red-500 transition-colors duration-200 mr-2"
          onClick={onClearSearch}
          aria-label="Clear search"
        />
      )}

      {/* Search button */}
      <FaSearch
        className="text-slate-400 cursor-pointer hover:text-indigo-600 transition-transform duration-200 hover:scale-110"
        onClick={handleSearch}
        aria-label="Search"
      />
    </div>
  );
}