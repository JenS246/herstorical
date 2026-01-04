import React, { useState, useMemo } from 'react';
import './StartScreen.css';
import { getRandomQuote } from '../data/quotes';

function StartScreen({ onStart }) {
  const [name, setName] = useState('');
  const [showInstructions, setShowInstructions] = useState(false);
  
  // Get a random quote when component mounts
  const quote = useMemo(() => getRandomQuote(), []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onStart(name.trim());
    }
  };

  return (
    <div className="start-screen animate-fade-in">
      <div className="start-hero">
        <div className="hero-badge">★ A GAME OF HISTORY & GEOGRAPHY ★</div>
        <h2 className="hero-headline">
          Can You Place<br />
          <span className="hero-emphasis">HER</span> in History?
        </h2>
        <p className="hero-deck">
          Test your knowledge of women who shaped our world.
          Guess when and where these moments of courage, 
          labor, and revolution took place.
        </p>
      </div>

      <div className="start-content">
        <form onSubmit={handleSubmit} className="name-form">
          <label htmlFor="player-name" className="form-label">
            ENTER YOUR NAME TO BEGIN
          </label>
          <input
            type="text"
            id="player-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name..."
            className="name-input"
            maxLength={30}
            autoFocus
          />
          <button 
            type="submit" 
            className="btn-primary start-btn"
            disabled={!name.trim()}
          >
            Begin the Journey
          </button>
        </form>

        <button 
          className="instructions-toggle"
          onClick={() => setShowInstructions(!showInstructions)}
        >
          {showInstructions ? '▲ Hide Instructions' : '▼ How to Play'}
        </button>

        {showInstructions && (
          <div className="instructions animate-slide-up">
            <h3 className="instructions-title">How to Play</h3>
            <ol className="instructions-list">
              <li>
                <strong>View the Image:</strong> Each round shows you 3 historical 
                photographs featuring women's work, activism, and daily life.
              </li>
              <li>
                <strong>Guess the Year:</strong> Use the slider to select the year 
                you think the photograph was taken.
              </li>
              <li>
                <strong>Guess the Location:</strong> Click on the map to place your 
                pin where you believe the photo was taken.
              </li>
              <li>
                <strong>Score Points:</strong> The closer your guesses, the more 
                points you earn. Perfect scores require both time and place!
              </li>
              <li>
                <strong>Learn:</strong> After each guess, discover the story behind 
                the image and the women who made history.
              </li>
            </ol>
            <div className="scoring-info">
              <h4>Scoring</h4>
              <p>
                <strong>Year:</strong> Up to 5,000 points based on how close you are.<br />
                <strong>Location:</strong> Up to 5,000 points based on distance.<br />
                <strong>Maximum per image:</strong> 10,000 points
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="start-quote">
        <blockquote>
          "{quote.text}"
        </blockquote>
        <cite>— {quote.author}</cite>
      </div>
    </div>
  );
}

export default StartScreen;

