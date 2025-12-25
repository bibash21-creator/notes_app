import ProfileInfo from "../Cards/ProfileInfo";
import { useNavigate } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";
import { useState } from "react";
import { MdOutlineNote } from "react-icons/md"; // ✅ relevant note icon

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const onLogout = () => {
    navigate("/login");
  };

  const handleSearch = () => {
    // implement search logic
  };

  const onClearSearch = () => {
    setSearchQuery("");
  };

  return (
    <header className="sticky top-0 z-50 bg-white backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="flex items-center justify-between px-6 py-3">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <MdOutlineNote className="text-indigo-600 text-2xl hover:scale-110 transition-transform duration-200" />
          <h2 className="text-lg md:text-xl font-bold text-slate-800 tracking-wide hover:text-indigo-600 transition-colors duration-200">
            Notes
          </h2>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-md mx-6">
          <SearchBar
            value={searchQuery}
            onChange={({ target }) => setSearchQuery(target.value)}
            handleSearch={handleSearch}
            onClearSearch={onClearSearch}
          />
        </div>

        {/* Profile */}
        <ProfileInfo onLogout={onLogout} />
      </div>
    </header>
  );
}