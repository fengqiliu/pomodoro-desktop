import { useEffect, useRef } from "react";
import { LANGS, type Lang } from "../i18n";
import type { NoisePref, NoiseType, Settings } from "../../domain/settings";
import { playChime } from "../../infrastructure/audio/chime";
import { FOCUSABLE_SELECTOR, wrapFocusIndex } from "../focusTrap";
import "./SettingsModal.css";

interface Props {
  tr: (key: string, params?: Record<string, string | number>) => string;
  lang: Lang;
  onLangChange: (l: Lang) => void;
  settings: Settings;
  onSettingsChange: (updater: (s: Settings) => Settings) => void;
  noise: NoisePref;
  onNoiseChange: (updater: (n: NoisePref) => NoisePref) => void;
  hotkeyDraft: string;
  onHotkeyDraftChange: (v: string) => void;
  hotkeyError: "empty" | "registration" | null;
  onClose: () => void;
  onReset: () => void;
  onDone: () => void;
  onExport: () => void;
  onImport: () => void;
}

function Switch({
  id,
  on,
  onToggle,
  label,
}: {
  id?: string;
  on: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <button
      id={id}
      type="button"
      className={on ? "switch on" : "switch"}
      onClick={onToggle}
      role="switch"
      aria-checked={on}
      aria-label={label}
    >
      <span className="switch-knob" />
    </button>
  );
}

