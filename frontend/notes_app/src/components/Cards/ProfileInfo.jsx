import { getInitials } from "../../utils/helper";

export default function ProfileInfo({ user, onLogout }) {
  return (
    <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
      {/* Avatar */}
      <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-500 text-white font-medium text-sm">
        {getInitials(user?.name || user?.email || "U")}
      </div>

      {/* User Info */}
      <div className="flex items-center gap-2">
        <p className="text-sm font-medium text-slate-800">
          {user?.name || user?.email}
        </p>
        <button
          onClick={onLogout}
          className="text-xs text-slate-500 hover:text-red-600 transition cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
}