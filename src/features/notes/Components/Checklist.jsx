import { useState } from 'react';
import { useDispatch } from 'react-redux';
import {addChecklistItem,toggleChecklistItem,deleteChecklistItem,updateChecklistItem} from '../../notes/NoteSlice';
import Icon from '../../Components/common/Icon';
import '../../../styles/checklist.css';

const Checklist = ({ noteId, items = [] }) => {
  const dispatch = useDispatch();
  const [newItemText, setNewItemText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  const handleAddItem = (e) => {
    if (e.key === 'Enter' && newItemText.trim()) {
      dispatch(
        addChecklistItem({
          noteId,
          text: newItemText,
        })
      );
      setNewItemText('');
    }
  };

  const handleToggle = (itemId) => {
    dispatch(
      toggleChecklistItem({
        noteId,
        itemId,
      })
    );
  };

  const handleDelete = (itemId) => {
    dispatch(
      deleteChecklistItem({
        noteId,
        itemId,
      })
    );
  };

  const handleStartEdit = (item) => {
    setEditingId(item.id);
    setEditingText(item.text);
  };

  const handleSaveEdit = (itemId) => {
    if (editingText.trim()) {
      dispatch(
        updateChecklistItem({
          noteId,
          itemId,
          text: editingText,
        })
      );
    }
    setEditingId(null);
    setEditingText('');
  };

  return (
    <div className="checklist">
      <ul className="checklist-items">
        {items.map((item) => (
          <li key={item.id} className={`checklist-item ${item.completed ? 'completed' : ''}`}>
            <button
              className="checkbox-btn"
              onClick={() => handleToggle(item.id)}
            >
              <Icon name={item.completed ? 'checkboxChecked' : 'checkbox'} />
            </button>
            {editingId === item.id ? (
              <input
                type="text"
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
                onBlur={() => handleSaveEdit(item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSaveEdit(item.id);
                  if (e.key === 'Escape') setEditingId(null);
                }}
                autoFocus
              />
            ) : (
              <span onClick={() => handleStartEdit(item)}>{item.text}</span>
            )}
            <button
              className="delete-item-btn"
              onClick={() => handleDelete(item.id)}
              title="Delete item"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <input
        type="text"
        className="add-item-input"
        placeholder="Add an item..."
        value={newItemText}
        onChange={(e) => setNewItemText(e.target.value)}
        onKeyDown={handleAddItem}
      />
    </div>
  );
};

export default Checklist;
