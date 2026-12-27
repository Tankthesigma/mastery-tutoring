const $ = selector => document.querySelector(selector);
const panes = [...document.querySelectorAll('.pane')];
const frames = panes.map(pane => pane.querySelector('iframe'));
const origin = location.protocol === 'file:' ? '*' : location.origin;
const colors = ['palette','with'].map((param, i) => {
  const key = initialLook.get(param);
  return palettes.has(key) || key === 'signature' ? key : ['midnight','blush'][i];
});
let brand = brands.has(initialLook.get('brand')) ? initialLook.get('brand') : 'stride';
let paired = initialLook.has('with');
let lastScroll = 0;

function send(i, data) {
  frames[i].contentWindow.postMessage(data, origin);
}
function paint(i) {
  send(i, {type:'look', brand, palette:colors[i]});
}
function render() {
  document.body.classList.toggle('paired', paired);
  const url = new URL(location.href);
  url.searchParams.set('brand', brand);
  url.searchParams.set('palette', colors[0]);
  if (paired) url.searchParams.set('with', colors[1]);
  else url.searchParams.delete('with');
  // Local files don't support replacing the search portion of their URL.
  if (origin !== '*') history.replaceState(null, '', url);
  const letter = logoLetters[[...brands.keys()].indexOf(brand)];
  const signature = colors[0] === 'signature';
  $('#current').textContent = letter + (signature ? ' · ' + signatures.get(brand)[0] : ([...palettes.keys()].indexOf(colors[0]) + 1) + ' · ' + palettes.get(colors[0])[0]);
  $('#original').setAttribute('aria-pressed', signature);
  $('#brand').value = brand;
  for (const b of $('#swatches').children) b.setAttribute('aria-pressed',b.value === colors[0]);
  for (const b of $('#names').children) {
    b.setAttribute('aria-pressed',b.value === brand);
    setColors(b, colors[0], b.value);
  }
  panes.forEach((pane,i) => {
    const path = '../index.html?brand=' + brand + '&palette=' + colors[i];
    const bar = pane.querySelector('.settings');
    setColors(bar, colors[i], brand);
    bar.querySelector('select').value = colors[i];
    bar.querySelector('a').href = path;
    if (!i) $('#open').href = path;
    if (!i || paired) {
      if (!frames[i].hasAttribute('src')) frames[i].src = path + '&preview';
      else paint(i);
    }
  });
  resize();
}

function choose(i, color) {
  if (colors[1-i] === color) colors[1-i] = colors[i];
  colors[i] = color;
  render();
}
$('#original').onclick = () => choose(0, 'signature');
for (const pane of panes) pane.querySelector('select').add(new Option('Original','signature'));
for (const [key,[name]] of palettes) {
  const b = document.createElement('button');
  b.innerHTML = '<span class="sample"></span>' + name;
  b.title = name;
  b.value = key;
  b.setAttribute('aria-label',name);
  setColors(b.firstChild, key);
  b.onclick = () => choose(0,key);
  $('#swatches').append(b);
  for (const pane of panes) pane.querySelector('select').add(new Option(name,key));
}
for (const [key,[name]] of brands) {
  const b = document.createElement('button');
  b.value = key;
  b.setAttribute('aria-label', name + ' logo');
  b.title = name;
  b.innerHTML = '<span aria-hidden="true">' + logoLetters[$('#names').childElementCount] +
    '</span><span class="lockup">' + wordmark(key) + '</span>';
  b.onclick = () => { brand=key; render(); };
  $('#names').append(b);
  $('#brand').add(new Option(name,key));
}
$('#brand').onchange = e => { brand=e.target.value; render(); };
panes.forEach((pane,i) => pane.querySelector('select').onchange = e => choose(i,e.target.value));
$('#split').onclick = () => {
  paired=true;
  render();
  $('#back').focus();
  if ($('#sync').checked) send(1,{type:'position', y:lastScroll});
};
$('#back').onclick = () => { paired=false;render();$('#split').focus(); };
$('#sync').onchange = () => {
  if ($('#sync').checked) send(1,{type:'position',y:lastScroll});
};

function resize() {
  // Scale both viewports equally so they show the same desktop layout.
  for (const frame of frames) {
    const {clientWidth:w,clientHeight:h} = frame.parentElement;
    if (!paired || !w) { frame.removeAttribute('style'); continue; }
    const scale = Math.min(1,w/1080);
    frame.style.width = w/scale + 'px';
    frame.style.height = h/scale + 'px';
    frame.style.transform = 'scale(' + scale + ')';
  }
}
window.addEventListener('resize', resize);
window.addEventListener('message',event => {
  const i = frames.findIndex(frame => frame.contentWindow === event.source);
  if (i < 0 || (origin !== '*' && event.origin !== location.origin) || (!paired && i)) return;
  if (event.data?.type === 'ready') {
    paint(i);
    if (i && $('#sync').checked) send(i,{type:'position',y:lastScroll});
  }
  if (event.data?.type === 'position' && Number.isFinite(event.data.y)) {
    if (i === 0 || $('#sync').checked) lastScroll = event.data.y;
    if (paired && $('#sync').checked) send(1-i,event.data);
  }
});
render();
