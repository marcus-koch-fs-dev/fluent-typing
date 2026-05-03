import { useContext, type CSSProperties } from 'react';
import { NavLink } from 'react-router-dom';
import { DictateSettingsContext } from '@/context/DictateSettingsContext';
import DictateTypingTextFrame from '@/components/dictate/DictateTypingTextFrame';
import Slider from '@/components/forms/Slider';
import {
  dictateFontFamilies,
  dictateFontFamilyList,
} from '@/themes/dictateSettings';
import { trainingModes } from '@lib/modes';
import { Overlay } from './Overlay';

type ModeOverlayContentProps = {
  onClose: () => void;
};

export function ModeOverlayContent({ onClose }: ModeOverlayContentProps) {
  const dictateSettings = useContext(DictateSettingsContext);

  if (!dictateSettings) {
    throw new Error('ModeOverlayContent must be used within DictateSettingsProvider');
  }

  const { settings, setSettings } = dictateSettings;

  const previewStyle = {
    '--dictate-font-size': `${settings.fontSize}px`,
    '--dictate-line-height': `${settings.lineHeight}`,
    '--dictate-letter-spacing': `${settings.letterSpacing}px`,
    '--dictate-font-family': dictateFontFamilies[settings.fontFamily].cssValue,
  } as CSSProperties;

  return (
    <Overlay
      eyebrow="Overlay - Mode"
      title="Choose your mode"
      onClose={onClose}
      panelClassName="overlay__panel--mode"
    >
      <div className="overlay__mode-layout">
        <div className="overlay__content">
          <div className="overlay__list">
            {trainingModes.map((mode) => (
              <NavLink
                key={mode.id}
                to={`/${mode.id}`}
                className={({ isActive }) => `overlay__card ${isActive ? 'overlay__card--active' : ''}`}
                onClick={onClose}
              >
                <strong>{mode.label}</strong>
                <span>{mode.description}</span>
              </NavLink>
            ))}
          </div>
        </div>
        <section className="overlay__appearance" aria-label="Dictate appearance settings">
          <div className="overlay__appearance-header">
            <div>
              <p className="overlay__eyebrow">Dictate appearance</p>
              <h3 className="overlay__appearance-title">Tune the reading surface</h3>
            </div>
            <span className="overlay__appearance-note">Source and typing stay in sync</span>
          </div>
          <div className="overlay__appearance-preview" style={previewStyle}>
            <DictateTypingTextFrame
              previewText="A calm preview lets you tune size, spacing, and measure before you begin."
              isInteractive={false}
              ariaLabel="Dictate appearance preview"
            />
          </div>
          <div className="overlay__settings-grid">
            <label className="overlay__control">
              <span className="overlay__control-head">
                <span>Font size</span>
                <span>{settings.fontSize}px</span>
              </span>
              <Slider
                min="14"
                max="34"
                step="1"
                value={settings.fontSize}
                onChange={(value) => setSettings((current) => ({ ...current, fontSize: value }))}
              />
            </label>
            <label className="overlay__control">
              <span className="overlay__control-head">
                <span>Line height</span>
                <span>{settings.lineHeight.toFixed(2)}</span>
              </span>
              <Slider
                min="1.1"
                max="2"
                step="0.05"
                value={settings.lineHeight}
                onChange={(value) => setSettings((current) => ({ ...current, lineHeight: value }))}
              />
            </label>
            <label className="overlay__control">
              <span className="overlay__control-head">
                <span>Character spacing</span>
                <span>{settings.letterSpacing.toFixed(1)}px</span>
              </span>
              <Slider
                min="-0.5"
                max="3"
                step="0.1"
                value={settings.letterSpacing}
                onChange={(value) => setSettings((current) => ({ ...current, letterSpacing: value }))}
              />
            </label>
            <label className="overlay__control">
              <span className="overlay__control-head">
                <span>Font family</span>
              </span>
              <select
                className="overlay__select"
                value={settings.fontFamily}
                onChange={(event) =>
                  setSettings((current) => ({
                    ...current,
                    fontFamily: event.target.value as typeof settings.fontFamily,
                  }))
                }
              >
                {dictateFontFamilyList.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>
      </div>
    </Overlay>
  );
}
