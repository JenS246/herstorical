import React, { useState, useEffect, useMemo } from 'react';
import './App.css';
import Header from './components/Header';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import ResultScreen from './components/ResultScreen';
import RoundSummary from './components/RoundSummary';
import Leaderboard from './components/Leaderboard';
import ImageTest from './components/ImageTest';
import NewspaperBackdrop from './components/NewspaperBackdrop';
import CarrierPigeon from './components/CarrierPigeon';
import AircraftBanner from './components/AircraftBanner';
import { getRandomImages } from './data/images';
import { getRandomQuote } from './data/quotes';

// Game States
const GAME_STATES = {
  START: 'start',
  PLAYING: 'playing',
  RESULT: 'result',
  ROUND_SUMMARY: 'round_summary',
  LEADERBOARD: 'leaderboard'
};

function App() {
  const [gameState, setGameState] = useState(GAME_STATES.START);
  const [currentRound, setCurrentRound] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [roundResults, setRoundResults] = useState([]);
  const [totalScore, setTotalScore] = useState(0);
  const [usedImageIds, setUsedImageIds] = useState([]);
  const [playerName, setPlayerName] = useState('');
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showImageTest, setShowImageTest] = useState(false);
  
  // Check for test mode on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('test') === 'images' || window.location.hash === '#test') {
      setShowImageTest(true);
    }
  }, []);
  
  // Get a random quote for the footer
  const footerQuote = useMemo(() => getRandomQuote(), []);

  // Start a new game
  const startGame = (name) => {
    setPlayerName(name);
    setTotalScore(0);
    setUsedImageIds([]);
    setRoundResults([]);
    startNewRound([]);
  };

  // Start a new round with 3 random images
  const startNewRound = (excludeIds) => {
    const images = getRandomImages(3, excludeIds);
    setCurrentRound(images);
    setCurrentImageIndex(0);
    setRoundResults([]);
    setGameState(GAME_STATES.PLAYING);
  };

  // Handle guess submission
  const handleGuessSubmit = (guessData) => {
    const currentImage = currentRound[currentImageIndex];
    const result = {
      image: currentImage,
      guess: guessData,
      locationScore: guessData.locationScore,
      yearScore: guessData.yearScore,
      totalScore: guessData.locationScore + guessData.yearScore,
      distance: guessData.distance,
      yearDiff: Math.abs(guessData.year - currentImage.year)
    };
    
    setRoundResults(prev => [...prev, result]);
    setTotalScore(prev => prev + result.totalScore);
    setUsedImageIds(prev => [...prev, currentImage.id]);
    setGameState(GAME_STATES.RESULT);
  };

  // Move to next image or round summary
  const handleNextImage = () => {
    if (currentImageIndex < currentRound.length - 1) {
      setCurrentImageIndex(prev => prev + 1);
      setGameState(GAME_STATES.PLAYING);
    } else {
      setGameState(GAME_STATES.ROUND_SUMMARY);
    }
  };

  // Play another round
  const playAnotherRound = () => {
    startNewRound(usedImageIds);
  };

  // End game and show leaderboard
  const endGame = () => {
    if (playerName && totalScore > 0) {
      saveToLeaderboard(playerName, totalScore);
    }
    setGameState(GAME_STATES.LEADERBOARD);
  };

  // Save score to leaderboard
  const saveToLeaderboard = (name, score) => {
    const leaderboard = JSON.parse(localStorage.getItem('herstorical_leaderboard') || '[]');
    leaderboard.push({
      name,
      score,
      date: new Date().toISOString(),
      rounds: Math.ceil(usedImageIds.length / 3)
    });
    leaderboard.sort((a, b) => b.score - a.score);
    localStorage.setItem('herstorical_leaderboard', JSON.stringify(leaderboard.slice(0, 100)));
  };

  // Return to start
  const returnToStart = () => {
    setGameState(GAME_STATES.START);
    setShowLeaderboard(false);
  };

  // Toggle leaderboard overlay
  const toggleLeaderboard = () => {
    setShowLeaderboard(!showLeaderboard);
  };

  // Show image test page if in test mode
  if (showImageTest) {
    return <ImageTest />;
  }

  // Determine backdrop variant based on game state
  const backdropVariant = gameState === GAME_STATES.START ? 'default' : 'subtle';

  return (
    <div className="app">
      {/* Newspaper backdrop - atmospheric background for all pages */}
      <NewspaperBackdrop variant={backdropVariant} />
      
      {/* Carrier pigeon that flies across occasionally */}
      <CarrierPigeon />
      
      {/* Old-time aircraft with trailing banners */}
      <AircraftBanner />
      
      <Header 
        score={totalScore} 
        showScore={gameState !== GAME_STATES.START && gameState !== GAME_STATES.LEADERBOARD}
        onLeaderboardClick={toggleLeaderboard}
        onHomeClick={returnToStart}
      />
      
      <main className="main-content">
        {gameState === GAME_STATES.START && (
          <StartScreen onStart={startGame} />
        )}
        
        {gameState === GAME_STATES.PLAYING && currentRound[currentImageIndex] && (
          <GameScreen 
            image={currentRound[currentImageIndex]}
            imageNumber={currentImageIndex + 1}
            totalImages={currentRound.length}
            onSubmit={handleGuessSubmit}
          />
        )}
        
        {gameState === GAME_STATES.RESULT && roundResults[currentImageIndex] && (
          <ResultScreen 
            result={roundResults[currentImageIndex]}
            onNext={handleNextImage}
            isLastImage={currentImageIndex === currentRound.length - 1}
          />
        )}
        
        {gameState === GAME_STATES.ROUND_SUMMARY && (
          <RoundSummary 
            results={roundResults}
            totalScore={totalScore}
            onPlayAgain={playAnotherRound}
            onEndGame={endGame}
          />
        )}
        
        {gameState === GAME_STATES.LEADERBOARD && (
          <Leaderboard 
            playerScore={totalScore}
            playerName={playerName}
            onPlayAgain={returnToStart}
          />
        )}
      </main>

      {showLeaderboard && gameState !== GAME_STATES.LEADERBOARD && (
        <div className="leaderboard-overlay" onClick={toggleLeaderboard}>
          <div className="leaderboard-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={toggleLeaderboard}>×</button>
            <Leaderboard isModal={true} />
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="footer-content">
          <p className="footer-tagline">
            "{footerQuote.text}" — {footerQuote.author}
          </p>
          <p className="footer-credit">HERSTORICAL © {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

