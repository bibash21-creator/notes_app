import TagInput from "../../components/Input/TagInput";
import { useState } from "react";
import { MdClose } from "react-icons/md";

export default function AddEditNotes({ noteData, type, onClose }) {
  const [title, setTitle] = useState(noteData?.title || "");
  const [content, setContent] = useState(noteData?.content || "");
  const [tags, setTags] = useState(noteData?.tags || []);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Add new note
  const addNewNote = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ title, content, tags }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Failed to add note");
        setLoading(false);
        return;
      }

      setLoading(false);
      setTitle("");
      setContent("");
      setTags([]);
      onClose();
    } catch (err) {
      console.error("Add note error:", err);
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  // Edit existing note
  const editNote = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/notes/${noteData._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ title, content, tags }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.message || "Failed to update note");
        setLoading(false);
        return;
      }

      setLoading(false);
      onClose();
    } catch (err) {
      console.error("Edit note error:", err);
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  const handleAddNote = () => {
    if (!title) {
      setError("Please enter the title");
      return;
    }
    if (!content) {
      setError("Please enter the content");
      return;
    }
    setError("");

    if (type === "edit") {
      editNote();
    } else {
      addNewNote();
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-50">
      <div className="relative bg-white rounded-xl shadow-2xl p-6 w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl animate-fadeInScale">
        {/* Close button */}
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center absolute -top-3 -right-3 bg-slate-100 hover:bg-red-100 transition"
          onClick={onClose}
          aria-label="Close modal"
        >
          <MdClose className="text-lg text-slate-500 hover:text-red-500 transition" />
        </button>

        {/* Title input */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-slate-600">TITLE</label>
          <input
            type="text"
            className="text-base md:text-lg font-medium text-slate-800 border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400 transition"
            placeholder="Go to Gym at 5:00 PM"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Content textarea */}
        <div className="flex flex-col gap-2 mt-4">
          <label className="text-xs font-semibold text-slate-600">CONTENT</label>
          <textarea
            className="text-sm md:text-base text-slate-700 border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400 transition resize-none"
            placeholder="Write your note content..."
            rows={6}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          ></textarea>
        </div>

        {/* Tags input */}
        <div className="mt-4">
          <label className="text-xs font-semibold text-slate-600">TAGS</label>
          <TagInput tags={tags} setTags={setTags} />
        </div>

        {/* Error message */}
        {error && (
          <p className="text-red-500 text-xs font-medium pt-3 animate-pulse">
            {error}
          </p>
        )}

        {/* Submit button */}
        <button
          className="w-full mt-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 via-blue-500 to-purple-500 text-white font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-transform duration-200 disabled:opacity-50"
          onClick={handleAddNote}
          disabled={loading}
        >
          {loading ? "Saving..." : type === "edit" ? "Update Note" : "Add Note"}
        </button>
      </div>
    </div>
  );
}