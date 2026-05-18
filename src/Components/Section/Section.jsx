import React, { useState } from "react";
import LeftContent from "./LeftContent";
import RightContent from "./RightContent";
import "./Section.css";

const Section = () => {
  const [text, setText] = useState("");
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  function addNote(newNote) {
    if (!newNote.title && !newNote.content) return;

    const noteWithId = {
      id: Date.now(),
      ...newNote,
    };

    setNotes([...notes, noteWithId]);
  }

  function deleteNote(id) {
    const updatedNotes = notes.filter((note) => note.id !== id);

    setNotes(updatedNotes);
  }

  return (
    <div className="style">
      <LeftContent
        setText={setText}
        setNote={setNote}
        addNote={addNote}
        text={text}
        note={note}
      />

      <div className="line"></div>

      <RightContent notes={notes} deleteNote={deleteNote} />
    </div>
  );
};

export default Section;
