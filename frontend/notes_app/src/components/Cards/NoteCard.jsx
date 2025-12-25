import { MdOutlinePushPin, MdCreate, MdDelete } from "react-icons/md";

export default function NoteCard({
  title,
  date,
  content,
  tags,
  isPinned,
  onEdit,
  onDelete,
  onPinNote,
}) {
  return (
    <div className="group relative bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-1">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h6 className="text-base font-semibold text-slate-800">{title}</h6>
          <span className="text-xs text-slate-500">{date}</span>
        </div>

        <button
          onClick={onPinNote}
          aria-label="Pin note"
          className="p-2 rounded-full hover:bg-slate-100 transition"
        >
          <MdOutlinePushPin
            className={`text-lg transition-transform duration-200 ${
              isPinned ? "text-blue-600 scale-110" : "text-slate-300"
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <p className="text-sm text-slate-600 mt-3 line-clamp-3">
        {content}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4">
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {Array.isArray(tags)
            ? tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 text-xs rounded-full bg-blue-50 text-blue-600 font-medium"
                >
                  #{tag}
                </span>
              ))
            : <span className="text-xs text-slate-500">{tags}</span>}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onEdit}
            aria-label="Edit note"
            className="p-2 rounded-full hover:bg-green-50 transition"
          >
            <MdCreate className="text-lg text-slate-500 hover:text-green-600" />
          </button>
          <button
            onClick={onDelete}
            aria-label="Delete note"
            className="p-2 rounded-full hover:bg-red-50 transition"
          >
            <MdDelete className="text-lg text-slate-500 hover:text-red-600" />
          </button>
        </div>
      </div>
    </div>
  );
}