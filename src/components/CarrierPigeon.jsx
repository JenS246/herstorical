import React, { useState, useEffect, useCallback } from 'react';
import './CarrierPigeon.css';

function CarrierPigeon() {
  const [isFlying, setIsFlying] = useState(false);
  const [flightPath, setFlightPath] = useState(null);

  // Generate a random flight path - smooth wave across entire screen
  const generateFlightPath = useCallback(() => {
    const direction = Math.random() > 0.5 ? 'left-to-right' : 'right-to-left';
    const startY = 10 + Math.random() * 75; // 10% to 85% from top - full screen coverage
    const endY = 10 + Math.random() * 75; // Independent end position for variety
    const midY1 = 10 + Math.random() * 75;
    const midY2 = 10 + Math.random() * 75;
    const duration = 12 + Math.random() * 8; // 12-20 seconds for smooth cross-screen
    
    return {
      direction,
      startY: Math.max(8, Math.min(88, startY)),
      endY: Math.max(8, Math.min(88, endY)),
      midY1: Math.max(8, Math.min(88, midY1)),
      midY2: Math.max(8, Math.min(88, midY2)),
      duration,
    };
  }, []);

  // Schedule the next flight
  const scheduleNextFlight = useCallback(() => {
    // Random delay between flights: 25-60 seconds
    const delay = (25 + Math.random() * 35) * 1000;
    
    const timer = setTimeout(() => {
      const path = generateFlightPath();
      setFlightPath(path);
      setIsFlying(true);
      
      // End the flight after duration
      setTimeout(() => {
        setIsFlying(false);
        scheduleNextFlight();
      }, path.duration * 1000);
    }, delay);

    return () => clearTimeout(timer);
  }, [generateFlightPath]);

  // Start the cycle on mount
  useEffect(() => {
    // Initial delay before first pigeon appears (5-15 seconds)
    const initialDelay = (5 + Math.random() * 10) * 1000;
    
    const initialTimer = setTimeout(() => {
      const path = generateFlightPath();
      setFlightPath(path);
      setIsFlying(true);
      
      setTimeout(() => {
        setIsFlying(false);
        scheduleNextFlight();
      }, path.duration * 1000);
    }, initialDelay);

    return () => clearTimeout(initialTimer);
  }, [generateFlightPath, scheduleNextFlight]);

  if (!isFlying || !flightPath) return null;

  const style = {
    '--start-y': `${flightPath.startY}vh`,
    '--end-y': `${flightPath.endY}vh`,
    '--mid-y-1': `${flightPath.midY1}vh`,
    '--mid-y-2': `${flightPath.midY2}vh`,
    '--duration': `${flightPath.duration}s`,
  };

  return (
    <div 
      className={`carrier-pigeon ${flightPath.direction}`}
      style={style}
      aria-hidden="true"
    >
      <div className="pigeon-body">
        {/* Pigeon SVG - simple silhouette with newspaper scroll */}
        <svg 
          viewBox="0 0 80 50" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="pigeon-svg"
        >
          {/* Body - lighter gray */}
          <ellipse cx="35" cy="28" rx="18" ry="12" fill="#7a7a7a"/>
          
          {/* Head - lighter gray */}
          <circle cx="52" cy="22" r="8" fill="#7a7a7a"/>
          
          {/* Beak */}
          <polygon points="60,22 68,24 60,26" fill="#9a9a9a"/>
          
          {/* Eye */}
          <circle cx="54" cy="20" r="1.5" fill="#2a2a2a"/>
          
          {/* Wing - animated, lighter */}
          <g className="wing">
            <path 
              d="M25 28 Q15 15 5 20 Q15 22 20 28 Z" 
              fill="#8a8a8a"
            />
            <path 
              d="M28 26 Q20 12 8 18 Q18 20 24 26 Z" 
              fill="#7a7a7a"
            />
          </g>
          
          {/* Tail feathers - lighter */}
          <polygon points="17,28 5,25 5,31 17,28" fill="#8a8a8a"/>
          
          {/* Feet */}
          <path d="M32 38 L30 45 M36 38 L38 45" stroke="#9a9a9a" strokeWidth="1.5"/>
          
          {/* Newspaper scroll in beak */}
          <g className="scroll">
            <rect x="62" y="20" width="12" height="8" rx="2" fill="#f5f0e8" stroke="#c5beb1"/>
            <line x1="64" y1="22" x2="72" y2="22" stroke="#d5cec1" strokeWidth="0.5"/>
            <line x1="64" y1="24" x2="71" y2="24" stroke="#d5cec1" strokeWidth="0.5"/>
            <line x1="64" y1="26" x2="69" y2="26" stroke="#d5cec1" strokeWidth="0.5"/>
          </g>
        </svg>
      </div>
    </div>
  );
}

export default CarrierPigeon;

