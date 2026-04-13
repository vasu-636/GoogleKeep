import { useDispatch } from 'react-redux';
import { setFilter } from '../../notes/NoteSlice';
import '../../../styles/sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();

  const menuItems = [
    { id: 'all', label: 'Notes', icon: '📝', filter: 'all' },
    { id: 'pinned', label: 'Pinned', icon: '📌', filter: 'pinned' },
    { id: 'archived', label: 'Archive', icon: '📦', filter: 'archived' },
    { id: 'trash', label: 'Trash', icon: '🗑️', filter: 'trash' },
  ];

  const handleFilterClick = (filter) => {
    dispatch(setFilter(filter));
    if (onClose) onClose();
  };

  return (
    <>
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <nav className="sidebar-nav">
          <ul className="nav-list">
            {menuItems.map((item) => (
              <li key={item.id} className="nav-item">
                <button
                  className="nav-link"
                  onClick={() => handleFilterClick(item.filter)}
                  data-label={item.label}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
    </>
  );
};

export default Sidebar;
