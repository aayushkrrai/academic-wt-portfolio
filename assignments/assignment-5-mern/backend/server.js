const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'my_super_secret_jwt_key_123';

app.use(cors());
app.use(express.json());

// Request logger
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} to ${req.url}`);
    next();
});

// Mock Mongo database arrays
let users = [
    { username: 'admin', password: 'password123' } // Pre-registered user
];
let tasks = [
    { id: 1, text: 'Configure MongoDB Cloud cluster', owner: 'admin' },
    { id: 2, text: 'Implement JWT route protection middleware', owner: 'admin' }
];

// AUTH MIDDLEWARE: Verify JWT token
function verifyToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

    if (!token) {
        return res.status(401).json({ error: 'Authorization denied: No token provided' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.status(403).json({ error: 'Invalid or expired authentication token' });
    }
}

// --- Authentication Routes ---

// Register Route
app.post('/api/auth/register', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password fields are required' });
    }

    const userExists = users.some(u => u.username === username);
    if (userExists) {
        return res.status(400).json({ error: 'User already exists' });
    }

    users.push({ username, password });
    
    // Generate JWT token
    const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
    res.status(201).json({ message: 'User registered successfully', token, username });
});

// Login Route
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        return res.status(400).json({ error: 'Invalid username or password credentials' });
    }

    // Generate JWT token
    const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: 'Login successful', token, username });
});

// --- Protected Tasks API Endpoints (CRUD) ---

// GET: Fetch user tasks
app.get('/api/tasks', verifyToken, (req, res) => {
    const userTasks = tasks.filter(t => t.owner === req.user.username);
    res.json(userTasks);
});

// POST: Add task
app.post('/api/tasks', verifyToken, (req, res) => {
    const { text } = req.body;
    if (!text) {
        return res.status(400).json({ error: 'Task text is required' });
    }

    const newTask = {
        id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
        text,
        owner: req.user.username
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// DELETE: Delete task
app.delete('/api/tasks/:id', verifyToken, (req, res) => {
    const id = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Task not found' });
    }

    // Verify ownership
    if (tasks[taskIndex].owner !== req.user.username) {
        return res.status(403).json({ error: 'Access denied: You do not own this task resource' });
    }

    tasks.splice(taskIndex, 1);
    res.json({ message: 'Task deleted successfully', id });
});

// Start Server
app.listen(PORT, () => {
    console.log(`MERN Backend Server running on http://localhost:${PORT}`);
});
