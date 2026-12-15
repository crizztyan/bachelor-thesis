(function () {
  try {
    var t = localStorage.getItem('jslernkurs.theme');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch (e) { /* ohne Speicher: Systemeinstellung */ }
})();
