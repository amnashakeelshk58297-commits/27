"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import Image from "next/image";

export default function Home() {
  const [text, setText] = useState("");
  const [notes, setNotes] = useState<string[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  // Add or Update Note
  const handleSave = () => {
    if (!text) return;

    if (editIndex !== null) {
      const updated = [...notes];
      updated[editIndex] = text;
      setNotes(updated);
      setEditIndex(null);
    } else {
      setNotes([...notes, text]);
    }

    setText("");
  };

  // Delete Note
  const deleteNote = (index: number) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  // Edit Note
  const editNote = (index: number) => {
    setText(notes[index]);
    setEditIndex(index);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <Navbar />

      <h1>Notes App 📝</h1>

      {/* Image */}
      <Image
        src="/note.jpg"
        alt="note"
        width={200}
        height={150}
      />

      <br /><br />

      <input
        placeholder="Write note..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleSave}>
        {editIndex !== null ? "Update ✏️" : "Add ➕"}
      </button>

      <div style={{ marginTop: "20px" }}>
        {notes.map((n, i) => (
          <div
            key={i}
            style={{
              background: "#f2f2f2",
              margin: "10px auto",
              padding: "10px",
              width: "220px",
            }}
          >
            <p>{n}</p>

            <button onClick={() => editNote(i)}>Edit ✏️</button>
            <button onClick={() => deleteNote(i)}>Delete ❌</button>
          </div>
        ))}
      </div>
    </div>
  );
}