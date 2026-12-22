export const THEME_STORAGE_KEY = "rs-portfolio-theme";

export const THEMES = [
  {
    id: "tokyo-night-storm",
    label: "Dark",
    blurb: "Tokyo Night Storm, blue and purple",
    accent: "#7aa2f7",
    accent2: "#bb9af7",
    themeColor: "#24283b",
  },
  {
    id: "tokyo-night-light",
    label: "Light",
    blurb: "Tokyo Night, cool slate and blue",
    accent: "#1f5ec2",
    accent2: "#6b3dab",
    themeColor: "#e1e2e7",
  },
];

export function isThemeId(value) {
  return THEMES.some((t) => t.id === value);
}

export function getInitialTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeId(stored)) return stored;
  } catch {
    // Storage unavailable (private mode, SSR): fall through to default.
  }
  return THEMES[0].id;
}

export function themeById(id) {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}
