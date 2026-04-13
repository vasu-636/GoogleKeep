import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setFilter } from '../../notes/NoteSlice';
import Icon from '../common/Icon';
import '../../../styles/topbar.css';

const Topbar = ({ onMenuToggle }) => {
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    // Search functionality can be implemented in the main app
  };

  return (
    <div className="topbar">
      <div className="topbar-left">
        <button
          className="menu-toggle"
          onClick={onMenuToggle}
          title="Menu"
        >
          ☰
        </button>
        <h1 className="app-title">Google Keep</h1>
      </div>

      <div className="topbar-search">
        <Icon name="search" />
        <input
          type="text"
          className="search-input"
          placeholder="Search notes..."
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>

      <div className="topbar-right">
        <button
          className="view-toggle"
          title="Grid view"
        >
          ⊞
        </button>
      </div>
    </div>
  );
};

export default Topbar;
