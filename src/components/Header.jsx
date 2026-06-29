function Header({ totalNotes }) {
    return (
        <header className="header">
            <h1>🌿 Forest Notes</h1>

            <p>
                Capture your thoughts in a calm space.
            </p>

            <span className="note-count">
                {totalNotes} {totalNotes === 1 ? "Note" : "Notes"}
            </span>
        </header>
    );
}

export default Header;