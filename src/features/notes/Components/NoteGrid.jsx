import { useSelector } from 'react-redux';
import NoteCard from './NoteCard';
import '../../../styles/notegrid.css';

const NoteGrid = () => {
  const { notes, filter } = useSelector((state) => state.notes);

  const getFilteredNotes = () => {
    switch (filter) {
      case 'pinned':
        return notes.filter((n) => n.isPinned && !n.isArchived && !n.isTrashed);
      case 'archived':
        return notes.filter((n) => n.isArchived && !n.isTrashed);
      case 'trash':
        return notes.filter((n) => n.isTrashed);
      case 'all':
      default:
        return notes.filter((n) => !n.isArchived && !n.isTrashed);
    }
  };

  const filteredNotes = getFilteredNotes();

  // Separate pinned and unpinned notes
  const pinnedNotes = filteredNotes.filter((n) => n.isPinned);
  const unpinnedNotes = filteredNotes.filter((n) => !n.isPinned);

  return (
    <div className="note-grid">
      {filteredNotes.length === 0 ? (
        <div className="empty-state">
          <p>No notes yet. Create one to get started!</p>
        </div>
      ) : (
        <>
          {pinnedNotes.length > 0 && (
            <div className="pinned-section">
              <h2 className="section-title">Pinned</h2>
              <div className="notes-container">
                {pinnedNotes.map((note) => (
                  <NoteCard key={note.id} note={note} />
                ))}
              </div>
            </div>
          )}

          {unpinnedNotes.length > 0 && (
            <div className="unpinned-section">
              {pinnedNotes.length > 0 && <h2 className="section-title">Others</h2>}
              <div className="notes-container">
                {unpinnedNotes.map((note) => (
                  <NoteCard key={note.id} note={note} />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default NoteGrid;
