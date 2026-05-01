# Fluent Typing UI Notes

## Stand

- Die Hauptansicht wurde auf `Header`, `Source text` und `Typing area` reduziert.
- Sekundärinfos sitzen dezent direkt an der Eingabefläche oder im Settings-Overlay.
- Der Repeat-Shortcut ist jetzt `Shift + Backspace`.
- Das Theme-System wurde von groben DaisyUI-Themes auf eigene Presets und Farbslots umgestellt.

## Commits

- `dd4c5d5` `Refactor input and provider infrastructure`
- `d4c1102` `Redesign dictation workspace layout`
- `223e658` `Add customizable theme presets and slots`

## Theme-System

- Feste Presets:
  - `Dark`
  - `Light`
  - `Retro`
  - `Pale Night`
- Zustände:
  - `Customized`
  - `Custom 1`
  - `Custom 2`
  - `Custom 3`
- Getrennte Farbwerte:
  - Hintergrund
  - Textflächen
  - Text im Eingabefeld
  - übrige Schrift
  - Akzentfarbe

## Aktuelle Kriterien

- Texteingabe ist die Primärfunktion und muss visuell dominant bleiben.
- Desktop darf keine Box-Landschaft oder Dashboard-Wirkung bekommen.
- Sichtbar in der Hauptansicht:
  - Header/Toolbar
  - Source text
  - Typing area
- Alles andere nur:
  - dezent in unmittelbarer Nähe der Typing area
  - oder im Gear-/Settings-Overlay
- Die Oberfläche soll ruhig wirken:
  - wenig visuelle Konkurrenz
  - klare Hierarchie
  - keine groben Standard-Komponenten, wenn sie wie Fremdkörper wirken
- Personalisierung ist wichtig, aber die UI darf nicht in einen Theme-Manager kippen.
- Presets dienen als gute Startpunkte, Feintuning erfolgt über wenige klare Farb-Slots.
- `Pale Night` ist eine wichtige Default-Richtung für längeres Arbeiten.

## Offene Punkte

- Desktop weiter verfeinern:
  - `Source text` und `Typing area` ggf. noch flacher und weniger feldartig gestalten
  - prüfen, wie nah Meta-Infos wirklich an die Eingabefläche rücken sollen
- Presets visuell nachschärfen:
  - `Light`
  - `Retro`
  - `Dark`
  - `Pale Night`
- Prüfen, ob Kontrastschutz für frei gewählte Farben ergänzt werden soll.

## Nächste sinnvolle Schritte

1. Presets gestalterisch feintunen, statt nur Farben technisch verfügbar zu machen.
2. Desktop-Fläche weiter entschlacken, vor allem `Source text` und `Typing area`.
3. Optional Kontrastlogik oder Warnung bei unlesbaren Kombinationen ergänzen.

## Hinweis

- Nicht darauf verlassen, dass ich mich in einem neuen Kontext morgen an alle Details erinnere.
- Diese Datei ist die persistente Arbeitsnotiz für den aktuellen UI-/Theme-Stand.
