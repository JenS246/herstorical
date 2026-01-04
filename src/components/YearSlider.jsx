import React, { useState, useRef, useEffect } from 'react';
import './YearSlider.css';

function YearSlider({ value, onChange, minYear = 1800, maxYear = 2025 }) {
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef(null);

  // Generate decade markers
  const decades = [];
  const startDecade = Math.ceil(minYear / 50) * 50;
  for (let year = startDecade; year <= maxYear; year += 50) {
    decades.push(year);
  }

  // Generate century markers for context
  const centuries = [];
  const startCentury = Math.ceil(minYear / 100) * 100;
  for (let year = startCentury; year <= maxYear; year += 100) {
    centuries.push(year);
  }

  const handleSliderChange = (e) => {
    onChange(parseInt(e.target.value, 10));
  };

  // Calculate position percentage
  const positionPercent = ((value - minYear) / (maxYear - minYear)) * 100;

  // Era labels
  const getEra = (year) => {
    if (year < 1850) return '19th Century';
    if (year < 1900) return 'Victorian Era';
    if (year < 1920) return 'Progressive Era';
    if (year < 1945) return 'World Wars Era';
    if (year < 1970) return 'Post-War Era';
    if (year < 1990) return 'Modern Era';
    if (year < 2010) return 'Digital Age';
    return 'Contemporary';
  };

  return (
    <div className="year-slider-container">
      <div className="year-display">
        <div className="year-era">{getEra(value)}</div>
        <div className="year-value">{value}</div>
      </div>

      <div className="slider-wrapper">
        <div className="slider-track-container">
          <input
            ref={sliderRef}
            type="range"
            min={minYear}
            max={maxYear}
            value={value}
            onChange={handleSliderChange}
            className="year-range-input"
          />
          <div 
            className="slider-fill" 
            style={{ width: `${positionPercent}%` }}
          />
          <div 
            className="slider-thumb-indicator"
            style={{ left: `${positionPercent}%` }}
          />
        </div>

        <div className="slider-labels">
          <span className="slider-label-min">{minYear}</span>
          <span className="slider-label-max">{maxYear}</span>
        </div>

        <div className="timeline-markers">
          {centuries.map(year => (
            <div 
              key={year}
              className="timeline-marker century"
              style={{ left: `${((year - minYear) / (maxYear - minYear)) * 100}%` }}
            >
              <span className="marker-line"></span>
              <span className="marker-label">{year}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="quick-years">
        <span className="quick-years-label">Quick Select:</span>
        <div className="quick-year-buttons">
          {[1900, 1920, 1950, 1970, 1990, 2000, 2010, 2020].map(year => (
            <button
              key={year}
              type="button"
              className={`quick-year-btn ${value === year ? 'active' : ''}`}
              onClick={() => onChange(year)}
            >
              {year}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default YearSlider;

