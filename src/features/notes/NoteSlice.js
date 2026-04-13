import { createSlice } from '@reduxjs/toolkit';
import { loadNotesFromStorage } from '../../utils/localStorage';


const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};


const getInitialState = () => {
  const stored = loadNotesFromStorage();
  return {
    notes: stored.notes || [],
    filter: stored.filter || 'all', 
  };
};

const initialState = getInitialState();

const NoteSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    // Add a new note
    addNote: (state, action) => {
      const newNote = {
        id: generateId(),
        title: action.payload.title || 'Untitled',
        content: action.payload.content || '',
        color: action.payload.color || '#fff9c4',
        isPinned: false,
        isArchived: false,
        isTrashed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        checklist: action.payload.checklist || [],
      };
      state.notes.unshift(newNote);
    },

    // Update an existing note
    updateNote: (state, action) => {
      const note = state.notes.find((n) => n.id === action.payload.id);
      if (note) {
        Object.assign(note, {
          ...action.payload,
          updatedAt: new Date().toISOString(),
        });
      }
    },

    // Delete a note permanently
    deleteNote: (state, action) => {
      state.notes = state.notes.filter((n) => n.id !== action.payload);
    },

    // Pin/Unpin a note
    togglePin: (state, action) => {
      const note = state.notes.find((n) => n.id === action.payload);
      if (note) {
        note.isPinned = !note.isPinned;
      }
    },

    // Archive/Unarchive a note
    toggleArchive: (state, action) => {
      const note = state.notes.find((n) => n.id === action.payload);
      if (note) {
        note.isArchived = !note.isArchived;
      }
    },

    // Trash/Restore a note
    toggleTrash: (state, action) => {
      const note = state.notes.find((n) => n.id === action.payload);
      if (note) {
        note.isTrashed = !note.isTrashed;
      }
    },

    // Change note color
    changeColor: (state, action) => {
      const note = state.notes.find((n) => n.id === action.payload.id);
      if (note) {
        note.color = action.payload.color;
      }
    },

    // Add checklist item
    addChecklistItem: (state, action) => {
      const note = state.notes.find((n) => n.id === action.payload.noteId);
      if (note) {
        if (!note.checklist) {
          note.checklist = [];
        }
        note.checklist.push({
          id: generateId(),
          text: action.payload.text,
          completed: false,
        });
      }
    },

    // Update checklist item
    updateChecklistItem: (state, action) => {
      const note = state.notes.find((n) => n.id === action.payload.noteId);
      if (note && note.checklist) {
        const item = note.checklist.find(
          (item) => item.id === action.payload.itemId
        );
        if (item) {
          item.text = action.payload.text;
        }
      }
    },

    // Toggle checklist item completion
    toggleChecklistItem: (state, action) => {
      const note = state.notes.find((n) => n.id === action.payload.noteId);
      if (note && note.checklist) {
        const item = note.checklist.find(
          (item) => item.id === action.payload.itemId
        );
        if (item) {
          item.completed = !item.completed;
        }
      }
    },

    // Delete checklist item
    deleteChecklistItem: (state, action) => {
      const note = state.notes.find((n) => n.id === action.payload.noteId);
      if (note && note.checklist) {
        note.checklist = note.checklist.filter(
          (item) => item.id !== action.payload.itemId
        );
      }
    },

    // Set filter
    setFilter: (state, action) => {
      state.filter = action.payload;
    },

    // Empty trash
    emptyTrash: (state) => {
      state.notes = state.notes.filter((n) => !n.isTrashed);
    },
  },
});

export const {addNote,updateNote,deleteNote,togglePin,toggleArchive,toggleTrash,changeColor,addChecklistItem,updateChecklistItem,toggleChecklistItem,deleteChecklistItem,setFilter,emptyTrash,} = NoteSlice.actions;

export default NoteSlice.reducer;
