/* Frank: 4 ways to bring people to your interview. Built from the Motion film "Frank Motion minimal"
   (claude.ai/artifact/Pd7ZAVDsztgKDJijkxTbm6). Scenes are the film's own code; every frame is a pure function of t (seconds). */
(() => {

const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const seg = (t, a, b) => clamp01((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const eo = x => 1 - Math.pow(1 - clamp01(x), 3);
const ei = x => Math.pow(clamp01(x), 3);
const eio = x => { x = clamp01(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const eoq = x => 1 - Math.pow(1 - clamp01(x), 4);
const eox = x => 1 - Math.pow(2, -10 * clamp01(x));
const eob = (x, c1 = 1.4) => { x = clamp01(x); const c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
// kit.count: from t0 to t1 counts up to the figure written in the element, then shows the words as written
const FIG = /^(\D*?)(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?(\D*)$/;
function count(el, t, t0, t1, o) {
  o = o || {};
  const c = el.__count || (el.__count = (() => { const m = FIG.exec(el.textContent); return { text: el.textContent, f: m && { pre: m[1], group: m[2].includes(','), places: (m[3] || '').length, post: m[4], v: Number(m[2].replace(/,/g, '') + (m[3] ? '.' + m[3] : '')) } }; })());
  const x = t1 > t0 ? seg(t, t0, t1) : 1;
  let s = c.text;
  if (c.f && x < 1) {
    const v = lerp(o.from != null ? Number(o.from) : c.f.v / 2, c.f.v, (o.ease || eo)(x));
    let [i, d] = Math.abs(v).toFixed(c.f.places).split('.');
    if (c.f.group) i = i.replace(/\B(?=(\d{3})+$)/g, ',');
    s = c.f.pre + i + (d ? '.' + d : '') + c.f.post;
  }
  if (el.textContent !== s) el.textContent = s;
  return s;
}
const ASSETS = { 'keyboard-se.jpg': 'media/keyboard-se.jpg' };

const CSS = ".fk-film { --ground:#FAF9F7; --main:#D1F899; --second:#0A0A0A; --accent:#474739; --card:#FFFFFF; --muted-fg:#8A8A84; --line:#ECEAE5; --wash:#F3F2EE; --lime-strong:#A0D05F; --lime-soft:#F7FDEE; --lime-deep:#2A321E; --lime-edge:#E3F5C8; --ink-soft:#3D3D37; --ink:#1A1714; color:var(--ink-soft); font-family:var(--sans, system-ui, sans-serif); -webkit-font-smoothing:antialiased; letter-spacing:-0.005em }\n.fk-film .ground { position:absolute; inset:0; background:var(--ground); transform-origin:650px 760px; transform:scale(1.15) } /* UI drawn 15% larger, around the centre */\n.fk-film .m-card { position:absolute; box-sizing:border-box; background:var(--card); border-radius:28px; box-shadow:0 0 0 1.5px var(--line), 0 1px 2px rgba(42,50,30,.03), 0 24px 48px -24px rgba(42,50,30,.12) }\n.fk-film .m-mono { font-family:var(--mono, ui-monospace, monospace); letter-spacing:-0.01em }\n.fk-film .m-serif { font-family:var(--serif, Georgia, serif); font-weight:500; letter-spacing:-0.015em; color:var(--second) }\n.fk-film .m-btn { display:inline-flex; align-items:center; justify-content:center; gap:10px; height:60px; padding:0 26px; border-radius:999px; background:var(--ink); color:#FFFFFF; font-size:24px; font-weight:500; white-space:nowrap }\n.fk-film .m-btn.lime { background:var(--main); color:var(--lime-deep) }\n.fk-film .m-pill { display:inline-flex; align-items:center; padding:5px 15px; border-radius:999px; font-size:21px; font-weight:500; background:var(--lime-soft); color:var(--lime-deep); box-shadow:inset 0 0 0 1.5px var(--lime-edge) }\n.fk-film .m-pill.wait { background:var(--wash); color:var(--muted-fg); box-shadow:none }\n.fk-film .m-stack { display:grid }.fk-film .m-stack > * { grid-area:1/1 }\n.fk-film .m-av { width:60px; height:60px; box-sizing:border-box; border-radius:50%; background:var(--wash); display:grid; place-items:center; font-size:21px; font-weight:500; color:var(--accent); flex:none }\n.fk-film .m-row { display:flex; align-items:center; gap:18px; padding:16px 0; border-top:1.5px solid var(--wash) }\n.fk-film .m-who { flex:1; display:flex; flex-direction:column; gap:2px; font-size:25px; font-weight:500; color:var(--second) }.fk-film .m-who small { font-size:21px; font-weight:400; color:var(--muted-fg) }\n.fk-film .m-caps { position:absolute; left:0; right:0; bottom:80px; display:grid; justify-items:center }.fk-film .m-caps > * { grid-area:1/1 }\n.fk-film .m-cap { font-size:26px; color:var(--muted-fg) }\n.fk-film{position:absolute;left:50%;top:50%;width:1300px;height:1592px;overflow:hidden;transform-origin:50% 50%;--sans:\"Geist\",system-ui,sans-serif;--serif:\"Lora\",Georgia,serif;--mono:\"Geist Mono\",ui-monospace,monospace;font-size:16px;line-height:normal;text-align:left;pointer-events:none;user-select:none}\n.fk-film *,.fk-film *::before,.fk-film *::after{transition:none!important;animation:none!important}";
// Frank, minimal: few elements, one quiet movement at a time.
const W = {
  // Frank's glasses, from the page's own mark. w: width in px.
  glasses(cls, w) {
    return '<svg class="' + cls + '" viewBox="12 56 260 168" style="width:' + w + 'px;height:' + Math.round(w * 168 / 260) + 'px;overflow:visible;display:block">' +
      '<g style="fill:none;stroke:var(--second);stroke-linecap:round;stroke-linejoin:round">' +
      '<path d="M71.34,110.2C87.74,109.93 104.34,109.73 121.1,109.61" stroke-width="7"/><path d="M161.41,109.61C178.17,109.73 194.78,109.92 211.18,110.19" stroke-width="7"/>' +
      '<g class="' + cls + '-eyes">' +
      '<path d="M56.91,164.37C56.91,143.04 73.79,125.5 94.99,125.28C116.49,125.14 134.04,142.68 134.04,164.37C134.04,186.06 116.49,203.6 94.99,203.46C73.79,203.24 56.91,185.7 56.91,164.37Z" stroke-width="7"/>' +
      '<path d="M148.84,164.37C148.84,142.68 166.39,125.14 187.89,125.28C209.09,125.5 225.97,143.04 225.97,164.37C225.97,185.7 209.09,203.24 187.89,203.46C166.39,203.6 148.84,186.06 148.84,164.37Z" stroke-width="7"/>' +
      '<path d="M134.04,164.37C138.97,161.72 143.91,161.72 148.84,164.37" stroke-width="7"/></g></g></svg>';
  },
  // a slow blink at each time in blinks
  blink(root, cls, t, blinks) {
    const eyes = root.querySelector('.' + cls + '-eyes');
    let s = 1;
    for (const b of blinks) { const q = Math.min(1, Math.max(0, (t - b) / 0.22)); s = Math.min(s, 1 - 0.85 * Math.sin(q * Math.PI)); }
    eyes.setAttribute('transform', 'translate(0 164.37) scale(1 ' + s.toFixed(3) + ') translate(0 -164.37)');
  },
  // the pointer: a rounded arrow with a white edge
  cursor(cls) {
    return '<svg class="' + cls + '" viewBox="0 0 56 56" style="position:absolute;left:0;top:0;width:52px;height:52px;z-index:9;transform-origin:8px 4px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.16))"><path d="M8 5.4 Q8 3.4 9.7 4.4 L40.6 23 Q42.4 24.2 40.4 25 L27.4 28.6 Q26.3 28.9 25.8 29.9 L19.8 42.2 Q18.8 44 18.2 42.1 Z" style="fill:var(--second);stroke:#FFFFFF;stroke-width:3.2;stroke-linejoin:round"/></svg>';
  },
  // eased from key to key ({t,x,y}); a click dips it; fades in at the first key and out at fadeOut
  moveCursor(kit, el, t, keys, clicks, fadeOut) {
    let x = keys[0].x, y = keys[0].y;
    for (let k = 1; k < keys.length; k++) {
      const a = keys[k - 1], b = keys[k];
      if (t >= a.t) { const p = kit.eio(kit.seg(t, a.t, b.t)); x = a.x + (b.x - a.x) * p; y = a.y + (b.y - a.y) * p; }
    }
    let s = 1;
    for (const c of clicks || []) { const q = kit.seg(t, c - 0.08, c + 0.16); s = Math.min(s, 1 - 0.16 * Math.sin(q * Math.PI)); }
    el.style.transform = 'translate(' + (x - 8).toFixed(1) + 'px,' + (y - 4).toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
    el.style.opacity = kit.seg(t, keys[0].t - 0.3, keys[0].t) * (fadeOut ? 1 - kit.seg(t, fadeOut, fadeOut + 0.35) : 1);
  },
  // a soft press on a control at time c
  press(kit, el, t, c) { el.style.transform = 'scale(' + (1 - 0.04 * Math.sin(Math.PI * kit.seg(t, c - 0.1, c + 0.15))).toFixed(3) + ')'; },
  // fade up into place from its own start time
  rise(kit, el, t, t0, dy) { const p = kit.eo(kit.seg(t, t0, t0 + 0.6)); el.style.opacity = p; el.style.transform = 'translateY(' + ((dy == null ? 16 : dy) * (1 - p)).toFixed(1) + 'px)'; },
  swap(kit, a, b, t, t0) { const p = kit.eio(kit.seg(t, t0, t0 + 0.4)); a.style.opacity = 1 - p; b.style.opacity = p; },
  caps(lines) { return '<div class="m-caps">' + lines.map((s) => '<div class="m-cap">' + s + '</div>').join('') + '</div>'; },
  capsRender(kit, els, t, at) {
    els.forEach((el, i) => {
      const a = at[i], b = at[i + 1];
      const inn = i === 0 ? 1 : kit.eo(kit.seg(t, a, a + 0.5)), out = b == null ? 0 : kit.ei(kit.seg(t, b - 0.35, b));
      el.style.opacity = inn * (1 - out);
    });
  },
};

const FILM = {};
  FILM["link"] = (kit) => {
const { seg, eo, ei, eio, lerp } = kit;
kit.scene('link', {
  init(kit) {
    const icon = '<svg viewBox="0 0 24 24" style="width:26px;height:26px;flex:none"><path d="M10 14 a4 4 0 0 0 5.6 0 l3-3 a4 4 0 0 0 -5.6 -5.6 l-1 1 M14 10 a4 4 0 0 0 -5.6 0 l-3 3 a4 4 0 0 0 5.6 5.6 l1 -1" style="fill:none;stroke:var(--lime-deep);stroke-width:2;stroke-linecap:round"/></svg>';
    const tick = '<svg viewBox="0 0 24 24" style="width:22px;height:22px;flex:none"><path d="M5.5 12.5 L10 16.5 L18.5 8" style="fill:none;stroke:var(--lime-deep);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"/></svg>';
    const row = (ini, name, role, mins) => '<div class="m-row link-row"><span class="m-av">' + ini + '</span><div class="m-who"><span>' + name + '</span><small>' + role + '</small></div><span style="font-size:21px;color:var(--muted-fg);margin-right:14px">' + mins + '</span><span class="m-pill">Done</span></div>';
    kit.stage.append(kit.h('<div class="ground">' +
      // screen 1: copy the link
      '<div class="m-card link-a" style="left:210px;top:700px;width:880px;height:112px;display:flex;align-items:center;gap:18px;padding:0 26px 0 30px">' +
        '<span style="width:56px;height:56px;border-radius:16px;background:var(--lime-soft);display:grid;place-items:center;flex:none">' + icon + '</span>' +
        '<span class="m-mono" style="flex:1;font-size:28px;color:var(--second)">app.hifrank.ai/study/qz4p</span>' +
        '<span class="m-stack link-btn" style="justify-items:end;display:inline-grid"><span class="m-btn link-copy">Copy link</span><span class="m-btn lime link-copied">' + tick + 'Copied</span></span>' +
      '</div>' +
      // screen 2: paste it into an email and send
      '<div class="m-card link-mail" style="left:250px;top:530px;width:800px;padding:36px 40px 38px;transform-origin:50% 50%">' +
        '<div style="font-size:28px;font-weight:500;color:var(--second)">New message</div>' +
        '<div style="margin-top:20px;display:flex;align-items:center;gap:18px;height:64px;border-top:1.5px solid var(--wash);font-size:23px"><span style="width:90px;color:var(--muted-fg)">To</span><span class="m-pill" style="font-size:21px">Customers · 248</span></div>' +
        '<div style="display:flex;align-items:center;gap:18px;height:64px;border-top:1.5px solid var(--wash);font-size:23px"><span style="width:90px;color:var(--muted-fg)">Subject</span><span style="color:var(--second)">Got 10 minutes to chat?</span></div>' +
        '<div style="padding-top:20px;border-top:1.5px solid var(--wash);font-size:23px;line-height:1.5;color:var(--ink-soft)">We’d love to hear how things are going. It takes about 10 minutes:</div>' +
        '<div class="m-stack" style="margin-top:14px;justify-items:start;align-items:center;height:52px"><i class="link-caret" style="width:2.5px;height:34px;border-radius:2px;background:var(--second);display:block"></i><span class="link-paste" style="display:inline-flex;align-items:center;gap:10px;padding:8px 18px 8px 12px;border-radius:999px;background:var(--lime-soft);box-shadow:inset 0 0 0 1.5px var(--lime-edge);font-size:21px">' + icon + '<span class="m-mono">hifrank.ai/study/qz4p</span></span></div>' +
        '<div style="margin-top:28px"><span class="m-stack link-sendb" style="display:inline-grid"><span class="m-btn link-send">Send</span><span class="m-btn lime link-sent">' + tick + 'Sent</span></span></div>' +
      '</div>' +
      // the email folds into a confirmation
      '<div class="m-card link-b" style="left:390px;top:730px;width:520px;height:96px;border-radius:999px;display:flex;align-items:center;justify-content:center;gap:16px">' +
        '<span style="width:48px;height:48px;border-radius:50%;background:var(--main);display:grid;place-items:center">' + tick + '</span><span style="font-size:26px;color:var(--second)">Sent to <b style="font-weight:500">248 customers</b></span>' +
      '</div>' +
      // screen 3: interviews come in
      '<div class="m-card link-c" style="left:210px;top:540px;width:880px;padding:36px 44px 20px">' +
        '<div style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:24px;color:var(--muted-fg)">Interviews</span><span class="m-pill" style="gap:8px"><i class="link-live" style="width:10px;height:10px;border-radius:50%;background:var(--lime-strong);display:block"></i>Live</span></div>' +
        '<div style="margin-top:14px;display:flex;align-items:baseline;gap:14px"><span class="link-n" style="font-size:64px;line-height:1;font-weight:500;letter-spacing:-0.02em;color:var(--second);font-variant-numeric:tabular-nums">127</span><span style="font-size:26px;color:var(--second)">done</span><span style="margin-left:auto;font-size:24px;color:var(--muted-fg)">of 248 invited</span></div>' +
        '<div style="margin-top:20px;margin-bottom:12px;height:6px;border-radius:3px;background:var(--wash)"><div class="link-bar" style="height:6px;border-radius:3px;background:var(--lime-strong);transform-origin:0 50%"></div></div>' +
        row('ML', 'Maya L.', 'Product designer', '8 min') + row('TR', 'Tom R.', 'Founder', '12 min') + row('PS', 'Priya S.', 'Ops lead', '6 min') +
      '</div>' +
      W.cursor('link-cur') +
    '</div>' + W.caps(['Copy the link', 'Paste it into an email and send', 'Interviews come in'])));
    const q = (s) => kit.stage.querySelector(s), all = (s) => [...kit.stage.querySelectorAll(s)];
    Object.assign(this, { a: q('.link-a'), mail: q('.link-mail'), b: q('.link-b'), c: q('.link-c'), copy: q('.link-copy'), copied: q('.link-copied'), btn: q('.link-btn'), caret: q('.link-caret'), paste: q('.link-paste'), sendb: q('.link-sendb'), send: q('.link-send'), sent: q('.link-sent'), n: q('.link-n'), bar: q('.link-bar'), live: q('.link-live'), rows: all('.link-row'), cur: q('.link-cur'), caps: all('.m-cap') });
  },
  render(t) {
    // screen 1: the link is copied
    const aIn = eo(seg(t, -0.4, 0.2)), aOut = eio(seg(t, 1.8, 2.25));
    this.a.style.opacity = aIn * (1 - aOut);
    this.a.style.transform = 'translateY(' + (12 * (1 - aIn) - 30 * aOut).toFixed(1) + 'px)';
    W.press(kit, this.btn, t, 1.15);
    W.swap(kit, this.copy, this.copied, t, 1.2);
    // screen 2: the email; the link is pasted at the caret, then sent
    const mIn = eo(seg(t, 2.05, 2.6)), mOut = eio(seg(t, 4.0, 4.4));
    this.mail.style.opacity = mIn * (1 - mOut);
    this.mail.style.transform = 'translateY(' + (30 * (1 - mIn)).toFixed(1) + 'px) scale(' + (1 - 0.35 * mOut).toFixed(3) + ')';
    this.caret.style.opacity = (t < 3.0 ? (Math.floor(t / 0.5) % 2 ? 0.15 : 1) : 0);
    this.paste.style.opacity = eo(seg(t, 3.0, 3.3));
    W.press(kit, this.sendb, t, 3.75);
    W.swap(kit, this.send, this.sent, t, 3.8);
    // the email folds into the confirmation
    const bIn = eo(seg(t, 4.2, 4.6)), bOut = eio(seg(t, 5.0, 5.4));
    this.b.style.opacity = bIn * (1 - bOut);
    this.b.style.transform = 'scale(' + (0.9 + 0.1 * bIn).toFixed(3) + ') translateY(' + (-30 * bOut).toFixed(1) + 'px)';
    // screen 3: interviews come in
    W.rise(kit, this.c, t, 5.45, 24);
    kit.count(this.n, t, 5.6, 7.0, { from: 64 });
    this.bar.style.transform = 'scaleX(' + lerp(64 / 248, 127 / 248, eio(seg(t, 5.6, 7.0))).toFixed(4) + ')';
    this.rows.forEach((el, i) => W.rise(kit, el, t, 6.0 + i * 0.3, 10));
    this.live.style.opacity = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.4));
    // the pointer that does it
    W.moveCursor(kit, this.cur, t, [{ t: 0.3, x: 1120, y: 1000 }, { t: 1.0, x: 975, y: 760 }, { t: 2.4, x: 900, y: 860 }, { t: 2.9, x: 300, y: 905 }, { t: 3.6, x: 356, y: 930 }, { t: 4.2, x: 520, y: 1120 }], [1.15, 2.95, 3.75], 3.95);
    W.capsRender(kit, this.caps, t, [0, 2.0, 5.1]);
  },
});

  };

  FILM["site"] = (kit) => {
const { seg, eo, ei, eio, lerp } = kit;
const SITE_TICKS = [7, 9, 8, 11, 10, 13, 15, 12, 10, 8, 7, 6, 7, 9, 11, 13, 11, 9, 8, 7, 9, 11, 10, 8];
const SITE_H = 274;
kit.scene('site', {
  init(kit) {
    const dot = '<i style="width:14px;height:14px;border-radius:50%;background:var(--line);display:block"></i>';
    const ticks = SITE_TICKS.map(() => '<i class="site-tick" style="display:block;width:3px;height:10px;border-radius:2px;background:color-mix(in srgb, var(--second) 16%, var(--card))"></i>').join('');
    const mic = '<svg viewBox="0 0 24 24" style="width:20px;height:20px"><rect x="9" y="3" width="6" height="11" rx="3" style="fill:none;stroke:var(--ink);stroke-width:1.8"/><path d="M5.5 11 a6.5 6.5 0 0 0 13 0 M12 17.5 V21" style="fill:none;stroke:var(--ink);stroke-width:1.8;stroke-linecap:round"/></svg>';
    kit.stage.append(kit.h('<div class="ground">' +
      '<div class="m-card" style="left:170px;top:520px;width:960px;height:560px;overflow:hidden;background:var(--wash);border-radius:36px">' +
        '<div style="height:72px;display:flex;align-items:center;gap:12px;padding:0 28px">' + dot + dot + dot + '<span style="flex:1;margin-left:18px;padding:10px 24px;border-radius:999px;background:var(--card);font-size:21px;color:var(--muted-fg)">prelaunch.com/projects/keyboard-se</span></div>' +
        '<div style="position:absolute;left:10px;right:10px;top:72px;bottom:10px;background:var(--card);border-radius:28px;overflow:hidden;font-family:Inter, var(--sans, system-ui, sans-serif);letter-spacing:-0.01em">' +
          // the whole keyboard fits: a landscape tile close to the photo's own shape, then three views
          '<div class="site-photo" style="position:absolute;left:36px;top:36px;width:400px;height:272px;border-radius:20px;background-color:#EEEFF1;background-size:cover;background-position:50% 50%"></div>' +
          '<div style="position:absolute;left:36px;top:324px;display:flex;gap:11px"><i class="site-photo" style="display:block;width:126px;height:118px;border-radius:14px;background-color:#EEEFF1;background-size:cover;background-position:50% 50%;box-shadow:0 0 0 2px var(--ink)"></i><i class="site-photo" style="display:block;width:126px;height:118px;border-radius:14px;background-color:#EEEFF1;background-size:380% auto;background-position:35% 40%"></i><i class="site-photo" style="display:block;width:126px;height:118px;border-radius:14px;background-color:#EEEFF1;background-size:260% auto;background-position:8% 55%"></i></div>' +
          '<div style="position:absolute;left:472px;width:432px;top:36px"><div style="font-size:36px;font-weight:600;letter-spacing:-0.025em;color:#1A202C">Keyboard SE</div><div style="margin-top:8px;font-size:19px;line-height:1.5;color:#4A5568">Enhance gaming, programming, and typing with the Keyboard SE.</div></div>' +
          // Frank opens here, inside the page
          '<div class="site-slot" style="position:absolute;left:472px;width:432px;top:168px;height:0;overflow:hidden">' +
            '<div class="site-card" style="position:absolute;left:1px;right:1px;top:1px;height:' + (SITE_H - 2) + 'px;box-sizing:border-box;border-radius:24px;background:var(--card);box-shadow:inset 0 0 0 1.5px var(--line);display:flex;flex-direction:column;font-family:var(--sans, system-ui, sans-serif);letter-spacing:-0.005em">' +
              '<div class="site-a" style="position:absolute;inset:0;box-sizing:border-box;padding:24px 26px;display:flex;flex-direction:column">' +
              '<div style="display:flex;align-items:center;gap:12px"><span class="site-av" style="width:44px;height:44px;border-radius:50%;background:var(--lime-soft);display:grid;place-items:center;box-shadow:0 0 0 2.5px var(--main)">' + W.glasses('site-g', 26) + '</span><span style="font-size:19px;font-weight:500;color:var(--ink-soft)">Frank</span><span style="margin-left:auto;font-size:18px;color:var(--muted-fg)">2 min</span></div>' +
              '<div style="margin-top:18px;font-size:25px;font-weight:500;letter-spacing:-0.02em;color:var(--ink)">Got two minutes?</div>' +
              '<div style="margin-top:4px;font-size:19px;color:var(--muted-fg)">What would make you buy this keyboard?</div>' +
              '<div style="margin-top:auto;display:flex;align-items:center;gap:14px"><div style="flex:1;height:32px;display:flex;align-items:center;justify-content:space-between;padding-right:4px">' + ticks + '</div>' +
                '<span class="m-btn site-btn" style="height:50px;padding:0 5px 0 20px;gap:12px;font-size:19px"><span class="site-start">Start interview</span><span style="width:40px;height:40px;border-radius:50%;background:var(--main);display:grid;place-items:center">' + mic + '</span></span></div>' +
              '</div>' +
              // after the tap: a live call, Frank and the visitor
              '<div class="site-b" style="position:absolute;inset:0;box-sizing:border-box;padding:20px 26px 22px;display:flex;flex-direction:column">' +
                '<div style="flex:1;display:flex;align-items:center;justify-content:center;gap:76px">' +
                  '<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><span class="site-pa" style="width:72px;height:72px;border-radius:50%;background:var(--lime-soft);display:grid;place-items:center;box-shadow:0 0 0 2.5px var(--main)">' + W.glasses('site-g2', 42) + '</span><span style="font-size:18px;font-weight:500;color:var(--ink-soft)">Frank</span>' + '<span style="display:flex;gap:4px;align-items:center;height:16px">' + [0,1,2,3,4].map(() => '<i class="site-fb" style="display:block;width:3px;height:4px;border-radius:2px;background:var(--lime-strong)"></i>').join('') + '</span>' + '</div>' +
                  '<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><span class="site-pb" style="width:72px;height:72px;border-radius:50%;background:var(--wash);display:grid;place-items:center">' + '<svg viewBox="0 0 32 32" style="width:38px;height:38px"><circle cx="16" cy="11" r="6" style="fill:color-mix(in srgb, var(--second) 55%, var(--card))"/><path d="M5 30 Q5 19.5 16 19.5 Q27 19.5 27 30 Z" style="fill:color-mix(in srgb, var(--second) 55%, var(--card))"/></svg>' + '</span><span style="font-size:18px;font-weight:500;color:var(--ink-soft)">Visitor</span>' + '<span style="display:flex;gap:4px;align-items:center;height:16px">' + [0,1,2,3,4].map(() => '<i class="site-vb" style="display:block;width:3px;height:4px;border-radius:2px;background:var(--lime-strong)"></i>').join('') + '</span>' + '</div>' +
                '</div>' +
                // call controls: mute, end, speaker
                '<div style="display:flex;justify-content:center;align-items:center;gap:18px">' +
                  '<span class="site-ctl" style="width:52px;height:52px;border-radius:50%;background:var(--wash);display:grid;place-items:center"><svg viewBox="0 0 24 24" style="width:22px;height:22px"><rect x="9" y="3" width="6" height="11" rx="3" style="fill:none;stroke:var(--ink-soft);stroke-width:1.8"/><path d="M5.5 11 a6.5 6.5 0 0 0 13 0 M12 17.5 V21" style="fill:none;stroke:var(--ink-soft);stroke-width:1.8;stroke-linecap:round"/></svg></span>' +
                  '<span class="site-ctl" style="width:64px;height:52px;border-radius:999px;background:#E5484D;display:grid;place-items:center"><svg viewBox="0 0 24 24" style="width:26px;height:26px"><path d="M3.5 13.2 C7.9 9.4 16.1 9.4 20.5 13.2 L19.2 16 L15.6 15 L15.2 12.9 C13.1 12.3 10.9 12.3 8.8 12.9 L8.4 15 L4.8 16 Z" style="fill:#FFFFFF"/></svg></span>' +
                  '<span class="site-ctl" style="width:52px;height:52px;border-radius:50%;background:var(--wash);display:grid;place-items:center"><svg viewBox="0 0 24 24" style="width:22px;height:22px"><path d="M4.5 9.5 H8 L12.5 5.5 V18.5 L8 14.5 H4.5 Z" style="fill:none;stroke:var(--ink-soft);stroke-width:1.8;stroke-linejoin:round"/><path d="M15.5 9 Q17.5 12 15.5 15 M18 6.5 Q21.5 12 18 17.5" style="fill:none;stroke:var(--ink-soft);stroke-width:1.8;stroke-linecap:round"/></svg></span>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      W.cursor('site-cur') +
    '</div>' + W.caps(['Frank sits in your page', 'Visitors tap to talk', 'Frank and the visitor talk live'])));
    const q = (s) => kit.stage.querySelector(s), all = (s) => [...kit.stage.querySelectorAll(s)];
    const photo = kit.assets.url('keyboard-se.jpg');
    all('.site-photo').forEach((el) => { el.style.backgroundImage = 'url(' + photo + ')'; });
    Object.assign(this, { slot: q('.site-slot'), card: q('.site-card'), av: q('.site-av'), ticks: all('.site-tick'), btn: q('.site-btn'), a: q('.site-a'), b: q('.site-b'), ctl: all('.site-ctl'), pa: q('.site-pa'), pb: q('.site-pb'), fb: all('.site-fb'), vb: all('.site-vb'), cur: q('.site-cur'), caps: all('.m-cap') });
  },
  render(t) {
    // Frank opens inside the page
    const open = eio(seg(t, 1.0, 1.9));
    this.slot.style.height = (SITE_H * open).toFixed(1) + 'px';
    const c = eo(seg(t, 1.5, 2.2));
    this.card.style.opacity = c;
    // the visitor taps Start interview
    this.btn.style.transform = 'scale(' + (1 - 0.04 * Math.sin(Math.PI * seg(t, 3.52, 3.78))).toFixed(3) + ')';
    // the card turns into a call: Frank and the visitor
    const sw = eio(seg(t, 3.75, 4.2));
    this.a.style.opacity = 1 - sw;
    this.b.style.opacity = sw;
    this.b.style.transform = 'scale(' + (0.97 + 0.03 * sw).toFixed(3) + ')';
    this.ctl.forEach((el, i) => W.rise(kit, el, t, 4.0 + i * 0.08, 8));
    // who is speaking: Frank asks, then the visitor answers
    const fOn = seg(t, 4.1, 4.4) * (1 - seg(t, 5.3, 5.6)), vOn = seg(t, 5.6, 5.9) * (1 - seg(t, 7.6, 7.9));
    const ring = (el, base, on, ph) => { el.style.boxShadow = base + ', 0 0 0 ' + (2.5 + 7 * on * (0.5 + 0.5 * Math.sin(t * 3.2 + ph))).toFixed(1) + 'px color-mix(in srgb, var(--main) ' + Math.round(55 * on) + '%, transparent)'; };
    ring(this.pa, '0 0 0 2.5px var(--main)', fOn, 0);
    ring(this.pb, '0 0 0 2.5px color-mix(in srgb, var(--main) ' + Math.round(100 * vOn) + '%, var(--line))', vOn, 1.3);
    const wave = (els, on, ph) => els.forEach((el, i) => { el.style.height = (4 + 12 * on * Math.abs(Math.sin(t * 5 + i * 0.9 + ph))).toFixed(1) + 'px'; el.style.opacity = 0.35 + 0.65 * on; });
    wave(this.fb, fOn, 0);
    wave(this.vb, vOn, 2);
    W.blink(kit.stage, 'site-g2', t, [4.9, 6.9]);
    W.blink(kit.stage, 'site-g', t, [2.6, 5.8]);
    // the visitor's pointer
    W.moveCursor(kit, this.cur, t, [{ t: 0.4, x: 1100, y: 1180 }, { t: 1.1, x: 520, y: 820 }, { t: 2.6, x: 880, y: 1040 }, { t: 3.35, x: 950, y: 984 }, { t: 4.3, x: 780, y: 1160 }], [3.6], 4.1);
    W.capsRender(kit, this.caps, t, [0, 1.2, 3.6]);
  },
});

  };

  FILM["panel"] = (kit) => {
const { seg, eo, ei, eio, lerp } = kit;
const PANEL_PICKS = [16, 32, 46];
const PANEL_CLICKS = [0.8, 1.25, 1.7, 2.15];
kit.scene('panel', {
  init(kit) {
    const r = kit.rng(11);
    this.dots = [];
    let field = '';
    for (let row = 0; row < 5; row++) for (let col = 0; col < 13; col++) {
      const x = 314 + col * 56, y = 590 + row * 56, i = this.dots.length;
      const m = PANEL_PICKS.includes(i) || r() < 0.2;
      this.dots.push({ x, m });
      field += '<svg class="panel-dot" viewBox="0 0 32 32" style="position:absolute;left:' + (x - 16) + 'px;top:' + (y - 16) + 'px;width:32px;height:32px"><circle cx="16" cy="10.5" r="6" style="fill:currentColor"/><path d="M5 30 Q5 19 16 19 Q27 19 27 30 Z" style="fill:currentColor"/></svg>';
    }
    const chip = (s) => '<span class="m-stack panel-chip"><span style="padding:8px 20px;border-radius:999px;background:var(--card);box-shadow:inset 0 0 0 1.5px var(--line);font-size:23px;color:var(--ink-soft)">' + s + '</span><span class="panel-on" style="padding:8px 20px;border-radius:999px;background:var(--main);box-shadow:inset 0 0 0 1.5px var(--lime-edge);font-size:23px;color:var(--lime-deep)">' + s + '</span></span>';
    const person = (ini, name, role) => '<div class="m-row panel-row"><span class="m-av">' + ini + '</span><div class="m-who"><span>' + name + '</span><small>' + role + '</small></div><span class="m-stack" style="justify-items:end"><span class="m-pill wait panel-wait">Inviting…</span><span class="m-pill panel-ok">Invited</span></span></div>';
    kit.stage.append(kit.h('<div class="ground">' +
      '<div class="panel-top" style="position:absolute;left:150px;right:150px;top:340px;display:flex;flex-direction:column;align-items:center;gap:24px;text-align:center"><div class="m-serif" style="font-size:44px">Who do you want to hear from?</div><div class="panel-chips" style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px">' + chip('Product managers') + chip('B2B SaaS') + chip('Europe') + chip('5+ years') + '</div></div>' +
      // screen 2: the crowd narrows
      '<div class="panel-crowd">' + field +
        '<div style="position:absolute;left:0;right:0;top:880px;display:flex;justify-content:center;align-items:baseline;gap:12px"><span class="panel-count" style="font-size:44px;font-weight:500;letter-spacing:-0.02em;color:var(--second);font-variant-numeric:tabular-nums">1,284</span><span style="font-size:24px;color:var(--muted-fg)">people match</span></div>' +
      '</div>' +
      // screen 3: the invites
      '<div class="m-card panel-list" style="left:290px;top:560px;width:720px;padding:30px 36px 16px">' +
        '<div style="display:flex;align-items:baseline;gap:14px;padding-bottom:20px"><span style="font-size:44px;line-height:1;font-weight:500;letter-spacing:-0.02em;color:var(--second)">1,284</span><span style="font-size:24px;color:var(--muted-fg)">people match</span><span class="m-btn panel-inv" style="margin-left:auto;height:52px;font-size:21px;padding:0 22px">Invite 3</span></div>' +
        person('LS', 'Lena S.', 'PM · Berlin') + person('MD', 'Marco D.', 'Senior PM · Lisbon') + person('JV', 'Jonas V.', 'Product lead · Amsterdam') +
      '</div>' +
      W.cursor('panel-cur') +
    '</div>' + W.caps(['Choose who you need', 'Frank finds them in the panel', 'Invites go out for you'])));
    const q = (s) => kit.stage.querySelector(s), all = (s) => [...kit.stage.querySelectorAll(s)];
    all('.panel-dot').forEach((el, i) => { this.dots[i].el = el; });
    Object.assign(this, { top: q('.panel-top'), chips: all('.panel-chip'), on: all('.panel-on'), crowd: q('.panel-crowd'), count: q('.panel-count'), list: q('.panel-list'), inv: q('.panel-inv'), rows: all('.panel-row'), wait: all('.panel-wait'), ok: all('.panel-ok'), cur: q('.panel-cur'), caps: all('.m-cap') });
    // where each chip sits, for the pointer
    const host = kit.stage.getBoundingClientRect(), k = kit.stage.offsetWidth / (host.width || kit.stage.offsetWidth);
    const guess = [{ x: 440, y: 452 }, { x: 631, y: 452 }, { x: 772, y: 452 }, { x: 912, y: 452 }];
    this.chipAt = this.chips.map((el, i) => { const b = el.getBoundingClientRect(); return host.width > 0 && b.width > 0 ? { x: 650 + ((b.left - host.left + b.width / 2) * k - 650) / 1.15, y: 760 + ((b.top - host.top + b.height / 2) * k - 760) / 1.15 } : guess[i]; });
  },
  render(t) {
    // screen 1: the filters are picked, one click each
    this.chips.forEach((el, i) => { this.on[i].style.opacity = eo(seg(t, PANEL_CLICKS[i] + 0.05, PANEL_CLICKS[i] + 0.3)); W.press(kit, el, t, PANEL_CLICKS[i]); });
    const c = this.chipAt;
    W.moveCursor(kit, this.cur, t, [{ t: 0.3, x: 760, y: 700 }, { t: 0.75, x: c[0].x, y: c[0].y + 6 }, { t: 1.2, x: c[1].x, y: c[1].y + 6 }, { t: 1.65, x: c[2].x, y: c[2].y + 6 }, { t: 2.1, x: c[3].x, y: c[3].y + 6 }, { t: 2.9, x: 1040, y: 760 }, { t: 4.6, x: 920, y: 655 }, { t: 5.4, x: 840, y: 760 }], [0.8, 1.25, 1.7, 2.15, 4.75], 5.2);
    // screen 2: the crowd narrows, left to right
    const cIn = eo(seg(t, 2.2, 2.6)), cOut = eio(seg(t, 3.9, 4.3));
    this.crowd.style.opacity = cIn * (1 - cOut);
    this.dots.forEach((d, i) => {
      const at = 2.5 + (d.x - 314) / 672 * 1.0, p = eio(seg(t, at, at + 0.45));
      d.el.style.color = d.m ? 'color-mix(in srgb, var(--lime-deep) ' + Math.round(20 + 80 * p) + '%, var(--ground))' : 'color-mix(in srgb, var(--second) ' + Math.round(20 - 12 * p) + '%, var(--ground))';
    });
    kit.count(this.count, t, 2.5, 3.6, { from: 9840 });
    // screen 3: three of them are invited
    W.rise(kit, this.list, t, 4.2, 24);
    W.press(kit, this.inv, t, 4.75);
    this.rows.forEach((el, i) => {
      W.rise(kit, el, t, 4.35 + i * 0.15, 8);
      W.swap(kit, this.wait[i], this.ok[i], t, 4.95 + i * 0.3);
    });
    W.capsRender(kit, this.caps, t, [0, 2.3, 4.1]);
  },
});

  };


  // drawn for this page (not in the original film): a person's AI agent answers in text, from orders Frank has checked
  FILM["agents"] = (kit) => {
const { seg, eo, eio, lerp } = kit;
kit.scene('agents', {
  init(kit) {
    const agent = (w) => '<svg viewBox="0 0 24 24" style="width:' + w + 'px;height:' + w + 'px;flex:none;display:block"><path d="M13.5 2.11175C13.0107 2.03815 12.5098 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 11.4902 21.9619 10.9893 21.8883 10.5 M14.9961 10C14.9961 11.6569 13.6529 13 11.9961 13C10.3392 13 8.99609 11.6569 8.99609 10C8.99609 8.34315 10.3392 7 11.9961 7C13.6529 7 14.9961 8.34315 14.9961 10Z M18.4984 19.1511C17.3377 17.4018 15.2947 16.2009 12.9313 16.0569L11.9984 16C11.6652 16.0083 11.3547 16.0194 11.0617 16.0325C8.71722 16.1376 6.66598 17.3796 5.5 19.1511 M19.5 2.9375V4.5M19.5 4.5V6.0625M19.5 4.5H18.25M19.5 4.5H20.75M22 4.5L20.9156 4.13852C20.4179 3.97263 20.0274 3.58211 19.8615 3.08443L19.5 2L19.1385 3.08443C18.9726 3.58211 18.5821 3.97263 18.0844 4.13852L17 4.5L18.0844 4.86148C18.5821 5.02737 18.9726 5.41789 19.1385 5.91557L19.5 7L19.8615 5.91557C20.0274 5.41789 20.4179 5.02737 20.9156 4.86148L22 4.5Z" style="fill:none;stroke:var(--accent);stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round"/></svg>';
    const tick = '<svg viewBox="0 0 24 24" style="width:20px;height:20px;flex:none"><path d="M5.5 12.5 L10 16.5 L18.5 8" style="fill:none;stroke:var(--lime-deep);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"/></svg>';
    const row = (id, info) => '<div class="m-row agents-row"><span class="m-av" style="background:none">' + agent(52) + '</span><div class="m-who"><span>Agent · ' + id + '</span><small>' + info + '</small></div><span class="m-pill">Done</span></div>';
    kit.stage.append(kit.h('<div class="ground">' +
      // screens 1 and 2: a text interview; the answer is checked against an order
      '<div class="agents-chat" style="position:absolute;left:230px;top:590px;width:840px">' +
        '<div class="agents-q" style="display:flex;align-items:flex-end;gap:16px"><span style="width:60px;height:60px;border-radius:50%;background:var(--lime-soft);display:grid;place-items:center;flex:none;box-shadow:0 0 0 2.5px var(--main)">' + W.glasses('agents-g', 35) + '</span>' +
          '<div style="max-width:560px;padding:22px 28px;border-radius:28px 28px 28px 8px;background:var(--card);box-shadow:0 0 0 1.5px var(--line);font-size:26px;line-height:1.45;color:var(--second)">How did you choose the last running shoes you bought?</div></div>' +
        '<div class="agents-ans" style="margin-top:32px;display:flex;align-items:flex-end;justify-content:flex-end;gap:16px">' +
          '<div class="m-stack" style="justify-items:end;align-items:end">' +
            '<div class="agents-typing" style="display:flex;gap:8px;align-items:center;height:72px;padding:0 28px;border-radius:28px 28px 8px 28px;background:var(--wash)">' + [0, 1, 2].map(() => '<i class="agents-dot" style="display:block;width:10px;height:10px;border-radius:50%;background:var(--accent)"></i>').join('') + '</div>' +
            '<div class="agents-a" style="max-width:560px;padding:22px 28px;border-radius:28px 28px 8px 28px;background:var(--wash);font-size:26px;line-height:1.45;color:var(--second)">Same model as before, one size up. Free returns decided it.</div>' +
          '</div><span class="m-av" style="background:none">' + agent(56) + '</span></div>' +
        '<div class="agents-order" style="margin:24px 76px 0 auto;width:560px;box-sizing:border-box;display:flex;align-items:center;gap:18px;padding:20px 24px;border-radius:24px;background:var(--card);box-shadow:0 0 0 1.5px var(--line),0 24px 48px -24px rgba(42,50,30,.12)">' +
          '<div class="m-who"><span>Running shoes</span><small>Ordered 14 Oct · $129.90</small></div>' +
          '<span class="m-stack" style="justify-items:end"><span class="m-pill wait agents-wait">Checking…</span><span class="m-pill agents-ok" style="gap:6px;padding-left:10px">' + tick + 'Verified</span></span></div>' +
      '</div>' +
      // screen 3: text interviews come in
      '<div class="m-card agents-list" style="left:210px;top:540px;width:880px;padding:36px 44px 20px">' +
        '<div style="display:flex;align-items:center;justify-content:space-between"><span style="font-size:24px;color:var(--muted-fg)">Agent interviews</span><span class="m-pill" style="gap:8px"><i class="agents-live" style="width:10px;height:10px;border-radius:50%;background:var(--lime-strong);display:block"></i>Live</span></div>' +
        '<div style="margin-top:14px;display:flex;align-items:baseline;gap:14px"><span class="agents-n" style="font-size:64px;line-height:1;font-weight:500;letter-spacing:-0.02em;color:var(--second);font-variant-numeric:tabular-nums">38</span><span style="font-size:26px;color:var(--second)">done</span><span style="margin-left:auto;font-size:24px;color:var(--muted-fg)">of 50</span></div>' +
        '<div style="margin-top:20px;margin-bottom:12px;height:6px;border-radius:3px;background:var(--wash)"><div class="agents-bar" style="height:6px;border-radius:3px;background:var(--lime-strong);transform-origin:0 50%"></div></div>' +
        row('A13C', '9 verified orders') + row('77F0', '4 verified orders') + row('5D21', '6 verified orders') +
      '</div>' +
    '</div>' + W.caps(['Frank interviews a person’s AI agent', 'Answers are checked against real orders', 'Text interviews come in'])));
    const q = (s) => kit.stage.querySelector(s), all = (s) => [...kit.stage.querySelectorAll(s)];
    Object.assign(this, { chat: q('.agents-chat'), qn: q('.agents-q'), ans: q('.agents-ans'), typing: q('.agents-typing'), dots: all('.agents-dot'), a: q('.agents-a'), order: q('.agents-order'), wait: q('.agents-wait'), ok: q('.agents-ok'), list: q('.agents-list'), n: q('.agents-n'), bar: q('.agents-bar'), live: q('.agents-live'), rows: all('.agents-row'), caps: all('.m-cap') });
  },
  render(t) {
    // screen 1: Frank asks, the agent types and answers
    W.rise(kit, this.qn, t, -0.2, 14);
    W.rise(kit, this.ans, t, 0.9, 14);
    this.dots.forEach((el, i) => { el.style.opacity = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(t * 7 - i * 0.9)); });
    W.swap(kit, this.typing, this.a, t, 1.9);
    W.blink(kit.stage, 'agents-g', t, [1.4, 3.4]);
    // screen 2: the order behind the answer is checked
    W.rise(kit, this.order, t, 2.8, 16);
    W.swap(kit, this.wait, this.ok, t, 3.8);
    const out = eio(seg(t, 4.9, 5.3));
    this.chat.style.opacity = 1 - out;
    this.chat.style.transform = 'translateY(' + (-30 * out).toFixed(1) + 'px)';
    // screen 3: interviews come in
    W.rise(kit, this.list, t, 5.3, 24);
    kit.count(this.n, t, 5.45, 6.9, { from: 12 });
    this.bar.style.transform = 'scaleX(' + lerp(12 / 50, 38 / 50, eio(seg(t, 5.45, 6.9))).toFixed(4) + ')';
    this.rows.forEach((el, i) => W.rise(kit, el, t, 5.8 + i * 0.3, 10));
    this.live.style.opacity = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.4));
    W.capsRender(kit, this.caps, t, [0, 2.7, 5.1]);
  },
});

  };


// mount(box, id) builds one scene inside box and returns { el, render(t) }
function mount(box, id) {
  if (!document.getElementById('fk-film-css')) { const st = document.createElement('style'); st.id = 'fk-film-css'; st.textContent = CSS; document.head.appendChild(st); }
  const stage = document.createElement('div'); stage.className = 'fk-film'; stage.setAttribute('aria-hidden', 'true'); box.appendChild(stage);
  let def = null;
  const kit = { stage, W: 1300, H: 1592, clamp01, clamp, seg, lerp, eo, ei, eio, eoq, eox, eob, rng, count,
    h(html) { const tp = document.createElement('template'); tp.innerHTML = html.trim(); const f = tp.content; return f.childElementCount === 1 ? f.firstElementChild : f; },
    assets: { url: n => ASSETS[n] || '', has: n => n in ASSETS, list: () => Object.keys(ASSETS) },
    scene(_, d) { def = d; } };
  FILM[id](kit);
  def.init.call(def, kit);
  return { el: stage, render: t => def.render.call(def, t) };
}
window.FrankFilm = { mount, dur: 8 };
})();
