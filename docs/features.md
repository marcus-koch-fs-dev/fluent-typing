# Fluent Typing Features

## Already Implemented

- Dictate: separate `DictateTypingTextFrame` fuer den gerenderten Schreibbereich
- Dictate: zeichenweiser Vergleich zwischen getipptem Text und Referenztext
- Dictate: visuelle Zustaende fuer korrekt, falsch und Gross-/Kleinschreib-Mismatch
- Dictate: Toggle zum Ein- und Ausblenden des getippten Texts
- Dictate: blinkender `pipe`-Cursor im Schreibbereich

## Current Modes

- Dictation-Modus mit Chunk-Playback und Fortschritts-Gating
- Motorik-Modus fuer Buchstaben, Gruppen und kurze Wortmuster
- Dritter Modus als offene Erweiterung

## Core Features

- Paste-Text-Eingabe fuer Dictation
- Verschiedene Textniveaus unterstuetzen: einzelne Buchstaben, einzelne Woerter, kurze Phrasen und ganze Texte
- Lokale Speicherung von Texten und/oder Sessions im Browser
- Speech-Playback ueber Browser-API
- High-speed Typing Capture mit Fokus auf stabile Eingabe
- Core-Loop: hoeren -> tippen -> auswerten -> wiederholen

## UI And Assistance

- On-screen Keyboard als optionale Hilfe
- Dictate: Cursor-Stile spaeter zusaetzlich waehlbar als `underline` oder `block`
- Theme-Presets weiter verfeinern
- Kontrastschutz oder Warnung bei schlecht lesbaren Farbkombinationen
- Desktop-UI fuer `Source text` und `Typing area` weiter entschlacken
- Dictate: Icons visuell abdunkeln oder generell weniger hell abstimmen
- Dictate: `Typing area` und `Source text` ohne Border oder Outline darstellen, um Ablenkung zu reduzieren
- Dictate: Schieber oder aehnliche Steuerung fuer die Breite der `DictatePage` ergaenzen
- Dictate: Reset-Button fuer den Textinhalt und fuer den Task-/Session-Zustand ergaenzen

## Later Features

- Datenbankgestuetzte Text- und Session-Speicherung
- Sync- und Multi-Device-Features
- Erweiterte Trainings-Analytics

## Notizen

- Diese Datei ist die zentrale Stelle fuer neue Feature-Ideen.
- Ideen aus `docs/strategy.md` und `docs/ui-notes.md` wurden hier als Startpunkt uebernommen.
- Bei kuenftigen Dictate- oder UI-Arbeiten diese Liste gelegentlich gegen den aktuellen Stand pruefen.
- Dictate-Appearance-Settings liegen aktuell in `localStorage`; falls spaeter SSR oder Pre-Rendering dazukommt, den Browser-Zugriff aus der Modulebene in eine sichere Client-Initialisierung verschieben.
