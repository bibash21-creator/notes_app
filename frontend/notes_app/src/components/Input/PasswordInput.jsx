import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

export default function PasswordInput({ value, onChange, placeholder }) {
  const [isShowPassword, setIsShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setIsShowPassword(!isShowPassword);
  };

  return (
    <div className="flex items-center border border-slate-300 rounded-lg px-4 py-2 bg-white shadow-sm focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all duration-200">
      <input
        value={value}
        onChange={onChange}
        type={isShowPassword ? "text" : "password"}
        placeholder={placeholder || "Password"}
        className="w-full text-sm text-slate-700 bg-transparent outline-none placeholder-slate-400"
      />

      <button
        type="button"
        onClick={toggleShowPassword}
        className="ml-2 text-slate-400 hover:text-blue-600 transition"
        aria-label={isShowPassword ? "Hide password" : "Show password"}
      >
        {isShowPassword ? (
          <FaRegEye size={20} />
        ) : (
          <FaRegEyeSlash size={20} />
        )}
      </button>
    </div>
  );
}