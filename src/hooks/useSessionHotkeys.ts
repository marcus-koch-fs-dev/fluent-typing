import { useEffect } from 'react';

type UseSessionHotkeysOptions = {
  sessionActive: boolean;
  onRepeatChunk: () => void;
};

export function useSessionHotkeys({ sessionActive, onRepeatChunk }: UseSessionHotkeysOptions) {
  useEffect(() => {
    if (!sessionActive) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.key !== 'Backspace' ||
        !event.shiftKey ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      ) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      onRepeatChunk();
    }

    window.addEventListener('keydown', handleKeyDown, true);

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [onRepeatChunk, sessionActive]);
}
