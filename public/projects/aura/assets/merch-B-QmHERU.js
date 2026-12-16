import "./menu-ByDp2Toi.js";

var e = `aura-cart`,
  t = new Intl.NumberFormat(`fr-FR`, {
    style: `currency`,
    currency: `EUR`,
    maximumFractionDigits: 0
  }),
  n = (e, t, n) => Math.min(n, Math.max(t, e)),
  r = new Map;

for (let e of document.querySelectorAll(`.product`)) {
  let t = e.querySelector(`input[name="qty"]`);

  r.set(e.dataset.id, {
    name: e.dataset.name,
    price: Number(e.dataset.price),
    image: e.dataset.image,
    max: Number(t?.max) || 5
  });
}

var i = (() => {
  try {
    let t = JSON.parse(localStorage.getItem(e) ?? `[]`);

    return Array.isArray(t)
      ? t.filter(e =>
          r.has(e.id) &&
          typeof e.size == `string` &&
          Number.isInteger(e.qty) &&
          e.qty > 0
        )
      : [];
  } catch {
    return [];
  }
})(),

  a = () => {
    try {
      localStorage.setItem(e, JSON.stringify(i));
    } catch {}
  },

  o = document.querySelector(`#cart`),
  s = document.querySelector(`[data-cart-open]`),
  c = document.querySelector(`#cart-line-template`),
  l = o?.querySelector(`[data-cart-lines]`),
  u = o?.querySelector(`[data-cart-empty]`),
  d = o?.querySelector(`[data-cart-done]`),
  f = o?.querySelector(`[data-cart-foot]`),
  p = o?.querySelector(`[data-cart-total]`),
  m = o?.querySelector(`[data-cart-count-text]`),
  h = document.querySelectorAll(`[data-cart-count]`),

  g = (e, n) => {
    let i = r.get(e.id),
      a = c.content.firstElementChild.cloneNode(!0);

    a.dataset.index = String(n);

    let o = a.querySelector(`.cart-line-img`);

    o.src = i.image;

    a.querySelector(`.cart-line-name`).textContent = i.name;
    a.querySelector(`.cart-line-meta`).textContent = `TAILLE ${e.size}`;
    a.querySelector(`.cart-line-count`).textContent = String(e.qty);
    a.querySelector(`.cart-line-price`).textContent = t.format(e.qty * i.price);

    let s = a.querySelector(`[data-action="dec"]`),
      l = a.querySelector(`[data-action="inc"]`),
      u = a.querySelector(`[data-action="remove"]`);

    return (
      s.disabled = e.qty <= 1,
      l.disabled = e.qty >= i.max,
      s.setAttribute(`aria-label`, `Retirer un exemplaire : ${i.name}, taille ${e.size}`),
      l.setAttribute(`aria-label`, `Ajouter un exemplaire : ${i.name}, taille ${e.size}`),
      u.setAttribute(`aria-label`, `Retirer du panier : ${i.name}, taille ${e.size}`),
      a
    );
  },

  _ = () => {
    let e = i.reduce((e, t) => e + t.qty, 0),
      n = i.reduce((e, t) => e + t.qty * r.get(t.id).price, 0);

    for (let t of h) t.textContent = String(e);

    s?.setAttribute(`aria-label`, `Ouvrir le panier, ${e} article${e > 1 ? `s` : ``}`);

    o && (
      m.textContent = e ? `(${e})` : ``,
      l.replaceChildren(...i.map(g)),
      u.hidden = i.length > 0 || !d.hidden,
      f.hidden = i.length === 0,
      p.textContent = t.format(n)
    );
  },

  v = (e, t, o) => {
    let s = r.get(e).max,
      c = i.find(n => n.id === e && n.size === t);

    c
      ? c.qty = n(c.qty + o, 1, s)
      : i.push({ id: e, size: t, qty: n(o, 1, s) });

    d.hidden = !0;

    a();
    _();
  },

  y = () => {
    o && !o.open && o.showModal();
  };

for (let e of document.querySelectorAll(`.product-form`)) {
  let t = e.closest(`.product`),
    r = e.elements.namedItem(`qty`),
    i = e.querySelector(`[data-error]`),
    a = e.querySelector(`[data-feedback]`),
    o = Number(r.max) || 5;

  e.noValidate = !0;

  e.addEventListener(`click`, e => {
    let t = e.target instanceof Element
      ? e.target.closest(`[data-qty]`)
      : null;

    if (!t) return;

    let i = t.dataset.qty === `inc` ? 1 : -1;

    r.value = String(n((Number(r.value) || 1) + i, 1, o));
  });

  r.addEventListener(`change`, () => {
    r.value = String(n(Math.round(Number(r.value)) || 1, 1, o));
  });

  e.addEventListener(`change`, e => {
    e.target instanceof HTMLInputElement &&
      e.target.name === `size` &&
      (i.textContent = ``);
  });

  e.addEventListener(`submit`, s => {
    s.preventDefault();

    let c = e.elements.namedItem(`size`).value;

    if (!c) {
      i.textContent = `Choisis une taille pour continuer.`;
      a.textContent = ``;
      e.querySelector(`input[name="size"]`)?.focus();

      return;
    }

    let l = n(Math.round(Number(r.value)) || 1, 1, o);

    v(t.dataset.id, c, l);

    a.textContent = `Ajouté au panier : taille ${c}, ${l} exemplaire${l > 1 ? `s` : ``}.`;

    y();
  });
}

o && (
  s?.addEventListener(`click`, y),

  o.querySelector(`[data-cart-close]`)?.addEventListener(`click`, () => o.close()),

  o.addEventListener(`click`, e => {
    if (e.target !== o) return;

    let t = o.getBoundingClientRect();

    e.clientX >= t.left &&
    e.clientX <= t.right &&
    e.clientY >= t.top &&
    e.clientY <= t.bottom || o.close();
  }),

  l.addEventListener(`click`, e => {
    let t = e.target instanceof Element
      ? e.target.closest(`[data-action]`)
      : null,
      s = t?.closest(`.cart-line`);

    if (!t || !s) return;

    let c = Number(s.dataset.index),
      u = i[c];

    if (!u) return;

    let d = t.dataset.action;

    d === `remove`
      ? i.splice(c, 1)
      : u.qty = n(u.qty + (d === `inc` ? 1 : -1), 1, r.get(u.id).max);

    a();
    _();

    (
      l.querySelector(`[data-index="${c}"] [data-action="${d}"]:not(:disabled)`) ??
      o.querySelector(`[data-cart-close]`)
    )?.focus();
  }),

  o.querySelector(`[data-cart-checkout]`)?.addEventListener(`click`, () => {
    i = [];
    a();
    d.hidden = !1;
    _();
    o.querySelector(`[data-cart-close]`)?.focus();
  }),

  o.addEventListener(`close`, () => {
    d.hidden = !0;
    _();
  })
);

_();