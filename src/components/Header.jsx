import React from 'react';
import './Header.css';

function Header({ score, showScore, onLeaderboardClick, onHomeClick }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <button className="home-btn" onClick={onHomeClick} title="Home">
            ⌂
          </button>
        </div>
        
        <div className="header-center" onClick={onHomeClick}>
          <div className="masthead">
            <h1 className="masthead-title headline-gothic">
              HERSTORICAL
            </h1>
            <div className="masthead-subtitle">
              ★ DOCUMENTING WOMEN WHO SHAPED THE WORLD ★
            </div>
          </div>
        </div>
        
        <div className="header-right">
          {showScore && (
            <div className="score-display">
              <span className="score-label">SCORE</span>
              <span className="score-value">{score.toLocaleString()}</span>
            </div>
          )}
          <button className="leaderboard-btn" onClick={onLeaderboardClick} title="Leaderboard">
            ◉
          </button>
        </div>
      </div>
      
      <div className="header-rule"></div>
      <div className="header-rule-thin"></div>
    </header>
  );
}

export default Header;

