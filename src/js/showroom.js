if (page === 'index') {
  const ticker = [
    'Sherwanis',
    'Lehengas',
    'Linen trousers',
    'Sarees',
    'Tailored suits',
    'Anarkalis',
    'Kurta sets',
    'Blazers',
  ];
  $('.ticker div').innerHTML = ticker
    .concat(ticker)
    .map((s) => `<span>${s}</span>`)
    .join('');
}

const journey = $('.journey'),
  home = $('.hero'),
  portrait = $('.portrait'),
  chapter = $('.chapter');
const clamp = (n) => Math.max(0, Math.min(1, n));
let lastChapter = -1,
  manualScene = 0;
function loadPortrait() {
  if (portrait.firstChild) return;
  portrait.innerHTML =
    '<source media="(max-width:700px)" srcset="assets/images/showroom/hero-mobile.webp"><img src="assets/images/showroom/hero.webp" alt="A tailored navy suit and teal Anarkali dress">';
  portrait.querySelector('img').onload = scrollEffects;
}
function changeScene() {
  const range = journey.offsetHeight - $('.pinned').offsetHeight;
  loadPortrait();
  if (range < 1) {
    manualScene = 1 - manualScene;
    showroom(manualScene);
  } else window.scrollTo({ top: scrollY > range / 2 ? 0 : range, behavior: 'smooth' });
}
function showroom(t) {
  if (t > 0.01) loadPortrait();
  const depth = clamp(t / 0.82);
  const blend = clamp((t - 0.52) / 0.21);
  const fade = motion.matches ? 1 : 1 - clamp((t - 0.04) * 6) + clamp((t - 0.84) * 6.3);
  const readable = fade > 0.15;
  const copy = $('.hero-copy');
  copy.style.opacity = fade;
  copy.inert = !readable;
  copy.style.transform = `translate3d(0,${(1 - fade) * -46}px,0)`;
  $('.room').style.transform = `perspective(900px) translateZ(${depth * 530}px)`;
  portrait.style.transform = `perspective(900px) translateZ(${(1 - t) * -140}px)`;
  portrait.style.opacity = blend;
  $('.room').style.opacity = portrait.querySelector('img')?.naturalWidth ? 1 - clamp((t - 0.7) * 13) : 1;
  const phase = t < 0.2 ? 0 : t < 0.44 ? 1 : t < 0.63 ? 2 : t < 0.85 ? 3 : 4;
  if (lastChapter !== phase) {
    lastChapter = phase;
    home.classList.toggle('tour', phase >= 3);
    $('#sceneNumber').textContent = phase >= 3 ? '02' : '01';
    chapter.innerHTML = [
      '',
      'A suit for<br>the reception.',
      'A lehenga for<br>the sangeet.',
      'And something for<br>the days after.',
      '',
    ][phase];
    chapter.classList.toggle('reverse', phase === 1);
    if (phase > 0 && phase < 4 && !motion.matches)
      chapter.animate(
        [
          { opacity: 0, translate: '0 20px' },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 380, easing: 'ease-out' },
      );
  }
}
let ticking = false;
function scrollEffects() {
  ticking = false;
  $('header').classList.toggle('scrolled', scrollY > 55);
  if (!journey) return;
  const range = journey.offsetHeight - $('.pinned').offsetHeight;
  if (scrollY < journey.offsetHeight) showroom(range > 0 ? clamp(scrollY / range) : manualScene);
}
addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(scrollEffects);
    }
  },
  { passive: true },
);
scrollEffects();
