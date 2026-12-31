/* SKM GROUP - welcome pop-up with the logo, shown once per visit on the homepage */
(function () {
  var KEY = 'skm-welcomed';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
  if (location.hash || !window.HTMLDialogElement) return;

  var st = document.createElement('style');
  st.textContent = '.wl{margin:auto;padding:0;border:0;border-top:6px solid #ff7a1a;border-bottom:6px solid #138808;border-radius:16px;background:#000;color:#fff;'
    + 'width:min(560px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;text-align:center;font-family:Archivo,system-ui,sans-serif}'
    + '.wl::backdrop{background:rgba(8,12,24,.78)}'
    + '.wl img{display:block;width:auto;max-width:100%;height:auto;max-height:min(52vh,calc(100dvh - 264px));margin:0 auto}'
    + '.wl-t{padding:18px 24px 26px}'
    + '.wl h2{font-size:clamp(24px,5vw,32px);line-height:1.2;font-weight:800;color:#fff;margin:0}'
    + '.wl p{font-size:17px;line-height:1.5;color:#fff;margin:8px auto 18px;max-width:36ch}'
    + '.wl-go{min-height:48px;padding:0 30px;border:0;border-radius:10px;background:#ff7a1a;color:#101a3a;font-family:inherit;font-size:17px;font-weight:700;line-height:1;cursor:pointer}'
    + '.wl-x{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(0,0,0,.6);color:#fff;font-size:28px;line-height:1;cursor:pointer}'
    + '.wl button:focus-visible{outline:3px solid #fff;outline-offset:2px}'
    + 'html.wl-on{overflow:hidden}';
  document.head.appendChild(st);

  var d = document.createElement('dialog');
  d.className = 'wl';
  d.setAttribute('aria-labelledby', 'wlTitle');
  d.innerHTML = '<img src="/assets/skm-logo.webp" width="1200" height="670" alt="SKM Group, Riders Kaa Paradise">'
    + '<div class="wl-t"><h2 id="wlTitle">Welcome to SKM Group!</h2>'
    + '<p>We are glad you are here. Come and explore every corner of India with us on two wheels.</p>'
    + '<button class="wl-go" type="button" autofocus>Start exploring</button></div>'
    + '<button class="wl-x" type="button" aria-label="Close welcome message">&times;</button>';
  document.body.appendChild(d);

  // close with either button, the Esc key, or a click outside the box
  d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('button')) d.close(); });
  d.addEventListener('close', function () { document.documentElement.classList.remove('wl-on'); d.remove(); });

  var shown = false;
  function show() {
    if (shown) return;
    shown = true;
    document.documentElement.classList.add('wl-on');
    d.showModal();
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
  }
  // wait for the logo so the box never opens half empty, but not longer than 2.5 seconds
  var im = d.querySelector('img');
  if (im.complete) show();
  else { im.onload = im.onerror = show; setTimeout(show, 2500); }
})();
