import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@hooks/useTheme';
// import {
//   CUSTOM_THEME_SLOT_IDS,
//   getThemeOptionLabel,
//   type CustomThemeSlotId,
//   type ThemeScheme,
// } from '@lib/themes'
import './header.css';
import ThemeController from './ThemeController';

// const COLOR_FIELDS: {
//   key: keyof ThemeScheme
//   label: string
// }[] = [
//     { key: 'background', label: 'Background' },
//     { key: 'surface', label: 'Surface' },
//     { key: 'inputText', label: 'Input text' },
//     { key: 'uiText', label: 'UI text' },
//     { key: 'accent', label: 'Accent' },
//   ]

function Header() {
  //   const {
  //     theme,
  //     themes,
  //     activeScheme,
  //     setTheme,
  //     updateActiveTheme,
  //     saveCustomTheme,
  //   } = useTheme()
  //   const [showThemePanel, setShowThemePanel] = useState(false)
  //   const themePanelRef = useRef<HTMLDivElement | null>(null)

  //   useEffect(() => {
  //     if (!showThemePanel) {
  //       return
  //     }

  //     function handlePointerDown(event: MouseEvent) {
  //       if (!themePanelRef.current?.contains(event.target as Node)) {
  //         setShowThemePanel(false)
  //       }
  //     }

  //     function handleEscape(event: KeyboardEvent) {
  //       if (event.key === 'Escape') {
  //         setShowThemePanel(false)
  //       }
  //     }

  //     document.addEventListener('mousedown', handlePointerDown)
  //     document.addEventListener('keydown', handleEscape)

  //     return () => {
  //       document.removeEventListener('mousedown', handlePointerDown)
  //       document.removeEventListener('keydown', handleEscape)
  //     }
  //   }, [showThemePanel])

  return (
    <header className="header">
      <h1 className="header__brand">Fluent Typing</h1>
      <div className="header__meta" aria-label="Toolbar status">
        <span className="header__meta-item">User</span>
        <ThemeController />
      </div>
    </header>
  );
}

export default Header;
