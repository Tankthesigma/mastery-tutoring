(() => {
  const versions = ['folio', 'varsity', 'orbit'];
  const root = document.documentElement;
  const readLook = () => {
    const look = new URLSearchParams(location.search).get('look');
    return versions.includes(look) ? look : 'orbit';
  };
  // Page background, accent ink, text, and the lighter lesson paper.
  const colors = {
    Ice:   ['#091425','#a3d6ff','#f5f8fd','#edf4fa'],
    Ink:   ['#161618','#fcfbf8','#e3e1db','#f2f1ed'],
    Pine:  ['#062e29','#aef8ce','#f4faf4','#e7f2eb'],
    Wine:  ['#390f20','#ffadc1','#fff5e9','#fbf0ed'],
    Flame: ['#211a19','#ff875f','#fff7eb','#f9efe7'],
    Royal: ['#152ba7','#c7d7ff','#ffffff','#edf0ff'],
    Paper: ['#f8f4e9','#193da5','#141a2a','#e7ecfa','light'],
    Blush: ['#ffe0e8','#9e1848','#390c22','#fff1f3','light']
  };
  const readColor = () => {
    const requested = new URLSearchParams(location.search).get('color');
    return Object.keys(colors).find(name=>name.toLowerCase()===requested) || 'Paper';
  };
  function applyColor(name) {
    const [edge,accent,ink,paper,mode='dark']=colors[name];
    root.dataset.color=name;
    root.dataset.mode=mode;
    const tokens={edge,accent,ink,pencil:accent,'page-paper':paper,glow:'color-mix(in srgb, '+edge+' 89%, '+ink+')'};
    for (const [key,value] of Object.entries(tokens)) root.style.setProperty('--'+key,value);
    document.querySelector('meta[name="theme-color"]').content=edge;
  }
  const params = new URLSearchParams(location.search);
  root.toggleAttribute('data-compare', params.has('compare') && !params.has('brand'));
  root.dataset.look = readLook();
  applyColor(readColor());
  document.addEventListener('DOMContentLoaded', setup);

  function setup() {
    const all = selector => [...document.querySelectorAll(selector)];
    const one = selector => document.querySelector(selector);
    const versionsBar = all('[data-version]');
    const replay = one('.replay');
    const hero = one('.hero');
    const headline = one('#headline');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const ease = 'cubic-bezier(.2,.78,.18,1)';
    const drawings = makeDrawings(one('.ring'), one('.wave'), hero, reduced);
    const transitions = new Set();
    const swatches = Object.entries(colors).map(([name,[edge,accent]])=>{
      const btn=document.createElement('button');
      btn.type='button';
      btn.dataset.swatch=name;
      btn.title=name;
      btn.setAttribute('aria-label',name+' palette');
      btn.style.setProperty('--swatch-base',edge);
      btn.style.setProperty('--swatch-ink',accent);
      btn.onclick=()=>selectColor(name);
      one('.colors').append(btn);
      return btn;
    });
    function updateAddress() {
      const url=new URL(location.href);
      url.searchParams.set('look',root.dataset.look);
      url.searchParams.set('color',root.dataset.color.toLowerCase());
      if(url.href===location.href) return;
      try {history.pushState(null,'',url)} catch { /* A browser may restrict local file URLs. */ }
    }
    function selectColor(name, fromHistory=false) {
      // All foreground and background colors should change in the same frame.
      root.classList.add('changing-palette');
      applyColor(name);
      requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove('changing-palette')));
      one('#color-name').textContent=name;
      swatches.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.swatch===name)));
      const [edge,accent]=colors[name];
      const mark='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="'+edge+'"/><g color="'+accent+'" fill="currentColor">'+one('.seal g').innerHTML+'</g></svg>';
      one('link[rel=icon]').href='data:image/svg+xml,'+encodeURIComponent(mark);
      drawings.tint(accent,colors[name][2]);
      if(!fromHistory)updateAddress();
    }
    const scoreValues = all('.scores dd').map(dd => {
      const value = document.createElement('span');
      value.textContent = dd.textContent;
      dd.replaceChildren(value);
      return value;
    });

    function move(el, frames, duration, delay=0, easing=ease) {
      if (reduced.matches) return;
      const motion = el.animate(frames, {duration, delay, easing, fill:'backwards'});
      transitions.add(motion);
      motion.onfinish = motion.oncancel = () => transitions.delete(motion);
    }
    function stop() {
      for (const anim of transitions) anim.cancel();
      transitions.clear();
    }
    function setTitle(look) {
      const words = chinese ? ['卡在哪一步？','咱们一起看。'] : look === 'varsity' ? ['Learn from','top scorers.'] : ['Make school','make sense.'];
      headline.setAttribute('aria-label', words.join(chinese?'':' '));
      headline.replaceChildren();
      words.forEach((word, i) => {
        const line = document.createElement('span');
        line.className = 'line';
        line.setAttribute('aria-hidden','true');
        const phrase = i ? document.createElement('em') : line;
        if (i) line.append(phrase);
        const chunks = look === 'orbit' ? [...word] : [word];
        chunks.forEach(chunk => {
          const span = document.createElement('span');
          span.textContent = chunk;
          phrase.append(span);
        });
        headline.append(line);
      });
    }
    function enter() {
      stop();
      if (reduced.matches) return;
      const look = root.dataset.look;
      if (look === 'folio') {
        all('#headline .line').forEach((line,i) => move(line, [
          {opacity:0,transform:'translateY(30%) rotate(3deg)'}, {opacity:1,transform:'none'}
        ],700,80*i));
        all('[data-print]').forEach(print => {
          const i = Number(print.dataset.print);
          move(print,[{opacity:0, translate:'18% 15%', rotate:'-20deg',scale:'.88'},
            {opacity:1,translate:'0 0',rotate:'0deg',scale:'1'}],740,65*(2-i));
        });
        move(one('.seal'),[{scale:1.9,opacity:0,transform:'rotate(30deg)'},{scale:1,opacity:1,transform:'rotate(0deg)'}],360,475);
      } else if (look === 'varsity') {
        all('#headline .line span').forEach((line,i) => move(line,[
          {transform:'translate(-18%,110%)'},{transform:'none'}
        ],510,i*95));
        move(one('.stadium'),[{clipPath:'polygon(100% 0,100% 0,100% 100%,78% 100%)'},
          {clipPath:'polygon(0 0,100% 0,100% 100%,0 100%)'}],710);
      } else {
        all('#headline .line span').forEach((letter,i) => move(letter,[
          {transform:'translateY(48%) rotate(13deg)',opacity:0},
          {transform:'translateY(-5%) rotate(-2deg)',opacity:1,offset:.72},
          {transform:'none',opacity:1}
        ],530,i*19));
        drawings.spin();
      }
      [one('.pitch'),one('.hero-copy .actions')].forEach((el,i)=>move(el,
        [{translate:'0 16px',opacity:0},{translate:'0 0',opacity:1}],460,215+i*75));
      scoreValues.forEach((value,i)=>move(value,[{translate:'0 100%'},{translate:'0 0'}],490,300+i*60));
    }

    function show(look, fromHistory=false) {
      // Preserve the first visible section when comparing further down the page.
      const top = one('.compare').offsetHeight;
      const anchor = all('main > section, footer').find(el => el.getBoundingClientRect().bottom > top);
      const oldY = anchor?.getBoundingClientRect().top;
      root.dataset.look = look;
      versionsBar.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.version === look)));
      setTitle(look);
      if (!fromHistory) updateAddress();
      drawings.setActive(look === 'orbit');
      if (anchor && anchor !== hero) {
        window.scrollBy({top:anchor.getBoundingClientRect().top-oldY,behavior:'instant'});
      }
      window.dispatchEvent(new Event('resize'));
      enter();
    }
    function playAgain() {
      if (scrollY > 2) window.scrollTo({top:0,behavior:'instant'});
      enter();
    }
    versionsBar.forEach(button => {
      button.onclick = () => {
        button.focus({preventScroll:true});
        if (button.dataset.version === root.dataset.look) playAgain();
        else show(button.dataset.version);
      };
      button.onkeydown = e => {
        if (!['ArrowRight','ArrowLeft'].includes(e.key)) return;
        e.preventDefault();
        const offset = e.key === 'ArrowRight' ? 1 : -1;
        const next = versionsBar[(versionsBar.indexOf(button)+offset+versions.length)%versions.length];
        next.focus({preventScroll:true});
        next.click();
      };
    });
    replay.onclick = playAgain;
    function syncMotion() {
      replay.disabled = reduced.matches;
      replay.title = reduced.matches ? 'Reduced motion is on' : 'Replay entrance';
      if (reduced.matches) stop();
      drawings.setActive(root.dataset.look === 'orbit');
    }
    reduced.addEventListener('change',syncMotion);
    window.addEventListener('popstate',()=>{
      if(readColor()!==root.dataset.color) selectColor(readColor(),true);
      if(readLook() !== root.dataset.look) show(readLook(),true);
    });
    one('.prints').onclick = () => {
      const front = one('[data-print="0"]');
      all('[data-print]').forEach(el => el.dataset.print = (Number(el.dataset.print)+2)%3);
      move(front,[{translate:'0 0',rotate:'-6deg',zIndex:4},{translate:'24% -12%',rotate:'10deg',zIndex:4,offset:.48},
        {translate:'24% -12%',rotate:'10deg',zIndex:1,offset:.5},{translate:'0 0',rotate:'0deg',zIndex:1}],620,0,'ease-in-out');
    };
    if (!params.has('brand') && !params.has('palette')) selectColor(readColor(),true);
    else one('.compare').hidden=true;
    syncMotion();
    show(root.dataset.look,true);
  }

  // Project rings along two parametric paths. A single short animation runs on
  // entry, then the wireframes respond to the cursor without an idle loop.
  function makeDrawings(first, second, hero, reduced) {
    const tau = Math.PI*2;
    const {cos,sin} = Math;
    const canvases = [first, second];
    let wire='#a3d6ff', dot='#f5f8fd';
    let active = false, frame = 0, start = 0;
    let targetX=0, targetY=0, x=0, y=0;

    function draw(canvas, index, progress) {
      const ctx = canvas.getContext('2d');
      if (!ctx || !canvas.width) return;
      const size = canvas.width;

      ctx.setTransform(size/500,0,0,size/500,size/2,size/2);
      ctx.clearRect(-250,-250,500,500);
      const sweep = (1-progress)*1.6;
      ctx.rotate((index ? .57 : -.76) + x*.15 + sweep);
      const tilt = .87 + y*.32 + sweep*.7;
      const points = [];
      const count = index ? 48 : 64;
      for (let i = 0; i < count; i++) {
        const u = i/(count-1);
        const a = u*tau;
        const radius = index ? 64+65*(.5+.5*cos(a+x*.7)) : 70;
        const cx = index ? 53*sin(a+x*.75) : 146*cos(a);
        const cy = index ? (u-.5)*340 : 146*sin(a)*cos(tilt);
        const angle = index ? a*.52 + y*.22 : Math.atan2(sin(a)*cos(tilt),cos(a));
        const ratio = index ? .43 : Math.hypot(cos(a),sin(a)*cos(tilt));
        ctx.beginPath();
        ctx.ellipse(cx,cy,radius*ratio,radius,index?angle+Math.PI/2:angle,0,tau);
        ctx.lineWidth = 1.55;
        ctx.strokeStyle=wire;
        ctx.globalAlpha=index ? .69 : .55+.33*sin(a);
        ctx.stroke();
        if (i === (index ? 15 : 25) || i === (index ? 36 : 52)) {
          points.push([cx+radius*ratio*cos(angle),cy+radius*ratio*sin(angle)]);
        }
      }
      ctx.globalAlpha=1;
      ctx.fillStyle=dot;
      points.forEach(([px,py],i)=>{
        ctx.beginPath();
        ctx.arc(px,py,i?7:11,0,tau);
        ctx.fill();
        if (i && root.dataset.color==='Paper'){
          ctx.fillStyle='#ffce42';
          ctx.beginPath();
          ctx.arc(px,py,4.5,0,tau);
          ctx.fill();
        }
      });
      ctx.resetTransform();
    }
    function render(time) {
      frame=0;
      if (!active) return;
      const t = start ? Math.min(1,Math.max(0,(time-start)/1350)) : 1;
      x+=(targetX-x)*.09;
      y+=(targetY-y)*.09;
      canvases.forEach((canvas,i)=>draw(canvas,i,1-(1-t)**3));
      if (t<1 || Math.abs(x-targetX)+Math.abs(y-targetY)>.002) schedule();
    }
    function schedule(){
      if (active && !frame) frame=requestAnimationFrame(render);
    }
    function resize() {
      if(!active) return;
      for(const canvas of canvases) {
        const width=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2));
        if(canvas.width!==width) canvas.width=canvas.height=width;
      }
      schedule();
    }
    new ResizeObserver(resize).observe(first);
    hero.addEventListener('pointermove',e=>{
      if (!active || reduced.matches || e.pointerType !== 'mouse') return;
      targetX=e.clientX/window.innerWidth*2-1;
      targetY=e.clientY/window.innerHeight*2-1;
      schedule();
    });
    hero.addEventListener('pointerleave',()=>{targetX=targetY=0;schedule()});
    return {
      tint(accent,ink){wire=accent;dot=ink;schedule()},
      setActive(on){
        active=on;
        start=targetX=targetY=x=y=0;
        resize();
      },
      spin(){start=performance.now();schedule()}
    };
  }
})();
