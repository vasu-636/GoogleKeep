import { configureStore } from '@reduxjs/toolkit';
import noteReducer from '../features/notes/NoteSlice';
import { saveNotesToStorage } from '../utils/localStorage';

export const store = configureStore({
  reducer: {
    notes: noteReducer,
  },
});

// Middleware to save notes to localStorage whenever state changes
store.subscribe(() => {
  const state = store.getState();
  saveNotesToStorage(state.notes);
});

export default store;
