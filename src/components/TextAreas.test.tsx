import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { TextAreas } from './TextAreas'

describe('TextAreas', () => {
  it('applies distinct font and size settings to both textareas', () => {
    render(
      <TextAreas
        text="Source"
        onTextChange={() => {}}
        typedText="Typed"
        onTypedTextChange={() => {}}
        onTypingKeyDown={() => {}}
        onTypingBeforeInput={() => {}}
        onTypingInput={() => {}}
        onTypingKeyUp={() => {}}
        showSourceText
        onToggleSourceText={() => {}}
        sessionActive={false}
        textAppearance={{
          sourceFontFamily: 'georgia',
          sourceFontSize: 1.3,
          typingFontFamily: 'jetbrains-mono',
          typingFontSize: 1.45,
        }}
      />,
    )

    expect(screen.getByDisplayValue('Source')).toHaveStyle({
      fontFamily: '"Georgia", serif',
      fontSize: '1.3rem',
    })
    expect(screen.getByDisplayValue('Typed')).toHaveStyle({
      fontFamily: '"JetBrains Mono", "SFMono-Regular", monospace',
      fontSize: '1.45rem',
    })
  })
})
