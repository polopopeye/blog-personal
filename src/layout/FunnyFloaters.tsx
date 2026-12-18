import React from 'react';

// Fixed values (not random) so the server and the browser draw the same thing.
// left %, size rem, seconds per trip, delay (negative = already on its way), sway px
const FLOATERS: [string, number, number, number, number, number][] = [
  ['🎉', 3, 2.6, 9, -1, 60],
  ['✨', 8, 1.8, 7, -5, -45],
  ['🤪', 13, 3.2, 11, -8, 70],
  ['🚀', 18, 2.4, 8, -3, -60],
  ['🍕', 23, 2.8, 10, -9, 50],
  ['🦄', 28, 3.4, 12, -6, -70],
  ['💥', 33, 2.2, 7, -2, 45],
  ['🌈', 38, 3.0, 10, -7, -55],
  ['😎', 43, 2.6, 9, -4, 65],
  ['⭐', 48, 2.0, 6, -1, -40],
  ['🥳', 53, 3.0, 11, -10, 55],
  ['👾', 58, 2.4, 8, -6, -65],
  ['🔥', 63, 2.8, 9, -3, 50],
  ['🎈', 68, 3.2, 12, -11, -50],
  ['🍩', 73, 2.4, 8, -2, 60],
  ['🤖', 78, 2.8, 10, -8, -60],
  ['💖', 83, 2.2, 7, -4, 45],
  ['🐸', 88, 3.0, 11, -9, -55],
  ['🎸', 93, 2.6, 9, -5, 50],
  ['🪩', 97, 2.8, 10, -1, -45],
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
