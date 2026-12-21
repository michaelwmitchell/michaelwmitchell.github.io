/* Image lightbox. Click/tap an image in a case study to view it large.
   Uses img[data-full] if present, else the img's own src.
   Keys: Esc close, arrows prev/next. Touch: swipe, double-tap or pinch to zoom, tap backdrop to close. */
(function () {
  var sel = '.wrap figure img, .wrap img[data-full]';
  var imgs = [].filter.call(document.querySelectorAll(sel), function (i) { return !i.closest('a') && !i.hasAttribute('data-nolb'); });
  if (!imgs.length) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var idx = 0, scale = 1, tx = 0, ty = 0, open = false, lastFocus = null;
  var ov = document.createElement('div');
  ov.className = 'lb'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Image viewer'); ov.hidden = true;
  ov.innerHTML = '<button class="lb-x" aria-label="Close">&times;</button><button class="lb-p" aria-label="Previous image">&#8249;</button><button class="lb-n" aria-label="Next image">&#8250;</button><img class="lb-i" alt=""><div class="lb-c" aria-live="polite"></div>';
  document.body.appendChild(ov);
  var im = ov.querySelector('.lb-i'), cap = ov.querySelector('.lb-c');
  function apply() { im.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')'; im.style.cursor = scale > 1 ? 'zoom-out' : 'zoom-in'; }
  function reset() { scale = 1; tx = ty = 0; apply(); }
  function show(i) {
    idx = (i + imgs.length) % imgs.length; var s = imgs[idx];
    var full = s.getAttribute('data-full') || s.currentSrc || s.src;
    im.onerror = function () { im.onerror = null; im.src = s.currentSrc || s.src; };
    im.src = full; im.alt = s.alt || ''; cap.textContent = (s.alt ? s.alt + ' · ' : '') + (idx + 1) + ' / ' + imgs.length; reset();
    ov.querySelector('.lb-p').style.display = ov.querySelector('.lb-n').style.display = imgs.length > 1 ? '' : 'none';
  }
  function openAt(i) { lastFocus = document.activeElement; open = true; ov.hidden = false; document.body.style.overflow = 'hidden'; show(i); ov.querySelector('.lb-x').focus(); }
  function close() { open = false; ov.hidden = true; document.body.style.overflow = ''; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  imgs.forEach(function (s, i) {
    s.style.cursor = 'zoom-in'; s.tabIndex = 0; s.setAttribute('role', 'button');
    s.addEventListener('click', function () { openAt(i); });
    s.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAt(i); } });
  });
  ov.querySelector('.lb-x').onclick = close;
  ov.querySelector('.lb-p').onclick = function (e) { e.stopPropagation(); show(idx - 1); };
  ov.querySelector('.lb-n').onclick = function (e) { e.stopPropagation(); show(idx + 1); };
  ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
  document.addEventListener('keydown', function (e) {
    if (!open) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === '+' || e.key === '=') { scale = Math.min(4, scale * 1.25); apply(); }
    else if (e.key === '-') { scale = Math.max(1, scale / 1.25); if (scale === 1) { tx = ty = 0; } apply(); }
    else if (e.key === 'Tab') { var f = ov.querySelectorAll('button'); var v = [].filter.call(f, function (b) { return b.style.display !== 'none'; }); var a = document.activeElement, first = v[0], last = v[v.length - 1]; if (e.shiftKey && a === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); } }
  });
  /* click to zoom, drag to pan, wheel to zoom */
  var drag = null, moved = false;
  im.addEventListener('click', function (e) { e.stopPropagation(); if (moved) return; if (scale > 1) reset(); else { scale = 3; var r = im.getBoundingClientRect(); tx = (r.left + r.width / 2 - e.clientX) * 2; ty = (r.top + r.height / 2 - e.clientY) * 2; apply(); } });
  im.addEventListener('wheel', function (e) { e.preventDefault(); scale = Math.min(4, Math.max(1, scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15))); if (scale === 1) tx = ty = 0; apply(); }, { passive: false });
  im.addEventListener('dragstart', function (e) { e.preventDefault(); });
  /* touch: one finger swipe (or pan when zoomed), two finger pinch, double tap */
  var pts = {}, pinch0 = 0, scale0 = 1, sx = 0, sy = 0, stx = 0, sty = 0, lastTap = 0;
  function dist() { var k = Object.keys(pts); var a = pts[k[0]], b = pts[k[1]]; return Math.hypot(a.x - b.x, a.y - b.y); }
  ov.addEventListener('pointerdown', function (e) {
    if (e.target.tagName === 'BUTTON') return;
    pts[e.pointerId] = { x: e.clientX, y: e.clientY }; moved = false;
    if (Object.keys(pts).length === 2) { pinch0 = dist(); scale0 = scale; }
    else { sx = e.clientX; sy = e.clientY; stx = tx; sty = ty; drag = true; }
    try { ov.setPointerCapture(e.pointerId); } catch (x) {}
  });
  ov.addEventListener('pointermove', function (e) {
    if (!pts[e.pointerId]) return; pts[e.pointerId] = { x: e.clientX, y: e.clientY };
    if (Object.keys(pts).length === 2) { scale = Math.min(4, Math.max(1, scale0 * dist() / pinch0)); moved = true; apply(); return; }
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
    if (scale > 1) { tx = stx + dx; ty = sty + dy; apply(); }
  });
  function end(e) {
    var had = pts[e.pointerId]; delete pts[e.pointerId];
    if (!had || Object.keys(pts).length) return;
    var dx = e.clientX - sx;
    if (e.pointerType === 'touch' && scale === 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - sy) * 1.5) { show(idx + (dx < 0 ? 1 : -1)); return; }
    if (e.pointerType === 'touch' && !moved && e.target === im) { var now = Date.now(); if (now - lastTap < 300) { if (scale > 1) reset(); else { scale = 3; apply(); } e.preventDefault(); } lastTap = now; }
  }
  ov.addEventListener('pointerup', end); ov.addEventListener('pointercancel', function (e) { delete pts[e.pointerId]; });
  if (reduce) ov.classList.add('lb-still');
})();
