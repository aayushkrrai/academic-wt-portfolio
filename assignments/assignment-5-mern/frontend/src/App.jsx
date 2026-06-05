import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000/api';

export default function App() {
    const [token, setToken] = useState(localStorage.getItem('mern_token') || '');
    const [username, setUsername] = useState(localStorage.getItem('mern_username') || '');
    
    // Form inputs
    const [authMode, setAuthMode] = useState('login'); // login | register
    const [inputUser, setInputUser] = useState('');
    const [inputPass, setInputPass] = useState('');
    const [taskText, setTaskText] = useState('');
    
    // Data list & error
    const [tasks, setTasks] = useState([]);
    const [error, setError] = useState('');

    // Fetch tasks if token exists
    useEffect(() => {
        if (token) {
            fetchTasks();
        }
    }, [token]);

    const fetchTasks = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/tasks`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (res.ok) {
                setTasks(data);
                setError('');
            } else {
                setError(data.error || 'Failed to fetch tasks');
                if (res.status === 401 || res.status === 403) logout();
            }
        } catch (err) {
            setError('Backend server offline. Please make sure the backend is running.');
        }
    };

    const handleAuth = async (e) => {
        e.preventDefault();
        setError('');
        if (!inputUser || !inputPass) return setError('All fields are required');

        const endpoint = authMode === 'login' ? 'login' : 'register';
        try {
            const res = await fetch(`${API_BASE_URL}/auth/${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: inputUser, password: inputPass })
            });
            const data = await res.json();

            if (res.ok) {
                localStorage.setItem('mern_token', data.token);
                localStorage.setItem('mern_username', data.username);
                setToken(data.token);
                setUsername(data.username);
                setInputUser('');
                setInputPass('');
            } else {
                setError(data.error || 'Authentication failed');
            }
        } catch (err) {
            setError('Backend server connection error.');
        }
    };

    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!taskText.trim()) return;

        try {
            const res = await fetch(`${API_BASE_URL}/tasks`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ text: taskText })
            });
            const data = await res.json();

            if (res.ok) {
                setTasks([...tasks, data]);
                setTaskText('');
            } else {
                setError(data.error || 'Failed to add task');
            }
        } catch (err) {
            setError('Backend connection error.');
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            const res = await fetch(`${API_BASE_URL}/tasks/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                setTasks(tasks.filter(t => t.id !== id));
            } else {
                const data = await res.json();
                setError(data.error || 'Failed to delete task');
            }
        } catch (err) {
            setError('Backend connection error.');
        }
    };

    const logout = () => {
        localStorage.removeItem('mern_token');
        localStorage.removeItem('mern_username');
        setToken('');
        setUsername('');
        setTasks([]);
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <span className="badge">Assignment 5</span>
                <h1>MERN CRUD Application</h1>
                <p>Features JWT Auth token storage and Express routing middleware validation.</p>
            </header>

            <main className="mern-card">
                {error && <div className="error-banner"><i className="fa-solid fa-circle-exclamation me-1"></i> {error}</div>}

                {!token ? (
                    /* Auth screen */
                    <div className="auth-container">
                        <h3>{authMode === 'login' ? 'Sign In' : 'Create Account'}</h3>
                        <form onSubmit={handleAuth} className="auth-form">
                            <input
                                type="text"
                                placeholder="Username (try 'admin')"
                                value={inputUser}
                                onChange={e => setInputUser(e.target.value)}
                                required
                            />
                            <input
                                type="password"
                                placeholder="Password (try 'password123')"
                                value={inputPass}
                                onChange={e => setInputPass(e.target.value)}
                                required
                            />
                            <button type="submit" className="btn-primary">
                                {authMode === 'login' ? 'Log In' : 'Sign Up'}
                            </button>
                        </form>
                        <p className="auth-toggle">
                            {authMode === 'login' ? "Don't have an account?" : 'Already registered?'}
                            <button onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}>
                                {authMode === 'login' ? 'Create one' : 'Sign in'}
                            </button>
                        </p>
                    </div>
                ) : (
                    /* Dashboard screen */
                    <div className="dashboard-container">
                        <div className="user-bar">
                            <span>Logged in as: <strong className="text-primary">{username}</strong></span>
                            <button onClick={logout} className="btn-logout"><i class="fa-solid fa-power-off"></i> Logout</button>
                        </div>

                        <form onSubmit={handleAddTask} className="task-form">
                            <input
                                type="text"
                                placeholder="Create a new secure database entry..."
                                value={taskText}
                                onChange={e => setTaskText(e.target.value)}
                                required
                            />
                            <button type="submit" className="btn-primary">Save to MongoDB</button>
                        </form>

                        <ul className="task-list">
                            {tasks.length > 0 ? (
                                tasks.map(task => (
                                    <li key={task.id} className="task-item">
                                        <span>{task.text}</span>
                                        <button onClick={() => handleDeleteTask(task.id)} className="btn-delete">
                                            <i className="fa-regular fa-trash-can"></i>
                                        </button>
                                    </li>
                                ))
                            ) : (
                                <li className="empty-list">No tasks found. Create one above!</li>
                            )}
                        </ul>
                    </div>
                )}
            </main>

            <footer className="app-footer">
                <p><a href="/index.html"><i class="fa-solid fa-arrow-left"></i> Back to Main Portfolio</a></p>
                <p>&copy; 2026 Aayush Kumar Rai. Web Tech Lab Structured Enquiry.</p>
            </footer>
        </div>
    );
}
