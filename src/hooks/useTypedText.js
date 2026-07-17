import { useEffect, useState } from 'react';

export function useTypedText(words, typingSpeed = 110, pause = 900) {
  const [text, setText] = useState('');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setText(words[0] ?? '');
      return undefined;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let timeoutId;

    const tick = () => {
      const currentWord = words[wordIndex];
      setText(currentWord.slice(0, charIndex));
      charIndex += 1;

      if (charIndex > currentWord.length) {
        timeoutId = setTimeout(() => {
          charIndex = 0;
          wordIndex = (wordIndex + 1) % words.length;
          tick();
        }, pause);
        return;
      }

      timeoutId = setTimeout(tick, typingSpeed);
    };

    tick();
    return () => clearTimeout(timeoutId);
  }, [words, typingSpeed, pause]);

  return text;
}
