import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addNote, updateNote, changeColor } from '../../notes/NoteSlice';
import Icon from '../../Components/common/Icon';
import '../../../styles/compose.css';

const ColorOption = ({ color, onSelect }) => (
  <button
    className="color-option"
    style={{ backgroundColor: color.code }}
    title={color.name}
    onClick={() => onSelect(color.code)}
  ></button>
);

const Compose = ({ editingNote = null, onClose = null }) => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState(editingNote?.title || '');
  const [content, setContent] = useState(editingNote?.content || '');
  const [color, setColor] = useState(editingNote?.color || '#fff9c4');
  const [isColorPaletteOpen, setIsColorPaletteOpen] = useState(false);
  const [isChecklistMode, setIsChecklistMode] = useState(
    editingNote?.checklist?.length > 0 || false
  );
  const [checklist, setChecklist] = useState(editingNote?.checklist || []);
  const [isExpanded, setIsExpanded] = useState(false);

  const colors = [
    { name: 'White', code: '#fff9c4' },
    { name: 'Cream', code: '#f8f6f0' },
    { name: 'Red', code: '#f28b82' },
    { name: 'Orange', code: '#fbbc04' },
    { name: 'Yellow', code: '#fff59d' },
    { name: 'Green', code: '#ccff90' },
    { name: 'Teal', code: '#a8edea' },
    { name: 'Blue', code: '#cbf0f8' },
    { name: 'Dark Blue', code: '#aecbfa' },
    { name: 'Purple', code: '#d7aefb' },
    { name: 'Pink', code: '#fdcfe8' },
    { name: 'Brown', code: '#e6c9a8' },
  ];

  const handleColorSelect = (colorCode) => {
    setColor(colorCode);
    if (editingNote) {
      dispatch(changeColor({ id: editingNote.id, color: colorCode }));
    }
  };

  const handleSave = () => {
    if (!title.trim() && !content.trim() && checklist.length === 0) {
      return;
    }

    if (editingNote) {
      dispatch(
        updateNote({
          id: editingNote.id,
          title: title || 'Untitled',
          content,
          color,
          checklist: isChecklistMode ? checklist : [],
        })
      );
    } else {
      dispatch(
        addNote({
          title: title || 'Untitled',
          content,
          color,
          checklist: isChecklistMode ? checklist : [],
        })
      );
    }

    handleReset();
    if (onClose) onClose();
  };

  const handleReset = () => {
    setTitle('');
    setContent('');
    setColor('#fff9c4');
    setIsColorPaletteOpen(false);
    setIsChecklistMode(false);
    setChecklist([]);
    setIsExpanded(false);
  };

  const handleClose = () => {
    handleSave();
    if (onClose) onClose();
  };

  return (
    <div className="compose-container">
      <div
        className={`compose ${isExpanded ? 'expanded' : ''}`}
        style={{ backgroundColor: color }}
      >
        <div className="compose-header">
          <input
            type="text"
            className="compose-title"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onFocus={() => setIsExpanded(true)}
          />
        </div>

        {isExpanded && (
          <>
            {!isChecklistMode ? (
              <textarea
                className="compose-content"
                placeholder="Take a note..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              ></textarea>
            ) : (
              <div className="checklist-compose">
                <ul className="checklist-items">
                  {checklist.map((item) => (
                    <li key={item.id} className={`checklist-item ${item.completed ? 'completed' : ''}`}>
                      <input
                        type="checkbox"
                        checked={item.completed}
                        onChange={(e) => {
                          setChecklist(
                            checklist.map((i) =>
                              i.id === item.id ? { ...i, completed: e.target.checked } : i
                            )
                          );
                        }}
                      />
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
                <input
                  type="text"
                  className="add-item-input"
                  placeholder="Add an item..."
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.target.value.trim()) {
                      setChecklist([
                        ...checklist,
                        { id: Date.now().toString(), text: e.target.value, completed: false },
                      ]);
                      e.target.value = '';
                    }
                  }}
                />
              </div>
            )}

            <div className="compose-footer">
              <button
                className="compose-btn checklist-toggle"
                onClick={() => setIsChecklistMode(!isChecklistMode)}
                title={isChecklistMode ? 'Switch to note' : 'Switch to checklist'}
              >
                ☐
              </button>

              <div className="color-palette-container">
                <button
                  className="compose-btn palette-btn"
                  onClick={() => setIsColorPaletteOpen(!isColorPaletteOpen)}
                  title="Change color"
                >
                  <Icon name="palette" />
                </button>
                {isColorPaletteOpen && (
                  <div className="colorpalette">
                    {colors.map((color) => (
                      <ColorOption
                        key={color.name}
                        color={color}
                        onSelect={handleColorSelect}
                      />
                    ))}
                  </div>
                )}
              </div>

              <button
                className="compose-btn save-btn"
                onClick={handleSave}
              >
                Save
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Compose;
