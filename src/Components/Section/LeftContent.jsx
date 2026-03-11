import React from "react";
import "./LeftContent.css";

const LeftContent = (props) => {
  function handleSubmit(e) {
    e.preventDefault();
    if (!props.text && !props.note) return;
    props.addNote({ title: props.text, content: props.note });
    props.setText("");
    props.setNote("");
  }

  return (
    <div className="leftbox">
      <form className="form" onSubmit={handleSubmit}>
        <h1>Add Note</h1>
        <input
          className="i1"
          type="text"
          placeholder="Enter Notes Heading"
          value={props.text}
          onChange={(e) => props.setText(e.target.value)}
        />
        <textarea
          className="i2"
          type="text"
          placeholder="Writing Details Here"
          value={props.note}
          onChange={(e) => props.setNote(e.target.value)}
        />
        <button type="submit">Add Note</button>
      </form>
    </div>
  );
};

export default LeftContent;
