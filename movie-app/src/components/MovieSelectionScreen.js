import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MovieSelectionScreen = () => {
  const [selectedNumber, setSelectedNumber] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const movies = [
    { id: 1, title: 'The Matrix', genre: 'Sci-Fi/Action', rating: '8.7/10' },
    { id: 2, title: 'Inception', genre: 'Sci-Fi/Thriller', rating: '8.8/10' },
    { id: 3, title: 'The Dark Knight', genre: 'Action/Crime', rating: '9.0/10' },
    { id: 4, title: 'Pulp Fiction', genre: 'Crime/Drama', rating: '8.9/10' },
    { id: 5, title: 'Interstellar', genre: 'Sci-Fi/Adventure', rating: '8.6/10' }
  ];

  const handleNumberChange = (text) => {
    const numericText = text.replace(/[^1-5]/g, '');
    setSelectedNumber(numericText);
    if (error) setError('');
  };

  const validateSelection = () => {
    setError('');

    if (!selectedNumber.trim()) {
      setError('Please select a movie number');
      return;
    }

    const number = parseInt(selectedNumber);
    if (isNaN(number) || number < 1 || number > 5) {
      setError('Please enter a number between 1 and 5');
      return;
    }

    const selectedMovie = movies[number - 1];
    alert(
      `Movie Selected!\n\nYou selected: ${selectedMovie.title}\nGenre: ${selectedMovie.genre}\nRating: ${selectedMovie.rating}`
    );
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      validateSelection();
    }
  };

  return (
    <div className="container">
      <h1 className="title">Choose Your Movie</h1>
      <p className="subtitle">
        Select a movie by entering its number (1-5)
      </p>

      <div style={{ width: '100%', maxWidth: '500px', marginBottom: '30px' }}>
        {movies.map((movie, index) => (
          <div key={movie.id} className="movie-card">
            <div className="movie-number">
              {index + 1}
            </div>
            <div className="movie-info">
              <div className="movie-title">{movie.title}</div>
              <div className="movie-genre">{movie.genre}</div>
              <div className="movie-rating">{movie.rating}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="input-container">
        <input
          className={`input ${error ? 'input-error' : ''}`}
          type="text"
          placeholder="Enter movie number (1-5)"
          value={selectedNumber}
          onChange={(e) => handleNumberChange(e.target.value)}
          onKeyPress={handleKeyPress}
          maxLength={1}
          style={{ textAlign: 'center' }}
        />
        {error && <div className="error-text">{error}</div>}
      </div>

      <button
        className={`button ${!selectedNumber.trim() ? 'button-disabled' : ''}`}
        onClick={validateSelection}
        disabled={!selectedNumber.trim()}
      >
        Select Movie
      </button>

      <button
        className="back-button"
        onClick={() => navigate('/')}
      >
        Back to Age Verification
      </button>
    </div>
  );
};

export default MovieSelectionScreen;
