import DeleteIcon from "@material-ui/icons/Delete";

function Notes(props) {
  function handleDelete(index) {
    props.deleteNote(index);
  }

  return (
    <>
      {props.notes.map((note, index) => (
        <div key={index} className="note">
          <h1>{note.title}</h1>
          <p>{note.content}</p>
          <button onClick={() => handleDelete(index)}>
            <DeleteIcon />
          </button>
        </div>
      ))}
    </>
  );
}

export default Notes;
