(function () {
  var doc = document.documentElement;
  var header = document.querySelector('.site-header');

  // Shadow on the sticky header once the page scrolls
  var onScroll = function () { header && header.classList.toggle('is-stuck', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Services mega menu
  var trigger = document.querySelector('[data-mega-trigger]');
  var mega = document.getElementById('mega-services');
  if (trigger && mega) {
    var closeTimer;
    var open = function () { clearTimeout(closeTimer); mega.classList.add('is-open'); trigger.setAttribute('aria-expanded', 'true'); };
    var close = function () { mega.classList.remove('is-open'); trigger.setAttribute('aria-expanded', 'false'); };
    var closeSoon = function () { clearTimeout(closeTimer); closeTimer = setTimeout(close, 180); };
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      trigger.getAttribute('aria-expanded') === 'true' ? close() : open();
    });
    var hoverable = window.matchMedia('(hover: hover)').matches;
    if (hoverable) {
      [trigger, mega].forEach(function (el) {
        el.addEventListener('mouseenter', open);
        el.addEventListener('mouseleave', closeSoon);
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mega.classList.contains('is-open')) { close(); trigger.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!mega.contains(e.target) && !trigger.contains(e.target)) close();
    });
    mega.addEventListener('focusout', function (e) {
      if (!mega.contains(e.relatedTarget) && e.relatedTarget !== trigger) close();
    });
  }

  // Mobile drawer
  var toggle = document.querySelector('.menu-toggle');
  var drawer = document.getElementById('drawer');
  if (toggle && drawer) {
    var setMenu = function (state) {
      if (state && header) drawer.style.top = Math.max(0, header.getBoundingClientRect().bottom) + 'px';
      doc.classList.toggle('menu-open', state);
      toggle.setAttribute('aria-expanded', state ? 'true' : 'false');
      toggle.setAttribute('aria-label', state ? 'Close menu' : 'Open menu');
      drawer.toggleAttribute('inert', !state);
      document.body.style.overflow = state ? 'hidden' : '';
    };
    setMenu(false);
    toggle.addEventListener('click', function () { setMenu(!doc.classList.contains('menu-open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1020) setMenu(false); });
  }

  // Contact form: preselect service from ?service=, send via email client
  var form = document.getElementById('request-form');
  if (form) {
    var params = new URLSearchParams(location.search);
    var svc = params.get('service');
    var select = form.querySelector('#f-service');
    if (svc && select) {
      Array.prototype.forEach.call(select.options, function (o) { if (o.value === svc) o.selected = true; });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form);
      var serviceLabel = select ? select.options[select.selectedIndex].text : '';
      var lines = [
        'Name: ' + (d.get('name') || ''),
        'Phone: ' + (d.get('phone') || ''),
        'Email: ' + (d.get('email') || ''),
        'Company: ' + (d.get('company') || ''),
        'Service: ' + serviceLabel,
        'Site location / Eircode: ' + (d.get('location') || ''),
        'How soon: ' + (d.get('urgency') || ''),
        '',
        d.get('message') || ''
      ];
      var subject = 'Service request: ' + serviceLabel + ' (' + (d.get('location') || 'location not given') + ')';
      window.location.href = 'mailto:info@boynewaste.ie?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      var status = document.getElementById('form-status');
      if (status) { status.classList.add('is-visible'); status.focus(); }
    });
  }

  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
