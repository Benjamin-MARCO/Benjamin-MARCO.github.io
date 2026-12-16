(function () {
  let e = document.createElement(`link`).relList;

  if (e && e.supports && e.supports(`modulepreload`)) return;

  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);

  new MutationObserver(e => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });

  function t(e) {
    let t = {};

    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }

  function n(e) {
    if (e.ep) return;

    e.ep = !0;

    let n = t(e);

    fetch(e.href, n);
  }
})();

var e = document.querySelector(`.site-header`),
  t = e?.querySelector(`.menu-toggle`),
  n = e?.querySelector(`.site-nav`);

if (e && t && n) {
  let r = window.matchMedia(`(min-width: 1024px)`),
    i = () => e.classList.contains(`is-open`),
    a = n => {
      e.classList.toggle(`is-open`, n);
      t.setAttribute(`aria-expanded`, String(n));
      t.setAttribute(`aria-label`, n ? `Fermer le menu` : `Ouvrir le menu`);
    };

  t.addEventListener(`click`, () => a(!i()));

  n.addEventListener(`click`, e => {
    e.target instanceof Element && e.target.closest(`a`) && a(!1);
  });

  document.addEventListener(`keydown`, e => {
    e.key === `Escape` && i() && (a(!1), t.focus());
  });

  document.addEventListener(`click`, t => {
    i() && t.target instanceof Node && !e.contains(t.target) && a(!1);
  });

  r.addEventListener(`change`, e => {
    e.matches && a(!1);
  });
}