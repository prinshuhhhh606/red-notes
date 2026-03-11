import React, { useState } from "react";
import LeftContent from "./LeftContent";
import RightContent from "./RightContent";
import "./Section.css";

const Section = () => {
  const [text, setText] = useState(""); // Title
  const [note, setNote] = useState(""); // Content
  const [notes, setNotes] = useState([]); // Array of {title, content}
 
  function addNote(newNote) {
    if (!newNote.title && !newNote.content) return;
    setNotes([...notes, newNote]);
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
      <RightContent notes={notes} />
    </div>
  );
};

export default Section;