export function SettingsModal({
  tr,
  lang,
  onLangChange,
  settings,
  onSettingsChange,
  noise,
  onNoiseChange,
  hotkeyDraft,
  onHotkeyDraftChange,
  hotkeyError,
  onClose,
  onReset,
  onDone,
  onExport,
  onImport,
}: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);

  // Modal focus management: move focus into the dialog on open, hand it back
  // to whatever opened it (the settings button) on close.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    return () => {
      if (opener?.isConnected) opener.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      // Keep Tab inside the dialog instead of reaching the page behind the overlay.
      const dialog = dialogRef.current;
      if (e.key !== "Tab" || !dialog) return;
      const focusables = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
      const current = focusables.indexOf(document.activeElement as HTMLElement);
      const target = wrapFocusIndex(current, focusables.length, e.shiftKey);
      if (target === null) return;
      e.preventDefault();
      focusables[target].focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <span id="settings-title">{tr("settings.title")}</span>
          <button className="icon-btn" onClick={onClose} aria-label={tr("settings.close")}>
            ×
          </button>
        </div>
        <div className="modal-body">
          <div className="field-divider">{tr("settings.section.general")}</div>
          <label className="field">
            <span>{tr("settings.language")}</span>
            <select
              className="select"
              value={lang}
              onChange={(e) => onLangChange(e.target.value as Lang)}
            >
              {LANGS.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>{tr("settings.focus")}</span>
            <input
              type="number"
              min="1"
              max="120"
              value={settings.focus}
              onChange={(e) =>
                onSettingsChange((s) => ({ ...s, focus: Number(e.target.value) || 1 }))
              }
            />
          </label>
          <label className="field">
            <span>{tr("settings.short")}</span>
            <input
              type="number"
              min="1"
              max="60"
              value={settings.short}
              onChange={(e) =>
                onSettingsChange((s) => ({ ...s, short: Number(e.target.value) || 1 }))
              }
            />
          </label>
          <label className="field">
            <span>{tr("settings.long")}</span>
            <input
              type="number"
              min="1"
              max="60"
              value={settings.long}
              onChange={(e) =>
                onSettingsChange((s) => ({ ...s, long: Number(e.target.value) || 1 }))
              }
            />
          </label>
          <label className="field">
            <span>{tr("settings.longEvery")}</span>
            <input
              type="number"
              min="2"
              max="10"
              value={settings.longEvery}
              onChange={(e) =>
                onSettingsChange((s) => ({ ...s, longEvery: Number(e.target.value) || 4 }))
              }
            />
          </label>
          <label className="field" title={tr("settings.dailyGoal.hint")}>
            <span>{tr("settings.dailyGoal")}</span>
            <input
              type="number"
              min="0"
              max="30"
              value={settings.dailyGoal ?? 8}
              onChange={(e) => {
                const raw = Number(e.target.value);
                const next = Number.isFinite(raw) ? Math.max(0, Math.min(30, Math.floor(raw))) : 0;
                onSettingsChange((s) => ({ ...s, dailyGoal: next }));
              }}
            />
          </label>
          <div className="field switch-field">
            <label htmlFor="setting-sound-switch">{tr("settings.sound")}</label>
            <div className="switch-with-action">
              <button
                type="button"
                className="btn-test-chime"
                onClick={() => playChime("focus")}
                title={tr("settings.testSound")}
              >
                {tr("settings.testSound")}
              </button>
              <Switch
                id="setting-sound-switch"
                on={settings.sound}
                onToggle={() => onSettingsChange((s) => ({ ...s, sound: !s.sound }))}
                label={tr("settings.sound")}
              />
            </div>
          </div>
          <label className="field switch-field">
            <span>{tr("settings.notifications")}</span>
            <Switch
              on={settings.notifications}
              onToggle={() => onSettingsChange((s) => ({ ...s, notifications: !s.notifications }))}
              label={tr("settings.notifications")}
            />
          </label>
          <label className="field switch-field">
            <span>{tr("settings.autoStartBreaks")}</span>
            <Switch
              on={settings.autoStartBreaks}
              onToggle={() =>
                onSettingsChange((s) => ({ ...s, autoStartBreaks: !s.autoStartBreaks }))
              }
              label={tr("settings.autoStartBreaks")}
            />
          </label>
          <label className="field switch-field">
            <span>{tr("settings.autoStartFocus")}</span>
            <Switch
              on={settings.autoStartFocus}
              onToggle={() =>
                onSettingsChange((s) => ({ ...s, autoStartFocus: !s.autoStartFocus }))
              }
              label={tr("settings.autoStartFocus")}
            />
          </label>

          <div className="field-divider">{tr("settings.section.noise")}</div>
          <label className="field">
            <span>{tr("settings.noiseType")}</span>
            <select
              className="select"
              value={noise.type}
              onChange={(e) => onNoiseChange((n) => ({ ...n, type: e.target.value as NoiseType }))}
            >
              <option value="brown">{tr("settings.noiseType.brown")}</option>
              <option value="rain">{tr("settings.noiseType.rain")}</option>
              <option value="waves">{tr("settings.noiseType.waves")}</option>
              <option value="pink">{tr("settings.noiseType.pink")}</option>
              <option value="white">{tr("settings.noiseType.white")}</option>
            </select>
          </label>
          <label className="field">
            <span>{tr("settings.volume")}</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={noise.volume}
              onChange={(e) => onNoiseChange((n) => ({ ...n, volume: Number(e.target.value) }))}
              className="range"
            />
          </label>
          <label className="field switch-field">
            <span>{tr("settings.noiseAutoWithFocus")}</span>
            <Switch
              on={noise.autoWithFocus ?? false}
              onToggle={() => onNoiseChange((n) => ({ ...n, autoWithFocus: !n.autoWithFocus }))}
              label={tr("settings.noiseAutoWithFocus")}
            />
          </label>

          <div className="field-divider">{tr("settings.section.hotkey")}</div>
          <label className="field">
            <span>{tr("settings.hotkey.startPause")}</span>
            <input
              type="text"
              className="hotkey-input"
              value={hotkeyDraft}
              onChange={(e) => {
                onHotkeyDraftChange(e.target.value);
              }}
              placeholder="CommandOrControl+Shift+P"
            />
          </label>
          <div className="field-hint">
            {tr("settings.hotkey.hint")}
            <code>CommandOrControl+Shift+P</code>
          </div>
          {hotkeyError && (
            <div className="field-error" role="alert">
              {tr(`settings.hotkey.error.${hotkeyError}`)}
            </div>
          )}

          <div className="field-divider">{tr("settings.section.data")}</div>
          <div className="data-actions">
            <button className="ghost-btn" onClick={onExport}>
              {tr("settings.export")}
            </button>
            <button className="ghost-btn" onClick={onImport}>
              {tr("settings.import")}
            </button>
          </div>
        </div>
        <div className="modal-foot">
          <button className="ghost-btn" onClick={onReset}>
            {tr("settings.reset")}
          </button>
          <button className="primary-btn" onClick={onDone}>
            {tr("settings.done")}
          </button>
        </div>
      </div>
    </div>
  );
}
