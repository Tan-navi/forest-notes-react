function NoteCard({ note, onDelete, onEdit }) {

    return (
        <div className="note-card">

            <div>

                <h3>{note.title}</h3>

                <span className="category">
                    {note.category}
                </span>

            </div>

            <div className="card-buttons">

                <button
                    className="edit-btn"
                    onClick={() => onEdit(note.id)}
                >
                    Edit
                </button>

                <button
                    className="delete-btn"
                    onClick={() => onDelete(note.id)}
                >
                    Delete
                </button>

            </div>

        </div>
    );
}

export default NoteCard;