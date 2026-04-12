import { renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useSessionHotkeys } from './useSessionHotkeys'

describe('useSessionHotkeys', () => {
  it('repeats the current chunk on F6 while the session is active', () => {
    const onRepeatChunk = vi.fn()

    renderHook(() =>
      useSessionHotkeys({
        sessionActive: true,
        onRepeatChunk,
      }),
    )

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'F6' }))

    expect(onRepeatChunk).toHaveBeenCalledTimes(1)
  })

  it('ignores F6 when there is no active session', () => {
    const onRepeatChunk = vi.fn()

    renderHook(() =>
      useSessionHotkeys({
        sessionActive: false,
        onRepeatChunk,
      }),
    )

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'F6' }))

    expect(onRepeatChunk).not.toHaveBeenCalled()
  })
})
