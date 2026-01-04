import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import './ResultScreen.css';

// Fix for default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom icons
const guessIcon = new L.DivIcon({
  className: 'result-pin guess',
  html: '<div class="pin-marker guess-marker">YOU</div>',
  iconSize: [50, 24],
  iconAnchor: [25, 24],
});

const actualIcon = new L.DivIcon({
  className: 'result-pin actual',
  html: '<div class="pin-marker actual-marker">★</div>',
  iconSize: [30, 24],
  iconAnchor: [15, 24],
});

// Component to fit bounds to show both markers
function FitBounds({ guess, actual }) {
  const map = useMap();
  
  useEffect(() => {
    const bounds = L.latLngBounds([
      [guess.lat, guess.lng],
      [actual.lat, actual.lng]
    ]);
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 8 });
  }, [map, guess, actual]);
  
  return null;
}

function ResultScreen({ result, onNext, isLastImage }) {
  const { image, guess, locationScore, yearScore, totalScore, distance, yearDiff } = result;

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Format distance
  const formatDistance = (km) => {
    if (km < 1) return `${Math.round(km * 1000)} meters`;
    if (km < 100) return `${km.toFixed(1)} km`;
    return `${Math.round(km).toLocaleString()} km`;
  };

  // Get feedback messages
  const getLocationFeedback = (score) => {
    if (score >= 4500) return { text: "PERFECT!", class: "perfect" };
    if (score >= 3500) return { text: "EXCELLENT!", class: "excellent" };
    if (score >= 2500) return { text: "GREAT!", class: "great" };
    if (score >= 1500) return { text: "GOOD", class: "good" };
    if (score >= 500) return { text: "CLOSE", class: "close" };
    return { text: "KEEP TRYING", class: "far" };
  };

  const getYearFeedback = (diff) => {
    if (diff === 0) return { text: "EXACT YEAR!", class: "perfect" };
    if (diff <= 2) return { text: "SO CLOSE!", class: "excellent" };
    if (diff <= 5) return { text: "NEARLY!", class: "great" };
    if (diff <= 10) return { text: "GOOD GUESS", class: "good" };
    if (diff <= 20) return { text: "IN THE BALLPARK", class: "close" };
    if (diff <= 35) return { text: "A BIT OFF", class: "close" };
    return { text: "WAY OFF", class: "far" };
  };

  const locationFeedback = getLocationFeedback(locationScore);
  const yearFeedback = getYearFeedback(yearDiff);

  return (
    <div className="result-screen animate-fade-in">
      {/* Hero Score Section */}
      <div className="result-hero">
        <div className="hero-score-display">
          <span className="hero-score-label">YOUR SCORE</span>
          <span className="hero-score-value">{totalScore.toLocaleString()}</span>
          <span className="hero-score-max">of 10,000 points</span>
        </div>
        <button className="btn-primary hero-btn" onClick={onNext}>
          {isLastImage ? 'VIEW ROUND SUMMARY →' : 'NEXT IMAGE →'}
        </button>
      </div>

      {/* Answer Reveal */}
      <div className="answer-reveal">
        <div className="answer-image-container">
          <img 
            src={image.imageUrl} 
            alt={image.title}
            className="answer-image"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="answer-details">
          <h2 className="answer-title">{image.title}</h2>
          <p className="answer-description">{image.description}</p>
          <div className="answer-facts">
            <div className="fact">
              <span className="fact-icon">📍</span>
              <span className="fact-text">{image.location}</span>
            </div>
            <div className="fact">
              <span className="fact-icon">📅</span>
              <span className="fact-text">{image.date}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="score-breakdown">
        {/* Year Score */}
        <div className="breakdown-card">
          <div className="breakdown-header">
            <span className="breakdown-title">Year</span>
            <span className={`breakdown-badge ${yearFeedback.class}`}>{yearFeedback.text}</span>
          </div>
          <div className="breakdown-comparison">
            <div className="breakdown-you">
              <span className="breakdown-label">You guessed</span>
              <span className="breakdown-value">{guess.year}</span>
            </div>
            <div className="breakdown-vs">vs</div>
            <div className="breakdown-actual">
              <span className="breakdown-label">Actual</span>
              <span className="breakdown-value">{image.year}</span>
            </div>
          </div>
          <div className="breakdown-footer">
            <span className="breakdown-diff">
              {yearDiff === 0 ? '🎯 Perfect!' : `${yearDiff} year${yearDiff !== 1 ? 's' : ''} off`}
            </span>
            <span className="breakdown-points">+{yearScore.toLocaleString()}</span>
          </div>
        </div>

        {/* Location Score */}
        <div className="breakdown-card">
          <div className="breakdown-header">
            <span className="breakdown-title">Location</span>
            <span className={`breakdown-badge ${locationFeedback.class}`}>{locationFeedback.text}</span>
          </div>
          <div className="breakdown-map">
            <MapContainer
              center={[image.lat, image.lng]}
              zoom={4}
              className="result-map"
              scrollWheelZoom={false}
              dragging={false}
              zoomControl={false}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <FitBounds 
                guess={guess.location} 
                actual={{ lat: image.lat, lng: image.lng }} 
              />
              <Marker 
                position={[guess.location.lat, guess.location.lng]} 
                icon={guessIcon}
              />
              <Marker 
                position={[image.lat, image.lng]} 
                icon={actualIcon}
              />
              <Polyline
                positions={[
                  [guess.location.lat, guess.location.lng],
                  [image.lat, image.lng]
                ]}
                pathOptions={{ 
                  color: '#0a0a0a', 
                  weight: 2, 
                  dashArray: '8, 8',
                  opacity: 0.6
                }}
              />
            </MapContainer>
            <div className="map-legend">
              <span className="legend-item"><span className="legend-you">●</span> You</span>
              <span className="legend-item"><span className="legend-actual">★</span> Actual</span>
            </div>
          </div>
          <div className="breakdown-footer">
            <span className="breakdown-diff">{formatDistance(distance)} away</span>
            <span className="breakdown-points">+{locationScore.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResultScreen;

