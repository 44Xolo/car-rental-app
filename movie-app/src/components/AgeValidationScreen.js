import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AgeValidationScreen = () => {
  const [age, setAge] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const validateAge = () => {
    // Reset error
    setError('');

    // Check if input is empty
    if (!age.trim()) {
      setError('Please enter your age');
      return;
    }

    // Check if input is a valid number
    const ageNumber = parseInt(age);
    if (isNaN(ageNumber) || ageNumber < 1 || ageNumber > 120) {
      setError('Please enter a valid age (1-120)');
      return;
    }

    // Check age requirements
    if (ageNumber < 18) {
      alert('Access Denied\nYou must be at least 18 years old to access this content.');
    } else if (ageNumber >= 21) {
      // Navigate to movie selection screen
      navigate('/movies');
    } else {
      alert('Limited Access\nYou are between 18-20 years old. Some content may be restricted.');
    }
  };

  const handleAgeChange = (text) => {
    // Only allow numbers
    const numericText = text.replace(/[^0-9]/g, '');
    setAge(numericText);
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      validateAge();
    }
  };

  return (
    <div className="container">
      <h1 className="title">Age Verification</h1>
      <p className="subtitle">
        Please enter your age to continue
      </p>
      
      <div className="input-container">
        <input
          className={`input ${error ? 'input-error' : ''}`}
          type="text"
          placeholder="Enter your age"
          value={age}
          onChange={(e) => handleAgeChange(e.target.value)}
          onKeyPress={handleKeyPress}
          maxLength={3}
        />
        {error && <div className="error-text">{error}</div>}
      </div>

      <button
        className={`button ${!age.trim() ? 'button-disabled' : ''}`}
        onClick={validateAge}
        disabled={!age.trim()}
      >
        Verify Age
      </button>

      <p className="note">
        You must be 18+ to continue. Users 21+ will have access to additional content.
      </p>
    </div>
  );
};

export default AgeValidationScreen;
