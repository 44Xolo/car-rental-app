import React, { useState } from "react";

const movies = [
  "1. Inception",
  "2. The Dark Knight",
  "3. Interstellar",
  "4. Titanic",
  "5. Avatar"
];

const Task: React.FC = () => {
  const [age, setAge] = useState<string>("");
  const [ageError, setAgeError] = useState<string>("");
  const [showMovieScreen, setShowMovieScreen] = useState<boolean>(false);
  const [movieChoice, setMovieChoice] = useState<string>("");
  const [movieError, setMovieError] = useState<string>("");
  const [selectedMovie, setSelectedMovie] = useState<string>("");

  const validateAge = () => {
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum)) {
      setAgeError("Please enter a valid number.");
      return;
    }
    if (ageNum < 18) {
      setAgeError("You must be at least 18 years old.");
    } else if (ageNum < 21) {
      setAgeError("You must be 21 or older.");
    } else {
      setAgeError("");
      setShowMovieScreen(true);
    }
  };

  const selectMovie = () => {
    const choice = parseInt(movieChoice, 10);
    if (isNaN(choice)) {
      setMovieError("Please enter a valid number.");
      setSelectedMovie("");
      return;
    }
    if (choice < 1 || choice > 5) {
      setMovieError("Please enter a number between 1 and 5.");
      setSelectedMovie("");
    } else {
      setMovieError("");
      setSelectedMovie(`You selected: ${movies[choice - 1]}`);
    }
  };

  if (!showMovieScreen) {
    return (
      <div style={{ width: 400, margin: "50px auto", padding: 20, border: "1px solid #ccc", borderRadius: 8 }}>
        <h2>Age Verification</h2>
        <label>
          Enter your age:
          <input
            type="number"
            value={age}
            onChange={e => setAge(e.target.value)}
            style={{ marginLeft: 10, fontSize: 16 }}
          />
        </label>
        <br />
        <button onClick={validateAge} style={{ marginTop: 16, fontSize: 16 }}>
          Submit
        </button>
        {ageError && <div style={{ color: "red", marginTop: 10 }}>{ageError}</div>}
      </div>
    );
  }

  return (
    <div style={{ width: 400, margin: "50px auto", padding: 20, border: "1px solid #ccc", borderRadius: 8 }}>
      <h2>Movie Selection</h2>
      <div>Choose a movie (1-5):</div>
      <ul>
        {movies.map(movie => (
          <li key={movie}>{movie}</li>
        ))}
      </ul>
      <input
        type="number"
        value={movieChoice}
        onChange={e => setMovieChoice(e.target.value)}
        style={{ fontSize: 16 }}
      />
      <button onClick={selectMovie} style={{ marginLeft: 10, fontSize: 16 }}>
        Submit
      </button>
      {movieError && <div style={{ color: "red", marginTop: 10 }}>{movieError}</div>}
      {selectedMovie && <div style={{ color: "green", marginTop: 10 }}>{selectedMovie}</div>}
    </div>
  );
};

export default Task;
