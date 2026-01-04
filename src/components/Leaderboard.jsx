import React, { useState, useEffect, useMemo } from 'react';
import './Leaderboard.css';
import { getRandomQuote } from '../data/quotes';

function Leaderboard({ playerScore, playerName, onPlayAgain, isModal = false }) {
  const [leaderboard, setLeaderboard] = useState([]);
  const [playerRank, setPlayerRank] = useState(null);
  
  // Get a random quote for the leaderboard
  const quote = useMemo(() => getRandomQuote(), []);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('herstorical_leaderboard') || '[]');
    setLeaderboard(stored);

    // Find player's rank
    if (playerName && playerScore > 0) {
      const rank = stored.findIndex(entry => 
        entry.name === playerName && entry.score === playerScore
      );
      if (rank !== -1) {
        setPlayerRank(rank + 1);
      }
    }
  }, [playerScore, playerName]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getRankDisplay = (rank) => {
    if (rank === 1) return { symbol: '♛', class: 'gold' };
    if (rank === 2) return { symbol: '♕', class: 'silver' };
    if (rank === 3) return { symbol: '♔', class: 'bronze' };
    return { symbol: rank, class: '' };
  };

  const clearLeaderboard = () => {
    if (window.confirm('Are you sure you want to clear the leaderboard? This cannot be undone.')) {
      localStorage.removeItem('herstorical_leaderboard');
      setLeaderboard([]);
    }
  };

  return (
    <div className={`leaderboard ${isModal ? 'modal-view' : ''}`}>
      <header className="leaderboard-header">
        <div className="leaderboard-badge">HALL OF FAME</div>
        <h2 className="leaderboard-title headline-gothic">Leaderboard</h2>
        <p className="leaderboard-subtitle">Top Historians & Geographers</p>
      </header>

      {playerRank && !isModal && (
        <div className="player-result">
          <div className="player-rank">
            <span className="rank-label">YOUR RANK</span>
            <span className="rank-number">#{playerRank}</span>
          </div>
          <div className="player-info">
            <span className="player-name">{playerName}</span>
            <span className="player-score">{playerScore.toLocaleString()} points</span>
          </div>
        </div>
      )}

      <div className="leaderboard-content">
        {leaderboard.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📜</div>
            <h3>No Entries Yet</h3>
            <p>Be the first to make history!</p>
          </div>
        ) : (
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th className="col-rank">RANK</th>
                <th className="col-name">NAME</th>
                <th className="col-score">SCORE</th>
                <th className="col-rounds">ROUNDS</th>
                <th className="col-date">DATE</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.slice(0, 20).map((entry, index) => {
                const rank = index + 1;
                const rankDisplay = getRankDisplay(rank);
                const isCurrentPlayer = !isModal && entry.name === playerName && entry.score === playerScore;
                
                return (
                  <tr 
                    key={index} 
                    className={`${rankDisplay.class} ${isCurrentPlayer ? 'current-player' : ''}`}
                  >
                    <td className="col-rank">
                      <span className="rank-symbol">{rankDisplay.symbol}</span>
                    </td>
                    <td className="col-name">{entry.name}</td>
                    <td className="col-score">{entry.score.toLocaleString()}</td>
                    <td className="col-rounds">{entry.rounds || 1}</td>
                    <td className="col-date">{formatDate(entry.date)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {!isModal && (
        <div className="leaderboard-actions">
          <button className="btn-primary" onClick={onPlayAgain}>
            PLAY AGAIN
          </button>
          {leaderboard.length > 0 && (
            <button className="btn-secondary clear-btn" onClick={clearLeaderboard}>
              CLEAR LEADERBOARD
            </button>
          )}
        </div>
      )}

      {!isModal && (
        <div className="leaderboard-quote">
          <blockquote>
            "{quote.text}"
          </blockquote>
          <cite>— {quote.author}</cite>
        </div>
      )}
    </div>
  );
}

export default Leaderboard;

