import { useEffect, useState } from 'react';

export function useLocalStorageState(key: string, initialValue: string) {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    const storedValue = localStorage.getItem(key);
    return storedValue ?? initialValue;
  });

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    localStorage.setItem(key, value);
  }, [key, value]);

  return [value, setValue] as const;
}
