/* The dirty car you can wipe clean. Used on the booking form and on monthly.html. */
window.dirtyCar = (cv, {src, writing, change = () => {}, suds = () => {}, shine = () => {}}) => {
  const W = cv.width = 1296, H = cv.height = 418, g = cv.getContext('2d'), CELL = 18, cols = 72, rows = 24;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* which squares of the picture have car in them */
  const MAP = '000000000000000000 000000000000000000 000000000ff8000000 00000003fffff00000 0000001fffffff0000 000001ffffffffe000 00000ffffffffffc00 0001ffffffffffffe0 0007fffffffffffff8 003ffffffffffffff8 00fffffffffffffff8 07fffffffffffffffc 0ffffffffffffffffc 1ffffffffffffffffc 0ffffffffffffffffc 0ffffffffffffffffc 3ffffffffffffffff8 0ffffffffffffffff8 00fffffffffffffff0 000007fe0000001ff0 000003fc00000003e0 000001f00000000000 000000000000000000 000000000000000000'.split(' ').map(r => [...r].map(h => parseInt(h, 16).toString(2).padStart(4, '0')).join('')).join('');
  const all = [...MAP].filter(c => c === '1').length;
  let cells = [], left = all, done = false, ready = false, last = null, busy = false, run = 0, washed = 0;
  const img = new Image();
  const pct = () => done ? 100 : Math.min(99, Math.round((1 - left / all) * 100));
  function dirty(){
    run++; busy = false; done = false; last = null; left = all; washed = 0; cells = [...MAP].map(c => c === '1');
    g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); g.drawImage(img, 0, 0, W, H);
    g.globalCompositeOperation = 'destination-out';
    if (writing) write();
    ready = true; change(0, false);
  }
  /* WASH ME, finger written on the door */
  function write(){
    g.lineWidth = 9; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = 'rgba(0,0,0,.92)';
    const L = {W:[[0,0,.22,1,.5,.35,.78,1,1,0]], A:[[0,1,.5,0,1,1],[.2,.65,.8,.65]], S:[[.95,.12,.5,0,.1,.2,.2,.45,.8,.58,.9,.85,.5,1,.05,.88]], H:[[0,0,0,1],[1,0,1,1],[0,.5,1,.48]], M:[[0,1,.1,0,.5,.6,.9,0,1,1]], E:[[1,0,0,0,0,1,1,1],[0,.5,.8,.48]]};
    let x = 0; g.save(); g.translate(W * .487, H * .4); g.rotate(-.035);
    for (const c of 'WASH ME') {
      if (c === ' ') { x += 20; continue; }
      for (const s of L[c]) { g.beginPath(); for (let i = 0; i < s.length; i += 2) g[i ? 'lineTo' : 'moveTo'](x + s[i] * 32, s[i + 1] * H * .2); g.stroke(); }
      x += 47;
    }
    g.restore();
  }
  function spot(cx, cy, R){
    const f = g.createRadialGradient(cx, cy, R * .55, cx, cy, R); f.addColorStop(0, '#000'); f.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = f; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
    const r = Math.ceil(R / CELL), ci = Math.floor(cx / CELL), ri = Math.floor(cy / CELL);
    for (let i = Math.max(0, ri - r); i <= Math.min(rows - 1, ri + r); i++) for (let j = Math.max(0, ci - r); j <= Math.min(cols - 1, ci + r); j++)
      if (cells[i * cols + j] && Math.hypot((j + .5) * CELL - cx, (i + .5) * CELL - cy) < R * .85) { cells[i * cols + j] = false; left--; }
  }
  function wipe(x, y, R){
    if (done || !ready) return;
    const a = last || [x, y], n = Math.max(1, Math.ceil(Math.hypot(x - a[0], y - a[1]) / (R / 4)));
    for (let k = 1; k <= n; k++) spot(a[0] + (x - a[0]) * k / n, a[1] + (y - a[1]) * k / n, R);
    last = [x, y];
    if (left / all < .12) finish(); else change(pct(), false);
  }
  function finish(){
    if (done) return;
    done = true; last = null; busy = false; const me = ++run; let k = 0;
    const fade = () => { if (me !== run) return; g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(0, 0, W, H); if (++k < 26) requestAnimationFrame(fade); else g.clearRect(0, 0, W, H); };
    calm ? g.clearRect(0, 0, W, H) : fade();
    change(100, true); if (!calm) shine();
  }
  /* scrub from one side to the other by itself: from and to go 0 to 1 */
  function scrub(from, to, ms, then){
    if (done || !ready) return;
    if (calm) { if (to >= 1) return finish(); for (let x = from * W; x <= to * W; x += 30) for (let y = 0; y <= H; y += 30) spot(x, y, 58); change(pct(), false); return; }
    const me = ++run, t0 = performance.now(); busy = true; last = null;
    const go = t => {
      if (me !== run) return;
      const k = Math.min(1, Math.max(0, (t - t0) / ms)), x = (from + (to - from) * k) * W, y = H * (.5 + .46 * Math.sin(k * Math.PI * 17 * Math.max(.3, to - from)));
      wipe(x, y, 58);
      const b = cv.getBoundingClientRect(); if (!done && Math.random() < .5) suds(b.left + x / W * b.width, b.top + y / H * b.height);
      if (done) return;
      if (k < 1) requestAnimationFrame(go); else { busy = false; last = null; if (to >= 1) finish(); }
    };
    requestAnimationFrame(go);
  }
  const move = e => {
    if (busy || done || (e.pointerType !== 'mouse' && e.type === 'pointermove' && !e.buttons)) return;
    const b = cv.getBoundingClientRect(), was = left;
    wipe((e.clientX - b.left) / b.width * W, (e.clientY - b.top) / b.height * H, Math.max(58, 17 / b.width * W));
    if (left < was && Math.random() < .5) suds(e.clientX, e.clientY);
  };
  cv.addEventListener('pointerdown', e => { last = null; move(e); });
  cv.addEventListener('pointermove', move);
  for (const n of ['pointerup', 'pointerleave', 'pointercancel']) cv.addEventListener(n, () => { if (!busy) last = null; });
  img.onload = dirty; img.src = src;
  return {
    get done(){ return done; }, dirty,
    wash: () => scrub(0, 1, 2600),
    /* wash up to this much of the car (booking form progress) */
    upTo: k => { if (k > washed) { const a = washed; washed = k; scrub(a, k, 900); } }
  };
};
