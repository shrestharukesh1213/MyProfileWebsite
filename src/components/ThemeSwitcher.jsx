import { useCallback, useEffect, useRef, useState } from "react";
import { THEMES, themeById } from "../theme.js";

const EXIT_MS = 140;

export default function ThemeSwitcher({ theme, onChange }) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const rootRef = useRef(null);
  const toggleRef = useRef(null);
  const optionRefs = useRef([]);
  const closeTimer = useRef(null);
  const current = themeById(theme);

  const requestClose = useCallback(() => {
    if (!open || closing) return;
    setClosing(true);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, EXIT_MS);
  }, [open, closing ]);

  const requestOpen = () => {
    clearTimeout(closeTimer.current);
    setClosing(false);
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) requestClose();
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        requestClose();
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, requestClose ]);

  useEffect(() => {
    if (!open || closing) return;
    const selected = Math.max(
      0,
      THEMES.findIndex((t) => t.id === theme)
    );
    optionRefs.current[selected]?.focus();
  }, [open, theme, closing ]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const onMenuKeyDown = (event) => {
    const items = optionRefs.current.filter(Boolean);
    if (!items.length) return;
    const active = items.indexOf(document.activeElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      items[(active + 1) % items.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      items[(active - 1 + items.length) % items.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

  return (
    <div className="theme-switcher" ref={rootRef}>
      <button
        type="button"
        className="theme-btn"
        ref={toggleRef}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Site theme: ${current.label}. Activate to change theme.`}
        title="Change theme"
        onClick={() => (open ? requestClose() : requestOpen())}
      >
        <span
          className="theme-dot"
          aria-hidden="true"
          style={{ background: `linear-gradient(135deg, ${current.accent}, ${current.accent2})` }}
        />
        <span className="theme-name">{current.label}</span>
        <svg
          className={`theme-chevron${open ? " flipped" : ""}`}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open ? (
        <ul
          className={`theme-menu${closing ? " closing" : ""}`}
          role="listbox"
          aria-label="Site theme"
          onKeyDown={onMenuKeyDown}
        >
          {THEMES.map((t, i) => {
            const selected = t.id === theme;
            return (
              <li key={t.id} role="option" aria-selected={selected}>
                <button
                  type="button"
                  ref={(el) => {
                    optionRefs.current[i] = el;
                  }}
                  className={`theme-option${selected ? " selected" : ""}`}
                  onClick={() => {
                    onChange(t.id);
                    requestClose();
                    toggleRef.current?.focus();
                  }}
                >
                  <span
                    className="theme-dot"
                    aria-hidden="true"
                    style={{ background: `linear-gradient(135deg, ${t.accent}, ${t.accent2})` }}
                  />
                  <span className="theme-option-text">
                    <strong>{t.label}</strong>
                    <small>{t.blurb}</small>
                  </span>
                  {selected ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 12.5 5 5L20 6.5" /></svg>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
