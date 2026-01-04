import React, { useState, useEffect, useCallback } from 'react';
import './AircraftBanner.css';

const BANNER_MESSAGES = [
  'BREAKING NEWS!',
  'READ ALL ABOUT IT!',
  'EXTRA! EXTRA!',
  'HOT OFF THE PRESS!',
  'LATEST EDITION!',
  'SPECIAL REPORT!',
];

function AircraftBanner() {
  const [isFlying, setIsFlying] = useState(false);
  const [flightData, setFlightData] = useState(null);

  // Generate a random flight
  const generateFlight = useCallback(() => {
    const direction = Math.random() > 0.5 ? 'left-to-right' : 'right-to-left';
    const message = BANNER_MESSAGES[Math.floor(Math.random() * BANNER_MESSAGES.length)];
    const altitude = 8 + Math.random() * 20; // 8% to 28% from top
    const duration = 14 + Math.random() * 6; // 14-20 seconds
    
    return {
      direction,
      message,
      altitude,
      duration,
    };
  }, []);

  // Schedule the next flight
  const scheduleNextFlight = useCallback(() => {
    // Random delay between flights: 45-90 seconds
    const delay = (45 + Math.random() * 45) * 1000;
    
    const timer = setTimeout(() => {
      const flight = generateFlight();
      setFlightData(flight);
      setIsFlying(true);
      
      // End the flight after duration
      setTimeout(() => {
        setIsFlying(false);
        scheduleNextFlight();
      }, flight.duration * 1000);
    }, delay);

    return () => clearTimeout(timer);
  }, [generateFlight]);

  // Start the cycle on mount
  useEffect(() => {
    // Initial delay before first banner appears (15-30 seconds)
    const initialDelay = (15 + Math.random() * 15) * 1000;
    
    const initialTimer = setTimeout(() => {
      const flight = generateFlight();
      setFlightData(flight);
      setIsFlying(true);
      
      setTimeout(() => {
        setIsFlying(false);
        scheduleNextFlight();
      }, flight.duration * 1000);
    }, initialDelay);

    return () => clearTimeout(initialTimer);
  }, [generateFlight, scheduleNextFlight]);

  if (!isFlying || !flightData) return null;

  const style = {
    '--altitude': `${flightData.altitude}vh`,
    '--duration': `${flightData.duration}s`,
  };

  return (
    <div 
      className={`aircraft-banner ${flightData.direction}`}
      style={style}
      aria-hidden="true"
    >
      {/* Floating banner */}
      <div className="trailing-banner">
        <div className="banner-wave">
          <span className="banner-text">{flightData.message}</span>
        </div>
      </div>
    </div>
  );
}

export default AircraftBanner;

