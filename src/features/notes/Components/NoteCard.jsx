import { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  updateNote,
  togglePin,
  toggleArchive,
  toggleTrash,
  deleteNote,
} from '../../notes/NoteSlice';
import Icon from '../../Components/common/Icon';
import Colorpallete from './Colorpallete';
import '../../../styles/notecard.css';

const NoteCard = ({ note, onEdit }) => {
  const dispatch = useDispatch();
  const [isColorPaletteOpen, setIsColorPaletteOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editContent, setEditContent] = useState(note.content);

  const handleSave = () => {
    dispatch(
      updateNote({
        id: note.id,
        title: editTitle || 'Untitled',
        content: editContent,
      })
    );
    setIsEditing(false);
  };

  const handlePin = () => {
    dispatch(togglePin(note.id));
  };

  const handleArchive = () => {
    dispatch(toggleArchive(note.id));
  };

  const handleTrash = () => {
    dispatch(toggleTrash(note.id));
  };

  const handleDelete = () => {
    dispatch(deleteNote(note.id));
  };

  const handleRestore = () => {
    dispatch(toggleTrash(note.id));
  };

  const completedCount = note.checklist?.filter((item) => item.completed).length || 0;
  const totalItems = note.checklist?.length || 0;

  return (
    <div className="note-card" style={{ backgroundColor: note.color }}>
      {isEditing ? (
        <>
          <input
            type="text"
            className="note-title-edit"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <textarea
            className="note-content-edit"
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
          ></textarea>
          <div className="note-edit-buttons">
            <button className="btn-save" onClick={handleSave}>
              Save
            </button>
            <button
              className="btn-cancel"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="note-content-area" onClick={() => !note.isTrashed && setIsEditing(true)}>
            <h3 className="note-title">{note.title}</h3>
            {note.checklist && note.checklist.length > 0 ? (
              <div className="note-checklist-preview">
                {note.checklist.map((item) => (
                  <div
                    key={item.id}
                    className={`checklist-preview-item ${item.completed ? 'completed' : ''}`}
                  >
                    <input type="checkbox" checked={item.completed} readOnly />
                    <span>{item.text}</span>
                  </div>
                ))}
                <p className="checklist-progress">
                  {completedCount} of {totalItems} completed
                </p>
              </div>
            ) : (
              <p className="note-content">{note.content}</p>
            )}
            <small className="note-date">
              {new Date(note.updatedAt).toLocaleDateString()}
            </small>
          </div>

          <div className="note-footer">
            <div className="color-palette-container">
              <button
                className="note-action-btn"
                onClick={() => setIsColorPaletteOpen(!isColorPaletteOpen)}
                title="Change color"
              >
                <Icon name="palette" />
              </button>
              {isColorPaletteOpen && (
                <Colorpallete
                  noteId={note.id}
                  onClose={() => setIsColorPaletteOpen(false)}
                />
              )}
            </div>

            {!note.isTrashed ? (
              <>
                <button
                  className="note-action-btn"
                  onClick={handlePin}
                  title={note.isPinned ? 'Unpin note' : 'Pin note'}
                >
                  <Icon name={note.isPinned ? 'pin' : 'pin'} />
                </button>
                <button
                  className="note-action-btn"
                  onClick={handleArchive}
                  title={note.isArchived ? 'Unarchive note' : 'Archive note'}
                >
                  <Icon name="archive" />
                </button>
                <button
                  className="note-action-btn"
                  onClick={handleTrash}
                  title="Delete note"
                >
                  <Icon name="delete" />
                </button>
              </>
            ) : (
              <>
                <button
                  className="note-action-btn"
                  onClick={handleRestore}
                  title="Restore note"
                >
                  ↩
                </button>
                <button
                  className="note-action-btn delete-permanent"
                  onClick={handleDelete}
                  title="Delete permanently"
                >
                  <Icon name="trash" />
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default NoteCard;
