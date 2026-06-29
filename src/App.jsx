
import { useEffect, useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

import "./App.css";

function App() {

    const [notes, setNotes] = useState(() => {
        return JSON.parse(localStorage.getItem("forestNotes")) || [];
    });

    const [search, setSearch] = useState("");

    useEffect(() => {
        localStorage.setItem("forestNotes", JSON.stringify(notes));
    }, [notes]);

    function addNote(title, category) {

        const newNote = {
            id: Date.now(),
            title,
            category
        };

        setNotes([newNote, ...notes]);
    }

    function deleteNote(id) {
        setNotes(notes.filter(note => note.id !== id));
    }

    function editNote(id) {

        const currentNote = notes.find(note => note.id === id);

        const updatedTitle = prompt(
            "Edit your note:",
            currentNote.title
        );

        if (!updatedTitle || updatedTitle.trim() === "") return;

        setNotes(
            notes.map(note =>
                note.id === id
                    ? { ...note, title: updatedTitle }
                    : note
            )
        );
    }

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container">

            <Header totalNotes={notes.length} />

            <SearchBar
                search={search}
                setSearch={setSearch}
            />

            <NoteForm addNote={addNote} />

            <NoteList
                notes={filteredNotes}
                onDelete={deleteNote}
                onEdit={editNote}
            />

        </div>
    );
}

export default App;