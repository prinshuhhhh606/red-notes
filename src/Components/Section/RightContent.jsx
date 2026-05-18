import React from "react";
import "./RightContent.css";

const RightContent = (props) => {
  return (
    <div className="rightbox">
      <h1 className="text">Recent Notes</h1>

      <div className="box">
        {props.notes.length > 0 ? (
          props.notes
            .slice()
            .reverse()
            .map((note) => (
              <div className="boxes" key={note.id}>
                <h2>{note.title}</h2>

                <p>{note.content}</p>

                <button onClick={() => props.deleteNote(note.id)}>
                  Delete
                </button>
              </div>
            ))
        ) : (
          <p>No Notes Available</p>
        )}
      </div>
    </div>
  );
};

export default RightContent;
