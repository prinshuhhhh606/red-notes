import React from "react";
import "./RightContent.css";

const RightContent = (props) => {

  return (
    <div className="rightbox">
      <h1 className="text">Recent Notes</h1>
      <div className="box">
        {props.notes && props.notes.length > 0 ? (
          props.notes
            .slice()
            .reverse()
            .map((note, idx) => (
              <div className="boxes" key={idx}>
                <h2>{note.title}</h2>
                <p>{note.content}</p>
                
                  <button >Delete</button>
                
              </div>
            ))
        ) : (
          <p></p>
        )}
      </div>
    </div>
  );
};

export default RightContent;
