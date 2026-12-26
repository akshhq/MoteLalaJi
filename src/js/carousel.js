const strips = {};
const stripObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      const s = strips[e.target.dataset.strip];
      s.active = e.isIntersecting;
      if (s.active) layout(s);
    }),
  { rootMargin: '280px' },
);
function strip(name, list, render, index = 0) {
  const el = $(`[data-strip="${name}"]`);
  if (!el || !list.length) return;
  index = wrap(index, list.length);
  const s = (strips[name] = { name, el, list, render, index, active: false });
  el.innerHTML = list.map(() => '<div></div>').join('');
  el.tabIndex = 0;
  if ($('#' + name + 'Nav'))
    $('#' + name + 'Nav').innerHTML = arrows(
      name,
      name === 'look' ? '<strong></strong>' : name === 'muse' ? round('autoplay', 'Pause stories', 'pause') : '',
    );
  let start = null,
    moved = false,
    offset = 0,
    lastWheel = 0;
  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    start = { x: e.clientX, y: e.clientY, id: e.pointerId };
    moved = false;
    offset = 0;
  });
  el.addEventListener('pointermove', (e) => {
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    if (!moved && Math.abs(dx) < 8) return;
    if (!moved && Math.abs(dx) < Math.abs(e.clientY - start.y)) {
      start = null;
      return;
    }
    moved = true;
    el.setPointerCapture(e.pointerId);
    el.classList.add('dragging');
    offset = Math.max(-2, Math.min(2, -dx / (el.children[s.index].offsetWidth * 0.85)));
    layout(s, offset);
  });
  const end = (e) => {
    if (!start) return;
    start = null;
    el.classList.remove('dragging');
    if (moved)
      move(
        name,
        e.type === 'pointercancel' || Math.abs(offset) < 0.15
          ? 0
          : Math.sign(offset) * Math.ceil(Math.abs(offset) - 0.15),
      );
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('pointerleave', () => {
    if (!moved) start = null;
  });
  el.addEventListener(
    'click',
    (e) => {
      if (moved && e.detail) {
        e.stopPropagation();
        e.preventDefault();
        moved = false;
      }
    },
    true,
  );
  el.addEventListener(
    'wheel',
    (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (Date.now() - lastWheel > 400) {
        move(name, Math.sign(e.deltaX));
        lastWheel = Date.now();
      }
    },
    { passive: false },
  );
  el.onkeydown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      move(name, e.key === 'ArrowRight' ? 1 : -1);
    }
  };
  stripObserver.observe(el);
  updatePanel(s);
}
// Keep the centre at z=0 and fan neighbouring products away from the viewer.
function layout(s, offset = 0) {
  const { name, index, list, el } = s,
    len = list.length;
  Array.from(el.children).forEach((node, i) => {
    const d = wrap(i - index + Math.floor(len / 2), len) - Math.floor(len / 2) - offset;
    const a = Math.abs(d);
    const visible = a <= (mobile.matches ? 2.8 : 4.7);
    if (!visible && !node.firstChild) {
      node.inert = true;
      return;
    }
    if (visible && !node.firstChild) node.innerHTML = s.render(list[i], i);
    node.inert = !visible || a > (mobile.matches ? 1 : 3.8);
    node.classList.toggle('current', a < 0.5);
    node.style.zIndex = String(100 - Math.round(10 * a));
    let x = d * 102,
      y = 0,
      z = 0,
      r = 0,
      ry = 0,
      alpha = 1,
      blur = 0;
    if (name === 'look') {
      x = d * 94;
      z = -a * 215;
      alpha = 1 - Math.max(0, a - 0.7) * 0.38;
      blur = Math.max(0, a - 1) * 2.8;
    } else if (name === 'silk') {
      y = d * d * 2.2;
      r = d * 4;
      z = -a * 15;
    } else if (name === 'bride') {
      x = d * 88;
      y = a * 5;
      r = d * 10;
      ry = -d * 9;
      z = -a * 170;
      alpha = 1 - a * 0.19;
    } else if (name === 'edit') {
      x = d * 107;
      z = -a * 92;
      ry = -d * 12;
      r = d * 3.8;
      y = d * d * 3.4;
    } else {
      x = d * 114;
      z = -a * 162;
      ry = -d * 15;
      r = d * 1.8;
      y = a * 2;
    }
    node.style.opacity = visible ? Math.max(0, alpha) : 0;
    node.style.pointerEvents = visible ? 'auto' : 'none';
    node.style.filter = blur ? `blur(${blur}px)` : '';
    if (Math.abs(Number(node.dataset.d) - d) > len / 2) {
      node.style.transition = 'none';
      requestAnimationFrame(() => requestAnimationFrame(() => node.style.removeProperty('transition')));
    }
    node.dataset.d = d;
    node.style.transform = `translate(-50%,-50%) translate3d(${x}%,${y}%,${z}px) rotateZ(${r}deg) rotateY(${ry}deg)`;
  });
}
function updatePanel(s) {
  const p = s.list[s.index];
  if (s.name === 'look') {
    $('#lookNav strong').textContent = `${s.index + 1} of ${s.list.length} · ${p.name}`;
    $('#pieces').innerHTML = lookPanel(p);
  }
  if (s.name === 'bride')
    $('#brideInfo').innerHTML =
      `<h3>${p.name}</h3><p>${p.style} · ${p.description}</p><div class="controls">${arrows('bride', productLink(p) + save(p))}</div>`;
}
function move(name, by) {
  const s = strips[name];
  s.index = wrap(s.index + by, s.list.length);
  layout(s);
  updatePanel(s);
}
