// Quote forms: send in place, land on /success/ (so the Google Ads conversion fires), and
// say so plainly when a send fails. Empty forms are blocked by the browser (required fields).
(function () {
  var phone = document.querySelector('a[href^="tel:"]');
  var tel = phone ? phone.getAttribute('href') : '';
  var num = phone ? phone.textContent.trim() : '';
  document.querySelectorAll('form[data-netlify]').forEach(function (f) {
    var btn = f.querySelector('button[type=submit]');
    if (!btn) return;
    var err = document.createElement('p');
    err.setAttribute('role', 'alert');
    err.style.cssText = 'display:none;color:#b3261e;font-size:.85rem;line-height:1.5;text-align:center;margin:.6rem 0 0';
    err.innerHTML = 'Something went wrong sending that. Please try again' + (tel ? ' or call <a href="' + tel + '" style="font-weight:600;color:#b3261e">' + num + '</a>' : '') + '.';
    btn.parentNode.insertBefore(err, btn.nextSibling);
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var label = btn.textContent;
      btn.disabled = true; btn.textContent = 'Sending…'; err.style.display = 'none';
      fetch('/', { method: 'POST', body: new FormData(f) })
        .then(function (r) { if (!r.ok) throw new Error('send failed'); window.location.href = '/success/'; })
        .catch(function () { btn.disabled = false; btn.textContent = label; err.style.display = 'block'; });
    });
  });
})();
