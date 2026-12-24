// 🎬 かいせつ どうがの がめん（1280×720）を、アプリの ページの うえに かさねて つくる
// ブロックは じぶんで かく（ほんものの Blockly の かわり）。ばんめんは アプリの #board を そのまま うつす
(function () {
  const EN = () => LANG === 'en';
  const css = `
  #vk{position:fixed;left:0;top:0;width:1280px;height:720px;z-index:99999;overflow:hidden;font-family:'Noto Sans CJK JP','Noto Color Emoji',sans-serif;color:#fff}
  #vk .hdr{position:absolute;left:0;top:0;width:1280px;height:64px;display:flex;align-items:center;gap:14px;padding:0 24px;box-sizing:border-box;font-size:28px;font-weight:700;text-shadow:3px 3px 0 #0006}
  #vk .hdr .st{margin-left:auto;font-size:24px;background:#0005;padding:6px 16px;border-radius:8px}
  #vk .ws{position:absolute;left:24px;top:82px;width:660px;height:500px;border:4px solid #000;box-sizing:border-box;overflow:hidden}
  #vk .wsin{position:absolute;left:18px;top:18px;transform-origin:0 0;display:flex;gap:34px;align-items:flex-start}
  #vk .bd{position:absolute;left:712px;top:82px;width:540px;height:540px;border:6px solid #3b3220;outline:3px solid #000;box-sizing:content-box;background:#000}
  #vk .stat{position:absolute;left:706px;top:634px;width:556px;text-align:center;font-size:20px;color:#ffe08a;text-shadow:2px 2px 0 #000}
  #vk .cap{position:absolute;left:24px;top:596px;width:660px;height:112px;box-sizing:border-box;padding:6px 16px;background:#000000b0;border:3px solid #000;font-size:24px;line-height:1.35;display:flex;align-items:center;justify-content:center;text-align:center}
  #vk .cap.ok{background:#1e6b2acc}#vk .cap.ng{background:#8e1f1fcc}
  #vk .card{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:22px;text-align:center;padding:60px;box-sizing:border-box}
  #vk .card .big{font-size:54px;font-weight:700;text-shadow:4px 4px 0 #0007}
  #vk .card .sub{font-size:32px;max-width:1000px;line-height:1.5;background:#0006;padding:14px 28px;border-radius:12px}
  #vk .card .app{font-size:30px;opacity:.9}
  #vk .fact{position:absolute;left:730px;top:380px;width:504px;box-sizing:border-box;padding:14px 18px;background:#fffbea;color:#2b2b2b;border:4px solid #c9a227;font-size:21px;line-height:1.5;display:none}
  #vk .fact b{color:#7a5a00;display:block;margin-bottom:4px}
  /* ブロック */
  .vb{display:flex;flex-direction:column;align-items:flex-start}
  .vb .st{display:inline-flex;align-items:center;gap:10px;min-height:56px;padding:0 22px;font-size:27px;color:#fff;box-sizing:border-box;border:3px solid;border-color:#ffffff55 #00000055 #00000055 #ffffff55;border-radius:4px;white-space:nowrap;margin:2px 0}
  .vb .c{display:flex;flex-direction:column;align-items:flex-start;margin:2px 0}
  .vb .c .hd{display:inline-flex;align-items:center;gap:10px;min-height:62px;padding:0 22px;font-size:27px;white-space:nowrap}
  .vb .c .mid{display:inline-flex;align-items:center;min-height:44px;padding:0 22px;font-size:25px;white-space:nowrap}
  .vb .c .vrow{display:flex;align-items:stretch}
  .vb .c .varm{width:36px;flex:none}
  .vb .c .vbody{padding:4px 0 4px 6px;min-height:40px;display:flex;flex-direction:column;align-items:flex-start}
  .vb .c .ft{width:230px;height:26px}
  .vb .num{display:inline-flex;align-items:center;justify-content:center;min-width:56px;height:44px;padding:0 10px;background:#fff;color:#333;border-radius:8px;font-weight:700;font-size:26px}
  .vb .hat{border-radius:22px 22px 4px 4px;min-height:64px}
  .vb .on{outline:6px solid #ffd400;outline-offset:2px;box-shadow:0 0 0 12px #ffd40055;position:relative;z-index:2}
  .vgap{height:26px}
  .cmp .st{min-height:40px!important;margin:1px 0!important}.cmp .c .hd{min-height:42px!important}.cmp .c .mid{min-height:30px!important}
  .cmp .c .ft{height:12px!important}.cmp .c .vbody{padding:2px 0 2px 4px!important;min-height:20px!important}.cmp .c .varm{width:26px!important}.cmp .hat{min-height:44px!important}
  /* Python */
  #vk .code{position:absolute;left:24px;top:82px;width:660px;height:500px;background:#1e2430;border:4px solid #000;box-sizing:border-box;padding:16px 0;font:26px/1.55 'DejaVu Sans Mono','Noto Sans CJK JP',monospace;overflow:hidden}
  #vk .code .ln{display:flex;white-space:pre;padding-right:12px}
  #vk .code .no{width:56px;text-align:right;padding-right:16px;color:#6b7385;flex:none}
  #vk .code .ln.on{background:#ffd40040;box-shadow:inset 6px 0 0 #ffd400}
  #vk .code .ln.hide{visibility:hidden}
  #vk .code .kw{color:#ff9d5c}#vk .code .fn{color:#7fd1ff}#vk .code .nm{color:#c3e88d}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const vk = document.createElement('div'); vk.id = 'vk';
  vk.innerHTML = `<div class="hdr"><span class="ap"></span><span class="st"></span></div>
    <div class="ws"><div class="wsin"></div></div><div class="code" style="display:none"></div>
    <canvas class="bd" width="540" height="540"></canvas><div class="stat"></div><div class="cap"></div><div class="fact"></div>
    <div class="card"><div class="app"></div><div class="big"></div><div class="sub"></div></div>`;
  document.body.appendChild(vk);
  const $ = (s) => vk.querySelector(s);
  const CS = getComputedStyle(document.documentElement);
  vk.style.background = CS.getPropertyValue('--page-bg') || '#173c5e';
  $('.hdr').style.background = CS.getPropertyValue('--hdr-bg') || '#1d5a8c';
  $('.card').style.background = CS.getPropertyValue('--page-bg') || '#173c5e';

  // ---- ブロックを かく ----
  const DEFS = window.__blockDefs || {};
  const LOOPC = () => (typeof COL !== 'undefined' && COL.loop) || '#5ba55b', FUNCC = () => (typeof COL !== 'undefined' && COL.func) || '#995ba5';
  const colourOf = (ty) => ty === 'controls_repeat_ext' || ty === 'controls_for' ? LOOPC() : ty === 'tw_callp' || ty === 'tw_call' || /_call$/.test(ty) ? ((DEFS[ty] && DEFS[ty].colour) || FUNCC()) : (DEFS[ty] && DEFS[ty].colour) || '#666';
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = (v) => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
  const numBox = (v) => `<span class="num">${v}</span>`;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const vname = (v) => v && typeof v === 'object' ? String(v.name || v.id).replace(/^v_/, '') : String(v);
  function valHtml(c) {
    if (!c) return numBox('');
    if (c.type === 'math_number') return numBox(c.fields.NUM);
    if (c.type === 'variables_get') return `<span class="num" style="background:#a55b80;color:#fff">${esc(vname(c.fields.VAR))}</span>`;
    if (c.type === 'math_arithmetic') { const op = { ADD: '+', MINUS: '−', MULTIPLY: '×', DIVIDE: '÷', POWER: '^' }[c.fields.OP] || '+'; return `<span class="num" style="background:#5b67a5;color:#fff;gap:6px">${valHtml(c.inputs.A)} ${op} ${valHtml(c.inputs.B)}</span>`; }
    if (c.type === 'math_random_int') return `<span class="num" style="background:#5b67a5;color:#fff">${EN() ? 'random' : 'ランダム'} ${valHtml(c.inputs.FROM)}〜${valHtml(c.inputs.TO)}</span>`;
    return numBox(c.type);
  }
  function label(b) {
    const ty = b.type;
    if (ty === 'controls_repeat_ext') { const n = valHtml(b.inputs.TIMES); return EN() ? `repeat ${n} times` : `${n} かい くりかえす`; }
    if (ty === 'controls_for') { const v = esc(vname(b.fields.VAR)), a = valHtml(b.inputs.FROM), z = valHtml(b.inputs.TO), s = valHtml(b.inputs.BY);
      return EN() ? `count with ${v} from ${a} to ${z} by ${s}` : `${v} を ${a} から ${z} まで ${s} ずつ かぞえる`; }
    if (ty === 'tw_callp') { const [a, m, z] = t('bCallP').split(/%1|%2/); return `${esc(a)}${esc(b.fields.NAME)}${esc(m)} ${numBox(b.fields.N)} ${esc(z)}`; }
    if (ty === 'tw_call') return esc(t('bCall').replace('%1', b.fields.NAME));
    const d = DEFS[ty]; if (!d) { if (b.fields && b.fields.NAME != null) { let c = ''; try { c = t('bCall'); } catch (e) {} return esc(c && c !== 'bCall' && c.includes('%1') ? c.replace('%1', b.fields.NAME) : '⭐ ' + b.fields.NAME); } return esc(ty); }
    return d.message0.split(/(%\d)/).map((p) => {
      const m = p.match(/^%(\d)$/); if (!m) return esc(p);
      const a = (d.args0 || [])[Number(m[1]) - 1]; if (!a) return '';
      if (a.type === 'field_dropdown') { const v = b.fields[a.name], o = (Array.isArray(a.options) ? a.options : []).find((x) => x[1] === v); return `<span class="num">${esc(o ? o[0] : v)}</span>`; }
      if (a.type === 'input_value') return valHtml(b.inputs[a.name]);
      return a.type === 'field_number' ? numBox(b.fields[a.name] ?? a.value) : esc(b.fields[a.name] ?? a.text ?? '');
    }).join('');
  }
  function one(b) {
    const col = colourOf(b.type);
    const d = DEFS[b.type] || {};
    const stmts = ['DO', 'ELSE'].filter((k) => k in b.inputs || (d.args1 && k === 'DO') || (d.args2 && k === 'ELSE'));
    const isHat = /_defp?$/.test(b.type);
    if (!stmts.length && b.type !== 'controls_repeat_ext') return `<div class="st" data-id="${b.id}" style="background:${col}">${label(b)}</div>`;
    const arm = `background:${col}`, dark = shade(col, 0.82);
    let h = `<div class="c" data-id="${b.id}"><div class="hd ${isHat ? 'hat' : ''}" style="${arm}">${label(b)}</div>`;
    h += `<div class="vrow"><div class="varm" style="${arm}"></div><div class="vbody">${chain(b.inputs.DO)}</div></div>`;
    if (d.args2) h += `<div class="mid" style="${arm}">${esc(d.message2 ? d.message2.replace(/%\d/g, '').trim() : t('bElse'))}</div><div class="vrow"><div class="varm" style="${arm}"></div><div class="vbody">${chain(b.inputs.ELSE)}</div></div>`;
    h += `<div class="ft" style="background:${col};border-bottom:3px solid ${dark}"></div></div>`;
    return h;
  }
  function chain(b, limit) { let h = ''; for (let x = b; x; x = x.next) { if (limit && !limit.has(x.id)) break; h += one(x); } return h; }
  // tops：スタックの ならび。shown：みせる ブロックの id（ならべていく とき）
  function blocksHtml(tops, shown) {
    const vis = (b) => !shown || shown.has(b.id);
    const prune = (b) => { if (!b || !vis(b)) return null; const c = { ...b, inputs: {} }; for (const [k, v] of Object.entries(b.inputs)) c.inputs[k] = v && v.shadow ? v : prune(v); c.next = prune(b.next); return c; };
    const parts = [];
    tops.forEach((tp) => {
      const p = prune(tp); if (!p) return;
      const hat = /_defp?$/.test(tp.type) ? '' : `<div class="st hat" style="background:#2f6e4a">▶ ${EN() ? 'when Run is pressed' : 'じっこう したら'}</div>`;
      parts.push(`<div class="vb">${hat}${chain(p)}</div>`);
    });
    return parts.join('');
  }
  function fit() {
    const ws = $('.ws'), inn = $('.wsin');
    inn.classList.remove('cmp');
    inn.style.transform = 'none';
    const sc = () => Math.min(1, (ws.clientWidth - 36) / inn.scrollWidth, (ws.clientHeight - 36) / inn.scrollHeight);
    inn.style.flexDirection = 'row'; const k1 = sc();
    inn.style.flexDirection = 'column'; const k2 = sc();
    inn.style.flexDirection = k1 > k2 ? 'row' : 'column';
    inn.style.transform = `scale(${Math.max(k1, k2)})`;
    if (Math.max(k1, k2) < 0.62 && !inn.__cmp) {   // ふかい「もし」の いれこ：ブロックを ひくく して もういちど
      inn.__cmp = true; inn.classList.add('cmp'); inn.style.transform = 'none';
      inn.style.flexDirection = 'row'; const c1 = sc(); inn.style.flexDirection = 'column'; const c2 = sc();
      inn.style.flexDirection = c1 > c2 ? 'row' : 'column'; inn.style.transform = `scale(${Math.max(c1, c2)})`; inn.__cmp = false;
    }
  }
  const VK = {
    order: [],
    setApp(name, stage) { $('.ap').textContent = name; $('.st').textContent = stage; $('.card .app').textContent = name; },
    card(on, big, sub) { $('.card').style.display = on ? 'flex' : 'none'; if (on) { $('.card .big').textContent = big; $('.card .sub').textContent = sub || ''; $('.card .sub').style.display = sub ? '' : 'none'; } },
    cap(text, cls) {
      const c = $('.cap'), n = text.length * (EN() ? 0.55 : 1);
      c.textContent = text; c.className = 'cap ' + (cls || ''); c.style.fontSize = (n > 80 ? 19 : n > 56 ? 21 : 24) + 'px';
    },
    // いろいろな アプリ：かさなった キャンバスを 1まいに して うつす
    boardOf(ids, stat) {
      const c = $('.bd'), x = c.getContext('2d'); x.imageSmoothingEnabled = false;
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, 540, 540);
      ids.forEach((id) => { const e = document.getElementById(id); if (e && e.width) x.drawImage(e, 0, 0, 540, 540); });
      $('.stat').textContent = stat || '';
    },
    board() {
      const c = $('.bd'), x = c.getContext('2d'); x.imageSmoothingEnabled = false;
      x.drawImage(document.getElementById('board'), 0, 0, 540, 540);
      const s = document.getElementById('townCount'); $('.stat').textContent = s ? s.textContent : '';
    },
    blocks(tops, shownIds, hl) {
      $('.ws').style.display = ''; $('.code').style.display = 'none';
      $('.ws').style.background = (typeof TOWN !== 'undefined' && TOWN.wsBg) || window.__wsBg || '#1e2b3a';
      $('.wsin').innerHTML = blocksHtml(tops, shownIds ? new Set(shownIds) : null);
      if (hl) { const e = $(`.wsin [data-id="${hl}"]`); if (e) (e.classList.contains('c') ? e.querySelector('.hd') : e).classList.add('on'); }
      fit();
    },
    // ブロックの ならび（ならべる じゅんばん）
    flatten(tops) { const out = []; const walk = (b) => { for (let x = b; x; x = x.next) { out.push(x.id); Object.values(x.inputs).forEach((v) => v && !v.shadow && walk(v)); } }; tops.forEach(walk); return out; },
    code(lines, shownN, hlLine) {
      $('.ws').style.display = 'none'; const c = $('.code'); c.style.display = '';
      const hi = (s) => esc(s).replace(/\b(for|in|while|not|if|elif|else|def|and)\b/g, '<span class="kw">$1</span>').replace(/\b([a-z_]+)(?=\()/g, '<span class="fn">$1</span>').replace(/\b(\d+)\b/g, '<span class="nm">$1</span>');
      c.innerHTML = lines.map((l, i) => `<div class="ln ${i < shownN ? '' : 'hide'} ${hlLine === i + 1 ? 'on' : ''}"><span class="no">${i + 1}</span><span>${hi(l) || ' '}</span></div>`).join('');
    },
    fact(f) { const e = $('.fact'); if (!f) { e.style.display = 'none'; return; } e.innerHTML = `<b>${esc(t('factHead'))}：${esc(L(f, 'title'))}</b>${esc(L(f, 'text'))}`; e.style.display = 'block'; }
  };
  window.VK = VK;
})();
