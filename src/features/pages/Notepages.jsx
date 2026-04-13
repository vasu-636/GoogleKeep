import Compose from '../notes/Components/Compose';
import NoteGrid from '../notes/Components/NoteGrid';
import '../../styles/notepage.css';

const Notepages = () => {
  return (
    <div className="note-pages">
      <Compose />
      <NoteGrid />
    </div>
  );
};

export default Notepages;
