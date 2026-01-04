import React, { useState, useCallback } from 'react';
import './GameScreen.css';
import MapInput from './MapInput';
import YearSlider from './YearSlider';
import { calculateDistance, calculateLocationScore, calculateYearScore } from '../data/images';

// Placeholder SVG for when images fail to load
const ImagePlaceholder = () => (
  <div className="image-placeholder">
    <svg viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="150" fill="#2d2d2d"/>
      <circle cx="60" cy="50" r="15" fill="#4a4a4a"/>
      <polygon points="30,120 80,70 110,100 130,80 170,120" fill="#4a4a4a"/>
      <text x="100" y="135" textAnchor="middle" fill="#8a8a8a" fontSize="10" fontFamily="serif">
        Historical Image
      </text>
    </svg>
    <p className="placeholder-text">Image from Women's History Archive</p>
  </div>
);

function GameScreen({ image, imageNumber, totalImages, onSubmit }) {
  const [selectedYear, setSelectedYear] = useState(1980);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Reset image error when image changes
  React.useEffect(() => {
    setImageError(false);
  }, [image.id]);

  const handleLocationSelect = useCallback((latlng) => {
    setSelectedLocation(latlng);
  }, []);

  const handleSubmit = () => {
    if (!selectedLocation) {
      alert('Please place a pin on the map to guess the location!');
      return;
    }

    setIsSubmitting(true);

    // Calculate scores
    const distance = calculateDistance(
      selectedLocation.lat,
      selectedLocation.lng,
      image.lat,
      image.lng
    );
    const locationScore = calculateLocationScore(distance);
    const yearScore = calculateYearScore(selectedYear, image.year);

    onSubmit({
      year: selectedYear,
      location: selectedLocation,
      distance,
      locationScore,
      yearScore
    });
  };

  const canSubmit = selectedLocation !== null;

  return (
    <div className="game-screen animate-fade-in">
      <div className="game-header">
        <div className="round-indicator">
          <span className="round-label">IMAGE</span>
          <span className="round-number">{imageNumber} of {totalImages}</span>
        </div>
        <div className="game-prompt">
          WHERE & WHEN WAS THIS PHOTOGRAPH TAKEN?
        </div>
      </div>

      <div className="game-layout">
        <div className="image-section">
          <div className="image-frame">
            <div className="image-container">
              {imageError ? (
                <ImagePlaceholder />
              ) : (
                <img 
                  src={image.imageUrl} 
                  alt="Historical photograph - guess when and where"
                  className="game-image"
                  loading="eager"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  onLoad={() => setImageError(false)}
                />
              )}
            </div>
            <div className="image-category">
              <span className="category-tag">{image.category}</span>
            </div>
          </div>
        </div>

        <div className="input-section">
          <div className="input-card year-card">
            <h3 className="input-title">
              <span className="input-number">1</span>
              GUESS THE YEAR
            </h3>
            <YearSlider 
              value={selectedYear}
              onChange={setSelectedYear}
              minYear={1800}
              maxYear={2025}
            />
          </div>

          <div className="input-card map-card">
            <h3 className="input-title">
              <span className="input-number">2</span>
              GUESS THE LOCATION
            </h3>
            <p className="input-hint">Click on the map to place your pin</p>
            <MapInput 
              onLocationSelect={handleLocationSelect}
              selectedLocation={selectedLocation}
            />
          </div>

          <div className="submit-section">
            <button 
              className="btn-primary submit-btn"
              onClick={handleSubmit}
              disabled={!canSubmit || isSubmitting}
            >
              {isSubmitting ? 'CALCULATING...' : 'SUBMIT GUESS'}
            </button>
            {!canSubmit && (
              <p className="submit-hint">Place a pin on the map to submit</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameScreen;

