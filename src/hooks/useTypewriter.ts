import { useState, useEffect, useRef } from 'react';

export function useTypewriter(
  texts: string[],
  speed: number = 38,
  startDelay: number = 600
) {
  const [text, setText] = useState('');
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const skipAnimationRef = useRef(false);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (skipAnimationRef.current) return;

    const currentText = texts[currentTextIndex];

    if (!isTyping && charIndex === 0) {
      setIsTyping(true);
      timeoutRef.current = setTimeout(() => {
        setCharIndex(1);
      }, startDelay);
      return;
    }

    if (isTyping && charIndex <= currentText.length) {
      timeoutRef.current = setTimeout(() => {
        if (charIndex < currentText.length) {
          setText(currentText.slice(0, charIndex + 1));
          setCharIndex(prev => prev + 1);
        } else {
          setIsTyping(false);
          timeoutRef.current = setTimeout(() => {
            setCurrentTextIndex(prev => (prev + 1) % texts.length);
            setCharIndex(0);
          }, 1500);
        }
      }, speed);
    }
  }, [charIndex, currentTextIndex, isTyping, currentText]);

  useEffect(() => {
    return () => {
      skipAnimationRef.current = true;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return { text, isTyping };
}