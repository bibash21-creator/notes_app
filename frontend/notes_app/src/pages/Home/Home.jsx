import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar/Navbar";
import NoteCard from "../../components/Cards/NoteCard";
import { MdAdd } from "react-icons/md";
import AddEditNotes from "../Home/AddEditNotes";
import Modal from "react-modal";
import SearchBar from "../../components/SearchBar/SearchBar"; // ✅ import SearchBar

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // ✅ search state
  const [openAddEditModal, setOpenAddEditModal] = useState({
    isShown: false,
    type: "add",
    data: null,
  });

  // ✅ Fetch notes from backend
  const fetchNotes = async () => {
    try {
      const response = await fetch("/api/notes", { credentials: "include" });
      const data = await response.json();
      if (response.ok) {
        setNotes(data.notes);
      }
    } catch (err) {
      console.error("Failed to fetch notes", err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // ✅ Delete note
  const handleDelete = async (noteId) => {
    try {
      const response = await fetch(`/api/notes/${noteId}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await response.json();

      if (response.ok) {
        setNotes((prev) => prev.filter((note) => note._id !== noteId));
      } else {
        console.error(data.message);
      }
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  // ✅ Pin/unpin note
  const handlePin = async (noteId, currentPinned) => {
    try {
      const response = await fetch(`/api/notes/${noteId}/pin`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ isPinned: !currentPinned }),
      });
      const data = await response.json();

      if (response.ok) {
        setNotes((prev) =>
          prev.map((note) =>
            note._id === noteId ? { ...note, isPinned: !currentPinned } : note
          )
        );
      } else {
        console.error(data.message);
      }
    } catch (err) {
      console.error("Pin toggle failed", err);
    }
  };

  // ✅ Search logic (local filtering)
  const handleSearch = () => {
    if (!searchTerm) {
      fetchNotes(); // reload all notes if search is cleared
      return;
    }
    setNotes((prev) =>
      prev.filter(
        (note) =>
          note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
          note.tags.some((tag) =>
            tag.toLowerCase().includes(searchTerm.toLowerCase())
          )
      )
    );
  };

  const onClearSearch = () => {
    setSearchTerm("");
    fetchNotes(); // reload all notes
  };

  const closeModal = () => {
    setOpenAddEditModal({ isShown: false, type: "add", data: null });
    fetchNotes(); // refresh notes after modal closes (add/edit)
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-slate-50 to-white">
        <main className="container mx-auto px-6 py-10">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Your Notes
            </h1>

            {/* ✅ Search bar */}
            <SearchBar
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClearSearch={onClearSearch}
              handleSearch={handleSearch}
            />
          </div>

          {/* ✅ Render notes dynamically */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <NoteCard
                key={note._id}
                title={note.title}
                date={new Date(note.createdAt).toLocaleDateString()}
                content={note.content}
                tags={note.tags}
                isPinned={note.isPinned}
                onEdit={() =>
                  setOpenAddEditModal({ isShown: true, type: "edit", data: note })
                }
                onDelete={() => handleDelete(note._id)}
                onPinNote={() => handlePin(note._id, note.isPinned)}
              />
            ))}
          </div>
        </main>

        {/* Floating Add Button */}
        <button
          className="fixed bottom-8 right-8 w-16 h-16 flex items-center justify-center 
                     rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 
                     text-white shadow-lg hover:shadow-xl hover:scale-110 
                     transition-transform duration-300 animate-bounce"
          onClick={() =>
            setOpenAddEditModal({ isShown: true, type: "add", data: null })
          }
        >
          <MdAdd className="text-3xl" />
        </button>

        {/* Modal */}
        <Modal
          isOpen={openAddEditModal.isShown}
          onRequestClose={closeModal}
          style={{
            overlay: {
              backgroundColor: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(6px)",
            },
          }}
          contentLabel="Add or Edit Note"
          className="relative w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl 
                     bg-white rounded-xl shadow-2xl mx-auto p-6 mt-20 
                     animate-fadeInScale overflow-y-auto border border-transparent 
                     bg-clip-padding [background-image:linear-gradient(white,white),linear-gradient(to right,indigo,blue,purple)] 
                     [background-origin:border-box] [background-clip:content-box,border-box]"
        >
          <AddEditNotes
            type={openAddEditModal.type}
            noteData={openAddEditModal.data}
            onClose={closeModal}
          />
        </Modal>
      </div>
    </>
  );
}