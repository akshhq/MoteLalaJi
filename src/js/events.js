const menu = () =>
  openPanel(
    'drawer',
    'Explore',
    `<h2>Explore</h2><nav>${links(Object.keys(pages).filter((key) => key !== 'reels'))}</nav>${socialLink}`,
  );

addEventListener('resize', () => {
  Object.values(strips).forEach((s) => {
    if (s.active) layout(s);
  });
  if ($('#railNav button')) railButtons();
  scrollEffects();
});

function openPanel(cls, title, html) {
  stopMedia();
  dialog.className = cls;
  dialog.setAttribute('aria-label', title);
  dialog.innerHTML = round('close', 'Close', 'close', 'close') + html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.addEventListener('click', (e) => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  if (!dialog.open) stopMedia();
});

function next(name, by) {
  if (name === 'rail')
    $('.rail-window').scrollBy({ left: by * innerWidth * 0.62, behavior: motion.matches ? 'instant' : 'smooth' });
  else if (name === 'media') {
    const s = strips.muse;
    let offset = by;
    while (Math.abs(offset) < s.list.length && !s.list[wrap(s.index + offset, s.list.length)].video) offset += by;
    if (Math.abs(offset) >= s.list.length) {
      dialog.close();
      return;
    }
    move('muse', offset);
    playStory(s.list[s.index]);
  } else move(name, by);
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('a.hanger, .tile a, a.face');
  if (link && !motion.matches && !e.ctrlKey && !e.metaKey && link.querySelector('img')) {
    const rect = link.querySelector('img').getBoundingClientRect();
    try {
      sessionStorage.setItem(
        'mlj-selection',
        JSON.stringify({
          url: link.href,
          time: Date.now(),
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          h: rect.height,
        }),
      );
    } catch {}
  }
  const b = e.target.closest('[data-do]');
  if (!b) return;
  const [action, key, value] = b.dataset.do.split(':');
  switch (action) {
    case 'scene':
      changeScene();
      break;
    case 'menu':
      menu();
      break;
    case 'close':
      dialog.close();
      break;
    case 'prev':
    case 'next':
      next(key, action === 'prev' ? -1 : 1);
      break;
    case 'focus': {
      const s = strips[key],
        target = s.list[value];
      if (s.index !== Number(value)) move(key, Number(value) - s.index);
      else if (key === 'muse') playStory(target);
      else if (key === 'look') styleLook(target);
      else location.href = pathFor(target);
      break;
    }
    case 'detail':
      location.href = pathFor(byId[key]);
      break;
    case 'filter':
      setFilter(key);
      break;
    case 'save':
      toggleSaved(byId[key]);
      break;
    case 'film':
      playStory();
      break;
    case 'sound':
      soundOn = !soundOn;
      audioState();
      break;
    case 'pause':
      togglePlay();
      break;
    case 'autoplay':
      auto = !auto;
      autoLabel();
      break;
  }
});
sync();
