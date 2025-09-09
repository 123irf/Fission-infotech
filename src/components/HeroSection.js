import React from 'react';
import { motion } from 'framer-motion';
import './HeroSection.css';

const HeroSection = () => {
  const titleWords = ['Design', 'Transform', 'Accelerate'];

  // Generate structured fullerene with precise geometric relationships
  const generateDots = () => {
    const dots = [];
    
    // Create a more structured fullerene with precise geometric relationships
    const dotPositions = [
      // Center black dots (9 dots) - hexagonal core
      { x: 50, y: 50, color: '#000000', size: 6 }, // Center
      { x: 47, y: 47, color: '#000000', size: 5 }, // Top-left
      { x: 53, y: 47, color: '#000000', size: 5 }, // Top-right
      { x: 47, y: 53, color: '#000000', size: 5 }, // Bottom-left
      { x: 53, y: 53, color: '#000000', size: 5 }, // Bottom-right
      { x: 50, y: 44, color: '#000000', size: 5 }, // Top
      { x: 50, y: 56, color: '#000000', size: 5 }, // Bottom
      { x: 44, y: 50, color: '#000000', size: 5 }, // Left
      { x: 56, y: 50, color: '#000000', size: 5 }, // Right
      
      // Purple dots (12 dots) - structured bands
      { x: 35, y: 35, color: '#8844ff', size: 4 }, // Top-left
      { x: 42, y: 32, color: '#8844ff', size: 4 }, // Top-mid-left
      { x: 50, y: 30, color: '#8844ff', size: 4 }, // Top-center
      { x: 58, y: 32, color: '#8844ff', size: 4 }, // Top-mid-right
      { x: 65, y: 35, color: '#8844ff', size: 4 }, // Top-right
      { x: 32, y: 42, color: '#8844ff', size: 4 }, // Mid-left
      { x: 68, y: 42, color: '#8844ff', size: 4 }, // Mid-right
      { x: 35, y: 65, color: '#8844ff', size: 4 }, // Bottom-left
      { x: 42, y: 68, color: '#8844ff', size: 4 }, // Bottom-mid-left
      { x: 50, y: 70, color: '#8844ff', size: 4 }, // Bottom-center
      { x: 58, y: 68, color: '#8844ff', size: 4 }, // Bottom-mid-right
      { x: 65, y: 65, color: '#8844ff', size: 4 }, // Bottom-right
      
      // Red dots (15 dots) - structured left cluster
      { x: 20, y: 20, color: '#ff4444', size: 4 }, // Top-left
      { x: 25, y: 25, color: '#ff4444', size: 4 }, // Top-mid-left
      { x: 22, y: 30, color: '#ff4444', size: 4 }, // Top-center-left
      { x: 28, y: 28, color: '#ff4444', size: 4 }, // Top-mid-right
      { x: 25, y: 35, color: '#ff4444', size: 4 }, // Top-center
      { x: 20, y: 40, color: '#ff4444', size: 4 }, // Top-bottom-left
      { x: 30, y: 32, color: '#ff4444', size: 4 }, // Top-right
      { x: 22, y: 45, color: '#ff4444', size: 4 }, // Mid-left
      { x: 28, y: 48, color: '#ff4444', size: 4 }, // Mid-center
      { x: 25, y: 52, color: '#ff4444', size: 4 }, // Mid-right
      { x: 20, y: 55, color: '#ff4444', size: 4 }, // Bottom-left
      { x: 30, y: 50, color: '#ff4444', size: 4 }, // Bottom-center
      { x: 22, y: 60, color: '#ff4444', size: 4 }, // Bottom-mid-left
      { x: 28, y: 65, color: '#ff4444', size: 4 }, // Bottom-mid-right
      { x: 25, y: 70, color: '#ff4444', size: 4 }, // Bottom-center
      
      // Blue dots (8 dots) - structured right cluster
      { x: 80, y: 20, color: '#4444ff', size: 4 }, // Top-right
      { x: 75, y: 25, color: '#4444ff', size: 4 }, // Top-mid-right
      { x: 78, y: 30, color: '#4444ff', size: 4 }, // Top-center-right
      { x: 72, y: 28, color: '#4444ff', size: 4 }, // Top-mid-left
      { x: 75, y: 35, color: '#4444ff', size: 4 }, // Top-center
      { x: 80, y: 40, color: '#4444ff', size: 4 }, // Top-bottom-right
      { x: 70, y: 32, color: '#4444ff', size: 4 }, // Top-left
      { x: 75, y: 45, color: '#4444ff', size: 4 }, // Bottom-center
    ];
    
    dotPositions.forEach((pos, index) => {
      dots.push({
        id: index,
        x: pos.x,
        y: pos.y,
        color: pos.color,
        size: pos.size
      });
    });
    
    return dots;
  };

  const dots = generateDots();

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-left">
          <motion.div 
            className="geometric-graphic"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="network-dots">
              {dots.map((dot, index) => (
                <motion.div
                  key={dot.id}
                  className="dot"
                  style={{
                    left: `${dot.x}%`,
                    top: `${dot.y}%`,
                    backgroundColor: dot.color,
                    width: `${dot.size}px`,
                    height: `${dot.size}px`
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.8 + index * 0.02,
                    ease: 'easeOut'
                  }}
                />
              ))}
            </div>
            <svg className="connection-lines" viewBox="0 0 400 400">
              {/* Define structured connections for cleaner fullerene geometry */}
              {[
                // Center black dot connections (hexagonal core)
                [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [0, 8],
                [1, 2], [1, 3], [2, 4], [3, 4], [1, 5], [2, 5], [3, 6], [4, 6],
                [5, 7], [6, 8], [7, 8],
                
                // Purple band connections (structured bands)
                [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 9], // Top band
                [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [20, 15], // Bottom band
                [9, 1], [10, 5], [11, 2], [12, 7], [13, 8], [14, 3], // Top to center
                [15, 6], [16, 1], [17, 5], [18, 2], [19, 7], [20, 8], // Bottom to center
                
                // Red dots connections (structured left cluster)
                [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], // Top row
                [27, 28], [28, 29], [29, 30], [30, 31], [31, 32], [32, 33], // Mid row
                [33, 34], [34, 35], [35, 21], // Bottom row
                [21, 9], [22, 10], [23, 11], [24, 12], [25, 13], [26, 14], // Top to purple
                [27, 15], [28, 16], [29, 17], [30, 18], [31, 19], [32, 20], // Mid to purple
                [33, 9], [34, 10], [35, 11], // Bottom to purple
                
                // Blue dots connections (structured right cluster)
                [36, 37], [37, 38], [38, 39], [39, 40], [40, 41], [41, 42], // Top row
                [42, 43], [43, 36], // Bottom row
                [36, 11], [37, 12], [38, 13], [39, 14], [40, 15], [41, 16], // Top to purple
                [42, 17], [43, 18], // Bottom to purple
                
                // Cross connections between red and blue (outer shell)
                [21, 36], [22, 37], [23, 38], [24, 39], [25, 40], [26, 41], // Top cross
                [27, 42], [28, 43], [29, 36], [30, 37], [31, 38], [32, 39], // Mid cross
                [33, 40], [34, 41], [35, 42], // Bottom cross
                
                // Additional structural connections for stability
                [1, 9], [2, 10], [3, 11], [4, 12], [5, 13], [6, 14], [7, 15], [8, 16], // Center to purple
                [9, 21], [10, 22], [11, 23], [12, 24], [13, 25], [14, 26], // Purple to red
                [15, 27], [16, 28], [17, 29], [18, 30], [19, 31], [20, 32], // Purple to red
                [11, 36], [12, 37], [13, 38], [14, 39], [15, 40], [16, 41], // Purple to blue
                [17, 42], [18, 43], // Purple to blue
              ].map(([startIdx, endIdx], i) => {
                const startDot = dots[startIdx];
                const endDot = dots[endIdx];
                
                if (startDot && endDot) {
                  return (
                    <motion.line
                      key={`line-${i}`}
                      x1={startDot.x * 4}
                      y1={startDot.y * 4}
                      x2={endDot.x * 4}
                      y2={endDot.y * 4}
                      stroke="#333333"
                      strokeWidth="1"
                      strokeDasharray="2,2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ 
                        duration: 3, 
                        delay: 1 + i * 0.005,
                        ease: 'easeInOut'
                      }}
                    />
                  );
                }
                return null;
              })}
            </svg>
          </motion.div>
        </div>

        <div className="hero-right">
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {titleWords.map((word, index) => (
              <motion.span
                key={word}
                className="title-word"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.5 + index * 0.2,
                  ease: 'easeOut'
                }}
                whileHover={{ 
                  scale: 1.02
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            Redefining user experiences through Behavioural Science & AI
          </motion.p>
        </div>
      </div>

      <motion.div 
        className="hero-tagline-section"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.6 }}
      >
        <p className="hero-tagline">
          <strong>Your trusted UI UX design agency.</strong>
        </p>
        <div className="vertical-divider"></div>
        <div className="client-logos-inline">
          <motion.div 
            className="client-logos-horizontal"
            animate={{ x: [100, -100] }}
            transition={{ 
              duration: 12, 
              repeat: Infinity, 
              ease: 'linear',
              repeatType: 'loop'
            }}
          >
            {[...['SONY', 'HUGGIES®', 'ETON SOLUTIONS®', 'KIMIRICA THOUGHTFUL SELF-CARE', 'INDIUM', 'Choice The Joy of Earning', 'Star'], 
              ...['SONY', 'HUGGIES®', 'ETON SOLUTIONS®', 'KIMIRICA THOUGHTFUL SELF-CARE', 'INDIUM', 'Choice The Joy of Earning', 'Star']].map((client, index) => (
              <motion.div
                key={index}
                className="client-logo-inline"
                whileHover={{ scale: 1.05, opacity: 1 }}
                transition={{ duration: 0.3 }}
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 0.6 }}
              >
                {client}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <motion.div 
        className="floating-contact"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 2 }}
        whileHover={{ scale: 1.1 }}
      >
        <div className="contact-circle">
          <div className="lion-head">🦁</div>
          <div className="contact-text">contact</div>
        </div>
      </motion.div>

      <motion.div
        className="floating-elements"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <motion.div
          className="floating-circle circle-1"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="floating-circle circle-2"
          animate={{
            y: [0, 15, 0],
            x: [0, -15, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1
          }}
        />
        <motion.div
          className="floating-circle circle-3"
          animate={{
            y: [0, -10, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2
          }}
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
