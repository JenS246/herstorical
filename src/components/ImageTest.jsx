import React, { useState } from 'react';
import { imageDatabase } from '../data/images';
import './ImageTest.css';

function ImageTest() {
  const [filter, setFilter] = useState('all');
  const [imageStatus, setImageStatus] = useState({});
  
  const handleImageLoad = (id) => {
    setImageStatus(prev => ({ ...prev, [id]: 'loaded' }));
  };
  
  const handleImageError = (id) => {
    setImageStatus(prev => ({ ...prev, [id]: 'error' }));
  };
  
  const categories = ['all', ...new Set(imageDatabase.map(img => img.category))];
  
  const filteredImages = filter === 'all' 
    ? imageDatabase 
    : imageDatabase.filter(img => img.category === filter);
  
  const loadedCount = Object.values(imageStatus).filter(s => s === 'loaded').length;
  const errorCount = Object.values(imageStatus).filter(s => s === 'error').length;
  const pendingCount = imageDatabase.length - loadedCount - errorCount;
  
  const filteredLoaded = filteredImages.filter(img => imageStatus[img.id] === 'loaded').length;
  const filteredErrors = filteredImages.filter(img => imageStatus[img.id] === 'error').length;

  return (
    <div className="image-test">
      <header className="test-header">
        <h1>🖼️ HERSTORICAL Image Test</h1>
        <div className="test-stats">
          <span className="stat total">Total: {imageDatabase.length}</span>
          <span className="stat loaded">✓ Loaded: {loadedCount}</span>
          <span className="stat error">✗ Failed: {errorCount}</span>
          <span className="stat pending">⏳ Loading: {pendingCount}</span>
        </div>
        <div className="test-filters">
          {categories.map(cat => (
            <button 
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat === 'all' ? 'All' : cat} 
              {cat === 'all' 
                ? `(${imageDatabase.length})` 
                : `(${imageDatabase.filter(img => img.category === cat).length})`
              }
            </button>
          ))}
        </div>
        {filter !== 'all' && (
          <div className="filtered-stats">
            Showing {filteredImages.length} | ✓ {filteredLoaded} | ✗ {filteredErrors}
          </div>
        )}
      </header>
      
      <div className="image-grid">
        {filteredImages.map(img => (
          <div 
            key={img.id} 
            className={`image-cell ${imageStatus[img.id] || 'loading'}`}
            title={`ID: ${img.id}\n${img.title}\n${img.location}\n${img.year}`}
          >
            <div className="image-id">{img.id}</div>
            <img 
              src={img.imageUrl}
              alt={img.title}
              loading="lazy"
              onLoad={() => handleImageLoad(img.id)}
              onError={() => handleImageError(img.id)}
            />
            <div className="image-overlay">
              <span className="image-title">{img.title}</span>
              <span className="image-year">{img.year}</span>
              <span className="image-category">{img.category}</span>
            </div>
            {imageStatus[img.id] === 'error' && (
              <div className="error-badge">BROKEN</div>
            )}
          </div>
        ))}
      </div>
      
      {errorCount > 0 && (
        <div className="broken-list">
          <h2>❌ Broken Images ({errorCount})</h2>
          <div className="broken-table">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>URL</th>
                </tr>
              </thead>
              <tbody>
                {imageDatabase
                  .filter(img => imageStatus[img.id] === 'error')
                  .map(img => (
                    <tr key={img.id}>
                      <td>{img.id}</td>
                      <td>{img.title}</td>
                      <td>{img.category}</td>
                      <td>
                        <a href={img.imageUrl} target="_blank" rel="noopener noreferrer">
                          {img.imageUrl.substring(0, 60)}...
                        </a>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      <a href="/" className="back-link">← Back to Game</a>
    </div>
  );
}

export default ImageTest;

