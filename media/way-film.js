/* Frank: 3 ways to bring people to your interview. Built from the Motion film "Frank: 3 ways to bring people to your interview"
   (claude.ai/artifact/YN3A2rEofVFWE1NcEJziDv). Scenes are the film's own code; every frame is a pure function of t (seconds). */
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

const CSS = ".fk-film { --ground:#FAF9F7; --main:#D1F899; --second:#0A0A0A; --accent:#474739; --card:#FFFFFF; --on-accent:#F4F4F0; --muted-fg:#8A8A84; --line:#ECEAE5; --wash:#F5F4F1; --lime-strong:#A0D05F; --lime-soft:#F7FDEE; --lime-deep:#2A321E; --lav:#C0B1F9; --lav-soft:#F1EEFC; --lav-deep:#341D61; --ink-soft:#3D3D37; --lime-edge:#E3F5C8; --widget-ink:#1A1714; --peach:#E9B3A2; --peach-soft:#F6DDD4; --sage:#4F6B62; --sole:#BFDCE0; color:var(--ink-soft); font-family:var(--sans, system-ui, sans-serif); -webkit-font-smoothing:antialiased; letter-spacing:-0.005em }\n.fk-film .ground { position:absolute; top:0; bottom:0; left:-40px; right:-40px; background:var(--ground) } /* scenes are laid out on 1380 px; the frame is 1300, so each scene sits centred */\n.fk-film .words { position:absolute; margin:0; display:flex; flex-direction:column; gap:16px }.fk-film .words > * { margin:0 }\n.fk-film .line { font-family:var(--serif, Georgia, serif); font-size:60px; line-height:1.1; font-weight:500 }.fk-film .sub { font-size:28px; color:var(--muted-fg) }\n.fk-film .fk-art { position:absolute; left:0; top:0; width:1380px; height:1592px; overflow:visible }\n.fk-film .fk-card { position:absolute; box-sizing:border-box; background:var(--card); border:1.5px solid var(--line); border-radius:28px; box-shadow:0 1px 2px rgba(42,50,30,.04), 0 2px 6px rgba(42,50,30,.03), 0 28px 56px -18px rgba(42,50,30,.14) }\n.fk-film .fk-serif { font-family:var(--serif, Georgia, serif); font-weight:500; letter-spacing:-0.015em; color:var(--second) }\n.fk-film .fk-mono { font-family:var(--mono, ui-monospace, monospace); letter-spacing:-0.01em }\n.fk-film .fk-btn { display:inline-flex; align-items:center; justify-content:center; gap:10px; padding:13px 26px; border-radius:14px; background:var(--accent); color:var(--on-accent); font-size:26px; font-weight:500; letter-spacing:0; box-shadow:inset 0 1px 0 rgba(255,255,255,.12), 0 1px 2px rgba(42,50,30,.18) }\n.fk-film .fk-btn.lime { background:var(--main); color:var(--lime-deep); box-shadow:inset 0 0 0 1.5px var(--lime-edge) }\n.fk-film .fk-chip { display:inline-flex; align-items:center; gap:10px; padding:8px 20px; border-radius:999px; background:var(--lime-soft); border:1.5px solid var(--lime-edge); color:var(--lime-deep); font-size:26px; font-weight:500 }\n.fk-film .fk-pill { display:inline-flex; padding:5px 16px; border-radius:999px; font-size:22px; font-weight:500; letter-spacing:.01em; background:var(--lime-soft); color:var(--lime-deep); box-shadow:inset 0 0 0 1.5px var(--lime-edge) }\n.fk-film .fk-pill.wait { background:var(--wash); color:var(--muted-fg); box-shadow:inset 0 0 0 1.5px var(--line) }\n.fk-film .fk-stack { display:grid }.fk-film .fk-stack > * { grid-area:1/1 }\n.fk-film .fk-caps { position:absolute; left:0; right:0; bottom:70px; display:grid; justify-items:center }.fk-film .fk-caps > * { grid-area:1/1 }\n.fk-film .fk-cap { display:inline-flex; align-items:center; gap:12px; padding:10px 24px 10px 12px; border-radius:999px; background:var(--card); border:1.5px solid var(--line); font-size:26px; font-weight:500; color:var(--ink-soft); box-shadow:0 1px 2px rgba(42,50,30,.04), 0 10px 24px -10px rgba(42,50,30,.12) }\n.fk-film .fk-cap i { width:30px; height:30px; border-radius:50%; background:var(--accent); display:grid; place-items:center }.fk-film .fk-cap i:after { content:''; width:10px; height:10px; border-radius:50%; background:var(--main) }\n.fk-film .fk-av { width:96px; height:96px; box-sizing:border-box; border-radius:50%; background:var(--wash); border:1.5px solid var(--line); display:grid; place-items:center; font-size:28px; font-weight:500; color:var(--accent) }\n.fk-film .fk-person { display:flex; align-items:center; gap:20px; padding:16px 0; border-bottom:1.5px solid var(--wash) }\n.fk-film .fk-person:last-child { border-bottom:0 }\n.fk-film .fk-who { flex:1; display:flex; flex-direction:column; gap:2px; font-size:28px; font-weight:500; color:var(--second) }.fk-film .fk-who small { font-size:23px; font-weight:400; color:var(--muted-fg) }\n.fk-film .fk-cursor { position:absolute; left:0; top:0; width:56px; height:56px; z-index:9; transform-origin:8px 4px; filter:drop-shadow(0 2px 3px rgba(0,0,0,.18)) }\n.fk-film{position:absolute;left:50%;top:50%;width:1300px;height:1592px;overflow:hidden;transform-origin:50% 50%;--sans:\"Geist\",system-ui,sans-serif;--serif:\"Lora\",Georgia,serif;--mono:\"Geist Mono\",ui-monospace,monospace;font-size:16px;line-height:normal;text-align:left;pointer-events:none;user-select:none}\n.fk-film *,.fk-film *::before,.fk-film *::after{transition:none!important;animation:none!important}";
// Frank goes to find your people. The glasses are Frank's own mark; every scene casts them.
const W = {
  // Frank's glasses, drawn from the page's own mark. w: width in px. lens: optional lens fill.
  glasses(cls, w, lens) {
    const lf = lens || 'none';
    return '<svg class="' + cls + '" viewBox="12 56 260 168" style="width:' + w + 'px;height:' + Math.round(w * 168 / 260) + 'px;overflow:visible;display:block">' +
      '<g style="fill:none;stroke:var(--second);stroke-linecap:round;stroke-linejoin:round">' +
      '<g class="' + cls + '-brows"><path d="M71.34,110.2C87.74,109.93 104.34,109.73 121.1,109.61" stroke-width="6.8"/><path d="M161.41,109.61C178.17,109.73 194.78,109.92 211.18,110.19" stroke-width="6.8"/></g>' +
      '<g class="' + cls + '-eyes">' +
      '<path d="M56.91,164.37C53.24,164.37 52.12,164.37 52.86,165.26" stroke-width="6.5"/><path d="M225.97,164.37C229.64,164.37 230.76,164.37 230.02,165.26" stroke-width="6.5"/>' +
      '<path d="M56.91,164.37C56.91,143.04 73.79,125.5 94.99,125.28C116.49,125.14 134.04,142.68 134.04,164.37C134.04,186.06 116.49,203.6 94.99,203.46C73.79,203.24 56.91,185.7 56.91,164.37Z" stroke-width="6.9" style="fill:' + lf + '"/>' +
      '<path d="M148.84,164.37C148.84,142.68 166.39,125.14 187.89,125.28C209.09,125.5 225.97,143.04 225.97,164.37C225.97,185.7 209.09,203.24 187.89,203.46C166.39,203.6 148.84,186.06 148.84,164.37Z" stroke-width="6.9" style="fill:' + lf + '"/>' +
      '<path d="M134.04,164.37C138.97,161.72 143.91,161.72 148.84,164.37" stroke-width="7"/></g></g></svg>';
  },
  // Bind a glasses svg so a scene can blink it, lift its brows and turn its look.
  specs(root, cls) {
    const brows = root.querySelector('.' + cls + '-brows'), eyes = root.querySelector('.' + cls + '-eyes');
    return {
      // o: { blinks:[t,...], brow: lift in px (0..14), dx, dy }
      set(t, o) {
        let s = 1;
        for (const b of o.blinks || []) { const q = Math.min(1, Math.max(0, (t - b) / 0.2)); s = Math.min(s, 1 - 0.88 * Math.sin(q * Math.PI)); }
        const dx = o.dx || 0, dy = o.dy || 0;
        eyes.setAttribute('transform', 'translate(' + dx.toFixed(2) + ' ' + (164.37 + dy).toFixed(2) + ') scale(1 ' + s.toFixed(3) + ') translate(0 -164.37)');
        brows.setAttribute('transform', 'translate(' + (dx * 0.8).toFixed(2) + ' ' + (dy * 0.6 - (o.brow || 0)).toFixed(2) + ')');
      },
    };
  },
  cursor(cls) {
    return '<svg class="fk-cursor ' + cls + '" viewBox="0 0 56 56"><path d="M8 5.4 Q8 3.4 9.7 4.4 L40.6 23 Q42.4 24.2 40.4 25 L27.4 28.6 Q26.3 28.9 25.8 29.9 L19.8 42.2 Q18.8 44 18.2 42.1 Z" style="fill:var(--second);stroke:var(--card);stroke-width:3.2;stroke-linejoin:round;stroke-linecap:round"/></svg>';
  },
  // A cursor eased from key to key ({t,x,y}); a click dips it; it fades in at the first key and out at fadeOut.
  moveCursor(kit, el, t, keys, clicks, fadeOut) {
    let x = keys[0].x, y = keys[0].y;
    for (let k = 1; k < keys.length; k++) {
      const a = keys[k - 1], b = keys[k];
      if (t >= a.t) { const p = kit.eio(kit.seg(t, a.t, b.t)); x = a.x + (b.x - a.x) * p; y = a.y + (b.y - a.y) * p; }
    }
    let s = 1;
    for (const c of clicks || []) { const q = kit.seg(t, c - 0.08, c + 0.16); s = Math.min(s, 1 - 0.18 * Math.sin(q * Math.PI)); }
    el.style.transform = 'translate(' + (x - 8).toFixed(1) + 'px,' + (y - 4).toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
    el.style.opacity = kit.seg(t, keys[0].t - 0.3, keys[0].t) * (fadeOut ? 1 - kit.seg(t, fadeOut, fadeOut + 0.35) : 1);
  },
  rise(kit, el, t, t0, dy) { const p = kit.eo(kit.seg(t, t0, t0 + 0.45)); el.style.opacity = p; el.style.transform = 'translateY(' + ((dy == null ? 24 : dy) * (1 - p)).toFixed(1) + 'px)'; },
  pop(kit, el, t, t0) { const p = kit.seg(t, t0, t0 + 0.42); el.style.opacity = Math.min(1, p * 2.5); el.style.transform = 'scale(' + (p <= 0 ? 0.6 : 0.6 + 0.4 * kit.eob(p, 1.7)).toFixed(3) + ')'; },
  swap(kit, a, b, t, t0) { const p = kit.seg(t, t0, t0 + 0.35); a.style.opacity = 1 - p; b.style.opacity = p; },
  // The caption pill at the foot of the panel, as on the page: one line per beat.
  caps(lines) { return '<div class="fk-caps">' + lines.map((s) => '<div class="fk-cap"><i></i><span>' + s + '</span></div>').join('') + '</div>'; },
  capsRender(kit, els, t, at) {
    els.forEach((el, i) => {
      const a = at[i], b = at[i + 1];
      const inn = i === 0 ? 1 : kit.eo(kit.seg(t, a, a + 0.4)), out = b == null ? 0 : kit.ei(kit.seg(t, b - 0.3, b));
      el.style.opacity = inn * (1 - out);
      el.style.transform = 'translateY(' + (14 * (1 - inn) - 10 * out).toFixed(1) + 'px)';
    });
  },
};
const FILM = {};
  FILM["link"] = (kit) => {
const { seg, eo, ei, eio, eob, lerp } = kit;
const LINK_ICON = '<svg viewBox="0 0 24 24" style="width:30px;height:30px;flex:none"><path d="M10 14 a4 4 0 0 0 5.6 0 l3-3 a4 4 0 0 0 -5.6 -5.6 l-1 1 M14 10 a4 4 0 0 0 -5.6 0 l-3 3 a4 4 0 0 0 5.6 5.6 l1 -1" style="fill:none;stroke:var(--lime-deep);stroke-width:2.2;stroke-linecap:round"/></svg>';
const LINK_CHECK = '<span style="width:40px;height:40px;border-radius:50%;background:var(--main);display:grid;place-items:center;flex:none"><svg viewBox="0 0 24 24" style="width:22px;height:22px"><path d="M5.5 12.5 L10 16.5 L18.5 8" style="fill:none;stroke:var(--lime-deep);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"/></svg></span>';
kit.scene('link', {
  init(kit) {
    const row = (ini, name, role, mins) => '<div class="fk-person link-row" style="padding:18px 0"><div class="fk-av link-av" style="width:72px;height:72px;font-size:24px">' + ini + '</div><div class="fk-who"><span>' + name + '</span><small>' + role + '</small></div><span style="font-size:26px;color:var(--muted-fg);margin-right:18px">' + mins + '</span><span class="fk-pill link-done" style="transform-origin:50% 50%">Done</span></div>';
    const dot = '<i style="width:14px;height:14px;border-radius:50%;background:color-mix(in srgb, var(--second) 14%, var(--wash));display:block"></i>';
    kit.stage.append(kit.h('<div class="ground">' +
      '<div class="link-cam" style="position:absolute;inset:0;transform-origin:690px 760px">' +
        // 1. Share your study
        '<div class="fk-card link-share" style="left:190px;top:560px;width:1000px;padding:44px 48px;display:flex;flex-direction:column;gap:12px">' +
          '<div class="fk-serif" style="font-size:50px;line-height:1.15">Share your study</div><div style="font-size:28px;color:var(--muted-fg)">Anyone with the link can talk to Frank.</div>' +
          '<div class="link-field" style="margin-top:26px;display:flex;align-items:center;gap:16px;padding:12px 12px 12px 24px;border:1.5px solid var(--line);border-radius:20px">' + LINK_ICON + '<span class="fk-mono" style="flex:1;font-size:28px">app.hifrank.ai/study/qz4p</span><div class="fk-stack link-btns" style="justify-items:end"><span class="fk-btn link-copy">Copy link</span><span class="fk-btn lime link-copied">' + '<svg viewBox="0 0 24 24" style="width:26px;height:26px"><path d="M5 12.5 L10 17 L19 7.5" style="fill:none;stroke:var(--lime-deep);stroke-width:3;stroke-linecap:round;stroke-linejoin:round"/></svg>Copied</span></div></div>' +
        '</div>' +
        // 2. The email
        '<div class="fk-card link-mail" style="left:190px;top:400px;width:1000px;height:840px;overflow:hidden;background:var(--wash);border-radius:36px">' +
          '<div style="height:64px;display:flex;align-items:center;gap:12px;padding:0 32px">' + dot + dot + dot + '</div>' +
          '<div style="position:absolute;left:12px;right:12px;top:64px;bottom:12px;background:var(--card);border:1.5px solid var(--line);border-radius:26px"></div>' +
          '<div style="position:relative;height:96px;display:flex;align-items:center;margin:0 14px;padding:8px 40px 0;border-bottom:1.5px solid var(--wash)"><span style="font-size:34px;font-weight:500;letter-spacing:-0.01em;color:var(--second)">New message</span></div>' +
          '<div style="display:flex;align-items:center;gap:22px;position:relative;margin:0 14px;padding:0 40px;height:88px;border-bottom:1.5px solid var(--wash);font-size:28px"><span style="width:110px;color:var(--muted-fg)">To</span><span class="fk-chip" style="padding:6px 18px 6px 8px"><i style="width:36px;height:36px;border-radius:50%;background:var(--main);display:grid;place-items:center;font-style:normal;font-size:20px;font-weight:500">C</i>Customers<span style="color:var(--muted-fg);font-weight:400">248</span></span></div>' +
          '<div style="display:flex;align-items:center;gap:22px;position:relative;margin:0 14px;padding:0 40px;height:88px;border-bottom:1.5px solid var(--wash);font-size:28px"><span style="width:110px;color:var(--muted-fg)">Subject</span><span class="link-subj">Got 10 minutes to chat?</span></div>' +
          '<div style="position:absolute;left:54px;right:54px;top:370px;display:flex;flex-direction:column;gap:22px;font-size:30px;line-height:1.45"><span>Hi there,</span><span>We’d love to hear how things are going. It takes about 10 minutes:</span>' +
            '<span class="link-slot" style="align-self:flex-start;display:inline-flex;align-items:center;gap:12px;padding:10px 22px 10px 16px;border-radius:999px;background:var(--lime-soft);border:1.5px solid var(--lime-edge);font-size:26px">' + LINK_ICON + '<span class="fk-mono">hifrank.ai/study/qz4p</span></span><span>Thanks!</span></div>' +
          '<div style="position:absolute;left:54px;right:54px;bottom:42px;display:flex;align-items:center;gap:26px"><div class="fk-stack link-sendbtns"><span class="fk-btn link-send">Send</span><span class="fk-btn lime link-sent">Sent</span></div><span style="width:28px;height:28px;border-radius:8px;border:1.5px solid var(--line);display:block"></span><span style="width:28px;height:28px;border-radius:50%;border:1.5px solid var(--line);display:block"></span></div>' +
        '</div>' +
        // the copied link, carried into the email
        '<span class="link-fly" style="position:absolute;left:0;top:0;display:inline-flex;align-items:center;gap:12px;padding:10px 22px 10px 16px;border-radius:999px;background:var(--lime-soft);border:1.5px solid var(--lime-edge);font-size:26px;box-shadow:0 14px 30px rgba(42,50,30,.18)">' + LINK_ICON + '<span class="fk-mono">hifrank.ai/study/qz4p</span></span>' +
        '<i class="link-caret" style="position:absolute;left:246px;top:948px;width:3px;height:44px;border-radius:2px;background:var(--second);display:block"></i>' +
        '<span class="link-kbd fk-mono" style="position:absolute;left:0;top:0;padding:6px 14px;border-radius:10px;background:var(--card);border:1.5px solid var(--line);border-bottom-width:4px;font-size:24px;color:var(--accent)">⌘ V</span>' +
        // 3. Sent, and interviews come in
        '<div style="position:absolute;left:0;right:0;top:250px;display:flex;justify-content:center"><div class="link-toast" style="display:inline-flex;align-items:center;gap:14px;padding:10px 26px 10px 10px;border-radius:999px;background:var(--card);border:1.5px solid var(--line);color:var(--second);font-size:26px;font-weight:500;box-shadow:0 1px 2px rgba(42,50,30,.04), 0 16px 32px -14px rgba(42,50,30,.16)">' + LINK_CHECK + 'Email sent to 248 customers</div></div>' +
        '<div class="fk-card link-list" style="left:250px;top:390px;width:880px;padding:36px 44px 20px">' +
          '<div style="display:flex;align-items:center;gap:16px"><span style="font-size:30px;font-weight:500">Interviews</span><span class="fk-pill" style="display:inline-flex;align-items:center;gap:8px"><i class="link-live" style="width:12px;height:12px;border-radius:50%;background:var(--accent);display:block"></i>Live</span></div>' +
          '<div style="display:flex;align-items:baseline;gap:16px;margin:22px 0 16px"><span class="link-n" style="font-size:60px;line-height:1;font-weight:500;letter-spacing:-0.02em;color:var(--second);font-variant-numeric:tabular-nums">127</span><span style="font-size:30px;font-weight:500">done</span><span style="margin-left:auto;font-size:26px;color:var(--muted-fg)">of 248 invited</span></div>' +
          '<div style="height:8px;border-radius:4px;background:var(--wash);margin-bottom:26px"><div class="link-bar" style="height:8px;border-radius:4px;background:var(--lime-strong);width:100%;transform-origin:0 50%"></div></div>' +
          '<div style="font-size:24px;color:var(--muted-fg)">Latest</div>' +
          row('ML', 'Maya L.', 'Product designer', '8 min') + row('TR', 'Tom R.', 'Founder', '12 min') + row('PS', 'Priya S.', 'Ops lead', '6 min') +
        '</div>' +
      W.cursor('link-cursor') + '</div>' + W.caps(['Copy the link', 'Paste it into an email', 'Send it', 'Interviews come in']) + '</div>'));
    const q = (s) => kit.stage.querySelector(s), all = (s) => [...kit.stage.querySelectorAll(s)];
    Object.assign(this, { cam: q('.link-cam'), share: q('.link-share'), field: q('.link-field'), btns: q('.link-btns'), copy: q('.link-copy'), copied: q('.link-copied'), mail: q('.link-mail'), slot: q('.link-slot'), fly: q('.link-fly'), sendbtns: q('.link-sendbtns'), send: q('.link-send'), sent: q('.link-sent'), toast: q('.link-toast'), list: q('.link-list'), rows: all('.link-row'), dones: all('.link-done'), avs: all('.link-av'), subj: q('.link-subj'), caret: q('.link-caret'), kbd: q('.link-kbd'), n: q('.link-n'), bar: q('.link-bar'), live: q('.link-live'), cur: q('.link-cursor'), caps: all('.fk-cap') });
  },
  render(t) {
    t = t * 0.75; // everything plays at three quarters speed: 8 s of film for 6 s of action
    // the camera follows the action: the copy button, the pasted link, Send, then the whole list
    const K = [[0, 690, 760, 1.05], [1.2, 690, 760, 1.06], [2.2, 690, 790, 1.0], [6, 690, 780, 1.02]];
    let cx = K[0][1], cy = K[0][2], z = K[0][3];
    for (let k = 1; k < K.length; k++) if (t >= K[k - 1][0]) { const p = eio(seg(t, K[k - 1][0], K[k][0])); cx = lerp(K[k - 1][1], K[k][1], p); cy = lerp(K[k - 1][2], K[k][2], p); z = lerp(K[k - 1][3], K[k][3], p); }
    this.cam.style.transformOrigin = '0 0';
    this.cam.style.transform = 'translate(' + (690 - cx * z).toFixed(1) + 'px,' + (796 - cy * z).toFixed(1) + 'px) scale(' + z.toFixed(4) + ')';
    this.rows.forEach((r, i) => { const a = [3.75, 4.15, 4.55][i]; this.dones[i].style.opacity = eo(seg(t, a + 0.3, a + 0.6)); this.avs[i].style.borderColor = 'color-mix(in srgb, var(--lime-strong) ' + Math.round(100 * eo(seg(t, a + 0.2, a + 0.5))) + '%, var(--line))'; });
    // 1. copy: the share card, a click, Copied
    // the card dissolves beneath the copied link, which stays where it was
    const out1 = eio(seg(t, 1.15, 1.45));
    this.share.style.opacity = 1 - out1;
    this.share.style.transform = 'translateY(' + (-16 * out1).toFixed(1) + 'px)';
    this.btns.style.transform = 'scale(' + (1 - 0.06 * Math.sin(Math.PI * seg(t, 0.78, 1.0))).toFixed(3) + ')';
    W.swap(kit, this.copy, this.copied, t, 0.88);
    this.field.style.borderColor = 'color-mix(in srgb, var(--lime-strong) ' + Math.round(100 * Math.sin(Math.PI * seg(t, 0.88, 1.6))) + '%, var(--line))';
    // 2. the email opens, the link is carried in and pasted
    const m = eo(seg(t, 1.3, 1.7)), out2 = ei(seg(t, 2.95, 3.35));
    // on Send the email folds up and flies into the toast
    this.mail.style.transformOrigin = '50% 0';
    this.mail.style.opacity = m * (1 - out2);
    this.mail.style.transform = 'translateY(' + (24 * (1 - m) - 60 * out2).toFixed(1) + 'px) scale(' + (0.985 + 0.015 * m - 0.04 * out2).toFixed(3) + ')';
    // the copied link lifts out of the field, is picked up, and drops into the empty line of the email
    // the copied link comes out under the cursor at Copy and rides with it into the email
    const lift = eo(seg(t, 0.92, 1.12)), drop = eio(seg(t, 2.12, 2.3)), f = eio(seg(t, 1.15, 2.12));
    const px = lerp(1040, 226, f), py = lerp(792, 922, f) - 36 * Math.sin(Math.PI * f);
    const fx = px + 18, fy = py + 22 + 8 * (1 - lift);
    const sc = 0.92 + 0.12 * lift - 0.04 * drop;
    this.fly.style.transform = 'translate(' + fx.toFixed(1) + 'px,' + fy.toFixed(1) + 'px) scale(' + sc.toFixed(3) + ')';
    this.fly.style.transformOrigin = '0 50%';
    this.fly.style.boxShadow = '0 ' + (4 + 14 * lift * (1 - drop)).toFixed(1) + 'px ' + (8 + 26 * lift * (1 - drop)).toFixed(1) + 'px rgba(42,50,30,' + (0.18 * lift * (1 - drop)).toFixed(3) + ')';
    this.fly.style.opacity = seg(t, 0.92, 1.0) * (1 - seg(t, 2.3, 2.36));
    this.slot.style.opacity = seg(t, 2.28, 2.34);
    // where it goes: a caret waits on the empty line, and ⌘V pastes it
    this.caret.style.opacity = seg(t, 1.6, 1.7) * (1 - seg(t, 2.1, 2.16)) * (Math.floor((t - 1.6) / 0.45) % 2 ? 0.15 : 1);
    const kb = eo(seg(t, 1.98, 2.2)) * (1 - seg(t, 2.6, 2.85));
    this.kbd.style.opacity = kb;
    this.kbd.style.transform = 'translate(' + (fx + 120).toFixed(1) + 'px,' + (fy + 70 - 10 * kb).toFixed(1) + 'px)';
    // 3. send. Between 1.3 and 2.12 the cursor holds the link.
    if (t < 1.15 || t > 2.3) W.moveCursor(kit, this.cur, t, [{ t: 0.15, x: 1180, y: 1000 }, { t: 0.75, x: 1040, y: 792 }, { t: 1.15, x: 1040, y: 792 }, { t: 2.3, x: 226, y: 922 }, { t: 2.68, x: 312, y: 1180 }, { t: 3.5, x: 520, y: 1240 }], [0.85, 2.78], 3.2);
    else { this.cur.style.opacity = 1; this.cur.style.transform = 'translate(' + (px - 8).toFixed(1) + 'px,' + (py - 4).toFixed(1) + 'px) scale(' + (1 - 0.12 * Math.sin(Math.PI * seg(t, 2.05, 2.25))).toFixed(3) + ')'; }
    this.sendbtns.style.transform = 'scale(' + (1 - 0.06 * Math.sin(Math.PI * seg(t, 2.68, 2.9))).toFixed(3) + ')';
    W.swap(kit, this.send, this.sent, t, 2.8);
    // 4. sent, and the interviews come in
    const tt = seg(t, 3.2, 3.6);
    this.toast.style.opacity = Math.min(1, tt * 2.5);
    this.toast.style.transform = 'translateY(' + (-24 * (1 - eo(tt))).toFixed(1) + 'px)';
    W.rise(kit, this.list, t, 3.3, 50);
    this.live.style.transform = 'scale(' + (1 + 0.3 * Math.sin(t * Math.PI * 2 / 1.4)).toFixed(3) + ')';
    [3.75, 4.15, 4.55].forEach((a, i) => W.rise(kit, this.rows[i], t, a, 26));
    kit.count(this.n, t, 3.5, 4.8, { from: 64 });
    this.bar.style.transform = 'scaleX(' + lerp(64 / 248, 127 / 248, eio(seg(t, 3.5, 4.8))).toFixed(4) + ')';
    W.capsRender(kit, this.caps, t, [0, 1.3, 2.45, 3.1]);
  },
});
  };

  FILM["site"] = (kit) => {
const { seg, eo, ei, eio, lerp } = kit;
const SITE_TICKS = [8, 10, 9, 12, 11, 14, 16, 13, 11, 9, 8, 7, 8, 10, 12, 14, 12, 10, 9, 8, 10, 12, 11, 9, 8, 7];
const SITE_CARD_H = 292;
kit.scene('site', {
  init(kit) {
    const ticks = SITE_TICKS.map(() => '<i class="site-tick" style="display:block;width:3px;height:12px;border-radius:2px;background:color-mix(in srgb, var(--second) 16%, var(--card))"></i>').join('');
    const mic = '<svg viewBox="0 0 24 24" style="width:22px;height:22px"><rect x="9" y="3" width="6" height="11" rx="3" style="fill:none;stroke:var(--widget-ink);stroke-width:1.8"/><path d="M5.5 11 a6.5 6.5 0 0 0 13 0 M12 17.5 V21" style="fill:none;stroke:var(--widget-ink);stroke-width:1.8;stroke-linecap:round"/></svg>';
    const dot = '<i style="width:16px;height:16px;border-radius:50%;background:color-mix(in srgb, var(--second) 14%, var(--wash));display:block"></i>';
    const line = (w) => '<i style="display:block;height:14px;width:' + w + ';border-radius:7px;background:#EDF0F7"></i>';
    kit.stage.append(kit.h('<div class="ground">' +
      '<div class="site-cam" style="position:absolute;inset:0;transform-origin:690px 760px">' +
        '<div class="fk-card site-browser" style="left:100px;top:278px;width:1180px;height:854px;overflow:hidden;background:var(--wash);border-radius:44px">' +
          '<div style="height:112px;display:flex;align-items:center;gap:14px;padding:0 28px 0 38px">' + dot + dot + dot + '<span style="flex:1;margin-left:22px;padding:14px 28px;border-radius:999px;background:var(--card);border:1.5px solid var(--line);font-size:24px;color:color-mix(in srgb, var(--second) 70%, var(--card))">prelaunch.com/projects/keyboard-se</span></div>' +
          '<div style="position:absolute;left:12px;right:12px;top:112px;bottom:12px;background:var(--card);border:1.5px solid var(--line);border-radius:32px;overflow:hidden;font-family:Inter, var(--sans, system-ui, sans-serif);letter-spacing:-0.01em">' +
            '<div style="position:absolute;left:0;right:0;top:0;height:96px;box-sizing:border-box;padding:0 40px;display:flex;align-items:center;gap:30px;font-size:19px;color:#2D3748;border-bottom:1.5px solid #EDF0F7"><span style="font-size:26px;font-weight:600;letter-spacing:-0.02em;color:#1A202C">Prelaunch.com</span><span style="margin-left:auto">Explore Products</span><span style="padding:10px 18px;border-radius:8px;background:#EDF0F7">Login</span></div>' +
            '<div style="position:absolute;left:48px;top:128px;font-size:18px;color:#8A94A6">Explore Products / <span style="color:#2D3748">Keyboard SE</span></div>' +
            '<div class="site-photo" style="position:absolute;left:48px;top:176px;width:500px;height:380px;border-radius:24px;overflow:hidden;background-color:#EEEFF1;background-size:cover;background-position:52% 50%"></div>' +
            '<div style="position:absolute;left:48px;top:572px;display:flex;gap:14px"><i class="site-photo" style="display:block;width:157px;height:110px;border-radius:16px;background-color:#EEEFF1;background-size:cover;background-position:50% 50%;box-shadow:0 0 0 2px #1A202C"></i><i class="site-photo" style="display:block;width:157px;height:110px;border-radius:16px;background-color:#EEEFF1;background-size:240% auto;background-position:22% 45%"></i><i class="site-photo" style="display:block;width:157px;height:110px;border-radius:16px;background-color:#EEEFF1;background-size:240% auto;background-position:88% 62%"></i></div>' +
            '<div style="position:absolute;left:590px;width:518px;top:176px;display:flex;flex-direction:column;gap:14px"><span style="font-size:46px;font-weight:600;letter-spacing:-0.025em;color:#1A202C">Keyboard SE</span><span style="font-size:22px;line-height:1.5;color:#4A5568">Enhance gaming, programming, and typing with the Keyboard SE.</span></div>' +
            // the inline Frank widget opens inside the product column
            '<div class="site-slot" style="position:absolute;left:590px;width:518px;top:352px;height:0;overflow:hidden;border-radius:28px">' +
              '<div class="site-inline" style="position:absolute;left:2px;right:2px;top:2px;height:' + (SITE_CARD_H - 4) + 'px;box-sizing:border-box;padding:28px 30px;border-radius:26px;background:var(--card);box-shadow:0 0 0 1.5px var(--line);font-family:var(--sans, system-ui, sans-serif);letter-spacing:-0.005em;display:flex;flex-direction:column">' +
                // header: Frank, the kind of chat, and how long it takes
                '<div style="height:56px;display:flex;align-items:center;gap:14px">' +
                  '<div class="site-av" style="flex:none;width:56px;height:56px;border-radius:50%;background:var(--lime-soft);display:grid;place-items:center;box-shadow:0 0 0 3px var(--main)">' + W.glasses('site-g', 34) + '</div>' +
                  '<span style="font-size:21px;font-weight:500;color:var(--ink-soft)">Frank <span style="font-weight:400;color:var(--muted-fg)">· Voice chat</span></span>' +
                  '<span style="margin-left:auto;padding:5px 14px;border-radius:999px;background:var(--wash);font-size:18px;color:var(--ink-soft)">2 min</span>' +
                '</div>' +
                // the question, on one line each
                '<div style="margin-top:18px;font-size:28px;font-weight:500;letter-spacing:-0.02em;line-height:1.2;color:var(--widget-ink)">Got two minutes?</div>' +
                '<div style="margin-top:4px;font-size:21px;line-height:1.45;white-space:nowrap;color:color-mix(in srgb, var(--widget-ink) 62%, var(--card))">What would make you buy this keyboard?</div>' +
                // one voice bar: the waveform and the button live together
                '<div style="margin-top:auto;height:72px;box-sizing:border-box;display:flex;align-items:center;gap:16px;padding:0">' +
                  '<div style="flex:1;height:40px;display:flex;align-items:center;justify-content:space-between;padding-right:6px">' + ticks + '</div>' +
                  '<div class="site-btn" style="display:flex;align-items:center;gap:14px;height:56px;padding:0 6px 0 24px;border-radius:999px;background:var(--widget-ink);color:var(--card)"><span class="fk-stack" style="justify-items:start"><span class="site-start" style="font-size:21px;font-weight:500;white-space:nowrap">Start interview</span><span class="site-live" style="font-size:21px;font-weight:500;font-variant-numeric:tabular-nums;white-space:nowrap">Listening <span class="site-time" style="color:var(--main)">0:01</span></span></span><span class="site-mic" style="width:44px;height:44px;border-radius:50%;background:var(--main);display:grid;place-items:center">' + mic + '</span></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            // what follows on the page moves down as Frank opens
            '<div class="site-below" style="position:absolute;left:590px;width:518px;top:360px;display:flex;flex-direction:column;gap:14px">' +
              '<span style="font-size:20px;font-weight:600;color:#1A202C;margin-top:12px">Details</span>' +
              '<span style="font-size:20px;line-height:1.6;color:#4A5568">75% layout with hot-swappable switches<br>Clear polycarbonate case<br>USB-C and Bluetooth, up to 3 devices</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="site-plus fk-pill" style="position:absolute;left:1026px;top:726px;font-size:22px;padding:8px 20px;background:var(--card)">+1 interview</div>' +
        W.cursor('site-cursor') +
      '</div>' + W.caps(['Frank sits inside your page', 'It opens right on the product', 'They answer out loud', 'Each answer becomes an interview']) + '</div>'));
    const q = (s) => kit.stage.querySelector(s), all = (s) => [...kit.stage.querySelectorAll(s)];
    this.g = W.specs(kit.stage, 'site-g');
    // the real Keyboard SE photo, from prelaunch.com
    const photo = kit.assets.url('keyboard-se.jpg');
    all('.site-photo').forEach((el) => { el.style.backgroundImage = 'url(' + photo + ')'; });
    Object.assign(this, { cam: q('.site-cam'), slot: q('.site-slot'), below: q('.site-below'), inline: q('.site-inline'), av: q('.site-av'), ticks: all('.site-tick'), btn: q('.site-btn'), start: q('.site-start'), live: q('.site-live'), time: q('.site-time'), mic: q('.site-mic'), plus: q('.site-plus'), cur: q('.site-cursor'), caps: all('.fk-cap') });
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1, 1.03, eio(seg(t, 0, 8))).toFixed(4) + ')';
    // Frank opens inside the product column; the details below make room
    const open = eio(seg(t, 1.2, 1.95));
    this.slot.style.height = (SITE_CARD_H * open).toFixed(1) + 'px';
    this.below.style.transform = 'translateY(' + ((SITE_CARD_H + 10) * open).toFixed(1) + 'px)';
    this.below.style.opacity = 1 - eo(seg(t, 1.1, 1.6)); // the details step aside for Frank
    const c = eo(seg(t, 1.6, 2.2));
    this.inline.style.opacity = c;
    this.inline.style.transform = 'translateY(' + (10 * (1 - c)).toFixed(1) + 'px)';
    const hi = Math.sin(Math.PI * seg(t, 2.0, 3.0));
    this.inline.style.boxShadow = '0 0 0 1.5px var(--line), inset 0 0 0 ' + (4 * hi).toFixed(1) + 'px color-mix(in srgb, var(--main) ' + Math.round(70 * hi) + '%, transparent)';
    // the visitor presses Start interview, right there on the product
    W.moveCursor(kit, this.cur, t, [{ t: 0.2, x: 1100, y: 1228 }, { t: 0.9, x: 520, y: 778 }, { t: 1.6, x: 880, y: 778 }, { t: 3.4, x: 1020, y: 950 }, { t: 4.4, x: 900, y: 1178 }], [3.55], 4.1);
    this.btn.style.transform = 'scale(' + (1 - 0.04 * Math.sin(Math.PI * seg(t, 3.48, 3.7))).toFixed(3) + ')';
    W.swap(kit, this.start, this.live, t, 3.65);
    this.time.textContent = '0:0' + Math.max(1, Math.min(9, Math.floor(t - 3.6) + 1));
    // Frank listens: the ticks become a live waveform, the ring breathes
    const on = eio(seg(t, 3.7, 4.2));
    this.ticks.forEach((el, i) => {
      const idle = SITE_TICKS[i], wave = 6 + 22 * Math.abs(Math.sin(t * 3.1 + i * 0.45) * Math.sin(t * 1.7 + i * 0.19));
      el.style.height = lerp(idle, wave, on).toFixed(1) + 'px';
      el.style.background = 'color-mix(in srgb, var(--second) ' + Math.round(lerp(16, 42, on)) + '%, var(--card))';
    });
    const ring = 3 + 5 * on * (0.5 + 0.5 * Math.sin(t * 3.4));
    this.av.style.boxShadow = '0 0 0 3px var(--main), 0 0 0 ' + (3 + ring).toFixed(1) + 'px color-mix(in srgb, var(--main) ' + Math.round(45 * on) + '%, transparent)';
    this.mic.style.transform = 'scale(' + (1 + 0.05 * on * Math.sin(t * 3.4)).toFixed(3) + ')';
    this.g.set(t, { blinks: [2.4, 5.6], brow: 6 * eo(seg(t, 3.7, 4.1)), dy: 0 });
    // the answer lands as an interview
    const p = eo(seg(t, 6.2, 6.7));
    this.plus.style.opacity = p;
    this.plus.style.transform = 'translateY(' + (16 * (1 - p)).toFixed(1) + 'px)';
    W.capsRender(kit, this.caps, t, [0, 1.3, 3.7, 6.2]);
  },
});

  };

  FILM["panel"] = (kit) => {
const { seg, eo, ei, eio, eob, lerp } = kit;
const PANEL_PICKS = [18, 52, 70];
kit.scene('panel', {
  init(kit) {
    const r = kit.rng(7);
    this.dots = [];
    let field = '';
    for (let row = 0; row < 5; row++) for (let col = 0; col < 15; col++) {
      const x = 215 + col * 68 + (row % 2 ? 18 : -6), y = 520 + row * 68, i = this.dots.length;
      const m = PANEL_PICKS.includes(i) || r() < 0.2;
      this.dots.push({ x, y, m, j: r() });
      field += '<svg class="panel-dot" viewBox="0 0 44 44" style="position:absolute;left:' + (x - 22) + 'px;top:' + (y - 22) + 'px;width:44px;height:44px;overflow:visible"><circle class="panel-ring" cx="22" cy="24" r="27" style="fill:var(--lav-soft);stroke:var(--lav);stroke-width:2"/><circle cx="22" cy="14" r="8" style="fill:currentColor"/><path d="M7 40 Q7 25 22 25 Q37 25 37 40 Z" style="fill:currentColor"/></svg>';
    }
    const chip = (s) => '<span class="fk-chip panel-chip" style="background:color-mix(in srgb, var(--card) 70%, transparent);border-color:var(--line);color:var(--ink-soft);font-weight:400;font-size:24px;padding:8px 20px 8px 16px"><i style="width:10px;height:10px;border-radius:50%;background:var(--lime-strong);display:block"></i>' + s + '</span>';
    const person = (ini, name, role) => '<div class="fk-person panel-row"><div class="fk-av" style="width:72px;height:72px;font-size:24px;background:var(--lav-soft);border-color:var(--lav);color:var(--lav-deep)">' + ini + '</div><div class="fk-who"><span>' + name + '</span><small>' + role + '</small></div><div class="fk-stack" style="justify-items:end"><span class="fk-pill wait panel-wait">Inviting…</span><span class="fk-pill panel-ok">Invited</span></div></div>';
    const flyers = PANEL_PICKS.map(() => '<div class="panel-fly" style="position:absolute;left:0;top:0;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;background:var(--lav);box-shadow:0 8px 20px rgba(52,29,97,.25)"></div>').join('');
    kit.stage.append(kit.h('<div class="ground">' +
      '<div class="panel-cam" style="position:absolute;inset:0;transform-origin:690px 760px">' +
        '<div style="position:absolute;left:150px;right:150px;top:260px;display:flex;flex-direction:column;align-items:center;gap:26px;text-align:center"><div class="fk-serif" style="font-size:46px">Who do you want to hear from?</div><div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px">' + chip('Product managers') + chip('B2B SaaS') + chip('Europe') + chip('5+ years') + '</div></div>' +
        '<div class="panel-field">' + field + '</div>' +
        '<div class="panel-specs" style="position:absolute;left:0;top:0;filter:drop-shadow(0 10px 18px rgba(42,50,30,.18))">' + W.glasses('panel-g', 220, 'color-mix(in srgb, var(--main) 38%, transparent)') + '</div>' +
        
        '<div class="fk-card panel-list" style="left:150px;top:880px;width:1080px;padding:4px 40px 12px">' + '<div style="display:flex;align-items:baseline;gap:16px;padding:28px 0 18px;border-bottom:1.5px solid var(--wash)"><span class="panel-n" style="font-size:60px;line-height:1;font-weight:500;letter-spacing:-0.02em;color:var(--second);font-variant-numeric:tabular-nums">1,284</span><span style="font-size:28px;color:var(--muted-fg)">people in the panel match</span></div>' + person('LS', 'Lena S.', 'PM · Berlin') + person('MD', 'Marco D.', 'Senior PM · Lisbon') + person('JV', 'Jonas V.', 'Product lead · Amsterdam') + '</div>' +
        flyers +
      '</div>' + W.caps(['Tell Frank who you need', 'Frank searches the panel', 'Invites go out for you']) + '</div>'));
    const q = (s) => kit.stage.querySelector(s), all = (s) => [...kit.stage.querySelectorAll(s)];
    this.g = W.specs(kit.stage, 'panel-g');
    const els = all('.panel-dot'), rings = all('.panel-ring');
    this.dots.forEach((d, i) => { d.el = els[i]; d.ring = rings[i]; });
    Object.assign(this, { cam: q('.panel-cam'), chips: all('.panel-chip'), specs: q('.panel-specs'), n: q('.panel-n'), list: q('.panel-list'), rows: all('.panel-row'), wait: all('.panel-wait'), ok: all('.panel-ok'), fly: all('.panel-fly'), caps: all('.fk-cap') });
  },
  render(t) {
    t = t * 0.75; // three quarters speed: 8 s of film for 6 s of action
    this.cam.style.transform = 'scale(' + lerp(1, 1.025, eio(seg(t, 0, 6))).toFixed(4) + ')';
    this.chips.forEach((el, i) => W.pop(kit, el, t, 0.45 + i * 0.3));
    // Frank sweeps the crowd like a lens; each person resolves as the glasses pass
    const s = eio(seg(t, 0.6, 2.9)), gx = lerp(120, 1260, s), gy = 690 + 18 * Math.sin(s * Math.PI * 2);
    const away = eio(seg(t, 2.9, 3.4));
    this.specs.style.transform = 'translate(' + (gx - 110).toFixed(1) + 'px,' + (gy - 71 - 40 * away).toFixed(1) + 'px) rotate(' + (-4 * Math.sin(s * Math.PI * 3)).toFixed(2) + 'deg)';
    this.specs.style.opacity = eo(seg(t, 0.3, 0.7)) * (1 - away);
    this.g.set(t, { blinks: [0.8, 2.2], dx: 6, brow: 4 + 4 * Math.sin(t * 3) });
    this.dots.forEach((d, i) => {
      const rt = 0.6 + (d.x - 120) / 1140 * 2.3 - 0.15, p = eo(seg(t, rt, rt + 0.3));
      const pick = PANEL_PICKS.indexOf(i);
      const breathe = 1 + 0.03 * Math.sin(t * 2 + d.j * 6);
      if (d.m) {
        d.el.style.opacity = 1;
        d.el.style.color = 'color-mix(in srgb, var(--lime-deep) ' + Math.round(35 + 65 * p) + '%, var(--ground))';
        d.el.style.transform = 'scale(' + ((1 + 0.15 * p) * breathe).toFixed(3) + ')';
      } else {
        d.el.style.color = 'color-mix(in srgb, var(--accent) 35%, var(--ground))';
        d.el.style.opacity = 1 - 0.8 * p;
        d.el.style.transform = 'scale(' + ((1 - 0.15 * p) * breathe).toFixed(3) + ')';
      }
      d.ring.style.opacity = pick < 0 ? 0 : eo(seg(t, 3.0 + pick * 0.15, 3.3 + pick * 0.15)) * (1 - seg(t, 3.4 + pick * 0.3, 3.5 + pick * 0.3));
      if (pick >= 0) {
        const a = 3.4 + pick * 0.3, f = eio(seg(t, a, a + 0.6)), el = this.fly[pick];
        const tx = 226, ty = 1044 + pick * 105.5, mx = (d.x + tx) / 2 - 120, my = Math.min(d.y, ty) - 60;
        const x = (1 - f) * (1 - f) * d.x + 2 * (1 - f) * f * mx + f * f * tx, y = (1 - f) * (1 - f) * d.y + 2 * (1 - f) * f * my + f * f * ty;
        el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + (1 + 0.3 * Math.sin(Math.PI * f)).toFixed(3) + ')';
        el.style.opacity = (t >= a ? 1 : 0) * (1 - seg(t, a + 0.55, a + 0.7));
        if (t >= a) d.el.style.opacity = 0.25;
        W.rise(kit, this.rows[pick], t, a + 0.45, 12);
        W.swap(kit, this.wait[pick], this.ok[pick], t, a + 1.0);
      }
    });
    kit.count(this.n, t, 0.8, 2.9, { from: 9840 });
    W.rise(kit, this.list, t, 0.55, 30);
    W.capsRender(kit, this.caps, t, [0, 1.3, 3.15]);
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
