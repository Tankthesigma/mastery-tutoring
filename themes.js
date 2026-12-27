// Shared by the live site and local comparison views. Each color set lists
// the paper edge, glow, ink, accent and pencil underline in that order.
const palettes = new Map([
  ['blush', ['Blush', '#ffb9d6', '#fff6fa', '#401532', '#c21463', '#ff925c']],
  ['cobalt', ['Cobalt', '#b8e2ff', '#ffffff', '#0b2045', '#1549ed', '#ffbe15']],
  ['tide', ['Tidal Blue', '#8ed6e2', '#effbff', '#082d45', '#0753c2', '#21bfaa']],
  ['breeze', ['Ocean Breeze', '#9fe6d6', '#f5fffa', '#0b3336', '#007364', '#ffa14c']],
  ['violet', ['Violet', '#cebfff', '#fdfaff', '#241943', '#6425d6', '#ff75a0']],
  ['peach', ['Peach', '#ffc395', '#fffaf1', '#40231e', '#b63b10', '#ffb412']],
  ['cherry', ['Cherry', '#ffdcbe', '#fff9eb', '#301c26', '#be1535', '#ffac0c']],
  ['midnight', ['Midnight', '#080e24', '#203457', '#f4f8ff', '#80dfff', '#ffbf31', 'dark']],
  ['volt', ['Volt', '#101215', '#272c30', '#fcfcf4', '#c1fc45', '#b49cff', 'dark']]
]);

const logoLetters = 'ABCDEF';
const signaturePalette = id => {
  const [name, accent, ink, edge, glow] = signatures.get(id);
  const dark = !['stride','merit'].includes(id);
  return [name, edge, glow, ink, accent, dark ? ink : '#ff905b', dark ? 'dark' : 'light'];
};
function wordmark(key) {
  const [, symbol, lettering, width] = brands.get(key);
  return `<svg class="wordmark" data-id="${key}" viewBox="0 0 ${width} 100" role="img" aria-label="Mastery Tutoring">${symbol}${lettering}</svg>`;
}

function setColors(element, key, id = 'stride') {
  const colors = key === 'signature' ? signaturePalette(id) : palettes.get(key);
  const [, edge, glow, ink, accent, pencil, mode] = colors;
  element.dataset.palette = key;
  element.dataset.mode = mode || 'light';
  for (const [name, value] of Object.entries({edge, glow, ink, accent, pencil})) {
    element.style.setProperty('--' + name, value);
  }
}

const initialLook = new URLSearchParams(location.search);
if (initialLook.has('brand') && document.querySelector('meta[name="theme-color"]')) {
  const key = initialLook.get('palette');
  const logo = initialLook.get('brand');
  setColors(document.documentElement, palettes.has(key) || key === 'signature' ? key : 'midnight', brands.has(logo) ? logo : 'stride');
}
