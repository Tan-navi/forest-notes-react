import { useState } from "react";

function NoteForm({ addNote }) {

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("Personal");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (title.trim() === "") {
            alert("Please enter a note.");
            return;
        }

        addNote(title, category);

        setTitle("");
        setCategory("Personal");
    };

    return (
        <form className="note-form" onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Write a note..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength="100"
            />

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option>Personal</option>
                <option>Study</option>
                <option>Work</option>
            </select>

            <button type="submit">
                Add Note
            </button>

        </form>
    );
}

export default NoteForm;