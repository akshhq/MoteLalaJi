if (page === 'product') {
  const product = byId[document.body.dataset.product];
  const group = products.filter((p) => categoryPath(p) === categoryPath(product) && p.id !== product.id);
  group.sort((a, b) => Number(b.style === product.style) - Number(a.style === product.style));
  $('#related').innerHTML = gallery(group.slice(0, 4));
  $('#photoHeart').innerHTML = save(product);
  $('#heartControl').innerHTML = save(product)
    .replace('round save', 'save save-wide')
    .replace('</button>', '<span></span></button>');
  const message = `Hello ${shop.name}, could you tell me the price and availability of ${product.name} (${product.style}, ref. ${product.id.toUpperCase()})?`;
  const enquiry = message + (location.protocol.startsWith('http') ? '\n' + location.href.split('#')[0] : '');
  $('#enquiries').innerHTML = `<a class="pill" href="tel:+${shop.phone}">${svg('phone')} Call ${phone}</a>
    ${external(instagram, svg('instagram') + ' @' + shop.instagram, 'pill white')}
    <div class="contact">${external(wa(enquiry), 'Ask on WhatsApp ↗', 'link')}<button class="link" data-do="copy">Copy enquiry for Instagram</button></div>`;
  $('[data-do=copy]').onclick = async () => {
    try {
      await navigator.clipboard.writeText(enquiry);
      notify('Enquiry copied. Paste it in your Instagram message.');
    } catch {
      openPanel('drawer', 'Copy enquiry', `<h2>Copy enquiry</h2><textarea readonly></textarea>${socialLink}`);
      $('textarea').value = enquiry;
      $('textarea').select();
    }
  };
  const image = $('#productImage');
  // Only animate a recent catalogue selection. Direct links and reloads stay still.
  try {
    const origin = JSON.parse(sessionStorage.getItem('mlj-selection'));
    sessionStorage.removeItem('mlj-selection');
    if (!motion.matches && origin?.url === location.href && Date.now() - origin.time < 3000) {
      const flyIn = () => {
        const rect = image.getBoundingClientRect();
        const x = origin.x - rect.left - rect.width / 2;
        const y = origin.y - rect.top - rect.height / 2;
        const scale = Math.min(1, origin.h / rect.height);
        image.animate(
          [
            {
              transform: `perspective(850px) translate3d(${x}px,${y}px,0) rotateY(-18deg) scale(${scale})`,
              opacity: 0.45,
            },
            {
              transform: 'perspective(850px) translateY(-10px) rotateY(4deg) scale(1.02)',
              opacity: 1,
              offset: 0.78,
            },
            { transform: 'none' },
          ],
          { duration: 560, easing: 'cubic-bezier(.22,.72,.22,1)' },
        );
      };
      if (image.complete) flyIn();
      else image.addEventListener('load', flyIn, { once: true });
    }
  } catch {
    /* Storage can be disabled. The image remains visible. */
  }
  function showView(button) {
    image.src = button.dataset.image;
    image.alt = product.name + ' — ' + button.textContent;
    $$('.viewChoice').forEach((b) => b.setAttribute('aria-pressed', b === button));
    if (!motion.matches)
      image.animate(
        [
          { transform: 'perspective(700px) rotateY(74deg)', opacity: 0.45 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 480, easing: 'ease-out' },
      );
  }
  $$('.viewChoice').forEach((b) => (b.onclick = () => showView(b)));
  const views = $$('.viewChoice');
  let down;
  image.ontouchstart = (e) => {
    down = e.touches[0].clientX;
  };
  image.ontouchend = (e) => {
    const dx = e.changedTouches[0].clientX - down;
    if (Math.abs(dx) > 48 && views.length > 1)
      views[wrap(views.indexOf($('.viewChoice[aria-pressed=true]')) - Math.sign(dx), views.length)].click();
  };
}
