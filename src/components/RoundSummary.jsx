import React, { useMemo } from 'react';
import './RoundSummary.css';
import { getRandomQuote } from '../data/quotes';

function RoundSummary({ results, totalScore, onPlayAgain, onEndGame }) {
  // Get a random quote for this summary
  const quote = useMemo(() => getRandomQuote(), []);
  // Calculate round totals
  const roundScore = results.reduce((sum, r) => sum + r.totalScore, 0);
  const avgLocationScore = Math.round(results.reduce((sum, r) => sum + r.locationScore, 0) / results.length);
  const avgYearScore = Math.round(results.reduce((sum, r) => sum + r.yearScore, 0) / results.length);

  // Get performance rating
  const getPerformanceRating = (avgScore) => {
    const percent = (avgScore / 10000) * 100;
    if (percent >= 90) return { rating: "EXTRAORDINARY", stars: "★★★★★" };
    if (percent >= 75) return { rating: "EXCELLENT", stars: "★★★★☆" };
    if (percent >= 60) return { rating: "GREAT", stars: "★★★☆☆" };
    if (percent >= 40) return { rating: "GOOD", stars: "★★☆☆☆" };
    if (percent >= 20) return { rating: "LEARNING", stars: "★☆☆☆☆" };
    return { rating: "KEEP TRYING", stars: "☆☆☆☆☆" };
  };

  const avgScore = roundScore / results.length;
  const performance = getPerformanceRating(avgScore);

  return (
    <div className="round-summary animate-fade-in">
      <header className="summary-header">
        <div className="summary-badge">ROUND COMPLETE</div>
        <h2 className="summary-title">Your Results</h2>
        <div className="summary-stars">{performance.stars}</div>
        <div className="summary-rating">{performance.rating}</div>
      </header>

      <div className="summary-content">
        {/* Score Overview */}
        <div className="score-overview">
          <div className="total-box">
            <span className="total-label">ROUND SCORE</span>
            <span className="total-score">{roundScore.toLocaleString()}</span>
            <span className="total-possible">/ {(results.length * 10000).toLocaleString()} possible</span>
          </div>
          
          <div className="cumulative-box">
            <span className="cumulative-label">TOTAL GAME SCORE</span>
            <span className="cumulative-score">{totalScore.toLocaleString()}</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-value">{avgLocationScore.toLocaleString()}</span>
            <span className="stat-label">Avg Location Score</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{avgYearScore.toLocaleString()}</span>
            <span className="stat-label">Avg Year Score</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{results.length}</span>
            <span className="stat-label">Images Guessed</span>
          </div>
        </div>

        {/* Individual Results */}
        <div className="results-breakdown">
          <h3 className="breakdown-title">Round Breakdown</h3>
          <div className="results-list">
            {results.map((result, index) => (
              <div key={index} className="result-row">
                <div className="result-number">{index + 1}</div>
                <div className="result-info">
                  <span className="result-name">{result.image.title}</span>
                  <span className="result-location">{result.image.location}, {result.image.year}</span>
                </div>
                <div className="result-scores">
                  <div className="mini-score">
                    <span className="mini-label">Year</span>
                    <span className="mini-value">{result.yearScore.toLocaleString()}</span>
                  </div>
                  <div className="mini-score">
                    <span className="mini-label">Location</span>
                    <span className="mini-value">{result.locationScore.toLocaleString()}</span>
                  </div>
                  <div className="mini-score total">
                    <span className="mini-label">Total</span>
                    <span className="mini-value">{result.totalScore.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="summary-actions">
        <button className="btn-primary" onClick={onPlayAgain}>
          PLAY ANOTHER ROUND
        </button>
        <button className="btn-secondary" onClick={onEndGame}>
          END GAME & VIEW LEADERBOARD
        </button>
      </div>

      <div className="summary-quote">
        <blockquote>
          "{quote.text}"
        </blockquote>
        <cite>— {quote.author}</cite>
      </div>
    </div>
  );
}

export default RoundSummary;

