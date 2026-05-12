import { useEffect, useState } from 'react';

const HEARTS = ['💕', '💗', '💖', '✨', '🌸', '💝', '🩷', '🤍'];

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const createHeart = () => {
      const id = Date.now() + Math.random();
      const heart = {
        id,
        emoji: HEARTS[Math.floor(Math.random() * HEARTS.length)],
        left: Math.random() * 100,
        duration: 8 + Math.random() * 12,
        delay: Math.random() * 2,
        size: 12 + Math.random() * 16,
      };
      setHearts(prev => [...prev.slice(-15), heart]);
    };

    const interval = setInterval(createHeart, 3000);
    createHeart();
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="floating-hearts">
      {hearts.map(h => (
        <span
          key={h.id}
          className="heart"
          style={{
            left: `${h.left}%`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            fontSize: `${h.size}px`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}
