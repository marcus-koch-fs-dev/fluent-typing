import { useContext, useMemo, useState, type CSSProperties } from 'react';
import { NavLink } from 'react-router-dom';
import { DictateSettingsContext } from '@/context/DictateSettingsContext';
import { useSourceTextContext } from '@/context/sourceTextContext/SourceTextContext';
import DictateTypingTextFrame from '@/components/dictate/DictateTypingTextFrame';
import Slider from '@/components/forms/Slider';
import {
  dictateFontFamilies,
  dictateFontFamilyList,
} from '@/themes/dictateSettings';
import { trainingModes } from '@lib/modes';
import { Overlay } from './Overlay';
import './modeOverlayContent.css';

type ModeOverlayContentProps = {
  onClose: () => void;
};

export function ModeOverlayContent({ onClose }: ModeOverlayContentProps) {
  const dictateSettings = useContext(DictateSettingsContext);
  const {
    sources,
    selectedSourceId,
    selectedSource,
    selectText,
    createUserText,
    updateUserText,
    deleteUserText,
  } = useSourceTextContext();

  const [sourceMessage, setSourceMessage] = useState('');
  const [showUserTextDialog, setShowUserTextDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [dialogTitle, setDialogTitle] = useState('');
  const [dialogContent, setDialogContent] = useState('');
  const [dialogMessage, setDialogMessage] = useState('');
  const [deleteTargetId, setDeleteTargetId] = useState('');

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

  const userSources = useMemo(
    () => sources.filter((source) => source.sourceType === 'user'),
    [sources]
  );

  const effectiveDeleteTargetId = useMemo(() => {
    if (!userSources.length) return '';
    if (userSources.some((entry) => entry.id === deleteTargetId)) return deleteTargetId;
    if (selectedSource.sourceType === 'user') return selectedSource.id;
    return userSources[0].id;
  }, [deleteTargetId, selectedSource, userSources]);

  function openUserTextDialog() {
    const defaultTitle =
      selectedSource.sourceType === 'user'
        ? selectedSource.title
        : `${selectedSource.title} Copy`;

    setDialogTitle(defaultTitle);
    setDialogContent(selectedSource.content);
    setDialogMessage('');
    setShowUserTextDialog(true);
  }

  function closeUserTextDialog() {
    setShowUserTextDialog(false);
    setDialogMessage('');
  }

  function saveUserTextDialog() {
    const result =
      selectedSource.sourceType === 'user'
        ? updateUserText({
          userTextId: selectedSource.id,
          title: dialogTitle,
          content: dialogContent,
        })
        : createUserText({
          title: dialogTitle,
          content: dialogContent,
        });

    if (!result.ok) {
      setDialogMessage(result.error ?? 'Save failed.');
      return;
    }

    setSourceMessage(
      selectedSource.sourceType === 'user'
        ? 'User text updated successfully.'
        : 'User text created successfully.'
    );
    closeUserTextDialog();
  }

  function openDeleteDialog() {
    if (!userSources.length) {
      setSourceMessage('No user text available to delete.');
      return;
    }

    const initialId =
      selectedSource.sourceType === 'user'
        ? selectedSource.id
        : userSources[0].id;

    setDeleteTargetId(initialId);
    setShowDeleteDialog(true);
    setDialogMessage('');
  }

  function closeDeleteDialog() {
    setShowDeleteDialog(false);
    setDialogMessage('');
  }

  function confirmDeleteTarget() {
    if (!effectiveDeleteTargetId) {
      setDialogMessage('Please choose a user text to delete.');
      return;
    }

    const target = userSources.find((source) => source.id === effectiveDeleteTargetId);
    if (!target) {
      setDialogMessage('Selected user text is no longer available.');
      return;
    }

    const shouldDelete = window.confirm(
      `Delete "${target.title}"? This cannot be undone.`
    );
    if (!shouldDelete) {
      return;
    }

    const result = deleteUserText(effectiveDeleteTargetId);
    if (!result.ok) {
      setDialogMessage(result.error ?? 'Delete failed.');
      return;
    }

    setSourceMessage('Text deleted successfully.');
    closeDeleteDialog();
  }

  return (
    <>
      <Overlay
        eyebrow="Overlay - Mode"
        title="Choose your mode"
        onClose={onClose}
        panelClassName="overlay__panel--mode"
      >
        <div className="mode-overlay__layout">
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
          <div className="mode-overlay__detail">
            <section className="mode-overlay__source-manager" aria-label="Source text manager">
              <div className="overlay__appearance-header">
                <div>
                  <p className="overlay__eyebrow">Source text</p>
                  <h3 className="overlay__appearance-title">Manage text library</h3>
                </div>
                <span className="overlay__appearance-note">Select your text</span>
              </div>
              <select
                className="overlay__select"
                aria-label="Select source text"
                value={selectedSourceId}
                onChange={(event) => {
                  selectText(event.target.value);
                  setSourceMessage('');
                }}
              >
                {sources.map((source) => (
                  <option key={source.id} value={source.id}>
                    {source.title}
                    {source.sourceType === 'standard' ? ' (Standard)' : ''}
                  </option>
                ))}
              </select>
              <div className="mode-overlay__frame-row">
                <div className="overlay__appearance-preview" style={previewStyle}>
                  <DictateTypingTextFrame
                    previewText={selectedSource.content}
                    isInteractive={false}
                    ariaLabel="Selected source text preview"
                  />
                </div>
                <div className="mode-overlay__actions-column">
                  <button type="button" className="overlay__button" onClick={openUserTextDialog}>
                    User text
                  </button>
                  <button type="button" className="overlay__button" onClick={openDeleteDialog}>
                    Delete text
                  </button>
                  <button type="button" className="overlay__button" disabled>
                    Browser Voice (coming soon)
                  </button>
                  <button type="button" className="overlay__button" disabled>
                    Premium Voice/API (coming soon)
                  </button>
                </div>
              </div>
              {sourceMessage ? <p className="overlay__copy">{sourceMessage}</p> : null}
            </section>
            <section className="overlay__appearance" aria-label="Dictate appearance settings">
              <div className="overlay__appearance-header">
                <div>
                  <p className="overlay__eyebrow">Dictate appearance</p>
                  <h3 className="overlay__appearance-title">Tune the reading surface</h3>
                </div>
                <span className="overlay__appearance-note">Source and typing stay in sync</span>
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
                    onChange={(value) =>
                      setSettings((current) => ({ ...current, letterSpacing: value }))
                    }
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
        </div>
      </Overlay>

      {showUserTextDialog ? (
        <Overlay eyebrow="Overlay - User text" title="Create or edit user text" onClose={closeUserTextDialog}>
          <div className="overlay__content mode-overlay__dialog-fields">
            <input
              className="overlay__select"
              aria-label="Title"
              placeholder="Title"
              value={dialogTitle}
              onChange={(event) => setDialogTitle(event.target.value)}
            />
            <textarea
              className="overlay__textarea"
              aria-label="Text content"
              placeholder="Paste or write your text"
              value={dialogContent}
              onChange={(event) => setDialogContent(event.target.value)}
              rows={8}
            />
            <div className="overlay__source-actions">
              <button type="button" className="overlay__button" onClick={saveUserTextDialog}>
                Speichern
              </button>
              <button type="button" className="overlay__button" onClick={closeUserTextDialog}>
                Abbrechen
              </button>
            </div>
            {dialogMessage ? <p className="overlay__copy">{dialogMessage}</p> : null}
          </div>
        </Overlay>
      ) : null}

      {showDeleteDialog ? (
        <Overlay eyebrow="Overlay - Delete" title="Delete user text" onClose={closeDeleteDialog}>
          <div className="overlay__content mode-overlay__dialog-fields">
            <select
              className="overlay__select"
              aria-label="User text to delete"
              value={effectiveDeleteTargetId}
              onChange={(event) => setDeleteTargetId(event.target.value)}
            >
              {userSources.map((source) => (
                <option key={source.id} value={source.id}>
                  {source.title}
                </option>
              ))}
            </select>
            <div className="overlay__source-actions">
              <button type="button" className="overlay__button" onClick={confirmDeleteTarget}>
                Löschen
              </button>
              <button type="button" className="overlay__button" onClick={closeDeleteDialog}>
                Abbrechen
              </button>
            </div>
            {dialogMessage ? <p className="overlay__copy">{dialogMessage}</p> : null}
          </div>
        </Overlay>
      ) : null}
    </>
  );
}
