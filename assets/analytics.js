/* Google Analytics. Paste the measurement ID (G-XXXXXXXXXX) between the quotes.
   While it is empty, nothing is loaded or tracked. */
(function () {
  var id = '';
  if (!id) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', id);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(s);
})();
