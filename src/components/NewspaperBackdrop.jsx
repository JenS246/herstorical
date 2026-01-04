import React from 'react';
import './NewspaperBackdrop.css';

// Newspaper clippings scattered across the entire background - varying sizes
const clippings = [
  { id: 1, masthead: 'THE DAILY HERALD', date: 'March 15, 1913', headline: 'Women March for Rights', top: '5%', left: '8%', rotate: -3, size: 'large' },
  { id: 2, masthead: 'THE CHRONICLE', date: 'July 4, 1848', headline: 'Factory Workers Strike', top: '12%', left: '35%', rotate: 2, size: 'small' },
  { id: 3, masthead: 'MORNING GAZETTE', date: 'Aug 26, 1920', headline: 'Victory at Last!', top: '8%', left: '65%', rotate: -1, size: 'medium' },
  { id: 4, masthead: 'THE EVENING POST', date: 'Dec 7, 1941', headline: 'Women Join War Effort', top: '15%', left: '85%', rotate: 4, size: 'small' },
  { id: 5, masthead: 'THE TRIBUNE', date: 'Nov 22, 1909', headline: 'Seamstress Sparks Movement', top: '28%', left: '5%', rotate: 1, size: 'medium' },
  { id: 6, masthead: 'WEEKLY REVIEW', date: 'July 19, 1848', headline: 'Seneca Falls Convention', top: '32%', left: '42%', rotate: -2, size: 'large' },
  { id: 7, masthead: 'NATIONAL OBSERVER', date: 'Oct 15, 1917', headline: 'Suffragist Arrested', top: '25%', left: '72%', rotate: 3, size: 'small' },
  { id: 8, masthead: 'CITY JOURNAL', date: 'Mar 25, 1911', headline: 'Historic Moment', top: '45%', left: '12%', rotate: -4, size: 'large' },
  { id: 9, masthead: 'WORLD NEWS', date: 'Feb 3, 1870', headline: 'Pioneers Blaze Trail', top: '48%', left: '55%', rotate: 2, size: 'small' },
  { id: 10, masthead: 'THE TIMES', date: 'May 1, 1919', headline: 'Equal Rights Demanded', top: '42%', left: '82%', rotate: -1, size: 'medium' },
  { id: 11, masthead: 'DAILY POST', date: 'Sep 5, 1882', headline: 'Labor Victory Won', top: '62%', left: '3%', rotate: 3, size: 'small' },
  { id: 12, masthead: 'NEWS TRIBUNE', date: 'Jan 10, 1917', headline: 'Movement Grows', top: '58%', left: '38%', rotate: -3, size: 'large' },
  { id: 13, masthead: 'EVENING GAZETTE', date: 'Aug 18, 1920', headline: 'Historic Vote Today', top: '65%', left: '68%', rotate: 1, size: 'medium' },
  { id: 14, masthead: 'MORNING POST', date: 'Apr 2, 1917', headline: 'Women Lead Change', top: '78%', left: '15%', rotate: -2, size: 'small' },
  { id: 15, masthead: 'THE HERALD', date: 'Jun 4, 1919', headline: 'Rights Secured', top: '75%', left: '48%', rotate: 4, size: 'large' },
  { id: 16, masthead: 'WEEKLY TIMES', date: 'Nov 2, 1920', headline: 'New Era Begins', top: '82%', left: '78%', rotate: -1, size: 'medium' },
  { id: 17, masthead: 'DAILY NEWS', date: 'Aug 27, 1920', headline: 'Triumph at Last', top: '92%', left: '25%', rotate: 2, size: 'small' },
  { id: 18, masthead: 'THE OBSERVER', date: 'Jul 2, 1964', headline: 'Justice Prevails', top: '88%', left: '60%', rotate: -3, size: 'medium' },
];

function NewspaperBackdrop({ variant = 'default' }) {
  return (
    <div className={`newspaper-backdrop ${variant}`} aria-hidden="true">
      {clippings.map((clip) => (
        <article
          key={clip.id}
          className={`newspaper-clip size-${clip.size}`}
          style={{
            top: clip.top,
            left: clip.left,
            transform: `rotate(${clip.rotate}deg)`,
          }}
        >
          {/* Masthead / Newspaper Title */}
          <header className="clip-masthead">
            <div className="masthead-ornament">★</div>
            <h1 className="masthead-title">{clip.masthead}</h1>
            <div className="masthead-ornament">★</div>
          </header>
          
          {/* Date and edition line */}
          <div className="clip-dateline">
            <span className="dateline-left">Vol. XLII No. 156</span>
            <span className="dateline-center">{clip.date}</span>
            <span className="dateline-right">Price 2¢</span>
          </div>
          
          {/* Main headline */}
          <h2 className="clip-headline">{clip.headline}</h2>
          
          {/* Subheadline */}
          <p className="clip-subhead">Special Report from Our Correspondent</p>
          
          {/* Fake article columns */}
          <div className="clip-columns">
            <div className="clip-column">
              <div className="fake-line"></div>
              <div className="fake-line"></div>
              <div className="fake-line short"></div>
              <div className="fake-line"></div>
              <div className="fake-line"></div>
              <div className="fake-line short"></div>
            </div>
            <div className="clip-column">
              <div className="fake-line"></div>
              <div className="fake-line short"></div>
              <div className="fake-line"></div>
              <div className="fake-line"></div>
              <div className="fake-line short"></div>
              <div className="fake-line"></div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default NewspaperBackdrop;
