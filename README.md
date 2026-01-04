# HERSTORICAL — Women Who Made History

A geography and history guessing game that centers women's work and voices throughout history. Built with React + Vite.

![HERSTORICAL](https://via.placeholder.com/800x400/0a0a0a/f5f0e8?text=HERSTORICAL)

## 🎮 Game Overview

Players are shown historical photographs featuring women's activism, labor, and achievements. For each image, players must:

1. **Guess the Year** - Use the slider to select when the photo was taken (1800-2025)
2. **Guess the Location** - Click on the interactive map to place a pin

Points are awarded based on accuracy:
- **Year Score**: Up to 5,000 points (closer = more points)
- **Location Score**: Up to 5,000 points (closer = more points)
- **Maximum per image**: 10,000 points

Each round consists of 3 images. Multiple rounds can be played, with scores accumulating on the leaderboard.

## 🛠 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app will be available at `http://localhost:5173`

## 📚 Adding More Images to the Database

To expand the game with new historical images, edit the `src/data/images.js` file.

### Image Entry Format

Each image entry requires the following fields:

```javascript
{
  id: 11,                    // Unique numeric ID (increment from last entry)
  category: "Protest",       // Category: "Protest", "Work", "Activism", "Leadership", etc.
  imageUrl: "https://...",   // Direct URL to the image (Wikimedia Commons recommended)
  title: "Image Title",      // Short title for the image
  description: "Description of the image",  // Brief description
  location: "City, Country", // Human-readable location name
  lat: 40.7128,              // Latitude coordinate
  lng: -74.0060,             // Longitude coordinate
  date: "2020-01-15",        // ISO date format (YYYY-MM-DD)
  year: 2020,                // Year as number (for scoring)
  license: "CC BY-SA 4.0"    // Image license information
}
```

### Converting Coordinates

The database uses decimal degrees for latitude and longitude. To convert from DMS (degrees, minutes, seconds):

**Example**: `38°53′39.05″N, 77°02′12.64″W`
- Latitude: 38 + 53/60 + 39.05/3600 = **38.894181**
- Longitude: -(77 + 2/60 + 12.64/3600) = **-77.036844** (negative for West)

### Image Sources

Recommended sources for Creative Commons licensed images:
- [Wikimedia Commons](https://commons.wikimedia.org/)
- [Library of Congress](https://www.loc.gov/)
- [National Archives](https://www.archives.gov/)
- [Flickr Commons](https://www.flickr.com/commons)

When using Wikimedia Commons, use the direct `upload.wikimedia.org` URL format:
```
https://upload.wikimedia.org/wikipedia/commons/thumb/[path]/[size]px-[filename]
```

### Example: Adding a New Entry

```javascript
// Add to the imageDatabase array in src/data/images.js
{
  id: 11,
  category: "Leadership",
  imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/example.jpg/1024px-example.jpg",
  title: "Shirley Chisholm Campaign",
  description: "Shirley Chisholm campaigning for President",
  location: "Brooklyn, NY, USA",
  lat: 40.6782,
  lng: -73.9442,
  date: "1972-03-15",
  year: 1972,
  license: "Public Domain"
}
```

## 🎨 Visual Theme

The game features a newspaper/activist aesthetic with:
- **Gothic masthead typography** (UnifrakturMaguntia)
- **Monochrome color scheme** (black, white, aged paper)
- **Serif typography** (Playfair Display)
- **Typewriter-style text** (Special Elite)
- **Grayscale map tiles**

## 📁 Project Structure

```
herstorical/
├── public/
├── src/
│   ├── components/
│   │   ├── GameScreen.jsx      # Main gameplay screen
│   │   ├── Header.jsx          # App header with masthead
│   │   ├── Leaderboard.jsx     # Score rankings
│   │   ├── MapInput.jsx        # Interactive map component
│   │   ├── ResultScreen.jsx    # Answer reveal screen
│   │   ├── RoundSummary.jsx    # End of round statistics
│   │   ├── StartScreen.jsx     # Welcome screen
│   │   └── YearSlider.jsx      # Year selection slider
│   ├── data/
│   │   └── images.js           # Image database + scoring functions
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # App-level styles
│   ├── index.css               # Global styles & CSS variables
│   └── main.jsx                # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## 🏆 Features

- ✅ Year slider with era labels and quick-select buttons
- ✅ Interactive Leaflet map with click-to-place pins
- ✅ Distance-based scoring using Haversine formula
- ✅ 3-image rounds with cumulative scoring
- ✅ Persistent leaderboard (localStorage)
- ✅ Responsive design
- ✅ Newspaper/activist aesthetic
- ✅ Inspirational quotes from notable women
- ✅ Modal leaderboard accessible anytime

## 🔮 Future Enhancements

- [ ] Image categories filter
- [ ] Difficulty levels (time periods)
- [ ] Multiplayer mode
- [ ] Share results on social media
- [ ] More diverse image categories (Science, Arts, Sports, etc.)

## 📜 License

This project is for educational use. All images should be properly licensed (Creative Commons or Public Domain).

---

*"Well-behaved women seldom make history."* — Laurel Thatcher Ulrich

