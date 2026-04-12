import { useEffect } from 'react'

type UseSessionHotkeysOptions = {
  sessionActive: boolean
  onRepeatChunk: () => void
}

export function useSessionHotkeys({
  sessionActive,
  onRepeatChunk,
}: UseSessionHotkeysOptions) {
  useEffect(() => {
    if (!sessionActive) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'F6') {
        return
      }

      event.preventDefault()
      onRepeatChunk()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onRepeatChunk, sessionActive])
}
