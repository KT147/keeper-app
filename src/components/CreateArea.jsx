import React, { useRef, useState } from "react";
import Add from "@material-ui/icons/Add";
import Fab from "@material-ui/core/Fab";
import Zoom from "@material-ui/core/Zoom";

function CreateArea(props) {
  const [isExpanded, setIsExpanded] = useState(false);

  const titleRef = useRef();
  const contentRef = useRef();

  function handleSubmit(event) {
    event.preventDefault();
    props.createNewNote({
      title: titleRef.current.value,
      content: contentRef.current.value,
    });

    titleRef.current.value = "";
    contentRef.current.value = "";
  }

  return (
    <div>
      <form className="create-note" onSubmit={handleSubmit}>
        {!isExpanded ? (
          <input
            name="title"
            rows="3"
            placeholder="Enter a Note"
            onClick={() => setIsExpanded(true)}
          />
        ) : (
          <div>
            <input ref={titleRef} name="title" placeholder="Title" />
            <textarea
              ref={contentRef}
              name="content"
              placeholder="Take a note..."
              rows="3"
            />
          </div>
        )}

        <Zoom in={isExpanded}>
          <Fab type="submit">
            <Add />
          </Fab>
        </Zoom>
      </form>
    </div>
  );
}

export default CreateArea;
