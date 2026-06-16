import { useContext, useState } from 'react';
import { DictateSettingsContext } from '@/context/DictateSettingsContext';
import Slider from '@/components/forms/Slider';
import { useTheme } from '@hooks/useTheme';
import {
  CUSTOM_THEME_IDS,
  DEFAULT_THEME_IDS,
  THEME_COLOR_GROUPS,
  type ThemeColorGroup,
} from '@/themes/themes';
import './themeController.css'

function ThemeController() {
  const { activeCustomThemeId, setTheme, theme, themeId, updateCustomThemeColor } = useTheme();
  const dictateSettings = useContext(DictateSettingsContext);
  const [showThemePanel, setShowThemePanel] = useState(false);

  if (!dictateSettings) {
    throw new Error('ThemeController must be used within DictateSettingsProvider');
  }

  const {
    settings: { workspaceWidth },
    setSettings,
  } = dictateSettings;

  return (
    <div className="header__theme-panel-anchor">
      <button
        type="button"
        className="header__gear"
        aria-label="Open theme settings"
        aria-expanded={showThemePanel}
        onClick={() => setShowThemePanel((current) => !current)}
      >
        <span aria-hidden="true">◌</span>
      </button>

      {showThemePanel ? (
        <section
          className="header__theme-panel"
          role="dialog"
          aria-modal="false"
          aria-label="Theme settings"
        >
          <div className="header__theme-panel-top">
            <div>
              <p className="header__theme-panel-kicker">Theme</p>
              <h2 className="header__theme-panel-title">Customize colors</h2>
            </div>
            <button
              type="button"
              className="header__theme-panel-close"
              onClick={() => setShowThemePanel(false)}
              aria-label="Close theme settings"
            >
              x
            </button>
          </div>

          <div className="header__theme-save-row">
            <p className="header__theme-panel-kicker">Themes</p>
            <div className="header__theme-option-list">
              {DEFAULT_THEME_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`header__theme-option ${themeId === id ? 'is-active' : ''}`}
                  onClick={() => setTheme(id)}
                >
                  {id}
                </button>
              ))}
            </div>
          </div>

          <div className="header__theme-save-row">
            <p className="header__theme-panel-kicker">Customs</p>
            <div className="header__theme-save-list">
              {CUSTOM_THEME_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`header__theme-save-button ${themeId === id ? 'is-active' : ''}`}
                  onClick={() => setTheme(id)}
                >
                  {id}
                </button>
              ))}
            </div>
          </div>

          <div className="header__theme-save-row">
            <p className="header__theme-panel-kicker">Workspace</p>
            <label className="header__theme-slider-field">
              <Slider
                min="22"
                max="68"
                step="0.5"
                value={workspaceWidth}
                onChange={(value) => setSettings((current) => ({ ...current, workspaceWidth: value }))}
              />
            </label>
          </div>

          <div className="header__theme-color-grid">
            {(Object.keys(THEME_COLOR_GROUPS) as ThemeColorGroup[]).map((group) => (
              <div key={group} className="header__theme-color-group">
                <p className="header__theme-panel-kicker">{group}</p>
                {THEME_COLOR_GROUPS[group].map((key) => (
                  <label key={`${group}.${key}`} className="header__theme-color-field">
                    <span className="header__theme-color-label">{key}</span>
                    <div className="header__theme-color-input-row">
                      <input
                        className="header__theme-color-input"
                        type="color"
                        value={theme[group][key]}
                        disabled={!activeCustomThemeId}
                        onChange={(event) => updateCustomThemeColor(group, key, event.target.value)}
                      />
                      <span className="header__theme-color-value">{theme[group][key]}</span>
                    </div>
                  </label>
                ))}
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default ThemeController;
