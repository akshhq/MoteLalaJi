'use strict';
// A single local WebP contains eight views in a row. Keep the primary image
// visible until the user turns the garment and the strip is ready to display.
(() => {
  const viewer = document.getElementById('rotation');
  if (!viewer) return;
  const stage = viewer.parentElement;
  const controls = document.querySelector('.spin-tools');
  const strip = viewer.querySelector('img');
  const image = document.getElementById('productImage');
  const tabs = document.querySelectorAll('.viewChoice');
  const positions = [
    'Front',
    'Front right',
    'Right profile',
    'Back right',
    'Back',
    'Back left',
    'Left profile',
    'Front left',
  ];
  let frame = 0;
  let drag = null;
  let ready = false;
  let failed = false;

  function load() {
    if (!failed && !strip.hasAttribute('src')) strip.src = viewer.dataset.sprite;
  }

  function paint() {
    const showingSpin = frame !== 0 && ready && !viewer.hidden;
    stage.classList.toggle('turned', showingSpin);
    strip.style.transform = `translate3d(${(-frame * 100) / positions.length}%,0,0)`;
    viewer.setAttribute('aria-valuenow', String(frame * 45));
    viewer.setAttribute('aria-valuetext', positions[frame]);
    viewer.setAttribute('aria-busy', String(frame !== 0 && !ready));
  }

  function rotate(target) {
    if (failed || viewer.hidden) return;
    load();
    frame = ((target % positions.length) + positions.length) % positions.length;
    paint();
  }

  strip.onload = () => {
    ready = true;
    paint();
  };
  strip.onerror = () => {
    failed = true;
    stage.classList.remove('turned');
    viewer.hidden = true;
    controls.hidden = true;
  };
  // Preload on intent, never on a listing page or while viewing a hanger.
  viewer.addEventListener('pointerenter', load, { once: true });
  viewer.addEventListener('focus', load, { once: true });
  viewer.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    load();
    image.getAnimations().forEach((animation) => animation.cancel());
    viewer.setPointerCapture(e.pointerId);
    drag = {
      id: e.pointerId,
      x: e.clientX,
      start: frame,
      step: Math.min(54, Math.max(28, viewer.clientWidth / 10)),
    };
    viewer.classList.add('turning');
  });
  viewer.addEventListener('pointermove', (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const delta = (e.clientX - drag.x) / drag.step;
    rotate(drag.start + Math.round(delta));
  });
  function end(e) {
    if (!drag || drag.id !== e.pointerId) return;
    drag = null;
    viewer.classList.remove('turning');
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) viewer.addEventListener(type, end);
  viewer.addEventListener('keydown', (e) => {
    const target = {
      ArrowLeft: frame - 1,
      ArrowDown: frame - 1,
      ArrowRight: frame + 1,
      ArrowUp: frame + 1,
      Home: 0,
      End: 7,
    }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    rotate(target);
  });
  controls.querySelectorAll('[data-turn]').forEach((button) => {
    button.addEventListener('click', () => rotate(frame + Number(button.dataset.turn)));
  });
  tabs.forEach((tab) =>
    tab.addEventListener('click', () => {
      drag = null;
      frame = 0;
      viewer.hidden = controls.hidden = failed || tab !== tabs[0];
      viewer.classList.remove('turning');
      paint();
    }),
  );
})();
