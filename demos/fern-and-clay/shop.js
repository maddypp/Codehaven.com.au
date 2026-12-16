// Fern & Clay demo shop: product grid, product pages, cart, checkout and the
// newsletter form. Everything runs in the browser. Nothing is charged or sent.
(function () {
  'use strict';

  /* Data ------------------------------------------------------------------ */

  const GLAZES = { Oat: '#E6DAC2', Moss: '#8C9C6A', Ink: '#33404F', Chalk: '#F4F1EA', Clay: '#C27B5C', Sky: '#A8C2CE' };

  const PRODUCTS = [
    { id: 0, slug: 'speckled-mug', name: 'Speckled mug', price: 38, shape: 'mug', cat: 'Mugs and bowls', glazes: ['Oat', 'Moss', 'Ink'],
      blurb: 'Holds a proper 350 ml of tea or coffee. Thrown on the wheel, with a thumb rest on the handle.',
      details: ['350 ml', '9 cm tall', 'Dishwasher and microwave safe'] },
    { id: 1, slug: 'fern-planter', name: 'Fern planter', price: 64, shape: 'planter', cat: 'Planters', glazes: ['Moss', 'Chalk', 'Clay'],
      blurb: 'A medium planter with a drainage hole and a matching saucer. Fits a 15 cm nursery pot.',
      details: ['17 cm wide, 15 cm tall', 'Drainage hole and saucer', 'Plant not included'] },
    { id: 2, slug: 'breakfast-bowl', name: 'Breakfast bowl', price: 34, shape: 'bowl', cat: 'Mugs and bowls', glazes: ['Oat', 'Ink', 'Sky'],
      blurb: 'Wide enough for cereal, deep enough for soup. Stacks neatly with the rest of the set.',
      details: ['16 cm wide', '600 ml', 'Dishwasher and microwave safe'] },
    { id: 3, slug: 'hanging-planter', name: 'Hanging planter', price: 72, shape: 'hang', cat: 'Planters', glazes: ['Chalk', 'Clay'],
      blurb: 'Made for trailing plants like string of pearls. Comes with a natural jute hanger.',
      details: ['14 cm wide', 'Jute hanger, 80 cm', 'No drainage hole, so water lightly'] },
    { id: 4, slug: 'pour-over-set', name: 'Pour-over set', price: 110, shape: 'pour', cat: 'Mugs and bowls', glazes: ['Oat', 'Ink'],
      blurb: 'A dripper and a 600 ml carafe for slow weekend coffee. Takes standard size 02 paper filters.',
      details: ['Dripper and carafe', '600 ml carafe', 'Hand wash recommended'] },
    { id: 5, slug: 'bud-vase', name: 'Bud vase', price: 28, shape: 'vase', cat: 'Vases', glazes: ['Moss', 'Sky', 'Clay'],
      blurb: 'For one stem from the garden, or a sprig of rosemary on the kitchen bench.',
      details: ['12 cm tall', 'Watertight', 'Wipe clean'] }
  ];

  const CATS = ['All', 'Planters', 'Mugs and bowls', 'Vases'];
  const FREE_OVER = 150;
  const CART_KEY = 'fern-clay-demo-cart';

  /* Helpers --------------------------------------------------------------- */

  const money = (n) => '$' + n.toFixed(2).replace('.00', '');
  const rgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const toHex = (c) => '#' + c.map((x) => x.toString(16).padStart(2, '0')).join('');
  const shade = (hex, f) => toHex(rgb(hex).map((x) => Math.max(0, Math.min(255, Math.round(x * f)))));
  const tint = (hex, t) => toHex(rgb(hex).map((x) => Math.round(x + (255 - x) * t)));
  const look = (glaze) => ({ color: GLAZES[glaze], speck: shade(GLAZES[glaze], 0.62), rim: shade(GLAZES[glaze], 0.86), tint: tint(GLAZES[glaze], 0.62) });
  const bySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const ST = 'stroke="rgba(40,30,20,.22)" stroke-width="1.5"';
  const dots = (pts, speck) => pts.map((d) => '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + d[2] + '" fill="' + speck + '" opacity=".55"/>').join('');

  // The drawing of each pot, filled with the chosen glaze.
  function pot(shape, l) {
    let body = '';
    if (shape === 'mug') {
      body = '<path d="M136 88c30 0 30 46 0 46" fill="none" stroke="' + l.rim + '" stroke-width="12" stroke-linecap="round"/>' +
        '<path d="M54 66h84v84a24 24 0 0 1-24 24H78a24 24 0 0 1-24-24z" fill="' + l.color + '" ' + ST + '/>' +
        '<path d="M54 66h84v10H54z" fill="' + l.rim + '"/>' +
        dots([[72, 100, 2], [98, 122, 1.6], [118, 96, 2.2], [84, 150, 1.8], [122, 146, 1.6], [104, 86, 1.4]], l.speck);
    } else if (shape === 'planter') {
      body = '<g fill="#5E8A55"><ellipse cx="100" cy="52" rx="9" ry="38"/><ellipse cx="74" cy="62" rx="8" ry="34" transform="rotate(-28 74 62)" fill="#7FA56C"/><ellipse cx="126" cy="62" rx="8" ry="34" transform="rotate(28 126 62)" fill="#7FA56C"/><ellipse cx="58" cy="82" rx="7" ry="28" transform="rotate(-55 58 82)"/><ellipse cx="142" cy="82" rx="7" ry="28" transform="rotate(55 142 82)"/></g>' +
        '<path d="M58 108h84l-11 66H69z" fill="' + l.color + '" ' + ST + '/>' +
        '<path d="M50 96h100v16H50z" fill="' + l.rim + '" ' + ST + '/>' +
        dots([[80, 130, 2], [110, 140, 1.6], [96, 160, 2], [124, 124, 1.5], [74, 156, 1.4]], l.speck);
    } else if (shape === 'bowl') {
      body = '<path d="M40 104h120c0 40-26 68-60 68s-60-28-60-68z" fill="' + l.color + '" ' + ST + '/>' +
        '<ellipse cx="100" cy="104" rx="60" ry="10" fill="' + l.rim + '" ' + ST + '/>' +
        '<path d="M84 172h32v6H84z" fill="' + l.rim + '"/>' +
        dots([[70, 126, 2], [100, 140, 1.6], [128, 122, 2], [90, 158, 1.5], [118, 156, 1.8]], l.speck);
    } else if (shape === 'hang') {
      body = '<path d="M100 8L60 100M100 8l40 92M100 8v92" stroke="#B49A74" stroke-width="2.5" fill="none"/>' +
        '<path d="M56 100h88c0 34-20 56-44 56s-44-22-44-56z" fill="' + l.color + '" ' + ST + '/>' +
        '<ellipse cx="100" cy="100" rx="44" ry="7" fill="' + l.rim + '"/>' +
        '<g fill="#7FA56C"><circle cx="62" cy="112" r="6"/><circle cx="58" cy="126" r="6"/><circle cx="60" cy="140" r="6"/><circle cx="56" cy="154" r="5.5"/><circle cx="60" cy="168" r="5"/><circle cx="140" cy="114" r="6"/><circle cx="144" cy="128" r="6"/><circle cx="141" cy="142" r="5.5"/></g>' +
        dots([[84, 120, 1.8], [110, 136, 2], [100, 118, 1.5], [120, 124, 1.6]], l.speck);
    } else if (shape === 'pour') {
      body = '<path d="M64 118h72l10 56H54z" fill="' + l.color + '" ' + ST + '/>' +
        '<path d="M146 132c14 2 14 26 0 28" fill="none" stroke="' + l.rim + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M50 62h100l-28 44H78z" fill="' + l.rim + '" ' + ST + '/>' +
        '<path d="M70 106h60v12H70z" fill="' + l.color + '" ' + ST + '/>' +
        '<path d="M50 62h100v8H50z" fill="' + l.speck + '" opacity=".35"/>' +
        dots([[80, 140, 2], [110, 156, 1.6], [124, 136, 1.8], [92, 82, 1.6], [112, 88, 1.4]], l.speck);
    } else if (shape === 'vase') {
      body = '<path d="M100 70C96 40 112 22 124 14" stroke="#5E8A55" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="114" cy="30" rx="6" ry="13" transform="rotate(40 114 30)" fill="#7FA56C"/><ellipse cx="96" cy="46" rx="5" ry="11" transform="rotate(-35 96 46)" fill="#5E8A55"/><circle cx="125" cy="13" r="7" fill="#E8B4A0"/>' +
        '<path d="M88 74h24v18c0 10 30 22 30 50 0 22-18 32-42 32s-42-10-42-32c0-28 30-40 30-50z" fill="' + l.color + '" ' + ST + '/>' +
        '<path d="M86 70h28v8H86z" fill="' + l.rim + '"/>' +
        dots([[84, 128, 2], [110, 150, 1.6], [120, 120, 1.8], [94, 160, 1.5]], l.speck);
    }
    return '<svg class="pot" viewBox="0 0 200 200" aria-hidden="true" focusable="false"><ellipse cx="100" cy="178" rx="62" ry="7" fill="rgba(40,30,20,.10)"/>' + body + '</svg>';
  }

  const ICON = {
    back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    lock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10.5" width="16" height="10.5" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/></svg>',
    truck: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;margin-top:1px"><path d="M2 6h11v10H2zM13 9h4.5L21 12.5V16h-8z"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    tick: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };

  /* State ----------------------------------------------------------------- */

  const state = { cat: 'All', g: 0, qty: 1, ship: 0, cart: [], done: null };

  try {
    const saved = JSON.parse(window.localStorage.getItem(CART_KEY) || '[]');
    if (Array.isArray(saved)) {
      state.cart = saved.filter((x) => x && PRODUCTS[x.id] && PRODUCTS[x.id].glazes[x.g] && x.qty > 0)
        .map((x) => ({ id: x.id, g: x.g, qty: Math.min(99, Math.floor(x.qty)) }));
    }
  } catch (e) { /* storage blocked: start with an empty cart */ }

  function saveCart() {
    try { window.localStorage.setItem(CART_KEY, JSON.stringify(state.cart)); } catch (e) { /* ignore */ }
  }

  function addTo(id, g, qty) {
    const f = state.cart.find((x) => x.id === id && x.g === g);
    if (f) f.qty += qty; else state.cart.push({ id: id, g: g, qty: qty });
    saveCart();
  }

  const subtotal = () => state.cart.reduce((s, x) => s + PRODUCTS[x.id].price * x.qty, 0);
  const count = () => state.cart.reduce((s, x) => s + x.qty, 0);

  function shipOptions() {
    const free = subtotal() >= FREE_OVER;
    return [
      { label: 'Standard shipping', sub: 'Australia Post, 3 to 6 business days', cost: free ? 0 : 12 },
      { label: 'Express shipping', sub: 'Australia Post Express, 1 to 3 business days', cost: 22 },
      { label: 'Pick up from the studio', sub: 'Sydney studio, ready in 2 business days', cost: 0 }
    ];
  }

  /* Elements -------------------------------------------------------------- */

  const home = document.getElementById('home');
  const view = document.getElementById('view');
  const grid = document.querySelector('[data-grid]');
  const catsEl = document.querySelector('[data-cats]');
  const countEl = document.querySelector('[data-cart-count]');
  const countLabel = document.querySelector('[data-cart-label]');

  function updateBadge() {
    const n = count();
    countEl.textContent = n;
    countLabel.textContent = ', ' + n + (n === 1 ? ' item' : ' items');
  }

  /* Home: filters and product grid ---------------------------------------- */

  function card(p) {
    const l = look(p.glazes[0]);
    const sw = p.glazes.map((n) => '<svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="6" fill="' + GLAZES[n] + '" stroke="rgba(40,30,20,.25)" stroke-width="1"/></svg>').join('');
    return '<article>' +
      '<div class="tl" style="background:' + l.tint + '">' +
        '<a class="open" href="#/product/' + p.slug + '"><span class="sr-only">' + esc(p.name) + ', ' + money(p.price) + '</span>' + pot(p.shape, l) + '</a>' +
        '<span class="tag">' + p.glazes.length + ' glazes</span>' +
        '<button type="button" class="qa" data-act="quick" data-id="' + p.id + '" aria-label="Add ' + esc(p.name) + ' to cart">+</button>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 6px 0">' +
        '<div><h3 style="font-weight:700;font-size:18px;line-height:1.6">' + esc(p.name) + '</h3><p style="font-size:14px;color:#5E5C66">' + esc(p.cat) + '</p></div>' +
        '<div style="text-align:right"><p style="font-weight:800;font-size:18px">' + money(p.price) + '</p><span class="sws" role="img" aria-label="Glazes: ' + p.glazes.join(', ') + '">' + sw + '</span></div>' +
      '</div>' +
    '</article>';
  }

  function renderHome() {
    catsEl.innerHTML = CATS.map((c) => '<button type="button" class="chip' + (c === state.cat ? ' on' : '') + '" aria-pressed="' + (c === state.cat) + '" data-act="cat" data-cat="' + esc(c) + '">' + esc(c) + '</button>').join('');
    grid.innerHTML = PRODUCTS.filter((p) => state.cat === 'All' || p.cat === state.cat).map(card).join('');
  }

  /* Views ----------------------------------------------------------------- */

  function productView(p) {
    const gi = Math.min(state.g, p.glazes.length - 1);
    const l = look(p.glazes[gi]);
    const related = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 3);
    return '<section class="vw" aria-labelledby="v-title">' +
      '<a class="back" href="#shop">' + ICON.back + 'Back to the shop</a>' +
      '<div class="pv-grid">' +
        '<div class="pv-art">' + pot(p.shape, l) + '</div>' +
        '<div>' +
          '<p class="pv-cat">' + esc(p.cat) + '</p>' +
          '<h1 class="pv-name" id="v-title" tabindex="-1">' + esc(p.name) + '</h1>' +
          '<p class="pv-price">' + money(p.price) + '</p>' +
          '<p class="pv-blurb">' + esc(p.blurb) + '</p>' +
          '<fieldset class="pv-f"><legend>Glaze: <span>' + p.glazes[gi] + '</span></legend><div class="gz-row">' +
            p.glazes.map((n, i) => '<button type="button" class="gz' + (i === gi ? ' on' : '') + '" aria-pressed="' + (i === gi) + '" data-act="glaze" data-i="' + i + '" data-key="gz' + i + '"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="' + GLAZES[n] + '" stroke="rgba(40,30,20,.25)"/></svg><span class="sr-only">' + n + '</span></button>').join('') +
          '</div></fieldset>' +
          '<div class="pv-buy">' +
            '<div class="step" role="group" aria-label="Quantity"><button type="button" data-act="qty-dec" data-key="qd" aria-label="One less">&#8722;</button><output aria-live="polite">' + state.qty + '</output><button type="button" data-act="qty-inc" data-key="qi" aria-label="One more">+</button></div>' +
            '<button type="button" class="go" data-act="add" data-id="' + p.id + '" data-key="add">Add to cart, ' + money(p.price * state.qty) + '</button>' +
          '</div>' +
          '<ul class="pv-details">' + p.details.map((d) => '<li>' + esc(d) + '</li>').join('') + '</ul>' +
          '<div class="pv-ship">' + ICON.truck + '<span>Free standard shipping on orders over $150. Every piece is wrapped in recycled paper, and if anything arrives broken we replace it free.</span></div>' +
          '<p class="note">Each piece is made by hand, so yours will vary a little from the drawing.</p>' +
        '</div>' +
      '</div>' +
      '<h2 class="h-view" style="font-size:34px;margin:80px 0 0">You might also like</h2>' +
      '<div class="rel">' + related.map((r) => '<a class="rel-c" href="#/product/' + r.slug + '"><span class="tile">' + pot(r.shape, look(r.glazes[0])) + '</span><span style="display:flex;justify-content:space-between;gap:10px;font-weight:600"><span>' + esc(r.name) + '</span><span>' + money(r.price) + '</span></span></a>').join('') + '</div>' +
    '</section>';
  }

  function cartView() {
    let body;
    if (!state.cart.length) {
      body = '<div class="empty"><p style="font-size:20px;font-weight:600">Your cart is empty</p><p class="note">Have a look around the shop. Everything is made in small batches.</p><a class="go" href="#shop">Browse the shop</a></div>';
    } else {
      const sub = subtotal();
      const away = Math.max(0, FREE_OVER - sub);
      const step = Math.min(10, Math.floor((sub / FREE_OVER) * 10));
      body = '<div class="cart-grid"><ul style="list-style:none;padding:0;margin:0">' +
        state.cart.map((x, i) => {
          const p = PRODUCTS[x.id];
          const gl = p.glazes[x.g];
          return '<li class="ci">' +
            '<a class="tile" href="#/product/' + p.slug + '/' + x.g + '" aria-label="View ' + esc(p.name) + '">' + pot(p.shape, look(gl)) + '</a>' +
            '<div><p class="ci-name">' + esc(p.name) + '</p><p class="ci-sub">' + gl + ' glaze</p><p class="ci-sub">' + money(p.price) + ' each</p>' +
              '<div class="ci-ctl"><div class="step sm" role="group" aria-label="Quantity of ' + esc(p.name) + '"><button type="button" data-act="line-dec" data-i="' + i + '" data-key="ld' + i + '" aria-label="One less">&#8722;</button><output>' + x.qty + '</output><button type="button" data-act="line-inc" data-i="' + i + '" data-key="li' + i + '" aria-label="One more">+</button></div><button type="button" class="linkbtn" data-act="remove" data-i="' + i + '">Remove<span class="sr-only"> ' + esc(p.name) + '</span></button></div>' +
            '</div>' +
            '<p class="ci-line" style="font-weight:700;font-size:18px">' + money(p.price * x.qty) + '</p>' +
          '</li>';
        }).join('') +
        '</ul>' +
        '<aside class="sum" aria-label="Order summary">' +
          '<h2>Summary</h2>' +
          '<div class="row"><span>Subtotal</span><span style="font-weight:600">' + money(sub) + '</span></div>' +
          '<div class="row"><span>Shipping</span><span class="note">Chosen at checkout</span></div>' +
          '<div><p style="font-size:15px;margin-bottom:8px">' + (away === 0 ? 'Your order ships free with standard shipping.' : 'Spend ' + money(away) + ' more for free standard shipping.') + '</p><div class="fs"><div class="fs-fill fs-' + step + '"></div></div></div>' +
          '<a class="go full" href="#/checkout">' + ICON.lock + 'Checkout securely</a>' +
          '<p class="note" style="text-align:center">Card, Apple Pay and Google Pay accepted</p>' +
        '</aside></div>';
    }
    return '<section class="vw" aria-labelledby="v-title">' +
      '<a class="back" href="#shop">' + ICON.back + 'Keep shopping</a>' +
      '<h1 class="h-view" id="v-title" tabindex="-1">Your cart</h1>' + body +
      '<p class="sr-only" role="status" data-cart-status></p>' +
    '</section>';
  }

  function checkoutView() {
    const ships = shipOptions();
    const sub = subtotal();
    const cost = ships[state.ship].cost;
    const field = (id, label, type, ac, wide, extra) => '<div class="f' + (wide ? ' wide' : '') + '"><label for="' + id + '">' + label + '</label><input id="' + id + '" name="' + id + '" type="' + type + '" autocomplete="' + ac + '"' + (extra || '') + '></div>';
    return '<section class="vw" aria-labelledby="v-title">' +
      '<a class="back" href="#/cart">' + ICON.back + 'Back to cart</a>' +
      '<h1 class="h-view" id="v-title" tabindex="-1">Checkout</h1>' +
      '<form class="co-grid" data-checkout>' +
        '<div>' +
          '<div class="co-sec"><h2>Contact</h2>' + field('co-email', 'Email', 'email', 'email', false, ' placeholder="you@example.com"') + '</div>' +
          '<div class="co-sec"><h2>Delivery address</h2><div class="fgrid">' +
            field('co-name', 'Full name', 'text', 'name', true) +
            field('co-addr', 'Street address', 'text', 'street-address', true) +
            field('co-sub', 'Suburb', 'text', 'address-level2') +
            field('co-pc', 'Postcode', 'text', 'postal-code', false, ' inputmode="numeric"') +
          '</div></div>' +
          '<div class="co-sec"><fieldset class="ships"><legend style="padding:0;margin-bottom:18px"><h2 style="margin:0">Shipping</h2></legend>' +
            ships.map((s, i) => '<label class="ship' + (i === state.ship ? ' on' : '') + '"><input type="radio" name="ship" value="' + i + '" data-act="ship"' + (i === state.ship ? ' checked' : '') + ' data-key="sh' + i + '"><span class="dot" aria-hidden="true"></span><span><span class="ship-l" style="display:block">' + s.label + '</span><span class="ship-s">' + s.sub + '</span></span><span style="font-weight:700">' + (s.cost === 0 ? 'Free' : money(s.cost)) + '</span></label>').join('') +
          '</fieldset></div>' +
          '<div class="co-sec"><h2>' + ICON.lock + 'Payment</h2>' +
            '<div class="f" style="margin-bottom:14px"><label for="co-cn">Card details</label>' +
              '<div class="card-box"><input id="co-cn" type="text" inputmode="numeric" autocomplete="cc-number" placeholder="Card number"><div class="two"><input id="co-exp" type="text" inputmode="numeric" autocomplete="cc-exp" placeholder="MM / YY" aria-label="Expiry date"><input id="co-csc" type="text" inputmode="numeric" autocomplete="cc-csc" placeholder="CVC" aria-label="Security code"></div></div>' +
            '</div>' +
            field('co-cnm', 'Name on card', 'text', 'cc-name') +
            '<p class="secure">' + ICON.lock + '<span>Payments are encrypted and processed by Stripe. Your card number never touches our server.</span></p>' +
            '<p style="margin-top:12px"><span class="demo-pill">Demo shop: no real payment is taken</span></p>' +
          '</div>' +
          '<button type="submit" class="go full" style="min-height:60px;font-size:18px">' + ICON.lock + '<span>Pay ' + money(sub + cost) + '</span></button>' +
        '</div>' +
        '<aside class="sum" aria-label="Order summary">' +
          '<h2>Your order</h2>' +
          state.cart.map((x) => { const p = PRODUCTS[x.id]; return '<div class="mini"><span>' + esc(p.name) + ' x ' + x.qty + '</span><span>' + money(p.price * x.qty) + '</span></div>'; }).join('') +
          '<div class="row" style="padding-top:14px;border-top:1px solid var(--line)"><span>Subtotal</span><span>' + money(sub) + '</span></div>' +
          '<div class="row"><span>Shipping</span><span>' + (cost === 0 ? 'Free' : money(cost)) + '</span></div>' +
          '<div class="row tot"><span>Total</span><span>' + money(sub + cost) + '</span></div>' +
          '<p class="note">Prices include GST.</p>' +
        '</aside>' +
      '</form>' +
    '</section>';
  }

  function doneView() {
    const d = state.done;
    return '<section class="vw" aria-labelledby="v-title">' +
      '<div class="done">' +
        '<div class="tick" aria-hidden="true">' + ICON.tick + '</div>' +
        '<h1 class="h-view" id="v-title" tabindex="-1" style="margin-bottom:0">Thank you, your order is in</h1>' +
        '<p style="font-size:18px">Order <strong>' + d.order + '</strong>. We\'ll email you a tracking link once it\'s packed, usually within two business days.</p>' +
        '<div class="sum" style="width:100%;max-width:420px;text-align:left"><div class="row"><span>Shipping</span><span>' + d.ship + '</span></div><div class="row tot"><span>Paid</span><span>' + d.total + '</span></div></div>' +
        '<p class="note">This is a demo shop, so no payment was taken and nothing will be sent.</p>' +
        '<a class="go" href="#shop">Back to the shop</a>' +
      '</div>' +
    '</section>';
  }

  /* Routing --------------------------------------------------------------- */
  // Shop pages live in the address after "#/", so the back button works:
  // #/product/<slug>, #/cart, #/checkout and #/done. Any other address
  // shows the home page and scrolls to that section.

  let current = '';

  function route() {
    const hash = window.location.hash || '';
    if (hash.indexOf('#/') !== 0) return { name: 'home', anchor: hash.slice(1) };
    const parts = hash.slice(2).split('/');
    if (parts[0] === 'product' && bySlug(parts[1])) return { name: 'product', p: bySlug(parts[1]), g: parseInt(parts[2], 10) || 0 };
    if (parts[0] === 'cart') return { name: 'cart' };
    if (parts[0] === 'checkout') return state.cart.length ? { name: 'checkout' } : { name: 'cart' };
    if (parts[0] === 'done' && state.done) return { name: 'done' };
    return { name: 'home', anchor: '' };
  }

  function viewHtml(r) {
    if (r.name === 'product') return productView(r.p);
    if (r.name === 'cart') return cartView();
    if (r.name === 'checkout') return checkoutView();
    return doneView();
  }

  // Draw the page for the current address. When only something on the page
  // changed (a glaze, a quantity), redraw it in place and keep focus.
  function render(inPlace) {
    const r = route();
    updateBadge();
    if (r.name === 'home') {
      view.hidden = true;
      view.innerHTML = '';
      home.hidden = false;
      current = 'home';
      const target = r.anchor && r.anchor !== 'top' && r.anchor !== 'main' ? document.getElementById(r.anchor) : null;
      if (target) {
        target.scrollIntoView();
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      } else if (r.anchor === 'top') {
        window.scrollTo(0, 0);
      }
      return;
    }
    const key = window.location.hash;
    if (!inPlace && key !== current) {
      if (r.name === 'product') { state.g = r.g; state.qty = 1; }
    }
    const active = document.activeElement;
    const focusKey = inPlace && active && view.contains(active) ? active.getAttribute('data-key') : null;
    // Keep anything typed into the checkout form when the page is redrawn.
    const typed = {};
    if (inPlace) view.querySelectorAll('input[id]').forEach((el) => { typed[el.id] = el.value; });
    home.hidden = true;
    view.hidden = false;
    view.innerHTML = viewHtml(r);
    Object.keys(typed).forEach((id) => { const el = document.getElementById(id); if (el) el.value = typed[id]; });
    if (inPlace) {
      const again = focusKey && view.querySelector('[data-key="' + focusKey + '"]');
      if (again) again.focus(); else { const h = view.querySelector('#v-title'); if (h) h.focus({ preventScroll: true }); }
    } else {
      view.firstElementChild.classList.add('pop');
      window.scrollTo(0, 0);
      const h = view.querySelector('#v-title');
      if (h) h.focus({ preventScroll: true });
    }
    current = key;
  }

  function go(hash) {
    if (window.location.hash === hash) render(false); else window.location.hash = hash;
  }

  /* Events ---------------------------------------------------------------- */

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.getAttribute('data-act');
    const i = parseInt(el.getAttribute('data-i'), 10);
    if (act === 'cat') {
      state.cat = el.getAttribute('data-cat');
      renderHome();
      const again = catsEl.querySelector('[data-cat="' + state.cat + '"]');
      if (again) again.focus();
    } else if (act === 'quick') {
      addTo(parseInt(el.getAttribute('data-id'), 10), 0, 1);
      go('#/cart');
    } else if (act === 'glaze') {
      state.g = i; render(true);
    } else if (act === 'qty-inc') {
      state.qty = Math.min(9, state.qty + 1); render(true);
    } else if (act === 'qty-dec') {
      state.qty = Math.max(1, state.qty - 1); render(true);
    } else if (act === 'add') {
      addTo(parseInt(el.getAttribute('data-id'), 10), state.g, state.qty);
      state.qty = 1;
      go('#/cart');
    } else if (act === 'line-inc') {
      state.cart[i].qty = Math.min(99, state.cart[i].qty + 1); saveCart(); render(true);
    } else if (act === 'line-dec') {
      state.cart[i].qty -= 1;
      const gone = state.cart[i].qty < 1 ? PRODUCTS[state.cart[i].id].name : '';
      state.cart = state.cart.filter((x) => x.qty > 0); saveCart(); render(true);
      if (gone) announce(gone + ' removed from your cart');
    } else if (act === 'remove') {
      const name = PRODUCTS[state.cart[i].id].name;
      state.cart.splice(i, 1); saveCart(); render(true);
      announce(name + ' removed from your cart');
    }
  });

  function announce(msg) {
    const s = view.querySelector('[data-cart-status]');
    if (s) s.textContent = msg;
  }

  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-act="ship"]')) {
      state.ship = parseInt(e.target.value, 10) || 0;
      render(true);
    }
  });

  document.addEventListener('submit', (e) => {
    if (e.target.matches('[data-checkout]')) {
      e.preventDefault();
      const ships = shipOptions();
      const sub = subtotal();
      const n = count();
      state.done = {
        order: 'FC-' + (2040 + n * 7 + (sub % 97)),
        ship: ships[state.ship].label,
        total: money(sub + ships[state.ship].cost)
      };
      state.cart = [];
      state.ship = 0;
      saveCart();
      go('#/done');
    } else if (e.target.matches('[data-nl]')) {
      e.preventDefault();
      const done = document.querySelector('[data-nl-done]');
      e.target.hidden = true;
      done.hidden = false;
    }
  });

  window.addEventListener('hashchange', () => render(false));

  // The skip link moves focus to the content without leaving the current page.
  const skip = document.querySelector('.skip');
  const main = document.getElementById('main');
  if (skip && main) skip.addEventListener('click', (e) => { e.preventDefault(); main.focus(); main.scrollIntoView(); });

  renderHome();
  render(false);
})();
