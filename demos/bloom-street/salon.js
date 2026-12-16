// Bloom Street Hair demo: before and after slider, booking widget and
// "Book with" buttons. Everything runs in the browser. No booking is sent.
(function () {
  'use strict';

  /* Before and after ------------------------------------------------------ */

  const tabs = document.querySelectorAll('.ba-tab[data-ex]');
  const panels = document.querySelectorAll('.ba-ex[data-ex-panel]');

  panels.forEach((panel) => {
    const frame = panel.querySelector('.ba');
    const range = panel.querySelector('.ba-range');
    if (!frame || !range) return;
    const update = () => frame.style.setProperty('--pos', range.value + '%');
    range.addEventListener('input', update);
    range.addEventListener('change', update);
    update();
  });

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const pick = tab.dataset.ex;
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle('on', on);
        t.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      panels.forEach((panel) => {
        const show = panel.dataset.exPanel === pick;
        panel.hidden = !show;
        if (show) {
          const range = panel.querySelector('.ba-range');
          const frame = panel.querySelector('.ba');
          range.value = 50;
          frame.style.setProperty('--pos', '50%');
        }
      });
    });
  });

  /* Booking ---------------------------------------------------------------- */

  const services = [
    { name: 'Cut and blow-dry', mins: '1 hour', price: 85 },
    { name: "Men's cut", mins: '30 min', price: 45 },
    { name: 'Full colour', mins: '1.5 hours', price: 140 },
    { name: 'Balayage', mins: '3 hours', price: 260 },
    { name: 'Blow-dry', mins: '45 min', price: 55 }
  ];
  const staff = ['Any stylist', 'Jess', 'Priya', 'Sam'];
  const days = [
    'Thursday 17 December',
    'Friday 18 December',
    'Saturday 19 December',
    'Tuesday 22 December',
    'Wednesday 23 December'
  ];
  const times = ['9:00 am', '10:30 am', '11:15 am', '1:00 pm', '2:30 pm', '3:30 pm', '4:15 pm', '5:00 pm'];

  const state = { svc: 0, who: 0, day: 1, time: -1 };

  const form = document.querySelector('[data-bk-form]');
  const done = document.querySelector('[data-bk-done]');
  if (!form || !done) return;

  const go = form.querySelector('[data-bk-go]');
  const sum = (key) => form.querySelector('[data-sum="' + key + '"]');

  // Some times show as already booked. Which ones depends on the day and
  // stylist, so the grid changes as people click around.
  const taken = (i) => ((i * 3 + state.day * 2 + state.who) % 5) === 0;
  const canBook = () => state.time >= 0 && !taken(state.time);

  function mark(selector, key) {
    form.querySelectorAll(selector).forEach((b) => {
      const on = Number(b.dataset[key]) === state[key];
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function render() {
    mark('[data-svc]', 'svc');
    mark('[data-who]', 'who');
    mark('[data-day]', 'day');

    form.querySelectorAll('[data-time]').forEach((b) => {
      const i = Number(b.dataset.time);
      const off = taken(i);
      const on = !off && i === state.time;
      b.classList.toggle('off', off);
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-disabled', off ? 'true' : 'false');
      b.querySelector('.sr-only').textContent = off ? ' (already booked)' : '';
    });

    const s = services[state.svc];
    sum('svc').textContent = s.name + ', ' + s.mins;
    sum('who').textContent = staff[state.who];
    sum('when').textContent = canBook() ? days[state.day] + ', ' + times[state.time] : 'Choose a time';
    sum('price').textContent = '$' + s.price;

    const ok = canBook();
    go.classList.toggle('dis', !ok);
    go.setAttribute('aria-disabled', ok ? 'false' : 'true');
    go.textContent = ok ? 'Confirm booking' : 'Choose a time to continue';
  }

  form.addEventListener('click', (event) => {
    const b = event.target.closest('button');
    if (!b) return;
    if (b.dataset.svc !== undefined) state.svc = Number(b.dataset.svc);
    else if (b.dataset.who !== undefined) { state.who = Number(b.dataset.who); state.time = -1; }
    else if (b.dataset.day !== undefined) { state.day = Number(b.dataset.day); state.time = -1; }
    else if (b.dataset.time !== undefined) {
      const i = Number(b.dataset.time);
      if (taken(i)) return;
      state.time = i;
    } else if (b === go) {
      if (!canBook()) return;
      const s = services[state.svc];
      const withWho = state.who === 0 ? 'the first free stylist' : staff[state.who];
      done.querySelector('[data-bk-line]').textContent =
        s.name + ' with ' + withWho + ' on ' + days[state.day] + ' at ' + times[state.time] + '.';
      form.hidden = true;
      done.hidden = false;
      const panel = done.querySelector('.bk-done');
      panel.classList.remove('pop');
      void panel.offsetWidth;
      panel.classList.add('pop');
      panel.focus({ preventScroll: true });
      return;
    } else return;
    render();
  });

  done.querySelector('[data-bk-again]').addEventListener('click', () => {
    state.time = -1;
    done.hidden = true;
    form.hidden = false;
    render();
    go.focus();
  });

  // "Book with Jess" and friends pick that stylist, then the link scrolls to #book.
  document.querySelectorAll('[data-book-who]').forEach((link) => {
    link.addEventListener('click', () => {
      state.who = Number(link.dataset.bookWho);
      state.time = -1;
      done.hidden = true;
      form.hidden = false;
      render();
    });
  });

  render();
})();
