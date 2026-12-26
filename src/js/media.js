if ($('.film')) {
  for (const [index, group] of [stories, stories.slice().reverse()].entries()) {
    $('.film').insertAdjacentHTML(
      'beforeend',
      `<div class="column" aria-hidden="true"><div>${group
        .concat(group)
        .map((p, i) => img(storySrc(p, (i + index) % 2 === 0)))
        .join('')}</div></div>`,
    );
  }
  new IntersectionObserver((es) => $('.film').classList.toggle('in', es[0].isIntersecting)).observe($('.film'));
}
let auto = !motion.matches;
function autoLabel() {
  const b = $('[data-do=autoplay]');
  b.setAttribute('aria-label', auto ? 'Pause stories' : 'Play stories');
  b.innerHTML = svg(auto ? 'pause' : 'play');
  $('[data-strip=muse]').classList.toggle('running', auto);
}
// The external publisher writes only data/reels.json. Render titles as text and
// validate links so a caption from Instagram cannot inject HTML.
function feedURL(value, permalink = false) {
  if (typeof value !== 'string' || !value) return '';
  try {
    const url = new URL(value, root);
    if (permalink)
      return url.protocol === 'https:' && ['instagram.com', 'www.instagram.com'].includes(url.hostname)
        ? url.href
        : '';
    if (url.protocol === 'https:' || (url.origin === location.origin && url.protocol === 'http:')) return url.href;
  } catch {}
  return '';
}
function reelCard(p, i) {
  const linkOnly = !p.video;
  const button = document.createElement(linkOnly ? 'a' : 'button');
  if (linkOnly) {
    button.href = p.permalink;
    button.target = '_blank';
    button.rel = 'noopener';
    button.className = 'reel-link';
  } else button.dataset.do = 'focus:muse:' + i;
  button.innerHTML =
    '<img loading="lazy" draggable="false" alt=""><i>' +
    svg(linkOnly ? 'up' : 'play') +
    '</i><span><small></small></span>';
  button.querySelector('img').src = p.cover;
  button.querySelector('small').textContent = p.collection;
  button.querySelector('span').append(p.title);
  return button.outerHTML;
}
async function loadReels() {
  let list;
  try {
    const response = await fetch(root + 'data/reels.json', { cache: 'no-cache' });
    if (!response.ok) throw Error('Feed unavailable');
    const data = await response.json();
    list = data
      .slice(0, 24)
      .filter(Boolean)
      .map((r) => ({
        title: String(r.title || 'Instagram reel').slice(0, 68),
        collection: String(r.collection || '@' + shop.instagram).slice(0, 32),
        cover: feedURL(r.cover),
        video: feedURL(r.video),
        permalink: feedURL(r.permalink, true),
      }))
      .filter((r) => r.cover && (r.video || r.permalink));
    if (!list.length) throw Error('Empty feed');
  } catch {
    $('#muse .reels').hidden = true;
    $('#museNav').hidden = true;
    return;
  }
  strip('muse', list.length === 1 ? list : repeatForArc(list), reelCard);
  if (list.length === 1) {
    $('#museNav').innerHTML = '';
    return;
  }
  if (!list.every((r) => r.video)) auto = false;

  autoLabel();
  setInterval(() => {
    const el = $('[data-strip=muse]');
    if (
      auto &&
      !document.hidden &&
      !dialog.open &&
      strips.muse.active &&
      !el.matches(':hover,:focus-within,.dragging') &&
      el.getBoundingClientRect().top < innerHeight
    )
      move('muse', 1);
  }, 4700);
}

if ($('[data-strip=muse]')) loadReels();

const sound = new Audio();
sound.loop = true;
let playing = false,
  soundOn = false,
  video;
function stopMedia() {
  playing = false;
  sound.pause();
  if (video) {
    video.pause();
    video = null;
  }
}
function audioState() {
  if (soundOn && playing) {
    if (!sound.src) sound.src = root + 'assets/audio/muse.mp3';
    sound.play().catch(() => {
      soundOn = false;
      audioState();
    });
  } else sound.pause();
  const btn = $('[data-do=sound]');
  if (btn) btn.textContent = soundOn ? 'Sound on' : 'Sound off';
}
function playStory(p) {
  if (p && !p.video) return;
  const caption = document.createElement('span');
  caption.textContent = p?.title || '';
  const label = document.createElement('span');
  label.textContent = p?.collection || '';
  const cta = p?.permalink
    ? external(p.permalink, 'View on Instagram ↗', 'pill')
    : `<a class="pill" href="${route('collections')}">Explore collections</a>`;
  openPanel(
    'story' + (p ? '' : ' wide'),
    p ? p.title : 'The Muse Film',
    `<div class="visual"><video muted playsinline></video></div>${round('pause', 'Pause', 'pause', 'pause')}<button data-do="sound"></button><div class="caption">${p ? `<small>${label.innerHTML}</small>${caption.innerHTML}<div class="controls">${arrows('media', cta)}</div>` : `<a class="pill" href="${route('collections')}">Explore collections</a>`}</div><div class="timebar"></div>`,
  );
  video = $('.visual video');
  video.poster = p ? p.cover : root + 'assets/images/posters/film.webp';
  video.src = p ? p.video : root + 'assets/videos/film.mp4';
  playing = true;
  soundOn = !!p;
  sound.currentTime = 0;
  video.ontimeupdate = () => {
    if (video?.duration) $('.timebar').style.width = (video.currentTime / video.duration) * 100 + '%';
  };
  video.onended = () => {
    if (p) next('media', 1);
    else togglePlay();
  };
  video.play().catch(() => {
    if (video?.paused && playing) togglePlay();
  });
  audioState();
}
function togglePlay() {
  playing = !playing;
  if (playing) {
    if (video.ended) sound.currentTime = 0;
    video.play().catch(() => {
      if (video?.paused && playing) togglePlay();
    });
  } else video.pause();
  $('.pause').innerHTML = svg(playing ? 'pause' : 'play');
  $('.pause').setAttribute('aria-label', playing ? 'Pause' : 'Play');
  audioState();
}
