/** Starwind theme controller — bind toggles as soon as DOM is ready (no idle deferral). */
function syncThemeCheckboxesFromDom() {
  const dark = document.documentElement.classList.contains('dark');
  document
    .querySelectorAll('input.theme-switch__checkbox[data-sw-theme-control]')
    .forEach((el) => {
      if (el instanceof HTMLInputElement) el.checked = dark;
    });
}

export async function ensureThemeController() {
  const { initThemeController } = await import('@starwind-ui/astro/theme');
  initThemeController(document, { defaultTheme: 'dark' });
  syncThemeCheckboxesFromDom();
}

export function scheduleThemeController() {
  const run = () => {
    syncThemeCheckboxesFromDom();
    void ensureThemeController();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }
}