import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

function Typewriter({ words = [], speed = 90, pause = 1800 }) {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words.length || prefersReducedMotion) {
      setDisplayText(words[0] ?? '');
      return undefined;
    }

    const currentWord = words[wordIndex % words.length];
    const timeout = window.setTimeout(
      () => {
        if (!isDeleting) {
          const nextText = currentWord.slice(0, displayText.length + 1);
          setDisplayText(nextText);

          if (nextText === currentWord) {
            setIsDeleting(true);
          }
        } else {
          const nextText = currentWord.slice(0, displayText.length - 1);
          setDisplayText(nextText);

          if (!nextText) {
            setIsDeleting(false);
            setWordIndex((currentIndex) => (currentIndex + 1) % words.length);
          }
        }
      },
      isDeleting ? speed / 2 : displayText === currentWord ? pause : speed,
    );

    return () => window.clearTimeout(timeout);
  }, [displayText, isDeleting, pause, prefersReducedMotion, speed, wordIndex, words]);

  return (
    <span className="typewriter" aria-live="polite">
      {displayText}
      <span className="typewriter__caret" aria-hidden="true">
        |
      </span>
    </span>
  );
}

export default Typewriter;
