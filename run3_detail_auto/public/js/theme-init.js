// Wird vor dem Rendern geladen, damit die gewählte Darstellung ohne Aufblitzen gesetzt ist.
try {
  const theme = localStorage.getItem('lernkurs.theme');
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
} catch { /* localStorage nicht verfügbar */ }
