// テストよう の ちいさな Blockly（オフラインで ページを うごかす ため）。ほんものの かわりに ブロックを JSON の まま あつかう
(function () {
  let uid = 0;
  const listeners = [];
  const defs = {};
  class Field { constructor(v) { this.v = v; } getValue() { return this.v; } }
  const B = {
    Msg: {}, Blocks: {}, Themes: { Classic: {} },
    Theme: { defineTheme: (n, o) => o },
    FieldDropdown: class extends Field { constructor(f) { super(null); this.f = f; } },
    FieldNumber: class extends Field {},
    common: { defineBlocksWithJsonArray: (arr) => arr.forEach((d) => { defs[d.type] = d; }) },
    svgResize() {},
    serialization: { workspaces: {} }
  };
  function mk(j, parent) {
    if (!j) return null;
    const b = { type: j.type, id: j.id || ('b' + (++uid)), fields: j.fields || {}, inputs: {}, next: null, shadow: !!j.__shadow };
    b.getFieldValue = (k) => { const v = b.fields[k]; return v && typeof v === 'object' ? v.name : v; };
    b.isShadow = () => b.shadow;
    for (const [k, inp] of Object.entries(j.inputs || {})) {
      const blk = inp.block || (inp.shadow ? { ...inp.shadow, __shadow: true } : null);
      b.inputs[k] = mk(blk, b);
    }
    if (j.next && j.next.block) b.next = mk(j.next.block, b);
    return b;
  }
  function toJson(b) {
    if (!b) return null;
    const o = { type: b.type, id: b.id };
    if (Object.keys(b.fields).length) o.fields = b.fields;
    const ins = {};
    for (const [k, c] of Object.entries(b.inputs)) if (c) ins[k] = c.shadow ? { shadow: toJson(c) } : { block: toJson(c) };
    if (Object.keys(ins).length) o.inputs = ins;
    if (b.next) o.next = { block: toJson(b.next) };
    return o;
  }
  function all(b, out) { for (let x = b; x; x = x.next) { out.push(x); Object.values(x.inputs).forEach((c) => c && all(c, out)); } return out; }
  let tops = [];
  const ws = {
    addChangeListener: (f) => listeners.push(f),
    updateToolbox() {}, scrollCenter() {}, highlightBlock() {},
    clear() { tops = []; },
    getTopBlocks: () => tops.slice(),
    getAllBlocks: () => tops.flatMap((t) => all(t, [])),
    getBlocksByType: (ty) => tops.flatMap((t) => all(t, [])).filter((b) => b.type === ty)
  };
  B.inject = () => ws;
  B.serialization.workspaces.load = (j) => { tops = ((j.blocks || {}).blocks || []).map((x) => { const b = mk(x); b.x = x.x; b.y = x.y; return b; }); listeners.forEach((f) => f({})); };
  B.serialization.workspaces.save = () => ({ blocks: { languageVersion: 0, blocks: tops.map((b) => ({ ...toJson(b), x: b.x || 0, y: b.y || 0 })) }, variables: [] });
  // ブロック → JavaScript
  const gen = {
    forBlock: {}, STATEMENT_PREFIX: '', addReservedWords() {}, init() {}, finish: (c) => c,
    statementToCode(b, name) { const c = b.inputs[name]; return c ? this.chain(c) : ''; },
    chain(b) { let s = ''; for (let x = b; x; x = x.next) s += this.one(x); return s; },
    one(b) {
      const f = this.forBlock[b.type];
      if (b.type === 'controls_repeat_ext') {
        const n = this.valueToCode(b, 'TIMES') || '0';
        return this.STATEMENT_PREFIX.replace('%1', JSON.stringify(b.id)) + `for (var c${b.id}=0;c${b.id}<${n};c${b.id}++){if (typeof loopGuard === 'function') loopGuard();\n${this.statementToCode(b, 'DO')}}\n`;
      }
      if (b.type === 'controls_for') {
        const v = this.varName(b.fields.VAR);
        return this.STATEMENT_PREFIX.replace('%1', JSON.stringify(b.id)) + `for (var ${v} = ${this.valueToCode(b, 'FROM') || 0}; ${v} <= ${this.valueToCode(b, 'TO') || 0}; ${v} += ${this.valueToCode(b, 'BY') || 1}) {if (typeof loopGuard === 'function') loopGuard();\n${this.statementToCode(b, 'DO')}}\n`;
      }
      if (!f) throw new Error('no generator ' + b.type);
      return this.STATEMENT_PREFIX.replace('%1', JSON.stringify(b.id)) + f(b, this);
    },
    blockToCode(b) { return this.chain(b); },
    varName(v) { const n = v && typeof v === 'object' ? (v.name || v.id) : v; return String(n).replace(/[^A-Za-z0-9_$]/g, '_'); },
    valueToCode(b, name) {
      const c = b.inputs[name]; if (!c) return '';
      if (c.type === 'math_number') return String(c.fields.NUM);
      if (c.type === 'variables_get') return this.varName(c.fields.VAR);
      if (c.type === 'math_arithmetic') { const op = { ADD: '+', MINUS: '-', MULTIPLY: '*', DIVIDE: '/', POWER: '**' }[c.fields.OP] || '+'; return `(${this.valueToCode(c, 'A') || 0} ${op} ${this.valueToCode(c, 'B') || 0})`; }
      if (c.type === 'math_random_int') return `(Math.floor(Math.random() * ((${this.valueToCode(c, 'TO') || 0}) - (${this.valueToCode(c, 'FROM') || 0}) + 1)) + (${this.valueToCode(c, 'FROM') || 0}))`;
      const f = this.forBlock[c.type]; if (f) { const r = f(c, this); return Array.isArray(r) ? r[0] : r; }
      return '';
    },
    workspaceToCode(w) { if (this.init) this.init(w); const s = (w || ws).getTopBlocks().map((b) => this.chain(b)).join(''); return this.finish ? this.finish(s) : s; }
  };
  window.javascript = { javascriptGenerator: gen };
  window.Blockly = B;
  window.__blockDefs = defs;
})();
