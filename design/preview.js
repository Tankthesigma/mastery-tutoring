function applyLook(brand, palette) {
  if (!brands.has(brand) || (!palettes.has(palette) && palette !== 'signature')) return;
  const name = 'Mastery Tutoring';
  const [, paths] = brands.get(brand);
  const [, edge] = palette === 'signature' ? signaturePalette(brand) : palettes.get(palette);
  setColors(document.documentElement, palette, brand);
  document.title = name + ' — One-on-one tutoring for grades K–12';
  document.querySelector('meta[name="theme-color"]').content = edge;
  const colors = getComputedStyle(document.documentElement);
  const symbol = paths.replaceAll('var(--accent)', colors.getPropertyValue('--accent').trim());
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="${colors.getPropertyValue('--accent')}">${symbol}</svg>`;
  document.querySelector('link[rel="icon"]').href = 'data:image/svg+xml,' + encodeURIComponent(svg);
  document.querySelectorAll('.brand').forEach(link => {
    link.setAttribute('aria-label', name + ' home');
    link.innerHTML = wordmark(brand);
  });
}

if (initialLook.has('brand')) applyLook(brands.has(initialLook.get('brand')) ? initialLook.get('brand') : 'stride',
  document.documentElement.dataset.palette);

// Keep the form state and scroll position intact during live comparisons.
if (window.parent !== window && initialLook.has('preview')) {
  const origin = location.protocol === 'file:' ? '*' : location.origin;
  let syncedY = null;
  window.addEventListener('message', event => {
    if (event.source !== parent || (origin !== '*' && event.origin !== location.origin)) return;
    const msg = event.data;
    if (msg?.type === 'look') applyLook(msg.brand, msg.palette);
    if (msg?.type === 'position' && Number.isFinite(msg.y)) {
      window.scrollTo({ top:msg.y, behavior:'instant' });
      syncedY = scrollY;
    }
  });
  window.addEventListener('scroll', () => {
    if (scrollY !== syncedY) parent.postMessage({type:'position', y:scrollY}, origin);
    syncedY = null;
  }, {passive:true});
  parent.postMessage({type:'ready'}, origin);
}


// Logo trials are isolated to the local design preview.
const angular = edges.find(item => item.id === initialLook.get('mark'));
const trial = angular || marks.find(item => item.id === initialLook.get('mark'));
if (trial) {
  const palette = document.documentElement.dataset.palette;
  const tone = initialLook.get('tone');
  const color = angular ? (Object.hasOwn(tones,tone) ? tone : trial.color) :
    ['cobalt','blush'].includes(palette) ? palette : 'midnight';
  const file = kind => 'design/' + (angular ? 'edge' : 'rise') + '/' + trial.folder + '/' + kind + '-' + color + '.svg';
  document.querySelector('link[rel="icon"]').href = file('mark');
  document.querySelectorAll('.brand').forEach(link => {
    const img = new Image();
    img.src = file('horizontal');
    img.alt = 'Mastery Tutoring';
    link.replaceChildren(img);
  });
}
