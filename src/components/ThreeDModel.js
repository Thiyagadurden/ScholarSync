import React, { useRef, useEffect } from 'react';

const ThreeDModel = () => {
  const containerRef = useRef();

  useEffect(() => {
    // Create 3D CSS animation for floating graduation cap
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0%, 100% { transform: translateY(0px) rotateY(0deg); }
        25% { transform: translateY(-20px) rotateY(90deg); }
        50% { transform: translateY(-10px) rotateY(180deg); }
        75% { transform: translateY(-15px) rotateY(270deg); }
      }
      @keyframes rotate {
        from { transform: rotateY(0deg); }
        to { transform: rotateY(360deg); }
      }
      .floating-model {
        animation: float 6s ease-in-out infinite;
      }
      .rotating-book {
        animation: rotate 8s linear infinite;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div style={{
      position: 'relative',
      height: '300px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      perspective: '1000px',
      marginBottom: '40px'
    }}>
      {/* Floating Graduation Cap */}
      <div className="floating-model" style={{
        position: 'absolute',
        left: '20%',
        fontSize: '80px',
        color: '#4f46e5',
        textShadow: '0 10px 20px rgba(79, 70, 229, 0.3)',
        transformStyle: 'preserve-3d'
      }}>
        🎓
      </div>

      {/* Rotating Book */}
      <div className="rotating-book" style={{
        position: 'absolute',
        right: '20%',
        fontSize: '60px',
        color: '#10b981',
        textShadow: '0 10px 20px rgba(16, 185, 129, 0.3)',
        transformStyle: 'preserve-3d'
      }}>
        📚
      </div>

      {/* Central Trophy */}
      <div style={{
        fontSize: '100px',
        color: '#f59e0b',
        textShadow: '0 15px 30px rgba(245, 158, 11, 0.4)',
        animation: 'float 4s ease-in-out infinite',
        transformStyle: 'preserve-3d'
      }}>
        🏆
      </div>

      {/* Floating Particles */}
      {[...Array(6)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: '8px',
          height: '8px',
          background: `linear-gradient(45deg, #4f46e5, #7c3aed)`,
          borderRadius: '50%',
          left: `${20 + i * 12}%`,
          top: `${30 + (i % 2) * 40}%`,
          animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
          animationDelay: `${i * 0.2}s`,
          boxShadow: '0 4px 8px rgba(79, 70, 229, 0.3)'
        }} />
      ))}

      {/* 3D Text Effect */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        fontSize: '24px',
        fontWeight: 'bold',
        color: 'white',
        textShadow: '2px 2px 0px #4f46e5, 4px 4px 0px #7c3aed, 6px 6px 10px rgba(0,0,0,0.3)',
        animation: 'float 5s ease-in-out infinite'
      }}>
        ScholarSync
      </div>
    </div>
  );
};

export default ThreeDModel;