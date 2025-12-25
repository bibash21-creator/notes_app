import React, { useState } from "react";
import { MdAdd, MdClose } from "react-icons/md";

export default function TagInput({ tags = [], setTags }) {
  const [inputValue, setInputValue] = useState("");

  const handleInputChange = (e) => setInputValue(e.target.value);

  const addNewTag = () => {
    if (inputValue.trim() !== "") {
      setTags([...tags, inputValue.trim()]);
      setInputValue("");
    }
  };

  const removeTag = (indexToRemove) => {
    setTags(tags.filter((_, index) => index !== indexToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addNewTag();
    }
  };

  return (
    <div className="space-y-3">
      {/* Tag list */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 text-white text-xs font-medium shadow-md animate-fadeIn"
            >
              #{tag}
              <button
                type="button"
                onClick={() => removeTag(index)}
                className="ml-1 text-white/70 hover:text-red-300 transition-colors duration-200"
                aria-label={`Remove ${tag}`}
              >
                <MdClose size={14} />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Input + Add button */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={inputValue}
          placeholder="Add a tag..."
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="flex-1 text-sm text-slate-700 bg-white border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400 transition-all duration-200"
        />

        <button
          type="button"
          onClick={addNewTag}
          className="w-9 h-9 flex items-center justify-center rounded-lg bg-gradient-to-r from-indigo-500 to-blue-500 text-white hover:scale-110 transition-transform duration-200 shadow-md"
          aria-label="Add tag"
        >
          <MdAdd size={18} />
        </button>
      </div>
    </div>
  );
}