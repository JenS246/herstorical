import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import './MapInput.css';

// Fix for default marker icon in webpack/vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom pin icon
const customIcon = new L.DivIcon({
  className: 'custom-pin',
  html: `
    <div class="pin-wrapper">
      <div class="pin-head">📍</div>
      <div class="pin-pulse"></div>
    </div>
  `,
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

// Component to handle map clicks
function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click: (e) => {
      onLocationSelect(e.latlng);
    },
  });
  return null;
}

// Component to fit bounds
function MapController({ selectedLocation }) {
  const map = useMap();
  
  useEffect(() => {
    if (selectedLocation) {
      map.flyTo([selectedLocation.lat, selectedLocation.lng], map.getZoom(), {
        duration: 0.5
      });
    }
  }, [selectedLocation, map]);
  
  return null;
}

function MapInput({ onLocationSelect, selectedLocation }) {
  const [mapReady, setMapReady] = useState(false);

  return (
    <div className="map-input-container">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        minZoom={2}
        maxZoom={18}
        className="leaflet-map"
        whenReady={() => setMapReady(true)}
        worldCopyJump={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler onLocationSelect={onLocationSelect} />
        <MapController selectedLocation={selectedLocation} />
        {selectedLocation && (
          <Marker 
            position={[selectedLocation.lat, selectedLocation.lng]} 
            icon={customIcon}
          />
        )}
      </MapContainer>
      
      {selectedLocation && (
        <div className="coordinates-display">
          <span className="coord-label">YOUR PIN:</span>
          <span className="coord-value">
            {selectedLocation.lat.toFixed(4)}°, {selectedLocation.lng.toFixed(4)}°
          </span>
        </div>
      )}
      
      {!selectedLocation && (
        <div className="map-instruction">
          Click anywhere on the map to place your guess
        </div>
      )}
    </div>
  );
}

export default MapInput;

