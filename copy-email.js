/* "Get in touch" copies the email address instead of opening a mail client.
   Falls back to mailto: if the clipboard is unavailable. Keyboard accessible
   (links activate with Enter). Adds a small "or open in mail" link beside buttons. */
(function () {
  var links = document.querySelectorAll('a[href^="mailto:"]');
  if (!links.length) return;
  var live = document.createElement('div');
  live.setAttribute('role', 'status');
  live.setAttribute('aria-live', 'polite');
  live.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';
  document.body.appendChild(live);

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (ok, fail) {
      var t = document.createElement('textarea');
      t.value = text; t.setAttribute('readonly', '');
      t.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(t); t.select();
      var done = false;
      try { done = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(t);
      done ? ok() : fail();
    });
  }

  links.forEach(function (a) {
    var href = a.getAttribute('href');
    var addr = href.replace(/^mailto:/i, '').split('?')[0];
    var label = a.textContent;
    var timer;
    a.title = 'Copy ' + addr;
    a.addEventListener('click', function (e) {
      e.preventDefault();
      copy(addr).then(function () {
        a.textContent = 'Copied ✓';
        live.textContent = 'Email address ' + addr + ' copied to clipboard';
        clearTimeout(timer);
        timer = setTimeout(function () { a.textContent = label; live.textContent = ''; }, 2000);
      }, function () { window.location.href = href; });
    });
    if (a.classList.contains('btn')) {
      var alt = document.createElement('a');
      alt.href = href; alt.textContent = 'or open in mail';
      alt.className = 'mail-fallback';
      alt.style.cssText = 'margin-left:.75rem;font-size:.85rem';
      a.insertAdjacentElement('afterend', alt);
    }
  });
})();
