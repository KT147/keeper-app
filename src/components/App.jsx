import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Notes from "./Notes";
import CreateArea from "./CreateArea";

function App() {
  const [notes, setNotes] = useState([]);

  function createNewNote(newNote) {
    setNotes((prevNotes) => [...prevNotes, newNote]);
  }

  function deleteNote(index) {
    setNotes((prevNotes) => prevNotes.filter((note, i) => i !== index));
  }

  return (
    <div>
      <Header />
      <CreateArea createNewNote={createNewNote} />
      <Notes notes={notes} deleteNote={deleteNote} />
      <Footer />
    </div>
  );
}

export default App;
