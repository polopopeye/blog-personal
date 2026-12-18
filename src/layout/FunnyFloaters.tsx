import React from 'react';

// Fixed values (not random) so the server and the browser draw the same thing.
// left %, size rem, seconds per trip, delay (negative = already on its way), sway px
const FLOATERS: [string, number, number, number, number, number][] = [
  ['🎉', 6, 2.2, 19, -2, 40],
  ['✨', 14, 1.6, 15, -9, -30],
  ['🤪', 23, 2.6, 23, -14, 50],
  ['🚀', 31, 2.0, 17, -5, -45],
  ['🍕', 39, 2.3, 21, -17, 35],
  ['🦄', 47, 2.8, 25, -8, -50],
  ['💥', 55, 1.8, 16, -12, 30],
  ['🌈', 63, 2.5, 22, -3, -35],
  ['😎', 71, 2.1, 18, -15, 45],
  ['⭐', 79, 1.7, 14, -6, -25],
  ['🥳', 87, 2.4, 20, -11, 40],
  ['👾', 94, 2.0, 24, -19, -40],
];

/** Emojis that float up behind the page. Only the funny theme shows them (global.css). */
const FunnyFloaters = () => (
  <div className="funny-floaters" aria-hidden="true">
    {FLOATERS.map(([emoji, left, size, seconds, delay, sway]) => (
      <span
        key={left}
        style={
          {
            left: `${left}%`,
            fontSize: `${size}rem`,
            animationDuration: `${seconds}s`,
            animationDelay: `${delay}s`,
            '--sway': `${sway}px`,
          } as React.CSSProperties
        }
      >
        {emoji}
      </span>
    ))}
  </div>
);

export default FunnyFloaters;
