/* Optional "Copy email" button next to the visible email address.
   The address itself stays a normal mailto: link (works everywhere, no JS needed).
   Buttons marked data-copy copy that value and show a short "Copied" confirmation. */
(function () {
  var buttons = document.querySelectorAll('[data-copy]');
  if (!buttons.length) return;
  var live = document.createElement('div');
  live.setAttribute('role', 'status');
  live.setAttribute('aria-live', 'polite');
  live.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';
  document.body.appendChild(live);

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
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

  buttons.forEach(function (b) {
    var label = b.textContent, timer;
    b.addEventListener('click', function () {
      var text = b.getAttribute('data-copy');
      copy(text).then(function () {
        b.textContent = 'Copied ✓';
        live.textContent = 'Email address ' + text + ' copied to clipboard';
        clearTimeout(timer);
        timer = setTimeout(function () { b.textContent = label; live.textContent = ''; }, 2000);
      }, function () { b.textContent = 'Press ⌘/Ctrl+C to copy'; });
    });
  });
})();
