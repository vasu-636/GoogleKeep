import { useDispatch } from 'react-redux';
import { changeColor } from '../../notes/NoteSlice';
import '../../../styles/colorpalette.css';

const Colorpalette = ({ noteId, onClose }) => {
  const dispatch = useDispatch();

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

  const handleColorSelect = (color) => {
    dispatch(changeColor({ id: noteId, color: color.code }));
    onClose();
  };

  return (
    <div className="colorpalette">
      {colors.map((color) => (
        <button
          key={color.name}
          className="color-option"
          style={{ backgroundColor: color.code }}
          title={color.name}
          onClick={() => handleColorSelect(color)}
        ></button>
      ))}
    </div>
  );
};

export default Colorpalette;
