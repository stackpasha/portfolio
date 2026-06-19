import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

interface CharacterProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const Character: React.FC<CharacterProps> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <span className="relative inline-block">
      {/* Invisible placeholder for layout stability */}
      <span className="opacity-0">{char}</span>
      {/* Absolute positioned animated span */}
      <motion.span style={{ opacity }} className="absolute inset-0">
        {char}
      </motion.span>
    </span>
  );
};

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '' }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  
  // Calculate total characters for range calculations
  const totalChars = text.length;
  
  // Keep track of characters processed so far to calculate ranges
  let charIndexOffset = 0;

  return (
    <p ref={containerRef} className={`flex flex-wrap ${className}`}>
      {words.map((word, wordIdx) => {
        const wordChars = word.split('');
        const startOffset = charIndexOffset;
        charIndexOffset += wordChars.length + 1; // +1 for the space

        return (
          <span key={wordIdx} className="mr-[0.4em] inline-block">
            {wordChars.map((char, charIdx) => {
              const charGlobalIndex = startOffset + charIdx;
              // Add padding to make the transition smoother
              const start = Math.max(0, (charGlobalIndex / totalChars) * 0.9);
              const end = Math.min(1, ((charGlobalIndex + 2) / totalChars) * 0.9 + 0.1);
              
              return (
                <Character
                  key={charIdx}
                  char={char}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </span>
        );
      })}
    </p>
  );
};
