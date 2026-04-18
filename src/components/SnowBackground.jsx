import { useEffect, useRef } from 'react';

const PARTICLE_COUNT = 20;

export default function SnowBackground({ theme }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear existing particles
    container.innerHTML = '';

    const shapes = ['⭐', '✨', '☁️', '🌸', '✦'];
    const particles = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const el = document.createElement('div');
      el.className = 'snow-particle';
      const isShape = Math.random() > 0.5;
      
      if (isShape) {
        el.innerText = shapes[Math.floor(Math.random() * shapes.length)];
        el.style.background = 'transparent';
        el.style.border = 'none';
        el.style.fontSize = `${Math.random() * 20 + 10}px`;
      } else {
        const size = Math.random() * 10 + 5;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.borderRadius = '50%';
      }

      const left = Math.random() * 100;
      const duration = Math.random() * 20 + 15;
      const delay = Math.random() * -20;
      const opacity = theme === 'dark' ? 0.3 : 0.6;

      el.style.position = 'absolute';
      el.style.left = `${left}%`;
      el.style.top = '-50px';
      el.style.opacity = opacity.toString();
      el.style.animation = `snowfall ${duration}s linear ${delay}s infinite`;
      el.style.zIndex = '-1';
      
      container.appendChild(el);
      particles.push(el);
    }

    return () => particles.forEach((p) => p.remove());
  }, [theme]);

  return <div className="snow-bg" ref={containerRef} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }} />;
}
