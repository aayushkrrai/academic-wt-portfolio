const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

// Body parser middleware
app.use(express.json());

// 1. CUSTOM MIDDLEWARE: Request Logger
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} request to ${req.url}`);
    next();
});

// In-memory data store for notes
let notes = [
    { id: 1, title: 'HTML Layouts', content: 'Bootstrap grid system uses containers, rows, and cols.' },
    { id: 2, title: 'JavaScript DOM', content: 'Use document.querySelector to fetch dynamic web page nodes.' }
];

// 2. CUSTOM MIDDLEWARE: Request Body Validator
function validateNoteBody(req, res, next) {
    const { title, content } = req.body;
    if (!title || !content) {
        return res.status(400).json({ error: 'Title and Content fields are required' });
    }
    next();
}

// --- RESTful Endpoints ---

// GET: Fetch all notes
app.get('/api/notes', (req, res) => {
    res.json(notes);
});

// GET: Fetch a single note by ID
app.get('/api/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const note = notes.find(n => n.id === id);
    if (!note) {
        return res.status(404).json({ error: `Note with id ${id} not found` });
    }
    res.json(note);
});

// POST: Create a new note
app.post('/api/notes', validateNoteBody, (req, res) => {
    const { title, content } = req.body;
    const newNote = {
        id: notes.length > 0 ? Math.max(...notes.map(n => n.id)) + 1 : 1,
        title,
        content
    };
    notes.push(newNote);
    res.status(201).json(newNote);
});

// PUT: Update an existing note
app.put('/api/notes/:id', validateNoteBody, (req, res) => {
    const id = parseInt(req.params.id);
    const noteIndex = notes.findIndex(n => n.id === id);
    
    if (noteIndex === -1) {
        return res.status(404).json({ error: `Note with id ${id} not found` });
    }

    const { title, content } = req.body;
    notes[noteIndex] = { id, title, content };
    res.json(notes[noteIndex]);
});

// DELETE: Delete a note
app.delete('/api/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const exists = notes.some(n => n.id === id);
    
    if (!exists) {
        return res.status(404).json({ error: `Note with id ${id} not found` });
    }

    notes = notes.filter(n => n.id !== id);
    res.json({ message: `Note with id ${id} has been deleted successfully` });
});

// Start server
app.listen(PORT, () => {
    console.log(`Express REST API running on http://localhost:${PORT}`);
});
