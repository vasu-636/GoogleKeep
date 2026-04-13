# Google Keep Clone

A fully functional Google Keep clone built with React, Redux Toolkit, and Vite. This application demonstrates modern state management and responsive UI design.

## Features

### Core Functionality
- ✅ **Create Notes**: Add new notes with title and content
- ✅ **Edit Notes**: Modify existing notes inline
- ✅ **Delete Notes**: Move notes to trash and permanently delete
- ✅ **Color Coding**: 12 different note colors for organization
- ✅ **Pin Notes**: Pin important notes to the top
- ✅ **Archive Notes**: Archive notes you don't need regularly
- ✅ **Trash Management**: Soft delete with restore option

### Advanced Features
- ✅ **Checklist Support**: Create notes with interactive checklists
- ✅ **Multiple Views**: Filter by Notes, Pinned, Archive, and Trash
- ✅ **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- ✅ **State Persistence**: Redux state management for data handling
- ✅ **Beautiful UI**: Google Keep-inspired design with smooth interactions

## Tech Stack

- **Frontend**: React 19.2.4
- **State Management**: Redux Toolkit
- **Build Tool**: Vite
- **Styling**: CSS3
- **Icons**: Inline SVG icons

## Installation

1. Navigate to the project directory:
   ```bash
   cd GoogleKeep
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and go to `http://localhost:5174`

## Project Structure

```
src/
├── app/
│   └── store.js                 # Redux store configuration
├── features/
│   ├── Components/
│   │   ├── common/
│   │   │   └── Icon.jsx         # SVG icon component
│   │   └── Layout/
│   │       ├── Layout.jsx       # Main layout wrapper
│   │       ├── Topbar.jsx       # Top navigation bar
│   │       └── Sidebar.jsx      # Navigation sidebar
│   ├── notes/
│   │   ├── NoteSlice.js         # Redux slice for notes
│   │   └── Components/
│   │       ├── Compose.jsx      # Note creation/editing
│   │       ├── NoteCard.jsx     # Individual note display
│   │       ├── NoteGrid.jsx     # Notes grid layout
│   │       ├── Checklist.jsx    # Checklist component
│   │       └── Colorpallete.jsx # Color picker
│   └── pages/
│       └── Notepages.jsx        # Main notes page
├── styles/
│   ├── compose.css
│   ├── checklist.css
│   ├── colorpalette.css
│   ├── layout.css
│   ├── notecard.css
│   ├── notegrid.css
│   ├── notepage.css
│   ├── sidebar.css
│   └── topbar.css
├── App.jsx                      # Root component
├── main.jsx                     # Entry point with Redux Provider
└── index.css                    # Global styles
```

## Redux State Structure

### Notes State
```javascript
{
  notes: [
    {
      id: "unique_id",
      title: "Note Title",
      content: "Note content",
      color: "#fff9c4",
      isPinned: false,
      isArchived: false,
      isTrashed: false,
      createdAt: "ISO_DATE",
      updatedAt: "ISO_DATE",
      checklist: [
        { id: "item_id", text: "Task", completed: false }
      ]
    }
  ],
  filter: "all" // 'all', 'pinned', 'archived', 'trash'
}
```

## Redux Actions

### Note Management
- `addNote`: Create a new note
- `updateNote`: Update an existing note
- `deleteNote`: Permanently delete a note

### Note Properties
- `togglePin`: Pin/unpin a note
- `toggleArchive`: Archive/unarchive a note
- `toggleTrash`: Trash/restore a note
- `changeColor`: Change note color

### Checklist Items (if enabled)
- `addChecklistItem`: Add item to checklist
- `updateChecklistItem`: Update checklist item text
- `toggleChecklistItem`: Mark item as completed
- `deleteChecklistItem`: Remove item from checklist

### Filtering
- `setFilter`: Change current view filter
- `emptyTrash`: Permanently delete all trashed notes

## Available Colors

1. White (#fff9c4)
2. Cream (#f8f6f0)
3. Red (#f28b82)
4. Orange (#fbbc04)
5. Yellow (#fff59d)
6. Green (#ccff90)
7. Teal (#a8edea)
8. Blue (#cbf0f8)
9. Dark Blue (#aecbfa)
10. Purple (#d7aefb)
11. Pink (#fdcfe8)
12. Brown (#e6c9a8)

## How to Use

### Creating a Note
1. Click on the compose area at the top
2. Enter a title and content
3. Optionally change the color using the palette icon
4. Click "Save" to create the note

### Creating a Checklist
1. Click on the compose area
2. Click the checklist icon (☐) to switch to checklist mode
3. Add items by typing and pressing Enter
4. Click "Save" to create the checklist note

### Managing Notes
- **Edit**: Click on a note to edit its content
- **Pin**: Click the pin icon to pin important notes
- **Color**: Click the palette icon to change note color
- **Archive**: Click the archive icon to archive a note
- **Delete**: Click the delete icon to move to trash
- **Restore**: From trash view, click restore button

### Filtering Notes
Use the sidebar to filter:
- **Notes**: View all active notes
- **Pinned**: View only pinned notes
- **Archive**: View archived notes
- **Trash**: View deleted notes

## Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## Features Demonstration

### Dynamic Color Coding
Each note can be assigned a unique color for visual organization and quick identification.

### Hierarchical Note Organization
- Pinned notes appear at the top
- Regular notes displayed below
- Separate views for archived and trashed notes

### Responsive Grid Layout
- Auto-adjusts from 1 to 4 columns based on screen size
- Touch-friendly on mobile devices
- Optimized for all screen sizes

### Real-time Redux Updates
All state changes are managed through Redux reducers, ensuring predictable and maintainable code.

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance Optimizations

- Component memoization for note cards
- Efficient Redux selectors
- CSS animations for smooth interactions
- Lazy loading ready

## Future Enhancement Ideas

- [ ] Local storage persistence
- [ ] Search functionality
- [ ] Labels/tags for notes
- [ ] Collaborative editing
- [ ] Rich text editing
- [ ] Image attachments
- [ ] Voice notes
- [ ] PDF export
- [ ] Dark mode
- [ ] Sharing notes with others

## License

MIT License - Feel free to use this project for learning and development purposes.

## Contributing

Contributions are welcome! Feel free to submit issues and enhancement requests.

---

**Enjoy your fully functional Google Keep clone!** 🎉
