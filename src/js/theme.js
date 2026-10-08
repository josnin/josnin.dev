const themeButton = document.querySelector('[data-theme-toggle]');
const themeIcon = themeButton?.querySelector('[data-theme-icon]');
const themeLabel = themeButton?.querySelector('[data-theme-label]');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

function currentTheme() {
  return document.documentElement.dataset.theme || (systemTheme.matches ? 'dark' : 'light');
}

function updateThemeButton(theme) {
  const isDark = theme === 'dark';
  themeButton?.setAttribute('aria-pressed', String(isDark));
  themeButton?.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
  if (themeIcon) themeIcon.textContent = isDark ? '☼' : '◐';
  if (themeLabel) themeLabel.textContent = isDark ? 'Dark' : 'Light';
}

function updateThemeImages(theme) {
  document.querySelectorAll('img[data-light-src]').forEach((image) => {
    const lightSource = image.dataset.lightSrc;
    const darkSource = image.dataset.darkSrc || image.getAttribute('src');
    image.dataset.darkSrc = darkSource;
    image.src = theme === 'light' ? lightSource : darkSource;
  });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  updateThemeButton(theme);
  updateThemeImages(theme);
}

updateThemeButton(currentTheme());
updateThemeImages(currentTheme());

themeButton?.addEventListener('click', () => {
  const theme = currentTheme() === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try {
    localStorage.setItem('site-theme', theme);
  } catch {}
});

systemTheme.addEventListener('change', (event) => {
  if (!document.documentElement.dataset.theme) {
    const theme = event.matches ? 'dark' : 'light';
    updateThemeButton(theme);
    updateThemeImages(theme);
  }
});
