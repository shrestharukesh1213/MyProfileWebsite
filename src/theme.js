export const THEME_STORAGE_KEY = "rs-portfolio-theme";

export const THEMES = [
  {
    id: "everforest-dark",
    label: "Dark",
    blurb: "Everforest, deep green and sand",
    accent: "#a7c080",
    accent2: "#d3c6aa",
    themeColor: "#232a2e",
  },
  {
    id: "everforest-light",
    label: "Light",
    blurb: "Everforest, sage and slate",
    accent: "#434f55",
    accent2: "#232a2e",
    themeColor: "#9da9a0",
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
