import React, { useState, useEffect } from 'react';

// Mock movie dataset to simulate API
const MOVIE_DATABASE = [
    { id: 1, title: 'Inception', year: 2010, genre: 'Sci-Fi', rating: 8.8, desc: 'A thief who steals corporate secrets through the use of dream-sharing technology.' },
    { id: 2, title: 'Interstellar', year: 2014, genre: 'Sci-Fi', rating: 8.6, desc: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.' },
    { id: 3, title: 'The Dark Knight', year: 2008, genre: 'Action', rating: 9.0, desc: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham.' },
    { id: 4, title: 'The Matrix', year: 1999, genre: 'Sci-Fi', rating: 8.7, desc: 'A computer hacker learns from mysterious rebels about the true nature of his reality.' },
    { id: 5, title: 'Memento', year: 2000, genre: 'Mystery', rating: 8.4, desc: 'A man with short-term memory loss attempts to track down his wife\'s murderer.' },
    { id: 6, title: 'Gladiator', year: 2000, genre: 'Action', rating: 8.5, desc: 'A former Roman General sets out to exact vengeance against the corrupt emperor.' }
];

export default function App() {
    const [query, setQuery] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');
    const [results, setResults] = useState(MOVIE_DATABASE);
    const [isSearching, setIsSearching] = useState(false);

    // DEBOUNCE EFFECT: Updates debouncedQuery 500ms after query stops changing
    useEffect(() => {
        setIsSearching(true);
        const handler = setTimeout(() => {
            setDebouncedQuery(query);
            setIsSearching(false);
        }, 500);

        return () => clearTimeout(handler);
    }, [query]);

    // FILTER EFFECT: Filters movie dataset based on debouncedQuery
    useEffect(() => {
        if (!debouncedQuery.trim()) {
            setResults(MOVIE_DATABASE);
        } else {
            const filtered = MOVIE_DATABASE.filter(movie =>
                movie.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
                movie.genre.toLowerCase().includes(debouncedQuery.toLowerCase())
            );
            setResults(filtered);
        }
    }, [debouncedQuery]);

    return (
        <div className="app-container">
            <header className="app-header">
                <span className="badge">Assignment 4</span>
                <h1>React Movie Search</h1>
                <p>Features custom useEffect hooks for 500ms query debouncing.</p>
            </header>

            <main class="search-section">
                <div className="search-bar-container">
                    <i className="fa-solid fa-magnifying-glass search-icon"></i>
                    <input
                        type="text"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        placeholder="Search by movie title or genre (e.g. Sci-Fi)..."
                        className="search-input"
                    />
                    {isSearching && (
                        <div className="spinner">
                            <i class="fa-solid fa-circle-notch fa-spin"></i>
                        </div>
                    )}
                </div>

                <div className="status-meta">
                    {query !== debouncedQuery ? (
                        <span className="typing-notice">Typing... Waiting to query</span>
                    ) : (
                        <span>Showing {results.length} result(s)</span>
                    )}
                </div>

                <div className="movies-grid">
                    {results.length > 0 ? (
                        results.map(movie => (
                            <div key={movie.id} className="movie-card">
                                <div className="movie-card-header">
                                    <h3>{movie.title}</h3>
                                    <span className="movie-rating"><i class="fa-solid fa-star text-gold"></i> {movie.rating}</span>
                                </div>
                                <div className="movie-tags">
                                    <span className="tag-genre">{movie.genre}</span>
                                    <span className="tag-year">{movie.year}</span>
                                </div>
                                <p className="movie-desc">{movie.desc}</p>
                            </div>
                        ))
                    ) : (
                        <div className="no-results">
                            <i className="fa-solid fa-film fa-3x mb-2"></i>
                            <p>No movies match your search term "{debouncedQuery}"</p>
                        </div>
                    )}
                </div>
            </main>

            <footer className="app-footer">
                <p><a href="/index.html"><i class="fa-solid fa-arrow-left"></i> Back to Main Portfolio</a></p>
                <p>&copy; 2026 Aayush Kumar Rai. Web Tech Lab Evaluation 3.</p>
            </footer>
        </div>
    );
}
