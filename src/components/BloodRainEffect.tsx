import React from 'react';

const RAIN_DROPS = 100;
const FLOAT_PARTICLES = 80;

/**
 * Raining blood + floating red particles effect - ENHANCED VISIBILITY.
 * Used in Layout so it appears across the entire system.
 */
const BloodRainEffect: React.FC = () => {
  const rainDrops = React.useMemo(
    () =>
      Array.from({ length: RAIN_DROPS }, (_, i) => ({
        id: i,
        left: `${(i * 17) % 100}%`,
        size: 4 + (i % 6),
        duration: 2 + (i % 25) * 0.15,
        delay: (i * 0.1) % 6,
      })),
    []
  );
  const floatParticles = React.useMemo(
    () =>
      Array.from({ length: FLOAT_PARTICLES }, (_, i) => ({
        id: i,
        left: `${(i * 23) % 100}%`,
        top: `${(i * 11) % 100}%`,
        size: 5 + (i % 8),
        duration: 6 + (i % 15),
        delay: (i * 0.3) % 5,
      })),
    []
  );

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[1]" aria-hidden="true">
      {rainDrops.map((drop) => (
        <div
          key={`rain-${drop.id}`}
          className="blood-rain-dot"
          style={{
            left: drop.left,
            width: drop.size,
            height: drop.size * 1.8,
            animationDuration: `${drop.duration}s`,
            animationDelay: `${drop.delay}s`,
          }}
        />
      ))}
      {floatParticles.map((p) => (
        <div
          key={`float-${p.id}`}
          className="blood-particle-float"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default BloodRainEffect;
