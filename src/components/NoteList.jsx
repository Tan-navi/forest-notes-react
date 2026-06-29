import NoteCard from "./NoteCard";

function NoteList({ notes, onDelete, onEdit }) {

    if (notes.length === 0) {
        return (
            <p className="empty-message">
                🌱 No notes yet. Start by adding one!
            </p>
        );
    }

    return (
        <div className="note-list">

            {notes.map((note) => (
                <NoteCard
                    key={note.id}
                    note={note}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}

        </div>
    );
}

export default NoteList;