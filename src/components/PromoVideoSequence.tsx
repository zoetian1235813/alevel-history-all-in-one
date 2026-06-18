import React from 'react';
import { AbsoluteFill } from 'remotion';

export const PromoVideoSequence: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#1A1A1A', color: 'white', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
      <h1 style={{ fontSize: '80px', fontFamily: 'serif', fontStyle: 'italic', margin: 0 }}>Edexcel History</h1>
      <p style={{ fontSize: '30px', fontFamily: 'sans-serif', marginTop: '20px', letterSpacing: '2px', textTransform: 'uppercase', color: '#007fa3' }}>
        Cinematic Promo Video Prototype
      </p>
    </AbsoluteFill>
  );
};
