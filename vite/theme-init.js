// Sets the theme before the first paint, so it never flashes. The switch itself is in src/hooks/useTheme.ts.
(function () {
  var saved = null;
  try { saved = localStorage.getItem('one-sheet-theme'); } catch (e) {}
  var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]').content = dark ? '#181817' : '#e4e4e2';
})();
