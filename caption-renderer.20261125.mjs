import * as o from 'react';
import * as nC from 'react/jsx-runtime';
import {buildCaptionBlocks as originalBlocks,drawEstateLayer as originalPaint,splitCaptionText} from './caption-renderer.20261123.mjs';
function a(e, t) {
  if (null == e) return {};
  var n,
    o,
    r = function (e, t) {
      if (null == e) return {};
      var n = {};
      for (var o in e) if ({}.hasOwnProperty.call(e, o)) {
        if (-1 !== t.indexOf(o)) continue;
        n[o] = e[o];
      }
      return n;
    }(e, t);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (o = 0; o < i.length; o++) n = i[o], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}

function s(e, t) {
  (null == t || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}

function l(e) {
  if (Array.isArray(e)) return e;
}

function u(e, t) {
  if (e) {
    if ("string" == typeof e) return s(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(e, t) : void 0;
  }
}

function c() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}

function d(e) {
  return l(e) || function (e) {
    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e);
  }(e) || u(e) || c();
}

function p(e, t) {
  return l(e) || function (e, t) {
    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
    if (null != n) {
      var o,
        r,
        i,
        a,
        s = [],
        l = !0,
        u = !1;
      try {
        if (i = (n = n.call(e)).next, 0 === t) {
          if (Object(n) !== n) return;
          l = !1;
        } else for (; !(l = (o = i.call(n)).done) && (s.push(o.value), s.length !== t); l = !0);
      } catch (e) {
        u = !0, r = e;
      } finally {
        try {
          if (!l && null != n.return && (a = n.return(), Object(a) !== a)) return;
        } finally {
          if (u) throw r;
        }
      }
      return s;
    }
  }(e, t) || u(e, t) || c();
}

function h(e) {
  return h = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (e) {
    return typeof e;
  } : function (e) {
    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, h(e);
}

function f(e) {
  var t = function (e, t) {
    if ("object" != h(e) || !e) return e;
    var n = e[Symbol.toPrimitive];
    if (void 0 !== n) {
      var o = n.call(e, t || "default");
      if ("object" != h(o)) return o;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === t ? String : Number)(e);
  }(e, "string");
  return "symbol" == h(t) ? t : t + "";
}

function D(e, t, n) {
  return (t = f(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}

function m(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function (t) {
      return Object.getOwnPropertyDescriptor(e, t).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}

function F(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {};
    t % 2 ? m(Object(n), !0).forEach(function (t) {
      D(e, t, n[t]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach(function (t) {
      Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
    });
  }
  return e;
}

const tg = [{
  family: "Noto Sans Devanagari",
  subset: "devanagari",
  range: "\u0900-\u097f"
}, {
  family: "Noto Sans Bengali",
  subset: "bengali",
  range: "\u0980-\u09ff"
}, {
  family: "Noto Sans Gurmukhi",
  subset: "gurmukhi",
  range: "\u0a00-\u0a7f"
}, {
  family: "Noto Sans Gujarati",
  subset: "gujarati",
  range: "\u0a80-\u0aff"
}, {
  family: "Noto Sans Oriya",
  subset: "oriya",
  range: "\u0b00-\u0b7f"
}, {
  family: "Noto Sans Tamil",
  subset: "tamil",
  range: "\u0b80-\u0bff"
}, {
  family: "Noto Sans Telugu",
  subset: "telugu",
  range: "\u0c00-\u0c7f"
}, {
  family: "Noto Sans Kannada",
  subset: "kannada",
  range: "\u0c80-\u0cff"
}, {
  family: "Noto Sans Malayalam",
  subset: "malayalam",
  range: "\u0d00-\u0d7f"
}, {
  family: "Noto Nastaliq Urdu",
  subset: "arabic",
  range: "\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff"
}];

const ng = {
  devanagari: ["Noto Sans Devanagari", "Noto Serif Devanagari", "Amita", "Poppins", "Hind", "Mukta", "Baloo 2", "Teko", "Khand", "Rozha One", "Yatra One", "Kalam", "Martel", "Biryani", "Halant", "Sarpanch", "Modak", "Anek Devanagari"],
  bengali: ["Noto Sans Bengali", "Noto Serif Bengali", "Hind Siliguri", "Baloo Da 2", "Atma", "Galada", "Mina", "Tiro Bangla", "Anek Bangla"],
  gurmukhi: ["Noto Sans Gurmukhi", "Noto Serif Gurmukhi", "Mukta Mahee", "Baloo Paaji 2", "Anek Gurmukhi"],
  gujarati: ["Noto Sans Gujarati", "Noto Serif Gujarati", "Shrikhand", "Hind Vadodara", "Mukta Vaani", "Baloo Bhai 2", "Rasa", "Farsan", "Kumar One", "Kumar One Outline", "Anek Gujarati"],
  oriya: ["Noto Sans Oriya", "Noto Serif Oriya", "Baloo Bhaina 2", "Anek Odia"],
  tamil: ["Noto Sans Tamil", "Noto Serif Tamil", "Catamaran", "Hind Madurai", "Mukta Malar", "Baloo Thambi 2", "Pavanam", "Arima", "Kavivanar", "Meera Inimai", "Anek Tamil"],
  telugu: ["Noto Sans Telugu", "Noto Serif Telugu", "Hind Guntur", "Mallanna", "Mandali", "Baloo Tammudu 2", "Suranna", "Timmana", "Ramabhadra", "Gurajada", "Anek Telugu"],
  kannada: ["Noto Sans Kannada", "Noto Serif Kannada", "Baloo Tamma 2", "Benne", "Hubballi", "Akaya Kanadaka", "Tiro Kannada", "Anek Kannada"],
  malayalam: ["Noto Sans Malayalam", "Noto Serif Malayalam", "Manjari", "Gayathri", "Chilanka", "Baloo Chettan 2", "Anek Malayalam"],
  arabic: ["Noto Nastaliq Urdu", "Noto Sans Arabic", "Noto Kufi Arabic", "Amiri", "Lateef", "Scheherazade New", "Gulzar", "Rakkas", "Reem Kufi", "Cairo", "Almarai", "Tajawal"]
};

const og = (new Set(Object.values(ng).flat()), (() => {
  const e = new Map();
  for (const n of Object.entries(ng)) {
    var t = p(n, 2);
    const o = t[0],
      r = t[1];
    for (const t of r) {
      const n = t.toLowerCase();
      e.has(n) || e.set(n, new Set()), e.get(n).add(o);
    }
  }
  return e;
})());

function rg(e, t) {
  if (!e || !t) return !1;
  const n = String(e).split(",")[0].replace(/['"]/g, "").trim().toLowerCase(),
    o = og.get(n);
  return !(!o || !o.has(t));
}

const ug = tg.map(e => "'".concat(e.family, "'")).join(", ");

function cg(e, t, n) {
  const o = dg(t),
    r = o.filter(t => !rg(e, t.subset)).map(e => "'".concat(e.family, "'")).join(", ");
  if (!e || !String(e).trim()) {
    if (r && o.every(e => rg(n, e.subset))) return;
    return r ? "".concat(r, ", ").concat(ug, ", sans-serif") : void 0;
  }
  let i = String(e).trim();
  if (i.includes("Noto Sans Kannada")) return !r || i.startsWith(r) ? i : "".concat(r, ", ").concat(i);
  const a = /\b(sans-serif|serif|monospace|cursive)\s*$/.test(i) ? i.replace(/,?\s*(sans-serif|serif|monospace|cursive)\s*$/, "") : i;
  return i = "".concat(a, ", ").concat(ug, ", sans-serif"), r ? "".concat(r, ", ").concat(i) : i;
}

function dg(e) {
  const t = String(e || "");
  return t ? tg.filter(e => new RegExp("[".concat(e.range, "]")).test(t)) : [];
}

const pg = "#0DFB42";

const hg = "#04421A";

const fg = "#FFFFFF";

const Dg = [1, 2, 3];

const Fg = .59;

const gg = 1.55;

const xg = -.17;

const yg = -.355;

const Cg = .22;

const bg = .5;

const vg = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bg;
  const o = Number(t) - Number(e);
  if (!Number.isFinite(o) || o <= 0) return .3;
  const r = .55 * o / n;
  return Math.max(.3, Math.min(1, r));
};

const Eg = "#F6F78C";

const wg = 1.1;

const Ag = e => /(?:[0-9\xB2\xB3\xB9\xBC-\xBE\u0660-\u0669\u06F0-\u06F9\u07C0-\u07C9\u0966-\u096F\u09E6-\u09EF\u09F4-\u09F9\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0B72-\u0B77\u0BE6-\u0BF2\u0C66-\u0C6F\u0C78-\u0C7E\u0CE6-\u0CEF\u0D58-\u0D5E\u0D66-\u0D78\u0DE6-\u0DEF\u0E50-\u0E59\u0ED0-\u0ED9\u0F20-\u0F33\u1040-\u1049\u1090-\u1099\u1369-\u137C\u16EE-\u16F0\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1946-\u194F\u19D0-\u19DA\u1A80-\u1A89\u1A90-\u1A99\u1B50-\u1B59\u1BB0-\u1BB9\u1C40-\u1C49\u1C50-\u1C59\u2070\u2074-\u2079\u2080-\u2089\u2150-\u2182\u2185-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2CFD\u3007\u3021-\u3029\u3038-\u303A\u3192-\u3195\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\uA620-\uA629\uA6E6-\uA6EF\uA830-\uA835\uA8D0-\uA8D9\uA900-\uA909\uA9D0-\uA9D9\uA9F0-\uA9F9\uAA50-\uAA59\uABF0-\uABF9\uFF10-\uFF19]|\uD800[\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDEE1-\uDEFB\uDF20-\uDF23\uDF41\uDF4A\uDFD1-\uDFD5]|\uD801[\uDCA0-\uDCA9]|\uD802[\uDC58-\uDC5F\uDC79-\uDC7F\uDCA7-\uDCAF\uDCFB-\uDCFF\uDD16-\uDD1B\uDDBC\uDDBD\uDDC0-\uDDCF\uDDD2-\uDDFF\uDE40-\uDE48\uDE7D\uDE7E\uDE9D-\uDE9F\uDEEB-\uDEEF\uDF58-\uDF5F\uDF78-\uDF7F\uDFA9-\uDFAF]|\uD803[\uDCFA-\uDCFF\uDD30-\uDD39\uDD40-\uDD49\uDE60-\uDE7E\uDF1D-\uDF26\uDF51-\uDF54\uDFC5-\uDFCB]|\uD804[\uDC52-\uDC6F\uDCF0-\uDCF9\uDD36-\uDD3F\uDDD0-\uDDD9\uDDE1-\uDDF4\uDEF0-\uDEF9]|\uD805[\uDC50-\uDC59\uDCD0-\uDCD9\uDE50-\uDE59\uDEC0-\uDEC9\uDED0-\uDEE3\uDF30-\uDF3B]|\uD806[\uDCE0-\uDCF2\uDD50-\uDD59\uDFF0-\uDFF9]|\uD807[\uDC50-\uDC6C\uDD50-\uDD59\uDDA0-\uDDA9\uDDE0-\uDDE9\uDF50-\uDF59\uDFC0-\uDFD4]|\uD809[\uDC00-\uDC6E]|\uD818[\uDD30-\uDD39]|\uD81A[\uDE60-\uDE69\uDEC0-\uDEC9\uDF50-\uDF59\uDF5B-\uDF61]|\uD81B[\uDD70-\uDD79\uDE80-\uDE96\uDFF4-\uDFF6]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDFCE-\uDFFF]|\uD838[\uDD40-\uDD49\uDEF0-\uDEF9]|\uD839[\uDCF0-\uDCF9\uDDF1-\uDDFA]|\uD83A[\uDCC7-\uDCCF\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9])/.test(String(e || ""));

const Sg = (e, t) => e.reduce((e, n, o) => e + String(t(n) || "").length + (o > 0 ? 1 : 0), 0);

const jg = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : e => e;
  const o = Array.isArray(e) ? e : [],
    r = o.length;
  if (0 === r) return {
    line1: [],
    line2: [],
    main: []
  };
  const i = Number.isInteger(t) ? Math.max(0, Math.min(r - 1, t)) : r - 1,
    a = [o[i]],
    s = o.filter((e, t) => t !== i);
  if (0 === s.length) return {
    line1: [],
    line2: [],
    main: a
  };
  const l = Math.min(3, Math.max(1, s.length - 1));
  let u = 0;
  for (const c of Dg) {
    if (c > l) continue;
    const e = Sg(s.slice(0, c), n);
    if (e >= 7 && e <= 11) {
      u = c;
      break;
    }
  }
  if (!u) {
    const e = 9;
    let t = 1 / 0;
    for (const o of Dg) {
      if (o > l) continue;
      const r = Sg(s.slice(0, o), n),
        i = Math.abs(r - e) + (r > 14 ? 1e3 : 0);
      i < t && (t = i, u = o);
    }
  }
  return u || (u = Math.min(1, l)), {
    line1: s.slice(0, u),
    line2: s.slice(u),
    main: a
  };
};

const Tg = e => [e.line1 || [], e.line2 || [], e.main || []].filter(e => e.length > 0);

const Ig = function (e, t, n) {
  let o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .5;
  const r = Math.min(e.length, t + n);
  for (let i = t + 1; i < r; i += 1) {
    const n = e[i - 1],
      r = e[i];
    if (!n || !r || "object" !== typeof n || "object" !== typeof r) continue;
    const a = Number(r.start) - Number(n.end);
    if (Number.isFinite(a) && a > o) return i - t;
  }
  return r - t;
};

const _g = "Plus Jakarta Sans";

const zg = "-0.025em";

const Lg = "-0.03em";

const Pg = "#FFFFFF";

const Ng = "#0061FF";

const Wg = "#FFFFFF";

const Rg = e => {
  const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  if (!t) return Wg;
  const n = p([1, 2, 3].map(e => parseInt(t[e], 16)), 3);
  return (299 * n[0] + 587 * n[1] + 114 * n[2]) / 1e3 > 160 ? "#000000" : "#FFFFFF";
};

const Og = e => e && String(e).toLowerCase() !== Ng.toLowerCase() ? e : Pg;

const Hg = .17;

const Gg = .03;

const Vg = -.15;

const qg = [1, 2, 3];

const Yg = e => qg[((Number(e) || 0) % qg.length + qg.length) % qg.length];

const Kg = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
  const o = (t || []).slice(),
    r = o.length,
    i = new Set((n || []).filter(e => Number.isInteger(e) && e >= 0 && e < r));
  if (i.size) {
    const t = o.filter((e, t) => i.has(t)),
      n = o.filter((e, t) => !i.has(t));
    return 3 === e ? {
      layout: e,
      slots: {
        line1: n,
        line2: t.slice(0, 1),
        box: t.slice(1)
      }
    } : {
      layout: e,
      slots: {
        line1: n,
        rest: t
      }
    };
  }
  if (3 === e) return {
    layout: e,
    slots: {
      line1: o.slice(0, 1),
      line2: o.slice(1, 2),
      box: o.slice(2)
    }
  };
  const a = Math.min(3, Math.max(1, r - 1)),
    s = o.slice(a);
  return {
    layout: e,
    slots: {
      line1: o.slice(0, a),
      rest: s
    }
  };
};

const Xg = (e, t, n) => {
  if (!e || !t || !n) return null;
  const o = [];
  for (let i = 0; i < n; i += 1) {
    var r;
    null !== (r = t["".concat(e, ":").concat(i)]) && void 0 !== r && r.simpleMain && o.push(i);
  }
  return o.length ? o : null;
};

const $g = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
  const o = t || [];
  if (!o.length) return -1;
  const r = Number(e);
  if (!Number.isFinite(r)) return 0;
  let i = 0;
  for (let s = 0; s < o.length; s += 1) {
    var a;
    const e = Number(null === (a = o[s]) || void 0 === a ? void 0 : a.start);
    if (!(r + .001 >= (Number.isFinite(e) ? e : Number(n) || 0))) break;
    i = s;
  }
  return i;
};

const Jg = "#ebebeb";

const ex = "#3a88fe";

const tx = "#FFFFFF";

const ox = .18;

function rx(e, t, n, o) {
  var r, i, a, s, l, u, c;
  if (!t || !t.length) return null;
  let d = -1;
  for (let y = 0; y < t.length; y += 1) {
    var p, h;
    if (!((null !== (p = null === (h = t[y]) || void 0 === h ? void 0 : h.start) && void 0 !== p ? p : 1 / 0) <= e + .001)) break;
    d = y;
  }
  if (d < 0) return null;
  const f = null !== (r = null === (i = t[d]) || void 0 === i ? void 0 : i.start) && void 0 !== r ? r : n,
    D = null !== (a = null !== (s = null !== (l = null === (u = t[d + 1]) || void 0 === u ? void 0 : u.start) && void 0 !== l ? l : null === (c = t[d]) || void 0 === c ? void 0 : c.end) && void 0 !== s ? s : o) && void 0 !== a ? a : f + 1.2,
    m = Math.max(1e-4, D - f),
    F = Math.min(1, Math.max(0, (e - f) / m));
  let g = 0,
    x = 1;
  if (F < .22) {
    const e = F / .22;
    g = 1.6 * (1 - Math.sin(e * Math.PI / 2)), x = e;
  } else if (F > .8200000000000001) {
    const e = (F - .8200000000000001) / ox;
    g = 1.6 * -Math.sin(e * Math.PI / 2), x = 1 - e;
  }
  return x < .001 && (x = 0), {
    idx: d,
    xEm: g,
    op: x
  };
}

function ix(e) {
  const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  return t ? {
    r: parseInt(t[1], 16),
    g: parseInt(t[2], 16),
    b: parseInt(t[3], 16)
  } : {
    r: 125,
    g: 125,
    b: 125
  };
}

const ax = 175;

const sx = 225;

const lx = 3.9375;

const ux = .625 / 3.9375;

const cx = (e, t) => {
  const n = document.createElement("canvas");
  return n.width = e, n.height = t, n;
};

const dx = (e, t, n, o) => {
  const r = cx(n, o),
    i = r.getContext("2d"),
    a = () => {
      i.globalCompositeOperation = "difference", i.fillStyle = "#ffffff", i.fillRect(0, 0, n, o), i.globalCompositeOperation = "source-over";
    };
  return i.drawImage(e, 0, 0), a(), i.globalCompositeOperation = "lighter", i.drawImage(t, 0, 0), i.globalCompositeOperation = "source-over", a(), r;
};

const px = (e, t, n, o) => {
  if (1 === t) return e;
  if (t <= 1) {
    const r = cx(n, o),
      i = r.getContext("2d");
    return i.globalAlpha = Math.max(0, t), i.drawImage(e, 0, 0), i.globalAlpha = 1, r;
  }
  const r = cx(n, o),
    i = r.getContext("2d");
  i.drawImage(e, 0, 0);
  let a = t - 1;
  for (i.globalCompositeOperation = "lighter"; a > .001;) i.globalAlpha = Math.min(1, a), i.drawImage(e, 0, 0), a -= 1;
  return i.globalAlpha = 1, i.globalCompositeOperation = "source-over", r;
};

let hx = null;

const fx = .2126 / .3;

const Dx = .7152 / .59;

const mx = .0722 / .11;

const Fx = Math.max(fx, Dx, mx);

const gx = "rgb(".concat(Math.round(255 * fx / Fx), ",") + "".concat(Math.round(255 * Dx / Fx), ",").concat(Math.round(255 * mx / Fx), ")");

let xx = null;

function yx() {
  if (xx) return xx;
  const e = {
    filter: !1,
    blendModes: !1,
    fastPath: !1
  };
  try {
    const t = document.createElement("canvas");
    t.width = t.height = 4;
    const n = t.getContext("2d", {
      willReadFrequently: !0
    });
    n.filter = "invert(100%)", n.fillStyle = "#000", n.fillRect(0, 0, 4, 4), n.filter = "none", e.filter = n.getImageData(0, 0, 1, 1).data[0] > 200, n.globalCompositeOperation = "luminosity";
    const o = "luminosity" === n.globalCompositeOperation;
    n.globalCompositeOperation = "difference";
    const r = "difference" === n.globalCompositeOperation;
    n.globalCompositeOperation = "multiply";
    const i = "multiply" === n.globalCompositeOperation;
    e.blendModes = o && r && i, e.fastPath = e.filter && function () {
      const e = document.createElement("canvas");
      e.width = e.height = 4;
      const t = e.getContext("2d");
      t.fillStyle = "rgb(255,0,0)", t.fillRect(0, 0, 4, 4);
      const n = document.createElement("canvas");
      n.width = n.height = 4;
      const o = n.getContext("2d", {
        willReadFrequently: !0
      });
      o.fillStyle = "#ffffff", o.fillRect(0, 0, 4, 4), o.globalCompositeOperation = "multiply", o.filter = "grayscale(100%) brightness(".concat(ax, "%) contrast(").concat(sx, "%) invert(100%)"), o.drawImage(e, 0, 0), o.filter = "none", o.globalCompositeOperation = "source-over";
      const r = o.getImageData(0, 0, 1, 1).data,
        i = 255 * (1 - Math.min(1, Math.max(0, .2121125000000001)));
      return Math.abs(r[0] - r[1]) <= 3 && Math.abs(r[1] - r[2]) <= 3 && Math.abs(r[0] - i) <= 6;
    }();
  } catch (t) {}
  return xx = e, e;
}

let bx = !0;

function vx() {
  return bx;
}

function Ex(e, t, n) {
  let o = n.width,
    r = n.height,
    i = n.lightCss,
    a = n.darkCss,
    s = n.drawBackground;
  const l = document.createElement("canvas");
  l.width = o, l.height = r, function (e, t, n, o) {
    const r = (e, o) => {
        const r = document.createElement("canvas");
        r.width = t, r.height = n;
        const i = r.getContext("2d");
        return i.filter = e, o(i), i.filter = "none", r;
      },
      i = r("grayscale(100%)", e => o(e)),
      a = r("brightness(".concat(ax, "%)"), e => e.drawImage(i, 0, 0));
    e.filter = "contrast(".concat(sx, "%)"), e.drawImage(a, 0, 0), e.filter = "none";
  }(l.getContext("2d"), o, r, s);
  const u = document.createElement("canvas");
  u.width = o, u.height = r;
  const c = u.getContext("2d");
  c.filter = "invert(100%)", c.drawImage(l, 0, 0), c.filter = "none", e.fillStyle = i, e.fillRect(0, 0, o, r), e.globalCompositeOperation = "multiply", e.drawImage(u, 0, 0), e.globalCompositeOperation = "source-over", t.fillStyle = a, t.fillRect(0, 0, o, r), t.globalCompositeOperation = "multiply", t.drawImage(l, 0, 0), t.globalCompositeOperation = "source-over";
}

function wx(e, t, n) {
  let o = n.width,
    r = n.height,
    i = n.lightCss,
    a = n.darkCss,
    s = n.drawBackground;
  const l = document.createElement("canvas");
  l.width = o, l.height = r, function (e, t, n, o) {
    const r = document.createElement("canvas");
    r.width = t, r.height = n;
    const i = r.getContext("2d");
    o(i), i.globalCompositeOperation = "multiply", i.fillStyle = gx, i.fillRect(0, 0, t, n), i.globalCompositeOperation = "source-over", e.fillStyle = "#808080", e.fillRect(0, 0, t, n), e.globalCompositeOperation = "luminosity", e.drawImage(r, 0, 0), e.globalCompositeOperation = "source-over";
    const a = () => {
      e.globalCompositeOperation = "difference", e.fillStyle = "#ffffff", e.fillRect(0, 0, t, n), e.globalCompositeOperation = "source-over";
    };
    a(), e.globalCompositeOperation = "lighter";
    const s = Math.round(ux / Fx * 255);
    e.fillStyle = "rgb(".concat(s, ",").concat(s, ",").concat(s, ")"), e.fillRect(0, 0, t, n), e.globalCompositeOperation = "source-over", a();
    const l = document.createElement("canvas");
    l.width = t, l.height = n, l.getContext("2d").drawImage(e.canvas, 0, 0);
    let u = lx * Fx - 1;
    for (e.globalCompositeOperation = "lighter"; u > .001;) e.globalAlpha = Math.min(1, u), e.drawImage(l, 0, 0), u -= 1;
    e.globalAlpha = 1, e.globalCompositeOperation = "source-over";
  }(l.getContext("2d"), o, r, s);
  const u = document.createElement("canvas");
  u.width = o, u.height = r;
  const c = u.getContext("2d");
  c.drawImage(l, 0, 0), c.globalCompositeOperation = "difference", c.fillStyle = "#ffffff", c.fillRect(0, 0, o, r), c.globalCompositeOperation = "source-over", e.fillStyle = i, e.fillRect(0, 0, o, r), e.globalCompositeOperation = "multiply", e.drawImage(u, 0, 0), e.globalCompositeOperation = "source-over", t.fillStyle = a, t.fillRect(0, 0, o, r), t.globalCompositeOperation = "multiply", t.drawImage(l, 0, 0), t.globalCompositeOperation = "source-over";
}

function Ax(e, t) {
  const n = t.text,
    o = t.cx,
    r = t.baselineY,
    i = t.font,
    a = t.light,
    s = t.dark,
    l = t.width,
    u = t.height,
    c = t.drawBackground,
    d = t.shadow,
    p = void 0 === d || d,
    h = t.bolden,
    f = void 0 === h ? 0 : h;
  if (!n || !l || !u) return;
  const D = "grayscale(100%) brightness(".concat(ax, "%) contrast(").concat(sx, "%)"),
    m = "rgb(".concat(a.r, ",").concat(a.g, ",").concat(a.b, ")"),
    F = "rgb(".concat(s.r, ",").concat(s.g, ",").concat(s.b, ")"),
    g = yx(),
    x = g.filter,
    y = function (e, t, n, o) {
      let r = null;
      return i => {
        if (r) return void i.drawImage(r, 0, 0);
        const a = cx(t, n);
        e(a.getContext("2d"));
        const s = o ? o.x : 0,
          l = o ? o.y : 0,
          u = o ? o.w : t,
          c = o ? o.h : n,
          d = Math.max(1, Math.round(1)),
          p = Math.max(1, Math.round(c / Math.max(1, u) * 1));
        let h = cx(Math.max(1, u), Math.max(1, c));
        h.getContext("2d").drawImage(a, s, l, u, c, 0, 0, u, c);
        let f = Math.max(1, u),
          D = Math.max(1, c);
        for (; f > 2 * d || D > 2 * p;) {
          const e = Math.max(d, Math.round(f / 2)),
            t = Math.max(p, Math.round(D / 2)),
            n = cx(e, t),
            o = n.getContext("2d");
          o.imageSmoothingEnabled = !0, o.drawImage(h, 0, 0, f, D, 0, 0, e, t), h = n, f = e, D = t;
        }
        const m = cx(d, p),
          F = m.getContext("2d");
        F.imageSmoothingEnabled = !0, F.drawImage(h, 0, 0, f, D, 0, 0, d, p);
        const g = cx(t, n),
          x = g.getContext("2d");
        x.imageSmoothingEnabled = !0, x.drawImage(m, 0, 0, d, p, 0, 0, t, n);
        const y = px(dx(a, g, t, n), 1, t, n),
          C = px(dx(g, a, t, n), 1, t, n),
          b = cx(t, n),
          v = b.getContext("2d"),
          E = Math.round(72.85714285714285);
        v.fillStyle = "rgb(".concat(E, ",").concat(E, ",").concat(E, ")"), v.fillRect(0, 0, t, n), v.globalCompositeOperation = "lighter", v.drawImage(y, 0, 0), v.globalCompositeOperation = "difference", v.fillStyle = "#ffffff", v.fillRect(0, 0, t, n), v.globalCompositeOperation = "lighter", v.drawImage(C, 0, 0), v.globalCompositeOperation = "difference", v.fillStyle = "#ffffff", v.fillRect(0, 0, t, n), v.globalCompositeOperation = "source-over", r = b, i.drawImage(b, 0, 0);
      };
    }(c, l, u, function (e, t, n, o, r, i) {
      try {
        hx || (hx = cx(2, 2).getContext("2d"));
        const a = hx;
        a.font = t;
        const s = a.measureText(String(e)),
          l = s.width,
          u = s.actualBoundingBoxAscent || s.fontBoundingBoxAscent,
          c = s.actualBoundingBoxDescent || s.fontBoundingBoxDescent;
        if (!(l > 0) || !Number.isFinite(u) || !Number.isFinite(c)) return null;
        const d = Math.max(0, Math.min(r - 1, Math.round(n - l / 2))),
          p = Math.max(0, Math.min(i - 1, Math.round(o - u)));
        return {
          x: d,
          y: p,
          w: Math.max(d + 1, Math.min(r, Math.round(n + l / 2))) - d,
          h: Math.max(p + 1, Math.min(i, Math.round(o + c))) - p
        };
      } catch (a) {
        return null;
      }
    }(n, i, o, r, l, u)),
    C = document.createElement("canvas");
  C.width = l, C.height = u;
  const b = C.getContext("2d"),
    v = document.createElement("canvas");
  v.width = l, v.height = u;
  const E = v.getContext("2d");
  if (g.fastPath) b.fillStyle = m, b.fillRect(0, 0, l, u), b.globalCompositeOperation = "multiply", b.filter = "".concat(D, " invert(100%)"), y(b), b.filter = "none", b.globalCompositeOperation = "source-over", E.fillStyle = F, E.fillRect(0, 0, l, u), E.globalCompositeOperation = "multiply", E.filter = D, y(E), E.filter = "none", E.globalCompositeOperation = "source-over";else if (x && g.blendModes) Ex(b, E, {
    width: l,
    height: u,
    lightCss: m,
    darkCss: F,
    drawBackground: y
  });else if (vx()) {
    const e = document.createElement("canvas");
    e.width = l, e.height = u;
    const t = e.getContext("2d", {
      willReadFrequently: !0
    });
    y(t);
    let n = null;
    try {
      n = t.getImageData(0, 0, l, u);
    } catch (A) {
      bx = !1;
    }
    if (n) {
      const e = n.data;
      for (let t = 0; t < e.length; t += 4) {
        let n = ((.2126 * e[t] + .7152 * e[t + 1] + .0722 * e[t + 2]) / 255 - ux) * lx;
        n = n < 0 ? 0 : n > 1 ? 1 : n;
        const o = 1 - n;
        e[t] = a.r * o + s.r * n, e[t + 1] = a.g * o + s.g * n, e[t + 2] = a.b * o + s.b * n, e[t + 3] = 255;
      }
      b.putImageData(n, 0, 0);
    } else wx(b, E, {
      width: l,
      height: u,
      lightCss: m,
      darkCss: F,
      drawBackground: y
    });
  } else wx(b, E, {
    width: l,
    height: u,
    lightCss: m,
    darkCss: F,
    drawBackground: y
  });
  b.globalCompositeOperation = "lighter", b.drawImage(v, 0, 0);
  const w = e => {
    const t = e.measureText(n).width;
    return Number.isFinite(t) ? o - t / 2 : o;
  };
  if (f > 0) {
    const e = document.createElement("canvas");
    e.width = l, e.height = u;
    const t = e.getContext("2d");
    t.font = i, t.textAlign = "left", t.textBaseline = "alphabetic", t.lineWidth = f, t.lineJoin = "round", t.miterLimit = 2, t.strokeStyle = "#ffffff", t.fillStyle = "#ffffff";
    const o = w(t);
    t.strokeText(n, o, r), t.fillText(n, o, r), b.globalCompositeOperation = "destination-in", b.drawImage(e, 0, 0);
  } else b.globalCompositeOperation = "destination-in", b.fillStyle = "#ffffff", b.font = i, b.textAlign = "left", b.textBaseline = "alphabetic", b.fillText(n, w(b), r);
  b.globalCompositeOperation = "source-over", e.save(), p && (e.shadowColor = "rgba(0, 0, 0, 0.5)", e.shadowBlur = Math.max(4, Math.round(.02 * u)), e.shadowOffsetY = Math.max(2, Math.round(.006 * u))), e.drawImage(C, 0, 0), e.restore();
}

const kx = "#FF6B00";

const Bx = "#b51a00";

const Sx = "#FFFFFF";

const jx = [1, 2, 3, 4];

const Tx = [2, 3, 4];

const _x = e => e <= 0 ? 1 : Tx[(e - 1) % Tx.length];

const zx = .62;

const Lx = "-0.06em";

const Px = "-0.035em";

const Nx = "Plus Jakarta Sans";

const Wx = .24;

const Rx = .78;

const Ox = function (e, t) {
  const n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? .95 : .62;
  return (e || []).reduce((e, t) => Math.max(e, String(t || "").length), 0) * (Number(t) > 0 ? Number(t) : 1) * n + .5;
};

const Ux = 1.15;

const Hx = function (e, t, n) {
  var o, r, i, a, s, l, u;
  let c = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "left";
  if (!t || !t.length) return null;
  let d = -1;
  for (let y = 0; y < t.length; y += 1) {
    var p, h;
    if (!((null !== (p = null === (h = t[y]) || void 0 === h ? void 0 : h.start) && void 0 !== p ? p : 1 / 0) <= e + .001)) break;
    d = y;
  }
  if (d < 0) return null;
  const f = null !== (o = null === (r = t[d]) || void 0 === r ? void 0 : r.start) && void 0 !== o ? o : 0,
    D = null !== (i = null !== (a = null !== (s = null === (l = t[d + 1]) || void 0 === l ? void 0 : l.start) && void 0 !== s ? s : null === (u = t[d]) || void 0 === u ? void 0 : u.end) && void 0 !== a ? a : n) && void 0 !== i ? i : f + 1.2,
    m = Math.max(1e-4, D - f),
    F = Math.min(1, Math.max(0, (e - f) / m));
  let g = 0,
    x = 1;
  if (F < .24) {
    const e = F / .24;
    g = 1.5 * -(1 - Math.sin(e * Math.PI / 2)), x = e;
  } else if (F > .8) {
    const e = (F - .8) / .2,
      t = 1.5 * Math.sin(e * Math.PI / 2);
    g = "right" === c ? t : -t, x = 1 - e;
  }
  return {
    idx: d,
    xEm: g,
    op: x
  };
};

const Gx = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const Vx = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e,
    n = 0;
  return (e || []).forEach((o, r) => {
    Gx(t(o)) > Gx(t(e[n])) && (n = r);
  }), n;
};

const Zx = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
    o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : e => e,
    r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
  const i = Array.isArray(t) ? t : [],
    a = i.length,
    s = e => Array.isArray(e) && Number.isInteger(e[0]) && Number.isInteger(e[1]) && e[0] <= e[1] ? e : null,
    l = s(n);
  l && (n = l[0]);
  const u = s(r);
  u && (r = u[0]);
  const c = e => {
    const t = Number.isInteger(n) ? Math.max(0, Math.min(a - 1, n)) : e;
    return a ? t : -1;
  };
  if (3 === e) return {
    layout: e,
    mainIdx: -1,
    main: [],
    slots: {
      carousel: i
    }
  };
  if (1 === e) {
    const t = i.slice(0, Math.min(4, a)),
      s = i.slice(Math.min(4, a)),
      c = t.length ? Vx(t, o) : -1,
      d = Number.isInteger(n) && n >= 0 && n < t.length ? n : c,
      p = l && d === l[0] ? Math.min(t.length - 1, l[1]) : d,
      h = t.filter((e, t) => t < d || t > p),
      f = s.length ? Vx(s, o) : -1,
      D = Number.isInteger(r) ? r - 4 : -1,
      m = D >= 0 && D < s.length ? D : f,
      F = u && m === D ? Math.min(s.length - 1, u[1] - 4) : m;
    return {
      layout: e,
      mainIdx: d,
      main: d >= 0 ? t.slice(d, p + 1) : [],
      slots: {
        line1Thin: h.slice(0, 2),
        line1Bold: h.slice(2, 3),
        line1Extra: h.slice(3),
        bottomHero: m >= 0 ? s.slice(m, F + 1) : [],
        bottomSlide: s.filter((e, t) => t < m || t > F),
        bottomMainIdx: m,
        bottomWords: s
      }
    };
  }
  if (2 === e) {
    const t = Math.min(2, Math.max(0, a - 1)),
      n = Math.max(0, Math.min(2, c(t)));
    return {
      layout: e,
      mainIdx: n,
      main: i.slice(n),
      slots: {
        bold: n > 0 ? i.slice(0, 1) : [],
        thin: n > 1 ? i.slice(1, 2) : []
      }
    };
  }
  const d = c(a ? Vx(i, o) : -1),
    p = l && d === l[0] ? Math.min(a - 1, l[1]) : d,
    h = i.filter((e, t) => t < d || t > p),
    f = h.slice(0, 1),
    D = h.length > 1 ? h.slice(-1) : [],
    m = h.slice(1, h.length > 1 ? h.length - 1 : 1);
  return {
    layout: e,
    mainIdx: d,
    main: d >= 0 ? i.slice(d, p + 1) : [],
    slots: {
      l1Left: f,
      l1Right: m,
      l3: D
    }
  };
};

const Yx = (e, t, n) => {
  if (!e || !t || !n) return null;
  const o = [];
  for (let i = 0; i < n; i += 1) {
    var r;
    null !== (r = t["".concat(e, ":").concat(i)]) && void 0 !== r && r.dynBottomMain && o.push(i);
  }
  return o.length ? [o[0], o[o.length - 1]] : null;
};

const Qx = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "top";
  const o = (t || []).length;
  if (3 === e) return [];
  if (1 === e) {
    const e = Math.min(4, o);
    return "bottom" === n ? [...Array(o).keys()].slice(e) : [...Array(e).keys()];
  }
  return 2 === e || "bottom" === n ? [] : [...Array(o).keys()];
};

const Kx = {
  type: "word",
  delayBase: .1
};

const Xx = e => F(F({}, Kx), e);

const $x = [Xx({
  id: "default",
  name: "Default",
  cssClass: "",
  delayBase: 0
}), Xx({
  id: "none",
  name: "None",
  cssClass: "",
  delayBase: 0,
  noAnimation: !0
}), Xx({
  id: "pop-in",
  name: "Pop In",
  cssClass: "anim-pop",
  delayBase: .1
}), Xx({
  id: "spring",
  name: "Hormozi Spring",
  cssClass: "anim-spring",
  delayBase: .15,
  isDynamic: !0
}), Xx({
  id: "slam",
  name: "Slam",
  cssClass: "anim-slam",
  delayBase: .1
}), Xx({
  id: "appear-zoom",
  name: "Appear + Zoom",
  cssClass: "anim-appear-zoom",
  delayBase: .12,
  realTimings: !0,
  lineByLine: !0,
  zoomAfterAll: !0
}), Xx({
  id: "slide-up",
  name: "Slide Up Fade",
  cssClass: "anim-slide-up",
  delayBase: .1
}), Xx({
  id: "slide-down-fade",
  name: "Slide Down Fade",
  cssClass: "anim-slide-down-fade",
  delayBase: .1
}), Xx({
  id: "slide-left",
  name: "Slide From Left",
  cssClass: "anim-slide-left",
  delayBase: .1
}), Xx({
  id: "slide-right",
  name: "Slide From Right",
  cssClass: "anim-slide-right",
  delayBase: .1
}), Xx({
  id: "bounce-drop",
  name: "Bounce Drop",
  cssClass: "anim-bounce-drop",
  delayBase: .12
}), Xx({
  id: "rotate-3d",
  name: "Rotate 3D",
  cssClass: "anim-rotate-3d",
  delayBase: .1
}), Xx({
  id: "blur-reveal",
  name: "Blur Reveal",
  cssClass: "anim-blur",
  delayBase: .1
}), Xx({
  id: "flicker",
  name: "Flicker",
  cssClass: "anim-flicker",
  delayBase: .15
}), Xx({
  id: "typewriter",
  name: "Typewriter",
  type: "char",
  cssClass: "anim-typewriter",
  delayBase: .03
}), Xx({
  id: "char-snap",
  name: "Character Snap",
  type: "char",
  cssClass: "anim-char-snap",
  delayBase: .04
}), Xx({
  id: "drawn-path",
  name: "Draw Path",
  type: "word",
  cssClass: "",
  delayBase: 0,
  drawnPath: !0
}), Xx({
  id: "curve-arc",
  name: "Simple Arc",
  type: "word",
  cssClass: "",
  delayBase: 0,
  curvePath: "arc"
}), Xx({
  id: "curve-wave",
  name: "Smooth Wave",
  type: "word",
  cssClass: "",
  delayBase: 0,
  curvePath: "wave"
}), Xx({
  id: "notif-slide-down",
  name: "Slide Down",
  cssClass: "anim-notif-slide-down",
  delayBase: 0,
  notifOnly: !0
}), Xx({
  id: "notif-pop",
  name: "Pop",
  cssClass: "anim-notif-pop",
  delayBase: 0,
  notifOnly: !0
}), Xx({
  id: "notif-slide-left",
  name: "Slide From Left",
  cssClass: "anim-notif-slide-left",
  delayBase: 0,
  notifOnly: !0
})];

const ty = e => $x.find(t => t.id === e) || $x[0];

const oy = e => {
  var t;
  return (null === (t = ty(e)) || void 0 === t ? void 0 : t.curvePath) || null;
};

const ry = e => {
  const t = ty(e);
  return !!t && (!0 === t.drawnPath || !!t.curvePath);
};

let iy = null;

const ay = e => {
  const t = String(e);
  try {
    if ("undefined" !== typeof Intl && "function" === typeof Intl.Segmenter) return iy || (iy = new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    })), Array.from(iy.segment(t), e => e.segment);
  } catch (b3) {}
  return Array.from(t);
};

const Ky = /[\u0900-\u097f\u0980-\u09ff\u0a00-\u0a7f\u0a80-\u0aff\u0b00-\u0b7f\u0b80-\u0bff\u0c00-\u0c7f\u0c80-\u0cff\u0d00-\u0d7f]/;

const Xy = e => Ky.test(String(null == e ? "" : e));

const $y = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .32;
  return Xy(e) ? {
    paddingTop: "".concat(t, "em"),
    paddingBottom: "".concat(t, "em"),
    marginTop: "-".concat(t, "em"),
    marginBottom: "-".concat(t, "em")
  } : null;
};

const Jy = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .3;
  return Xy(e) ? .45 : t;
};

const oC = ["Anton", "Archivo Black", "Bebas Neue", "Alfa Slab One", "Bangers", "Passion One", "Righteous", "Playfair Display", "Luckiest Guy", "Permanent Marker", "Fontdiner Swanky", "Passero One", "Galindo", "Oswald"];

const rC = ["#FFFFFF", "#F4ECD8", "#E8DCC4", "#1A1A1A", "#C21807", "#D32F2F", "#E65100", "#F57C00", "#1565C0", "#512DA8", "#2E7D32", "#FBC02D", "#6D4C41", "#E0E0E0"];

const iC = new Set(["#FFFFFF", "#F4ECD8", "#E8DCC4", "#E0E0E0", "#FBC02D"]);

const aC = ["#1A1A1A", "#000080", "#800000", "#0B3D0B", "#3E2723"];

const sC = e => {
  let t = 2166136261;
  const n = String(e);
  for (let o = 0; o < n.length; o += 1) t ^= n.charCodeAt(o), t = Math.imul(t, 16777619) >>> 0;
  return t >>> 0;
};

const lC = (e, t) => t[Math.floor(e() * t.length)];

const uC = (e, t, n) => e() * (n - t) + t;

function cC(e) {
  const t = (e => {
      let t = e >>> 0;
      return () => {
        t |= 0, t = t + 1831565813 | 0;
        let e = Math.imul(t ^ t >>> 15, 1 | t);
        return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
      };
    })(sC(e)),
    n = lC(t, rC),
    o = iC.has(n) ? t() > .78 ? lC(t, aC) : "#1A1A1A" : "#FFFFFF",
    r = lC(t, oC),
    i = uC(t, -8, 8),
    a = uC(t, .86, 1.16),
    s = uC(t, .04, .13),
    l = () => uC(t, 0, 4).toFixed(2);
  return {
    bg: n,
    color: o,
    font: r,
    rot: i,
    scale: a,
    padX: uC(t, .12, .3),
    padY: s,
    clip: "polygon(".concat(l(), "% ").concat(l(), "%, ").concat((100 - l()).toFixed(2), "% ").concat(l(), "%, ") + "".concat((100 - l()).toFixed(2), "% ").concat((100 - l()).toFixed(2), "%, ").concat(l(), "% ").concat((100 - l()).toFixed(2), "%)")
  };
}

const dC = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: cg("'".concat(e.font, "', Impact, sans-serif")),
    fontSize: "".concat(e.scale, "em"),
    lineHeight: t ? 1.55 : 1,
    padding: t ? "".concat(e.padY + .1, "em ").concat(e.padX, "em") : "".concat(e.padY, "em ").concat(e.padX, "em"),
    backgroundColor: e.bg,
    color: e.color,
    WebkitTextFillColor: e.color,
    transform: "rotate(".concat(e.rot.toFixed(2), "deg)"),
    clipPath: e.clip,
    WebkitClipPath: e.clip,
    boxShadow: "0.04em 0.06em 0.05em rgba(0,0,0,0.35)",
    whiteSpace: "nowrap"
  };
};

function pC(e) {
  let t = e.char,
    n = e.seedKey,
    o = e.animate,
    r = e.popDelay;
  const i = Xy(t);
  if (!/(?:[0-9A-Za-z\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDE80-\uDE9C\uDEA0-\uDED0\uDEE1-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE40-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE4\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD23\uDD30-\uDD39\uDD40-\uDD65\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF27\uDF30-\uDF45\uDF51-\uDF54\uDF70-\uDF81\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC52-\uDC6F\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD03-\uDD26\uDD36-\uDD3F\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDD0-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDEF0-\uDEF9\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC50-\uDC59\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE50-\uDE59\uDE80-\uDEAA\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDF50-\uDF59\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D\uDD30-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB\uDEF0-\uDEF9]|\uD839[\uDCD0-\uDCEB\uDCF0-\uDCF9\uDDD0-\uDDED\uDDF0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCCF\uDD00-\uDD43\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79])/.test(String(t || ""))) return (0, nC.jsx)("span", {
    style: {
      display: "inline-block",
      color: "#FFFFFF",
      padding: "0 0.05em",
      fontWeight: 700
    },
    children: t
  });
  if (o) {
    const e = sC("".concat(n, "~p")) % 5;
    return (0, nC.jsxs)("span", {
      style: {
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0.07em 0.05em"
      },
      children: [(0, nC.jsx)("span", {
        "aria-hidden": "true",
        style: F(F({}, dC(cC("".concat(n, "#0")), i)), {}, {
          visibility: "hidden"
        }),
        children: t
      }), Array.from({
        length: 5
      }).map((o, r) => {
        const a = (r + e) % 5;
        return (0, nC.jsx)("span", {
          className: "ransom-flip-variant",
          style: {
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            animationDelay: "".concat((1 * a / 5).toFixed(3), "s")
          },
          children: (0, nC.jsx)("span", {
            style: dC(cC("".concat(n, "#").concat(r)), i),
            children: t
          })
        }, r);
      })]
    });
  }
  return (0, nC.jsx)("span", {
    className: "ransom-pop",
    style: {
      display: "inline-block",
      margin: "0.07em 0.05em",
      animationDelay: "".concat(r.toFixed(3), "s")
    },
    children: (0, nC.jsx)("span", {
      style: dC(cC(n), i),
      children: t
    })
  });
}

function hC(e) {
  let t = e.line,
    n = e.animate,
    o = e.baseIdx,
    r = e.seed,
    i = e.fullText,
    a = o;
  return (0, nC.jsx)("span", {
    style: {
      display: "flex",
      flexWrap: "nowrap",
      justifyContent: "center",
      alignItems: "center",
      gap: "0.05em 0.16em",
      whiteSpace: "nowrap"
    },
    children: t.split(/\s+/).filter(Boolean).map((e, t) => (0, nC.jsx)("span", {
      style: {
        display: "flex",
        flexWrap: "nowrap",
        alignItems: "center"
      },
      children: ay(e).map((e, t) => {
        const o = a;
        return a += 1, (0, nC.jsx)(pC, {
          char: e,
          seedKey: "".concat(i, "#").concat(o, "#").concat(r),
          animate: n,
          popDelay: Math.min(.6, .035 * o)
        }, t);
      })
    }, t))
  });
}

function fC(e) {
  let t = e.text,
    n = e.animate,
    o = void 0 !== n && n,
    r = e.seed,
    i = void 0 === r ? 0 : r,
    a = e.className,
    s = e.style;
  const l = String(null == t ? "" : t).replace(/\r/g, "").toUpperCase(),
    u = l.replace(/\n/g, " ").trim();
  if (!u) return null;
  const c = l.split("\n").map(e => e.trim()).filter(Boolean);
  let d = 0;
  const p = c.map((e, t) => {
    const n = d;
    return d += ay(e.replace(/\s+/g, "")).length, (0, nC.jsx)(hC, {
      line: e,
      animate: o,
      baseIdx: n,
      seed: i,
      fullText: u
    }, t);
  });
  return (0, nC.jsx)("span", {
    className: a,
    style: F({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "0.14em 0",
      lineHeight: 1.05,
      textAlign: "center"
    }, s),
    children: p
  });
}

const DC = "slide-up";

const mC = "#FF9100";

const FC = "#FFFFFF";

const gC = "#FFEA00";

const yC = "Poppins";

const CC = "Great Vibes";

const bC = 700;

const vC = 400;

const EC = "-0.02em";

const wC = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  const n = (e || []).map(e => String(null == e ? "" : e)),
    o = n.join(" ").length + (t ? .11 * n.length : 0),
    r = o > 13 ? 13 / o : 1;
  return 2.05 * Math.max(.7, r);
};

const AC = -.55;

const kC = /[gjpqy]/;

const BC = e => kC.test(String(e || "")) ? .3 + .16 : .3;

const SC = e => {
  let t = e.top,
    n = e.bottom,
    o = e.x;
  return F({
    paddingTop: "".concat(t, "em"),
    paddingBottom: "".concat(n, "em"),
    marginTop: "".concat(-t, "em"),
    marginBottom: "".concat(-n, "em")
  }, o ? {
    paddingLeft: "".concat(o, "em"),
    paddingRight: "".concat(o, "em"),
    marginLeft: "".concat(-o, "em"),
    marginRight: "".concat(-o, "em")
  } : null);
};

const jC = {
  top: .16,
  bottom: .16,
  x: .06
};

const MC = e => Math.min(255, Math.max(0, e));

function TC(e, t) {
  const n = String(e || "").replace(/^#/, "");
  if (n.length < 6) return e;
  let o = parseInt(n.slice(0, 2), 16),
    r = parseInt(n.slice(2, 4), 16),
    i = parseInt(n.slice(4, 6), 16);
  o = MC(o + o * t / 100), r = MC(r + r * t / 100), i = MC(i + i * t / 100);
  const a = e => Math.round(e).toString(16).padStart(2, "0");
  return "#".concat(a(o)).concat(a(r)).concat(a(i));
}

function IC(e) {
  const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  return t ? "".concat(parseInt(t[1], 16), ", ").concat(parseInt(t[2], 16), ", ").concat(parseInt(t[3], 16)) : "255, 145, 0";
}

const _C = [["#FFFDE7", 0], ["#FFEA00", 6], ["#FFB300", 22], ["#FF9100", 60], ["#FF6D00", 100]];

const zC = "255, 160, 0";

const LC = e => !e || String(e).toLowerCase() === mC.toLowerCase();

const PC = [0, 6, 22, 60, 100];

const NC = [0, .44, .712, 1];

const WC = .712;

function RC(e, t, n) {
  const o = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || "")),
    r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(t || ""));
  if (!o || !r) return e;
  const i = Math.min(1, Math.max(0, Number(n) || 0)),
    a = e => {
      return t = parseInt(o[e], 16) + (parseInt(r[e], 16) - parseInt(o[e], 16)) * i, Math.round(MC(t)).toString(16).padStart(2, "0");
      var t;
    };
  return "#".concat(a(1)).concat(a(2)).concat(a(3));
}

const OC = (e, t, n) => e && t ? {
  from: e,
  to: t
} : {
  from: n || mC,
  to: null
};

function VC(e) {
  const t = e || mC;
  return {
    tint: TC(t, 92),
    light: TC(t, 62),
    mid: TC(t, 24),
    base: t,
    deep: TC(t, -24),
    glow: IC(t),
    glowLight: IC(TC(t, 62))
  };
}

function qC(e, t) {
  if (t) {
    const n = e || gC,
      o = ["".concat(RC(n, "#FFFFFF", .905), " ").concat(PC[0], "%"), ...NC.map((e, o) => "".concat(RC(n, t, e), " ").concat(PC[o + 1], "%"))].join(", ");
    return "linear-gradient(135deg, ".concat(o, ")");
  }
  if (LC(e)) {
    const e = _C.map(e => {
      let t = p(e, 2),
        n = t[0],
        o = t[1];
      return "".concat(n, " ").concat(o, "%");
    }).join(", ");
    return "linear-gradient(135deg, ".concat(e, ")");
  }
  const n = VC(e),
    o = n.tint,
    r = n.light,
    i = n.mid,
    a = n.base,
    s = n.deep,
    l = _C.map(e => p(e, 2)[1]);
  return "linear-gradient(135deg, ".concat(o, " ").concat(l[0], "%, ").concat(r, " ").concat(l[1], "%, ").concat(i, " ").concat(l[2], "%, ").concat(a, " ").concat(l[3], "%, ").concat(s, " ").concat(l[4], "%)");
}

const ZC = (e, t) => {
  if (t) {
    const n = e || gC;
    return {
      left: IC(n),
      right: IC(RC(n, t, WC))
    };
  }
  return {
    left: LC(e) ? "255, 234, 0" : IC(TC(e, 62)),
    right: LC(e) ? "255, 145, 0" : IC(e)
  };
};

const YC = (e, t) => t ? RC(e || gC, t, WC) : LC(e) ? null : e;

function QC(e, t) {
  const n = ZC(e, t),
    o = n.left,
    r = n.right;
  return ["-0.13em 0 0.23em rgba(".concat(o, ", 0.38)"), "-0.22em 0 0.45em rgba(".concat(o, ", 0.24)"), "0.07em 0.03em 0.24em rgba(".concat(r, ", 0.34)"), "0 0 0.60em rgba(".concat(r, ", 0.26)"), "0 0 0.95em rgba(".concat(r, ", 0.15)")].join(", ");
}

function KC(e, t) {
  const n = ZC(e, t),
    o = n.left,
    r = n.right;
  return ["drop-shadow(-0.12em 0em 0.19em rgba(".concat(o, ", 0.38))"), "drop-shadow(-0.20em 0em 0.40em rgba(".concat(o, ", 0.17))"), "drop-shadow(0.07em 0.03em 0.22em rgba(".concat(r, ", 0.34))"), "drop-shadow(0em 0em 0.52em rgba(".concat(r, ", 0.15))"), "drop-shadow(0em 0.03em 0.13em rgba(0, 0, 0, 0.85))"].join(" ");
}

function XC(e, t) {
  const n = IC(e || FC),
    o = t ? IC(t) : zC;
  return ["0 0 0.13em rgba(".concat(n, ", 1)"), "0 0 0.30em rgba(".concat(n, ", 0.55)"), "0 0 0.60em rgba(".concat(n, ", 0.34)"), "0 0 1.08em rgba(".concat(n, ", 0.19)"), "0 0 0.60em rgba(".concat(o, ", 0.25)")].join(", ");
}

function $C(e, t) {
  const n = IC(e || FC),
    o = t ? IC(t) : zC;
  return ["drop-shadow(0em 0em 0.11em rgba(".concat(n, ", 1))"), "drop-shadow(0em 0em 0.26em rgba(".concat(n, ", 0.55))"), "drop-shadow(0em 0em 0.53em rgba(".concat(n, ", 0.34))"), "drop-shadow(0em 0em 0.95em rgba(".concat(n, ", 0.19))"), "drop-shadow(0em 0em 0.53em rgba(".concat(o, ", 0.25))")].join(" ");
}

const JC = e => ["none", "", "capitalize"].includes(String(e || "none").toLowerCase());

const ob = "#FFFFFF";

const rb = "Plus Jakarta Sans";

const ib = 800;

const ab = "-0.062em";

const sb = 1.58;

const lb = 1.12;

const ub = .62;

const cb = 1.06;

const db = e => -1.25 - .9 * (Number(e) || 0) * cb;

const pb = -.22;

const hb = [1, 2, 3, 4];

const Db = e => hb[((Number(e) || 0) % hb.length + hb.length) % hb.length];

const mb = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const Fb = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e,
    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    o = -1,
    r = -1;
  for (let i = 0; i < (e || []).length; i += 1) {
    if (n.includes(i)) continue;
    const a = mb(t(e[i]));
    a > r && (r = a, o = i);
  }
  return o;
};

const xb = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
    o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : e => e;
  const r = (t || []).slice(),
    i = r.length;
  if (2 === e) return {
    layout: e,
    mainIdx: -1,
    main: [],
    slots: {
      carousel: r
    }
  };
  if (3 === e) return {
    layout: e,
    mainIdx: -1,
    main: [],
    slots: {
      pair: r.slice(0, 2),
      stack: r.slice(2)
    }
  };
  if (4 === e) return {
    layout: e,
    mainIdx: -1,
    main: [],
    slots: {
      l1: r.slice(0, 1),
      l2: r.slice(1, 2),
      l3Left: r.slice(2, 3),
      l3Right: r.slice(3)
    }
  };
  const a = Array.isArray(n) && Number.isInteger(n[0]) && Number.isInteger(n[1]) && n[0] >= 0 && n[1] < i && n[0] <= n[1] ? n : null,
    s = a ? a[0] : (l = Fb(r, o), Number.isInteger(n) && n >= 0 && n < i ? n : l);
  var l;
  const u = a ? a[1] : s,
    c = r.filter((e, t) => !(e => e >= s && e <= u)(t)),
    d = Fb(c, o),
    p = d >= 0 ? [c[d]] : [],
    h = c.filter((e, t) => t !== d);
  return {
    layout: e,
    mainIdx: s,
    main: s >= 0 && s < i ? r.slice(s, u + 1) : [],
    slots: {
      line1: h.slice(0, 1),
      line2: p,
      line3Left: h.slice(1, 2),
      line3Right: h.slice(2)
    }
  };
};

const yb = (e, t) => 1 === e ? [...Array((t || []).length).keys()] : [];

const Cb = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
  const o = Number(null === t || void 0 === t ? void 0 : t.start),
    r = Number(e);
  return !Number.isFinite(r) || (Number.isFinite(o) ? r + .001 >= o : r >= (Number(n) || 0));
};

const bb = "#4EFF58";

const vb = "#000000";

const Eb = "Bebas Neue";

const wb = "-0.01em";

const Ab = 1.15;

const kb = .72;

const Bb = "2px";

const Sb = (e, t) => t <= 1 ? Bb : 0 === e ? "".concat(Bb, " 0 0 ").concat(Bb) : e === t - 1 ? "0 ".concat(Bb, " ").concat(Bb, " 0") : "0";

const jb = [1, 2, 3, 4];

const Tb = e => jb[((Number(e) || 0) % jb.length + jb.length) % jb.length];

const Ib = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const _b = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e,
    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    o = -1,
    r = -1;
  for (let i = 0; i < (e || []).length; i += 1) {
    if (n.includes(i)) continue;
    const a = Ib(t(e[i]));
    a > r && (r = a, o = i);
  }
  return o;
};

const Lb = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
    o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
    r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : e => e;
  const i = (t || []).slice(),
    a = i.length,
    s = e => Number.isInteger(e) && e >= 0 && e < a,
    l = Array.isArray(n) && s(n[0]) && s(n[1]) && n[0] <= n[1] ? n : null;
  if (l && (n = l[0]), 2 === e) return {
    layout: e,
    mainIdx: -1,
    insideIdx: -1,
    slots: {
      first: i.slice(0, 2),
      second: i.slice(2)
    }
  };
  if (4 === e) return {
    layout: e,
    mainIdx: -1,
    insideIdx: -1,
    slots: {
      l1: i.slice(0, 2),
      l2: i.slice(2)
    }
  };
  if (3 === e) {
    const t = s(n) ? n : _b(i, r),
      o = l ? l[1] : t,
      a = i.filter((e, n) => n < t || n > o);
    return {
      layout: e,
      mainIdx: t,
      insideIdx: -1,
      slots: {
        line1: a.slice(0, 1),
        main: s(t) ? i.slice(t, o + 1) : [],
        rotate: a.slice(1)
      }
    };
  }
  const u = s(n) ? n : _b(i, r),
    c = l ? l[1] : u,
    d = [];
  for (let f = u; f <= c && f >= 0; f += 1) d.push(f);
  let p = s(o) && !d.includes(o) ? o : _b(i, r, d);
  d.includes(p) && (p = -1);
  const h = i.filter((e, t) => !d.includes(t) && t !== p);
  return {
    layout: e,
    mainIdx: u,
    insideIdx: p,
    slots: {
      main: s(u) ? i.slice(u, c + 1) : [],
      inside: s(p) ? [i[p]] : [],
      normal: h
    }
  };
};

const Pb = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "main";
  const o = (t || []).length;
  return 1 === e || 3 === e && "main" === n ? [...Array(o).keys()] : [];
};

const Nb = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
  const o = Number(null === t || void 0 === t ? void 0 : t.start),
    r = Number(e);
  return !Number.isFinite(r) || (Number.isFinite(o) ? r + .001 >= o : r >= (Number(n) || 0));
};

const Wb = (e, t, n) => {
  if (!e || !t || !n) return null;
  for (let r = 0; r < n; r += 1) {
    var o;
    if (null !== (o = t["".concat(e, ":").concat(r)]) && void 0 !== o && o.doctorInside) return r;
  }
  return null;
};

const Rb = "Montserrat";

const Ob = "Josefin Sans";

const Ub = "#FFFFFF";

const Hb = "-0.035em";

const Gb = [{
  id: "copper",
  label: "Copper",
  stops: ["#FFD08A", "#E0812F", "#8A3E12"],
  solid: "#F08A2C",
  blend: ["#FF6B00", "#B51A00"]
}, {
  id: "magenta",
  label: "Magenta",
  stops: ["#FF8AF7", "#FF1FE5", "#B000B5"],
  solid: "#FF1FE5",
  blend: ["#E00EFB", "#4B0452"]
}, {
  id: "violet",
  label: "Violet",
  stops: ["#E7A6FF", "#B23CF0", "#5E0E8F"],
  solid: "#A21CAF",
  blend: ["#C04DFF", "#3F0866"]
}, {
  id: "teal",
  label: "Teal",
  stops: ["#B5FFF4", "#2EE0CB", "#0A8A93"],
  solid: "#14D3C0",
  blend: ["#2EE0CB", "#064A4F"]
}, {
  id: "ember",
  label: "Ember",
  stops: ["#FFB199", "#FF4B2B", "#B3120E"],
  solid: "#FF3B2F",
  blend: ["#FF4B2B", "#7A0A06"]
}];

const Vb = "auto";

const qb = ["#38BDF8", "#0B3550"];

const Zb = e => "linear-gradient(180deg, ".concat(e.stops[0], " 0%, ").concat(e.stops[1], " 55%, ").concat(e.stops[2], " 100%)");

const Yb = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
  const n = String(e || "#000000").replace("#", ""),
    o = e => Math.round(parseInt(n.slice(e, e + 2), 16) * (1 - t)).toString(16).padStart(2, "0");
  return "#".concat(o(0)).concat(o(2)).concat(o(4));
};

const Qb = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb;
  const n = Gb.length,
    o = Gb.findIndex(e => e.id === t),
    r = o >= 0 ? o : ((e => {
      const t = /_(\d+)$/.exec(String(e || ""));
      return t ? Number(t[1]) : 0;
    })(e) % n + n) % n;
  return {
    hero: Gb[r],
    accent: Gb[(r + 1) % n]
  };
};

const Kb = [1, 3, 2, 4];

const $b = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const Jb = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e,
    n = -1,
    o = -1;
  for (let r = 0; r < (e || []).length; r += 1) {
    const i = $b(t(e[r]));
    i >= o && (o = i, n = r);
  }
  return n;
};

const ev = [11, 12, 13, 14];

const nv = ["#8F86FF", "#1D1A6E"];

const ov = 1.3;

const rv = 2.6;

const iv = 1.25;

const av = 1.55;

const sv = 1.85;

const lv = 1.25;

const uv = 2.2;

const cv = 1;

const dv = 9.5;

const pv = 3.2;

const hv = 1.5;

const fv = 1.3;

const Dv = 2.1;

const mv = 1;

const Fv = 11;

const gv = e => "villa" === (null === e || void 0 === e ? void 0 : e.luxeVariant);

const xv = e => gv(e) ? ev : Kb;

const yv = (e, t) => {
  const n = xv(t);
  return n[((Number(e) || 0) % n.length + n.length) % n.length];
};

const Cv = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e,
    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
  const o = (e || []).filter(e => String(t(e) || "").trim().length),
    r = [];
  for (let i = 0; i < o.length;) {
    const e = Ig(o, i, 5);
    r.push({
      layout: yv(r.length, n),
      words: o.slice(i, i + e)
    }), i += e;
  }
  return r;
};

const bv = new Set("a an the and or but so to of in on at by for with from as is are was were be been am it its this that these those i me my we us our you your he him his she her they them their do does did not no yes if then than just very really can could will would should have has had what when who how why where there here up out about into over also too".split(" "));

const vv = e => {
  const t = String(e || "").toLowerCase().replace(/(?:[\0-&\(-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "");
  return $b(t) >= 4 && !bv.has(t.replace(/'.*$/, ""));
};

const Ev = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
    o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : e => e,
    r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
  const i = (t || []).slice(),
    a = i.length,
    s = e => Number.isInteger(e) && e >= 0 && e < a;
  if (ev.includes(e)) return Bv(e, i, o, r);
  if (2 === e) return {
    layout: e,
    mainIdx: -1,
    hlIdx: [],
    topIdx: -1,
    slots: {
      rotate: i
    }
  };
  if (4 === e) {
    const t = (() => {
        const e = Array.isArray(null === r || void 0 === r ? void 0 : r.hl) ? [...new Set(r.hl.filter(s))].sort((e, t) => e - t) : [];
        if (e.length) return e;
        let t = i.findIndex((e, t) => t >= 1 && vv(o(e)));
        return t < 0 && (t = Jb(i, o)), t < 0 ? [] : [t, ...i.map((e, t) => t).filter(e => e > t && vv(o(i[e])))];
      })(),
      n = t.length ? t[0] : 0;
    return {
      layout: e,
      mainIdx: n,
      hlIdx: t,
      topIdx: -1,
      slots: {
        l1: i.slice(0, n),
        highlight: t.map(e => i[e]),
        l3: i.filter((e, o) => o > n && !t.includes(o))
      }
    };
  }
  if (3 === e) {
    const t = Array.isArray(n) && s(n[0]) && s(n[1]) && n[0] <= n[1] ? n : null,
      a = t ? t[0] : s(n) ? n : Jb(i, o),
      l = t ? t[1] : a,
      u = i.map((e, t) => t).filter(e => e < a || e > l),
      c = (e => {
        var t;
        return s(null === r || void 0 === r ? void 0 : r.top) && e.includes(r.top) ? r.top : null !== (t = e[0]) && void 0 !== t ? t : -1;
      })(u.filter(e => e < a)),
      d = u.filter(e => e !== c),
      p = d.length >= 2 ? d.slice(-1) : [];
    return {
      layout: e,
      mainIdx: a,
      hlIdx: s(a) ? Array.from({
        length: l - a + 1
      }, (e, t) => a + t) : [],
      topIdx: c,
      slots: {
        top: c >= 0 ? [i[c]] : [],
        mid: d.filter(e => !p.includes(e)).map(e => i[e]),
        hero: s(a) ? i.slice(a, l + 1) : [],
        tail: p.map(e => i[e])
      }
    };
  }
  let l = Array.isArray(null === r || void 0 === r ? void 0 : r.hl) ? [...new Set(r.hl.filter(s))].sort((e, t) => e - t) : [];
  if (!l.length) {
    let e = i.findIndex(e => vv(o(e)));
    e < 0 && (e = Jb(i, o)), l = e >= 0 ? [e] : [];
  }
  return {
    layout: 1,
    mainIdx: l.length ? l[0] : -1,
    hlIdx: l,
    topIdx: -1,
    slots: {
      main: l.map(e => i[e]),
      sub: i.filter((e, t) => !l.includes(t))
    }
  };
};

const wv = (e, t) => 3 === e ? [...Array((t || []).length).keys()] : [];

const Av = (e, t, n) => {
  const o = {
    hl: null,
    top: null
  };
  if (!e || !t || !n) return o;
  const r = [];
  for (let i = 0; i < n; i += 1) {
    const n = t["".concat(e, ":").concat(i)];
    null !== n && void 0 !== n && n.luxeHl && r.push(i), null !== n && void 0 !== n && n.luxeTop && null === o.top && (o.top = i);
  }
  return r.length && (o.hl = r), o;
};

const kv = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
  const o = Number(null === t || void 0 === t ? void 0 : t.start),
    r = Number(e);
  return !Number.isFinite(r) || (Number.isFinite(o) ? r + .001 >= o : r >= (Number(n) || 0));
};

const Bv = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : e => e,
    o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
  const r = t.length;
  if (13 === e || !r) return {
    layout: e,
    mainIdx: -1,
    hlIdx: [],
    topIdx: -1,
    slots: {
      carousel: t
    }
  };
  const i = t.map((e, t) => t).filter(e => vv(n(t[e])));
  let a = Array.isArray(null === o || void 0 === o ? void 0 : o.hl) ? [...new Set(o.hl.filter(e => Number.isInteger(e) && e >= 0 && e < r))].sort((e, t) => e - t) : [];
  if (!a.length) {
    let o;
    11 === e ? (o = i.find(e => e >= 1), void 0 === o && (o = i.length ? i[0] : Jb(t, n)), a = [o]) : (o = i.length ? i[i.length - 1] : Jb(t, n), a = [o], 12 === e && o === r - 2 && $b(n(t[r - 1])) <= 3 && (a = [o, r - 1]));
  }
  const s = a[0],
    l = t.filter((e, t) => t < s && !a.includes(t)),
    u = t.filter((e, t) => t > s && !a.includes(t)),
    c = a.map(e => t[e]),
    d = {
      layout: e,
      mainIdx: s,
      hlIdx: a,
      topIdx: -1
    };
  if (11 === e) return F(F({}, d), {}, {
    slots: {
      lead: l,
      hero: c,
      swap: u
    }
  });
  if (12 === e) {
    const e = l,
      t = e.length >= 2 ? [e[0]] : [],
      n = e.length >= 2 ? [e[1]] : e.slice(0, 1),
      o = e.slice(2);
    return F(F({}, d), {}, {
      slots: {
        r1: t,
        r2: n,
        r3: o,
        hero: c,
        tail: u
      }
    });
  }
  const p = Math.max(0, l.length - 1);
  return F(F({}, d), {}, {
    slots: {
      r1: l.slice(0, p),
      r2: l.slice(p),
      hero: c,
      tail: u
    }
  });
};

const Sv = "Montserrat";

const jv = "Italianno";

const Mv = "#FCE319";

const Tv = "#FFFFFF";

const Iv = {
  1: {
    align: "flex-start",
    hero: 2,
    big: 1,
    lines: [{
      n: 2,
      face: "sans",
      ink: "accent",
      em: .44,
      lh: 1,
      mb: -.15,
      ml: .06
    }, {
      n: 2,
      face: "sans",
      ink: "white",
      em: 1,
      lh: .85,
      ls: "-0.05em"
    }, {
      n: 3,
      face: "script",
      ink: "accent",
      em: 1.15,
      lh: .45,
      mt: -.32,
      mr: .15,
      self: "flex-end",
      slot: !0
    }]
  },
  2: {
    align: "flex-end",
    hero: 0,
    lines: [{
      n: 2,
      face: "script",
      ink: "white",
      em: 1.75,
      lh: .55
    }, {
      n: 2,
      face: "sans",
      ink: "accent",
      em: .5,
      lh: 1,
      mt: -.3
    }]
  },
  3: {
    align: "center",
    hero: 0,
    lines: [{
      n: 3,
      face: "script",
      ink: "white",
      em: 1.5,
      lh: .6
    }]
  },
  4: {
    align: "center",
    hero: 0,
    lines: [{
      n: 1,
      face: "sans",
      ink: "white",
      em: 1.875,
      lh: .75,
      ls: "-0.06em"
    }, {
      n: 3,
      face: "script",
      ink: "accent",
      em: .81,
      lh: 1,
      overlay: !0
    }]
  },
  5: {
    align: "center",
    hero: 0,
    lines: [{
      n: 1,
      face: "sans",
      ink: "accent",
      em: 1.5,
      lh: 1,
      ls: "-0.02em",
      extrude: !0
    }, {
      n: 2,
      face: "hand",
      ink: "white",
      em: .72,
      lh: 1,
      overlay: !0,
      rotate: -2,
      hard: !0
    }]
  },
  6: {
    align: "center",
    hero: 1,
    autoHero: "longest",
    lines: [{
      n: 2,
      face: "sans",
      ink: "white",
      em: .54,
      lh: 1,
      ls: "-0.025em",
      mb: -.55,
      z: 3,
      enter: "scrib-pop",
      soft: !0,
      gw: .58
    }, {
      n: 1,
      face: "script",
      ink: "accent",
      em: 1.5,
      fitW: 11,
      lh: .95,
      tf: "rotate(-4deg) scale(0.86, 1.16)",
      tfo: "50% 60%",
      stroke: .012,
      brush: !0,
      enter: "scrib-brush",
      gw: .5
    }, {
      n: 1,
      face: "sans",
      ink: "white",
      em: .54,
      lh: 1,
      ls: "-0.025em",
      mt: -.5,
      z: 3,
      enter: "scrib-pop",
      soft: !0,
      gw: .58
    }]
  },
  7: {
    align: "center",
    hero: 0,
    lines: [{
      n: 2,
      face: "script",
      ink: "accent",
      em: 1.5,
      fitW: 11,
      lh: 1,
      ls: "-0.01em",
      tf: "rotate(-3deg) scale(0.8, 1.32)",
      tfo: "50% 55%",
      stroke: .025,
      brush: !0,
      enter: "scrib-brush",
      gw: .5
    }, {
      n: 2,
      face: "sans",
      ink: "white",
      em: .56,
      lh: 1,
      ls: "-0.025em",
      center: !0,
      enter: "scrib-pop",
      soft: !0,
      gw: .58
    }]
  },
  8: {
    align: "center",
    hero: 0,
    autoHero: "longest",
    lines: [{
      n: 1,
      face: "script",
      ink: "accent",
      em: 2,
      lh: 1,
      tf: "rotate(-4deg) scale(0.86, 1.16)",
      tfo: "50% 60%",
      stroke: .012,
      brush: !0,
      enter: "scrib-brush",
      gw: .5
    }, {
      n: 3,
      face: "sans",
      ink: "white",
      em: .58,
      lh: 1,
      ls: "-0.025em",
      mt: -.1,
      slot: !0,
      slotAlign: "center",
      soft: !0,
      gw: .58
    }]
  }
};

const _v = [1, 2, 3, 4];

const Lv = [6, 7, 8];

const Pv = "Poppins";

const Nv = e => "scrib-brush-dry-".concat(Math.round(1e3 * (e || 1)));

const Wv = e => {
  let t = e.k,
    n = void 0 === t ? 1 : t;
  const o = n > 0 ? n : 1,
    r = e => +(e / o).toFixed(5);
  return (0, nC.jsx)("svg", {
    width: "0",
    height: "0",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      width: 0,
      height: 0,
      overflow: "hidden",
      pointerEvents: "none"
    },
    children: (0, nC.jsx)("defs", {
      children: (0, nC.jsxs)("filter", {
        id: Nv(o),
        x: "-10%",
        y: "-10%",
        width: "120%",
        height: "120%",
        children: [(0, nC.jsx)("feTurbulence", {
          type: "fractalNoise",
          baseFrequency: r(.05),
          numOctaves: "2",
          seed: "4",
          result: "edge"
        }), (0, nC.jsx)("feDisplacementMap", {
          in: "SourceGraphic",
          in2: "edge",
          scale: +(6 * o).toFixed(3),
          xChannelSelector: "R",
          yChannelSelector: "G",
          result: "ragged"
        }), (0, nC.jsx)("feTurbulence", {
          type: "fractalNoise",
          baseFrequency: "".concat(r(.22), " ").concat(r(.012)),
          numOctaves: "2",
          seed: "9",
          result: "streak"
        }), (0, nC.jsx)("feColorMatrix", {
          in: "streak",
          type: "matrix",
          values: "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -18 0 0 0 13.8",
          result: "mask"
        }), (0, nC.jsx)("feComposite", {
          in: "ragged",
          in2: "mask",
          operator: "in"
        })]
      })
    })
  });
};

const Rv = "Shadows Into Light Two";

const Ov = (e, t) => {
  if (null !== e && void 0 !== e && e.scriptMixExtrude) return e.scriptMixExtrude;
  const n = String(t || "#FFFF1A").replace("#", "");
  if (!/^[0-9a-f]{6}$/i.test(n)) return "#9C8A00";
  const o = e => Math.round(.6 * parseInt(n.slice(e, e + 2), 16)).toString(16).padStart(2, "0");
  return "#".concat(o(0)).concat(o(2)).concat(o(4));
};

const Uv = e => "shadow3d" === (null === e || void 0 === e ? void 0 : e.scriptMixVariant) ? [5] : "scribble" === (null === e || void 0 === e ? void 0 : e.scriptMixVariant) ? Lv : _v;

const Hv = e => "shadow3d" === (null === e || void 0 === e ? void 0 : e.scriptMixVariant) || "scribble" === (null === e || void 0 === e ? void 0 : e.scriptMixVariant);

const Gv = function (e) {
  const t = Uv(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null);
  return t[(e % t.length + t.length) % t.length];
};

const qv = e => {
  const t = String(e || "").match(/_(\d+)$/);
  return t ? Number(t[1]) : 0;
};

const Yv = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
  const o = Iv[e] || Iv[1],
    r = t || [],
    i = r.length,
    a = Number.isInteger(o.hero) ? o.hero : 0,
    s = F({}, Array.isArray(n) ? {
      hero: n
    } : n || {}),
    l = e => Array.isArray(e) && Number.isInteger(e[0]) && Number.isInteger(e[1]) && e[0] >= 0 && e[1] < i && e[0] <= e[1];
  if ("longest" === o.autoHero && i > 1 && (!Array.isArray(s.heroSet) || !s.heroSet.length) && !l(s.hero)) {
    const e = e => {
      var t;
      return String(e && "object" === typeof e ? null !== (t = e.word) && void 0 !== t ? t : "" : null !== e && void 0 !== e ? e : "").length;
    };
    let t = 0;
    r.forEach((n, o) => {
      e(n) > e(r[t]) && (t = o);
    }), s.heroSet = [t];
  }
  if (Array.isArray(s.heroSet) && s.heroSet.length && o.lines.length >= 2) {
    const e = new Set(s.heroSet.filter(e => Number.isInteger(e) && e >= 0 && e < i));
    if (e.size && e.size < i) {
      const t = r.filter((t, n) => !e.has(n)),
        n = o.lines.map(() => []);
      n[a] = r.filter((t, n) => e.has(n));
      const i = o.lines.map((e, t) => t).filter(e => e !== a);
      let s = 0;
      return i.forEach((e, r) => {
        const a = r === i.length - 1 ? t.slice(s) : t.slice(s, s + o.lines[e].n);
        s += a.length, n[e] = a;
      }), o.lines.map((e, t) => ({
        spec: e,
        words: n[t],
        hero: t === a,
        lineIdx: t
      })).filter(e => e.words.length);
    }
  }
  let u = [];
  if (o.lines.length > 1 && (l(s.hero) && u.push({
    line: a,
    range: s.hero
  }), Number.isInteger(o.big) && l(s.big) && u.push({
    line: o.big,
    range: s.big
  })), u.sort((e, t) => e.line - t.line), u = u.filter((e, t, n) => 0 === t || e.range[0] > n[t - 1].range[1]), u.length) {
    const e = o.lines.map(() => []),
      t = (t, n) => {
        let r = 0;
        t.forEach((i, a) => {
          const s = a === t.length - 1 ? n.slice(r) : n.slice(r, r + o.lines[i].n);
          r += s.length, e[i] = s;
        });
      };
    let n = 0,
      i = 0;
    u.forEach((o, a) => {
      const s = r.slice(n, o.range[0]),
        l = [];
      for (let e = i; e < o.line; e += 1) l.push(e);
      l.length ? t(l, s) : s.length && (a > 0 ? e[u[a - 1].line].push(...s) : e[o.line].push(...s)), e[o.line] = [...e[o.line], ...r.slice(o.range[0], o.range[1] + 1)], n = o.range[1] + 1, i = o.line + 1;
    });
    const s = r.slice(n),
      l = [];
    for (let r = i; r < o.lines.length; r += 1) l.push(r);
    return l.length ? t(l, s) : s.length && e[u[u.length - 1].line].push(...s), o.lines.map((t, n) => ({
      spec: t,
      words: e[n],
      hero: n === a,
      lineIdx: n
    })).filter(e => e.words.length);
  }
  const c = [];
  let d = 0;
  return o.lines.forEach((e, t) => {
    const n = r.slice(d, d + e.n);
    d += e.n, n.length && c.push({
      spec: e,
      words: n,
      hero: t === a,
      lineIdx: t
    });
  }), d < r.length && c.length && c[c.length - 1].words.push(...r.slice(d)), c;
};

const Qv = (e, t, n, o) => {
  if (!e || !t) return null;
  const r = [];
  for (let a = 0; a < n; a += 1) {
    var i;
    null !== (i = t["".concat(e, ":").concat(a)]) && void 0 !== i && i[o] && r.push(a);
  }
  return r.length ? [Math.min(...r), Math.max(...r)] : null;
};

const Kv = {
  sans: .7,
  script: .3,
  hand: .45
};

const Xv = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : e => e.word;
  const o = 2.3 * e.em,
    r = (t || []).map(e => String(n(e) || "")),
    i = (e.slot ? Math.max(0, ...r.map(e => e.length)) : r.join(" ").length) || 1,
    a = (e.fitW || 15) / (i * (e.gw || Kv[e.face] || .6));
  return Math.min(o, a);
};

const $v = (e, t, n, o) => {
  if (!e || !t) return [];
  const r = [];
  for (let a = 0; a < n; a += 1) {
    var i;
    null !== (i = t["".concat(e, ":").concat(a)]) && void 0 !== i && i[o] && r.push(a);
  }
  return r;
};

const Jv = "Bodoni Moda";

const eE = "Rubik Microbe";

const tE = "#F6EEA4";

const oE = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const rE = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : e => e.word;
  const o = e || [],
    r = o.length,
    i = e => Number.isInteger(e) && e >= 0 && e < r;
  let a = -1,
    s = -1;
  if (Array.isArray(t) && i(t[0]) && i(t[1]) && t[0] <= t[1]) {
    var l = p(t, 2);
    a = l[0], s = l[1];
  } else {
    let e = o.findIndex(e => vv(n(e)));
    if (e < 0) {
      let t = -1;
      o.forEach((o, r) => {
        oE(n(o)) > t && (t = oE(n(o)), e = r);
      });
    }
    a = e, s = e;
  }
  return {
    mainIdx: a,
    main: a >= 0 ? o.slice(a, s + 1) : [],
    line: o.filter((e, t) => t < a || t > s)
  };
};

const iE = e => vv(e) ? String(e).toUpperCase() : String(e).toLowerCase();

const aE = mC;

const sE = FC;

const lE = jC;

const uE = "Plus Jakarta Sans";

const cE = .78;

const dE = "-0.06em";

const pE = "#FFFFFF";

const hE = {
  top: .28,
  bottom: .14,
  x: .52
};

const fE = [1, 2, 3, 4];

const mE = e => fE[((Number(e) || 0) % fE.length + fE.length) % fE.length];

const gE = (e, t) => {
  const n = (t || []).slice(),
    o = n.length;
  if (3 === e) return {
    layout: e,
    slots: {
      carousel: n
    }
  };
  if (2 === e) {
    return {
      layout: e,
      slots: {
        line1: n.slice(0, 1),
        main: n.slice(1, 3),
        line3: n.slice(3)
      }
    };
  }
  const r = 4 === e ? 2 : 3,
    i = Math.min(r, Math.max(1, o - 1));
  return {
    layout: e,
    slots: {
      line1: n.slice(0, i),
      line2: n.slice(i)
    }
  };
};

const xE = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
  const o = t || [];
  if (!o.length) return -1;
  const r = Number(e);
  if (!Number.isFinite(r)) return 0;
  let i = 0;
  for (let s = 0; s < o.length; s += 1) {
    var a;
    const e = Number(null === (a = o[s]) || void 0 === a ? void 0 : a.start);
    if (!(r + .001 >= (Number.isFinite(e) ? e : Number(n) || 0))) break;
    i = s;
  }
  return i;
};

const yE = "Anton";

const CE = "Inter";

const bE = "Poppins";

const vE = 1.22;

const EE = "#E8231C";

const wE = EE;

const AE = "#FFFFFF";

const kE = EE;

const BE = "#FFFFFF";

const jE = e => {
  const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  if (!t) return BE;
  const n = p([1, 2, 3].map(e => parseInt(t[e], 16)), 3);
  return (299 * n[0] + 587 * n[1] + 114 * n[2]) / 1e3 > 160 ? "#000000" : "#FFFFFF";
};

const ME = e => {
  const t = (e || []).map(e => {
    var t, n, o;
    return String(null !== (t = null !== (n = e && (null !== (o = e.word) && void 0 !== o ? o : e.text)) && void 0 !== n ? n : e) && void 0 !== t ? t : "");
  }).join(" ").trim();
  if (!t) return 7.2;
  const n = (t.match(/\s+/g) || []).length,
    o = .47 * [...t.replace(/\s+/g, "")].length + .22 * n,
    r = 15 / Math.max(.5, o);
  return Math.max(2.4, Math.min(7.2, r));
};

const TE = "poster-from-right";

const IE = [1, 2, 3, 4];

const LE = e => IE[((Number(e) || 0) % IE.length + IE.length) % IE.length];

const NE = new Set("the a an and or but to of in on at for with from by is are was were be been it this that these those you your we our they them their he she his her i me my so if then than just very really can will would could should have has had do does did not no yes about into over also more most some any all what when where which who why how hai hain ka ki ke ko se me mein mai par aur ye yeh wo woh to bhi hi na nahi kya kar karo agar jo tum tumhe hum ham tha thi the ho raha rahi rahe wala wali wale liye keliye".split(/\s+/));

const WE = e => {
  const t = (e => {
    var t, n, o;
    return String(null !== (t = null !== (n = e && (null !== (o = e.word) && void 0 !== o ? o : e.text)) && void 0 !== n ? n : e) && void 0 !== t ? t : "");
  })(e).toLowerCase().replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "");
  return !t || NE.has(t) ? 0 : [...t].length;
};

const RE = (e, t, n) => {
  if (!e || !t || !n) return null;
  const o = [];
  for (let i = 0; i < n; i += 1) {
    var r;
    null !== (r = t["".concat(e, ":").concat(i)]) && void 0 !== r && r.posterMain && o.push(i);
  }
  return o.length ? o : null;
};

const OE = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
  const o = (t || []).slice(),
    r = o.length;
  if (2 === e) return {
    layout: e,
    slots: {
      hero: [],
      top: [],
      bottom: [],
      box: o
    }
  };
  if (3 === e) {
    const t = new Set((n || []).filter(e => Number.isInteger(e) && e >= 0 && e < r));
    if (t.size) return {
      layout: e,
      slots: {
        hero: o.filter((e, n) => t.has(n)),
        top: o.filter((e, n) => !t.has(n)),
        bottom: [],
        box: []
      }
    };
    const i = r <= 1 ? 0 : Math.min(3, Math.max(1, r - 2));
    return {
      layout: e,
      slots: {
        hero: o.slice(i),
        top: o.slice(0, i),
        bottom: [],
        box: []
      }
    };
  }
  let i = (n || []).filter(e => Number.isInteger(e) && e >= 0 && e < r);
  i.length || (i = ((e, t) => {
    const n = e || [],
      o = n.length;
    if (!o) return [];
    const r = n.map(WE);
    if (t >= 2 && o >= 2) {
      let e = -1,
        t = -1;
      for (let n = 0; n + 1 < o; n += 1) {
        if (!r[n] || !r[n + 1]) continue;
        const o = r[n] + r[n + 1],
          i = o > 16 ? 2 * (o - 16) : 0;
        o - i > t && (e = n, t = o - i);
      }
      if (e >= 0) return [e, e + 1];
    }
    let i = -1,
      a = 0;
    return r.forEach((e, t) => {
      e > a && (i = t, a = e);
    }), i < 0 && (i = o - 1), [i];
  })(o, 4 === e ? 1 : 2));
  const a = new Set(i),
    s = o.filter((e, t) => a.has(t)),
    l = Math.min(...i),
    u = Math.max(...i),
    c = o.filter((e, t) => !a.has(t) && t < l),
    d = o.filter((e, t) => !a.has(t) && t > u),
    p = o.filter((e, t) => !a.has(t) && t > l && t < u),
    h = [...c, ...p, ...d];
  if (4 === e) return {
    layout: e,
    slots: {
      hero: s,
      top: [],
      bottom: [],
      box: h
    }
  };
  if (1 === e) {
    let t = [...c, ...p],
      n = d;
    if (!t.length || !n.length) {
      const e = Math.ceil(h.length / 2);
      t = h.slice(0, e), n = h.slice(e);
    }
    return {
      layout: e,
      slots: {
        hero: s,
        top: t,
        bottom: n,
        box: []
      }
    };
  }
  return {
    layout: e,
    slots: {
      hero: s,
      top: [],
      bottom: h,
      box: []
    }
  };
};

const UE = {
  fontFamily: "Arial",
  fontSize: 36,
  fontWeight: 600,
  color: "#FFFFFF",
  backgroundColor: "#000000",
  backgroundOpacity: .7,
  glowEffect: !1,
  glowColor: "#8A52BC",
  fontBorderWidth: 0,
  fontBorderColor: "#000000",
  hasBackground: !1,
  position: "bottom",
  singleLine: !1,
  fixedChunking: !1,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 3,
  linesPerBlock: 1,
  gapThreshold: .3,
  highlightColor: null,
  highlightMode: null,
  animation: null,
  boxTextColor: "#000000",
  highlightGlowColor: null,
  sampleWord: null,
  gradientColors: null,
  gradientDirection: null,
  customCSS: null,
  slidingHighlight: !1,
  slidingHighlightColor: null,
  slidingHighlightBg: null,
  disableTransitions: !1,
  colorTemplates: null,
  shineColors: null,
  fusionColors: null,
  tripleColors: null,
  smooth: !1,
  smoothColors: null,
  smoothFusion: !1,
  pillBg: null,
  line2Style: null,
  perfect: !1,
  perfectColors: null,
  popular: !1,
  popularColors: null,
  boxed: !1,
  boxedColors: null,
  boxedSplit: !1,
  focus: !1,
  focusColors: null,
  open: !1,
  openColor: null,
  noCaption: !1,
  master: !1,
  cook: !1,
  cookLayout: "word",
  creator: !1,
  creatorColor: "#2baeff",
  creatorLine1Color: "#ececec",
  creator2: !1,
  creator2Color: "#1cd0ff",
  creator2SubColor: "#ffffff",
  creator3: !1,
  creator3Color: "#76ff03",
  creator3SubColor: "#d0d0d0",
  creator4: !1,
  creator4Color: "#FF9100",
  creator4SubColor: "#FFFFFF",
  discipline: !1,
  disciplineColor: "#ffffff",
  disciplineAccent: "#E50012",
  kinetic: !1,
  kineticColor: "#FFFFFF",
  kineticAccent: "#FFF76B",
  kineticMetal: "#00C7FC",
  impactGlow: !1,
  impactVariant: null,
  impactAccent: "#E60000",
  impactColor: "#FFFFFF",
  slam: !1,
  slamColor: "#FFFFFF",
  punch: !1,
  punchAccent: "#FFED00",
  punchColor: "#FFFFFF",
  punchSeed: 0,
  punchExit: !1,
  redWipe: !1,
  redWipeAccent: "#D11100",
  redWipeColor: "#FFFFFF",
  redWipeSeed: 0,
  estate: !1,
  estateLightColor: "#ebebeb",
  estateDarkColor: "#3a88fe",
  estateSubColor: "#FFFFFF",
  estateOverlay: !1,
  estateTri: !1,
  estateFlash: !1,
  dynamicLayout: !1,
  dynEstate: !1,
  dynClassic: !1,
  dynDoctor: !1,
  dynLuxe: !1,
  luxePalette: null,
  luxeLight: null,
  luxeDark: null,
  luxeVariant: null,
  gilded: !1,
  scriptMix: !1,
  scriptMixAccent: null,
  scriptMixVariant: null,
  scriptMixExtrude: null,
  cursiveGlow: !1,
  dynCreator: !1,
  dynCreatorColor: mC,
  dynCreatorSubColor: FC,
  cyber: !1,
  editor: !1,
  editorColor: null,
  editorTextColor: null,
  editorMainColor: null,
  editorShineColor: null,
  cyberL1Color: "#00a3e0",
  cyberL2Color: "#ffffff",
  cyberL1Font: "Bebas Neue",
  cyberL2Font: "Montserrat",
  crazy: !1,
  crazyColor: "#FF8F00",
  crazyShineColor: null,
  crazySubColor: "#FFFFFF",
  crazy2: !1,
  crazy2Color: "#04aefc",
  crazy2SubColor: "#FFFFFF",
  crazy2WordByWord: !1,
  spark: !1,
  sparkColor: "#9EFF12",
  sparkSubColor: "#FFFFFF",
  gamer: !1,
  gamerColor: "blue",
  gamerMode: "line",
  gamerDynamicColor: !1,
  cursive: !1,
  cursiveFont: "Dancing Script",
  cursiveColor: "#F472B6",
  solo: !1,
  hind: !1,
  hindColors: null,
  hindColor: null,
  girly: !1,
  bubble: !1,
  outlineColor: null,
  spotlight: !1,
  spotlightContextColor: null,
  spotlightTuckColor: null,
  sticker: !1,
  stickerPaperColor: null,
  stickerOutlineColor: null,
  stickerShadowColor: null,
  ransom: !1,
  ransomAnimate: !1,
  ransomSeed: 0,
  tornPaper: !1,
  tornPaperColor: null,
  tornShadowColor: null,
  karaoke: !1,
  karaokeColors: null,
  lineFonts: null,
  textCase: "lowercase",
  popupChat: !1,
  popupChatColor: null,
  popupChatDirection: "right",
  notificationBanner: !1,
  notifAppType: "whatsapp",
  notifSenderName: null,
  notifDefaultTransition: null,
  oneWordEligible: !1,
  story: !1,
  storyColor: "#000000",
  storyAccentColor: "#E50012",
  vogue: !1,
  vogueColor: "#FFFFFF",
  vogueHeroColor: "#FFFFFF",
  vogueAccentColor: "#F5C04A",
  oneLineOnly: !1,
  typographyDynamic: !1,
  accentColor: null,
  podcast: !1,
  podcastGhostColor: null,
  tags: []
};

const HE = e => F(F({}, UE), e);

const GE = "#594c52";

const VE = /#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)/;

const qE = e => e && e.outlineColor || (e => {
  const t = e || {},
    n = t.textShadow || t.WebkitTextStroke || t.webkitTextStroke || "",
    o = String(n).match(VE);
  return o ? o[0] : GE;
})(e && e.customCSS) || GE;

const ZE = [HE({
  id: "mrbeast-classic",
  name: "Classic",
  description: "white text",
  fontFamily: "lato",
  fontSize: 34,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  oneWordEligible: !0,
  tags: ["Single-line"]
}), HE({
  id: "handwritten",
  name: "Handwritten",
  description: "Thin handwriting \u2014 double-tap any word to bold, underline, circle or highlight it",
  fontFamily: "Mynerve",
  fontSize: 34,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 4,
  handwritten: !0,
  handwrittenMark: "mixed",
  handwrittenBold: !1,
  handwrittenMarkColor: "#2f6bff",
  customCSS: {
    textShadow: "0 1px 3px rgba(0,0,0,0.3)",
    letterSpacing: "0.015em"
  },
  tags: ["Single-line", "Per-word"]
}), HE({
  id: "solo",
  name: "Solo",
  description: "Like Classic, but each word can be moved, sized and coloured on its own",
  fontFamily: "lato",
  fontSize: 34,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 4,
  solo: !0,
  oneWordEligible: !0,
  tags: ["Single-line", "Per-word"]
}), HE({
  id: "no-caption",
  name: "No Caption",
  description: "Hides the caption for the selected duration \u2014 the raw video shows through",
  fontFamily: "lato",
  fontSize: 34,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  noCaption: !0,
  tags: ["Utility"]
}), HE({
  id: "master",
  name: "Master",
  description: "Dynamic Hormozi-style captions \u2014 bold lowercase words, one word per line getting a random curvy cream/blue gradient split, laid out fresh per line",
  fontFamily: "Inter",
  fontSize: 40,
  fontWeight: 900,
  color: "#f3f4f6",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 5,
  linesPerBlock: 1,
  fontBorderWidth: 0,
  position: "center",
  textCase: "lowercase",
  master: !0,
  disableTransitions: !0,
  tags: ["Dynamic", "Ready"]
}), HE({
  id: "typo-simple",
  name: "Simple",
  description: "Dynamic typography \u2014 every chunk is laid out with a different one of the 8 templates",
  fontFamily: "Archivo Black",
  fontSize: 40,
  fontWeight: 900,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 4,
  linesPerBlock: 1,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  typographyDynamic: !0,
  accentColor: "#00c7fc",
  colorTemplates: [{
    label: "Sky",
    typoColors: {
      accent: "#00c7fc",
      base: "#FFFFFF"
    }
  }, {
    label: "Red",
    typoColors: {
      accent: "#ff3344",
      base: "#FFFFFF"
    }
  }, {
    label: "Lime",
    typoColors: {
      accent: "#B7FF3C",
      base: "#FFFFFF"
    }
  }, {
    label: "Gold",
    typoColors: {
      accent: "#FFC531",
      base: "#FFFFFF"
    }
  }, {
    label: "Pink",
    typoColors: {
      accent: "#FF5FA2",
      base: "#FFFFFF"
    }
  }, {
    label: "Violet",
    typoColors: {
      accent: "#A77BFF",
      base: "#FFFFFF"
    }
  }, {
    label: "Ink",
    typoColors: {
      accent: "#00c7fc",
      base: "#101014"
    }
  }],
  solo: !0,
  tags: ["Typography", "Ready"]
}), HE({
  id: "podcast",
  name: "Podcast",
  description: "Silence-driven captions \u2014 words stack bottom-left and brighten from grey to white as they are spoken; pauses cut the block",
  fontFamily: "Montserrat",
  fontSize: 40,
  fontWeight: 700,
  color: "#FFFFFF",
  podcast: !0,
  podcastGhostColor: "rgba(255,255,255,0.32)",
  solo: !0,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 9,
  linesPerBlock: 4,
  fontBorderWidth: 0,
  position: "bottom",
  textCase: "uppercase",
  notifDefaultTransition: null,
  tags: ["Dynamic", "Ready"]
}), HE({
  id: "discipline",
  name: "Discipline",
  description: "Editorial 3-4 line captions \u2014 a big dominant word with a cursive accent word, in three rotating layouts",
  fontFamily: "Montserrat",
  lineFonts: ["Montserrat", "Alex Brush"],
  fontSize: 101,
  fontWeight: 800,
  color: "#ffffff",
  discipline: !0,
  disciplineColor: "#ffffff",
  disciplineAccent: "#E50012",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 5,
  linesPerBlock: 5,
  fontBorderWidth: 0,
  position: "center",
  textCase: "lowercase",
  solo: !0,
  notifDefaultTransition: null,
  disableTransitions: !0,
  tags: ["Ready"]
}), HE({
  id: "kinetic",
  name: "Kinetic",
  description: "Scattered kinetic typography \u2014 six slots with a flat red accent word and a 3D metallic hero word",
  fontFamily: "Montserrat",
  lineFonts: ["Montserrat"],
  fontSize: 76,
  fontWeight: 900,
  color: "#ffffff",
  kinetic: !0,
  kineticColor: "#FFFFFF",
  kineticAccent: "#FFF76B",
  kineticMetal: "#00C7FC",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 8,
  linesPerBlock: 6,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  solo: !0,
  notifDefaultTransition: null,
  disableTransitions: !0,
  tags: ["Ready"]
}), HE({
  id: "impact-glow",
  name: "Impact",
  description: "Two-line neon captions \u2014 a tall glowing uppercase line over a soft white lowercase line",
  fontFamily: "Oswald",
  lineFonts: ["Oswald", "Montserrat"],
  fontSize: 80,
  fontWeight: 700,
  color: "#ffffff",
  impactGlow: !0,
  impactAccent: "#E60000",
  impactColor: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 5,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "uppercase",
  solo: !0,
  notifDefaultTransition: null,
  disableTransitions: !1,
  tags: []
}), HE({
  id: "impact-2",
  name: "Impact 2",
  description: "Impact with a glowing lime handwritten line over a soft white uppercase line",
  fontFamily: "Shadows Into Light Two",
  lineFonts: ["Shadows Into Light Two", "Montserrat"],
  fontSize: 80,
  fontWeight: 700,
  color: "#ffffff",
  impactGlow: !0,
  impactAccent: "#9EFF12",
  impactColor: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 5,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "uppercase",
  solo: !0,
  notifDefaultTransition: null,
  disableTransitions: !1,
  tags: []
}), HE({
  id: "clean",
  name: "Clean",
  description: "Bold white captions that rotate four big/small word layouts as the reel runs",
  fontFamily: "Inter",
  lineFonts: ["Inter", "Inter"],
  fontSize: 80,
  fontWeight: 800,
  color: "#ffffff",
  impactGlow: !0,
  impactVariant: "clean",
  impactAccent: "#FFFFFF",
  impactColor: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 5,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  solo: !0,
  notifDefaultTransition: null,
  disableTransitions: !1,
  tags: ["Minimal"]
}), HE({
  id: "hook",
  name: "Hook",
  description: "Creator-reel stack \u2014 light Poppins lines around one huge ultra-bold word, italic accents, every line slides up as spoken",
  fontFamily: "Poppins",
  fontSize: 54,
  fontWeight: 900,
  color: "#ffffff",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  textCase: "lowercase",
  smooth: !0,
  hookStack: !0,
  smoothColors: {
    main: "#ffffff",
    glow: "#000000",
    line1: "#ffffff",
    line3: "#ffffff"
  },
  hookBoxColor: "#FF0000",
  lineFonts: ["Poppins", "Poppins", "Poppins"],
  colorTemplates: [{
    label: "White",
    color: "#ffffff",
    smoothColors: {
      main: "#ffffff",
      glow: "#000000",
      line1: "#ffffff",
      line3: "#ffffff"
    }
  }, {
    label: "Red",
    color: "#ff2a2a",
    smoothColors: {
      main: "#ff2a2a",
      glow: "#000000",
      line1: "#ffffff",
      line3: "#ffffff"
    }
  }, {
    label: "Yellow",
    color: "#ffd400",
    smoothColors: {
      main: "#ffd400",
      glow: "#000000",
      line1: "#ffffff",
      line3: "#ffffff"
    }
  }, {
    label: "Cyan",
    color: "#22d3ee",
    smoothColors: {
      main: "#22d3ee",
      glow: "#000000",
      line1: "#ffffff",
      line3: "#ffffff"
    }
  }],
  disableTransitions: !0,
  tags: ["Three-line", "Kinetic"]
}), HE({
  id: "red-wipe",
  name: "Red Wipe",
  description: "Bold white lines over an italic serif phrase on a red block that wipes in",
  fontFamily: "Montserrat",
  lineFonts: ["Montserrat", "Playfair Display"],
  fontSize: 62,
  fontWeight: 700,
  color: "#ffffff",
  redWipe: !0,
  redWipeAccent: "#D11100",
  redWipeColor: "#FFFFFF",
  redWipeSeed: 0,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 6,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  solo: !0,
  notifDefaultTransition: null,
  disableTransitions: !1,
  tags: []
}), HE({
  id: "headline",
  name: "Headline",
  description: "Small tracked top line over a giant glowing, shining condensed headline \u2014 words appear, then both lines zoom",
  fontFamily: "Inter",
  lineFonts: ["Inter", "Anton"],
  lineScales: [.65, 3.1],
  fontSize: 48,
  fontWeight: 800,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  headlineWords: 8,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 4,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "uppercase",
  line2Style: {
    color: "#FFAA00",
    fontFamily: "Anton",
    textCase: "uppercase",
    letterSpacing: "0.01em"
  },
  headlineGlow: {
    top: "#FFD780",
    color: "#FFAA00",
    bottom: "#E08A00",
    shine: "#FFF0C8",
    stretchY: 1.15
  },
  customCSS: {
    backgroundColor: "transparent",
    boxShadow: "none",
    lineHeight: .95
  },
  notifDefaultTransition: "appear-zoom",
  tags: ["Two-line", "Bold"]
}), HE({
  id: "vogue",
  name: "Vogue",
  description: "Magazine-cover caption \u2014 tracked kicker, giant condensed hero word, gold italic serif tail",
  fontFamily: "Anton",
  lineFonts: ["Inter", "Anton", "Instrument Serif"],
  fontSize: 48,
  fontWeight: 400,
  color: "#ffffff",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 4,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  vogue: !0,
  vogueColor: "#FFFFFF",
  vogueHeroColor: "#FFF995",
  vogueAccentColor: "#FFFFFF",
  solo: !0,
  notifDefaultTransition: "slide-up",
  tags: ["Three-line", "Editorial"]
}), HE({
  id: "punch",
  name: "Punch",
  description: "Punchy 2-3 line captions \u2014 one loud yellow line against quiet italic serif, each sliding in from its own direction",
  fontFamily: "Oswald",
  lineFonts: ["Oswald", "Merriweather"],
  fontSize: 96,
  fontWeight: 700,
  color: "#ffffff",
  punch: !0,
  punchAccent: "#FFED00",
  punchColor: "#FFFFFF",
  punchSeed: 0,
  punchExit: !1,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 5,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  solo: !0,
  notifDefaultTransition: null,
  disableTransitions: !0,
  tags: ["Ready"]
}), HE({
  id: "slam",
  name: "Slam",
  description: "Up to three words stacked one per line in heavy condensed caps \u2014 each one slams in from 2.5x with a blur as it is spoken",
  fontFamily: "Anton",
  fontSize: 88,
  fontWeight: 400,
  color: "#ffffff",
  slam: !0,
  slamColor: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  solo: !0,
  oneWordEligible: !0,
  tags: []
}), HE({
  id: "cook",
  name: "Cook",
  description: "Knockout captions \u2014 the whole frame goes black and the words are punched out, so the video shows only inside the letters",
  fontFamily: "Archivo Black",
  fontSize: 150,
  fontWeight: 900,
  color: "#000000",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 1,
  linesPerBlock: 1,
  fontBorderWidth: 0,
  position: "center",
  textCase: "uppercase",
  cook: !0,
  cookLayout: "word",
  solo: !0,
  oneWordEligible: !0,
  disableTransitions: !0,
  tags: ["Knockout", "Bold"]
}), HE({
  id: "scatter",
  name: "Scatter",
  description: "Kinetic scattered captions in heavy caps \u2014 one or two small lines over a huge hero line, each flying in from off-centre as it is spoken; the layout changes chunk to chunk",
  fontFamily: "Anton",
  fontSize: 130,
  fontWeight: 400,
  color: "#fde047",
  scatterSecondaryColor: "#ffffff",
  scatterHugeColor: "#fef08a",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 9,
  linesPerBlock: 1,
  fontBorderWidth: 0,
  position: "center",
  textCase: "uppercase",
  scatter: !0,
  colorTemplates: [{
    label: "Yellow",
    color: "#fde047",
    scatterHugeColor: "#fef08a"
  }, {
    label: "White",
    color: "#ffffff",
    scatterHugeColor: "#f1f5f9"
  }, {
    label: "Lime",
    color: "#bef264",
    scatterHugeColor: "#d9f99d"
  }, {
    label: "Aqua",
    color: "#67e8f9",
    scatterHugeColor: "#a5f3fc"
  }, {
    label: "Pink",
    color: "#f9a8d4",
    scatterHugeColor: "#fbcfe8"
  }, {
    label: "Orange",
    color: "#fdba74",
    scatterHugeColor: "#fed7aa"
  }, {
    label: "Violet",
    color: "#c4b5fd",
    scatterHugeColor: "#ddd6fe"
  }, {
    label: "Red",
    color: "#fca5a5",
    scatterHugeColor: "#fecaca"
  }],
  disableTransitions: !1,
  tags: ["Dynamic", "Scatter"]
}), HE({
  id: "creator",
  name: "Creator",
  description: "Two-line content-creator caption \u2014 upright white line 1, italic gradient line 2 (single editable colour, white fixed)",
  fontFamily: "Montserrat",
  lineFonts: ["Montserrat", "Montserrat"],
  fontSize: 36,
  fontWeight: 900,
  color: "#ececec",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "uppercase",
  creator: !0,
  creatorColor: "#2baeff",
  creatorLine1Color: "#ececec",
  solo: !0,
  tags: ["Two-line", "Creator"]
}), HE({
  id: "creator-2",
  name: "Creator 2",
  description: "Two-line caption \u2014 big colour title (gradient + diagonal shine + glow, editable colour) over a small white subtitle",
  fontFamily: "Kanit",
  fontSize: 46,
  fontWeight: 700,
  color: "#ffffff",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 4,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  creator2: !0,
  creator2Color: "#1cd0ff",
  creator2SubColor: "#ffffff",
  solo: !0,
  tags: ["Two-line", "Creator"]
}), HE({
  id: "estate-1",
  name: "Estate",
  description: "Classic single-line captions with the word BLENDED into the video \u2014 light over dark areas, dark over bright",
  fontFamily: "Montserrat",
  fontSize: 75,
  fontWeight: 900,
  color: "#ffffff",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 1,
  linesPerBlock: 1,
  oneWordEligible: !0,
  oneLineOnly: !0,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  estate: !0,
  estateLightColor: "#ebebeb",
  estateDarkColor: "#3a88fe",
  estateSubColor: "#FFFFFF",
  disableTransitions: !0,
  tags: ["Single-line", "Blend"]
}), HE({
  id: "estate",
  name: "Estate 2",
  description: "Big MAIN word blended INTO the video (light over dark areas, dark over bright) + a second line of up to 3 words that slide in one by one",
  fontFamily: "Montserrat",
  lineFonts: ["Montserrat", "Passion One"],
  fontSize: 75,
  fontWeight: 900,
  color: "#ffffff",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 4,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  estate: !0,
  estateLightColor: "#E00EFB",
  estateDarkColor: "#4B0452",
  estateSubColor: "#FFFFFF",
  disableTransitions: !0,
  tags: ["Blend", "Real-estate"]
}), HE({
  id: "estate-2",
  name: "Estate 3",
  description: "Estate's blended main word, with the following words sliding ACROSS its face instead of on a second line",
  fontFamily: "Montserrat",
  lineFonts: ["Montserrat", "Passion One"],
  fontSize: 75,
  fontWeight: 900,
  color: "#ffffff",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 4,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  estate: !0,
  estateOverlay: !0,
  estateLightColor: "#ffd877",
  estateDarkColor: "#a64f00",
  estateSubColor: "#FFFFFF",
  disableTransitions: !0,
  tags: ["Blend", "Real-estate"]
}), HE({
  id: "estate-3",
  name: "Estate 4",
  description: "Three lines \u2014 a white headline, a bold+thin second line, and ONE big main word blended INTO the video beneath them",
  fontFamily: "Montserrat",
  lineFonts: ["Inter", "Inter", "Montserrat"],
  fontSize: 68,
  fontWeight: 700,
  color: fg,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 4,
  maxWordsPerChunk: 7,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  estate: !0,
  estateTri: !0,
  estateLightColor: pg,
  estateDarkColor: hg,
  estateSubColor: fg,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-up",
  tags: ["Three-line", "Blend", "Real-estate"]
}), HE({
  id: "estate-flash",
  name: "Estate Flash",
  description: "Huge blended yellow word with small words tucked in, then an outline word \u2014 words slide in from the left, heroes flicker, numbers flash with a glow",
  fontFamily: "Montserrat",
  lineFonts: ["Poppins", "Poppins", "Montserrat"],
  fontSize: 68,
  fontWeight: 400,
  color: fg,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 12,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  estate: !0,
  estateTri: !0,
  estateFlash: !0,
  estateLightColor: "#FFFF98",
  estateDarkColor: "#F5C960",
  estateSubColor: fg,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-up",
  tags: ["Three-line", "Blend", "Real-estate", "Flicker"]
}), HE({
  id: "story",
  name: "Story",
  description: "Two-line editorial caption \u2014 line 1 ends on an italic accent word, line 2 steps in beneath it",
  fontFamily: "Playfair Display",
  lineFonts: ["Playfair Display", "Playfair Display"],
  fontSize: 42,
  fontWeight: 400,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 4,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  story: !0,
  storyColor: "#FFFFFF",
  storyAccentColor: "#E50012",
  solo: !0,
  notifDefaultTransition: "slide-up",
  tags: ["Two-line", "Story"]
}), HE({
  id: "cyber",
  hidden: !0,
  name: "Cyber",
  description: "Two-line neon caption \u2014 gradient+glow title over a solid+glow subtitle; both lines editable colour, font and transition",
  fontFamily: "Bebas Neue",
  fontSize: 46,
  fontWeight: 700,
  color: "#ffffff",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "uppercase",
  cyber: !0,
  cyberL1Color: "#00a3e0",
  cyberL2Color: "#ffffff",
  cyberL1Font: "Bebas Neue",
  cyberL2Font: "Montserrat",
  solo: !0,
  notifDefaultTransition: "blur-reveal",
  tags: ["Two-line", "Neon"]
}), HE({
  id: "creator-3",
  name: "Creator 3",
  description: "Two-word caption \u2014 big glowing green gradient main word with a cursive white subtitle word below",
  fontFamily: "Playfair Display",
  lineFonts: ["Playfair Display", "Allura"],
  fontSize: 92,
  fontWeight: 900,
  color: "#76ff03",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 2,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "lowercase",
  creator3: !0,
  creator3Color: "#76ff03",
  creator3SubColor: "#d0d0d0",
  solo: !0,
  notifDefaultTransition: "slide-up",
  tags: ["Two-word", "Creator"]
}), HE({
  id: "creator-4",
  name: "Creator 4",
  description: "Two-line caption \u2014 a warm yellow-to-orange gradient headline with a glowing white script line tucked beneath it",
  fontFamily: yC,
  lineFonts: [yC, CC],
  fontSize: 33,
  fontWeight: bC,
  color: mC,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 6,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  creator4: !0,
  creator4Color: mC,
  creator4SubColor: FC,
  solo: !0,
  notifDefaultTransition: "slide-up",
  tags: ["Two-line", "Creator", "Gradient"]
}), HE({
  id: "crazy",
  name: "Crazy",
  fontFamily: "Montserrat",
  fontSize: 46,
  fontWeight: 900,
  color: "#FF8F00",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "capitalize",
  crazy: !0,
  crazyColor: "#FF8F00",
  crazySubColor: "#FFFFFF",
  solo: !0,
  notifDefaultTransition: null,
  colorTemplates: [{
    label: "Orange",
    crazyColor: "#FF8F00"
  }, {
    label: "Blue",
    crazyColor: "#04aefc",
    crazyShineColor: "#3ce2ff"
  }, {
    label: "Cyan",
    crazyColor: "#1cd0ff"
  }, {
    label: "Green",
    crazyColor: "#33d17a"
  }, {
    label: "Pink",
    crazyColor: "#ff4d9d"
  }, {
    label: "Purple",
    crazyColor: "#a970ff"
  }, {
    label: "Red",
    crazyColor: "#ff3b3b"
  }, {
    label: "Gold",
    crazyColor: "#ffcf33"
  }],
  tags: ["Three-word", "Crazy"]
}), HE({
  id: "crazy-2",
  name: "Crazy 2",
  description: "Three lines of one word each \u2014 white top and bottom around a glowing accent middle line",
  fontFamily: "Montserrat",
  fontSize: 48,
  fontWeight: 800,
  color: "#ffffff",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 6,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "lowercase",
  crazy2: !0,
  crazy2Color: "#04aefc",
  crazy2SubColor: "#FFFFFF",
  crazy2WordByWord: !1,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: null,
  colorTemplates: [{
    label: "Vibrant Blue",
    crazy2Color: "#04aefc"
  }, {
    label: "Amber Orange",
    crazy2Color: "#FF8F00"
  }, {
    label: "Emerald Green",
    crazy2Color: "#10B981"
  }, {
    label: "Hot Pink",
    crazy2Color: "#EC4899"
  }, {
    label: "Purple",
    crazy2Color: "#8B5CF6"
  }, {
    label: "Red",
    crazy2Color: "#ff3b3b"
  }, {
    label: "Gold",
    crazy2Color: "#ffcf33"
  }],
  tags: ["Three-line", "Crazy"]
}), HE({
  id: "spark",
  name: "Spark",
  fontFamily: "Playfair Display",
  lineFonts: ["Inter", "Playfair Display", "Inter"],
  fontSize: 44,
  fontWeight: 900,
  color: "#9EFF12",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 6,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "lowercase",
  spark: !0,
  sparkColor: "#9EFF12",
  sparkSubColor: "#FFFFFF",
  solo: !0,
  notifDefaultTransition: null,
  colorTemplates: [{
    label: "Electric Lime",
    sparkColor: "#9EFF12"
  }, {
    label: "Neon Emerald",
    sparkColor: "#10B981"
  }, {
    label: "Bright Mint",
    sparkColor: "#22C55E"
  }, {
    label: "Cyan",
    sparkColor: "#22D3EE"
  }, {
    label: "Gold",
    sparkColor: "#FFD233"
  }, {
    label: "Pink",
    sparkColor: "#FF4D9D"
  }, {
    label: "Orange",
    sparkColor: "#FF8F1F"
  }],
  tags: ["Three-line", "Shine"]
}), HE({
  id: "gamer",
  name: "Gamer",
  fontFamily: "Fredoka",
  fontSize: 62,
  fontWeight: 800,
  color: "#28c4ff",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  linesPerBlock: 1,
  fontBorderWidth: 0,
  position: "bottom",
  textCase: "none",
  gamer: !0,
  gamerColor: "blue",
  gamerMode: "line",
  gamerDynamicColor: !1,
  disableTransitions: !0,
  tags: ["Gamer", "Word-by-word"]
}), HE({
  id: "cursive-highlight",
  name: "Cursive",
  description: "Minimal lowercase captions with one word in a cursive script",
  fontFamily: "Montserrat",
  fontSize: 30,
  fontWeight: 600,
  color: "#FFFFFF",
  textCase: "lowercase",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  linesPerBlock: 1,
  fontBorderWidth: 0,
  position: "bottom",
  cursive: !0,
  cursiveFont: "Satisfy",
  cursiveColor: "#00C7FC",
  notifDefaultTransition: "slide-up",
  colorTemplates: [{
    label: "Blue",
    cursiveColor: "#00C7FC"
  }, {
    label: "Pink",
    cursiveColor: "#F472B6"
  }, {
    label: "Gold",
    cursiveColor: "#F6C453"
  }, {
    label: "Mint",
    cursiveColor: "#7DE2C3"
  }, {
    label: "Sky",
    cursiveColor: "#8AB6FF"
  }, {
    label: "White",
    cursiveColor: "#FFFFFF"
  }],
  tags: ["Cursive", "Minimal"]
}), HE({
  id: "popular",
  name: "Popular",
  description: "White words light up in a cycling accent colour as each is spoken",
  fontFamily: "Luckiest Guy",
  fontSize: 38,
  fontWeight: 700,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  fontBorderWidth: 2,
  fontBorderColor: "#000000",
  popular: !0,
  popularColors: {
    palette: ["#22D3EE", "#FACC15", "#22C55E", "#EF4444"],
    solidColor: null,
    scale: 1.18
  },
  disableTransitions: !0,
  tags: ["Single-line", "Popular"]
}), HE({
  id: "word-highlight",
  name: "Highlight",
  description: "Clean white line \u2014 each word pops in a bold accent colour (and scales up) as it is spoken",
  fontFamily: "Inter",
  fontSize: 40,
  fontWeight: 800,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 4,
  fontBorderWidth: 0,
  popular: !0,
  popularColors: {
    palette: ["#FFD700"],
    solidColor: "#FFD700",
    scale: 1.1
  },
  disableTransitions: !0,
  oneWordEligible: !0,
  tags: ["Single-line", "Highlight"]
}), HE({
  id: "perfect",
  name: "Perfect",
  description: "2-line dynamic layout \u2014 longest word renders bigger, second line dodges its collisions",
  fontFamily: "Montserrat",
  fontSize: 40,
  fontWeight: 900,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 3,
  fontBorderWidth: 0,
  textCase: "lowercase",
  perfect: !0,
  perfectColors: {
    hero: "#FFFFFF",
    context: "#FFFFFF",
    scale: 1
  },
  disableTransitions: !0,
  tags: ["Two-line", "Perfect"]
}), HE({
  id: "editor",
  name: "Editor",
  description: "Two-line caption \u2014 a small white line over a big aqua-gloss gradient headline with a cyan glow",
  fontFamily: "Inter",
  fontSize: 66,
  fontWeight: 900,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 4,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "capitalize",
  lineFonts: ["Poppins", "Inter"],
  editor: !0,
  editorColor: "aqua",
  solo: !0,
  tags: ["Two-line", "Gradient", "Glow"]
}), HE({
  id: "focus",
  name: "Focus",
  description: "Bold uppercase line \u2014 currently-spoken word sits inside a coloured box",
  fontFamily: "Inter",
  fontSize: 38,
  fontWeight: 800,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 4,
  fontBorderWidth: 0,
  textCase: "uppercase",
  focus: !0,
  focusColors: {
    bg: "#FFE600",
    text: "#000000",
    base: "#FFFFFF"
  },
  colorTemplates: [{
    label: "Yellow",
    focusColors: {
      bg: "#FFE600",
      text: "#000000",
      base: "#FFFFFF"
    }
  }, {
    label: "Purple",
    focusColors: {
      bg: "#7C3AED",
      text: "#FFFFFF",
      base: "#FFFFFF"
    }
  }, {
    label: "Green",
    focusColors: {
      bg: "#22C55E",
      text: "#000000",
      base: "#FFFFFF"
    }
  }, {
    label: "Blue",
    focusColors: {
      bg: "#3B82F6",
      text: "#FFFFFF",
      base: "#FFFFFF"
    }
  }, {
    label: "Red",
    focusColors: {
      bg: "#EF4444",
      text: "#FFFFFF",
      base: "#FFFFFF"
    }
  }, {
    label: "Orange",
    focusColors: {
      bg: "#FB923C",
      text: "#000000",
      base: "#FFFFFF"
    }
  }, {
    label: "Pink",
    focusColors: {
      bg: "#EC4899",
      text: "#FFFFFF",
      base: "#FFFFFF"
    }
  }, {
    label: "Cyan",
    focusColors: {
      bg: "#06B6D4",
      text: "#000000",
      base: "#FFFFFF"
    }
  }, {
    label: "White",
    focusColors: {
      bg: "#FFFFFF",
      text: "#000000",
      base: "#FFFFFF"
    }
  }],
  disableTransitions: !0,
  oneWordEligible: !0,
  tags: ["Single-line", "Focus"]
}), HE({
  id: "open",
  name: "Open",
  description: "Bold uppercase outline \u2014 words are transparent with a stroke, filling in as spoken",
  fontFamily: "Anton",
  fontSize: 44,
  fontWeight: 800,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 4,
  fontBorderWidth: 0,
  textCase: "uppercase",
  open: !0,
  openColor: "#FFFFFF",
  oneWordEligible: !0,
  tags: ["Single-line", "Outline"]
}), HE({
  id: "hind",
  name: "Hind",
  description: "Two-line glow \u2014 one word per block pops in a big italic accent serif",
  fontFamily: "Poppins",
  fontSize: 34,
  fontWeight: 500,
  color: "#FFFFFF",
  glowEffect: !0,
  glowColor: "#FFFFFF",
  singleLine: !1,
  fixedChunking: !1,
  linesPerBlock: 2,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 5,
  fontBorderWidth: 0,
  hind: !0,
  hindColors: {
    accents: ["#46d9ff", "#ff9b3d", "#63ff6b"],
    highlightFont: "Playfair Display"
  },
  hindColor: null,
  disableTransitions: !0,
  tags: ["Two-line", "Glow"]
}), HE({
  id: "karaoke-classic",
  name: "Karaoke",
  description: "Single line with a pill background \u2014 words fade in as they are spoken",
  fontFamily: "Montserrat",
  fontSize: 36,
  fontWeight: 800,
  color: "#000000",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 4,
  fontBorderWidth: 0,
  karaoke: !0,
  karaokeColors: {
    active: "#000000",
    bg: "rgba(235,235,235,0.85)"
  },
  colorTemplates: [{
    label: "Light",
    karaokeColors: {
      active: "#000000",
      bg: "rgba(235,235,235,0.85)"
    }
  }, {
    label: "Dark",
    karaokeColors: {
      active: "#ffffff",
      bg: "rgba(40,40,40,0.85)"
    }
  }, {
    label: "Yellow",
    karaokeColors: {
      active: "#000000",
      bg: "rgba(255,204,0,0.9)"
    }
  }, {
    label: "Blue",
    karaokeColors: {
      active: "#ffffff",
      bg: "rgba(0,102,204,0.85)"
    }
  }, {
    label: "Mint",
    karaokeColors: {
      active: "#06281c",
      bg: "rgba(167,243,208,0.92)"
    }
  }, {
    label: "Pink",
    karaokeColors: {
      active: "#5c0735",
      bg: "rgba(251,207,232,0.92)"
    }
  }, {
    label: "Purple",
    karaokeColors: {
      active: "#ffffff",
      bg: "rgba(124,58,237,0.9)"
    }
  }, {
    label: "Red",
    karaokeColors: {
      active: "#ffffff",
      bg: "rgba(220,38,38,0.9)"
    }
  }],
  disableTransitions: !0,
  oneWordEligible: !0,
  tags: ["Single-line", "Karaoke"]
}), HE({
  id: "boxed",
  name: "Boxed",
  description: "Small lead-in word(s) above a large italic word, framed by a neon box whose borders extend across the video",
  fontFamily: "Inter",
  fontSize: 80,
  fontWeight: 300,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 4,
  linesPerBlock: 1,
  fontBorderWidth: 0,
  textCase: "lowercase",
  boxed: !0,
  boxedSplit: !0,
  lineFonts: ["Inter", "Playfair Display"],
  boxedColors: {
    lineColor: "#c4ff4d",
    boxBg: "rgba(0,0,0,0.65)",
    line1Text: "#f0f0f0",
    line2Top: "#ffffff",
    line2Bottom: "#c4ff4d"
  },
  colorTemplates: [{
    label: "Neon Green",
    boxedColors: {
      lineColor: "#c4ff4d",
      boxBg: "rgba(0,0,0,0.65)",
      line1Text: "#f0f0f0",
      line2Top: "#ffffff",
      line2Bottom: "#c4ff4d"
    }
  }, {
    label: "Neon Pink",
    boxedColors: {
      lineColor: "#ff4dff",
      boxBg: "rgba(0,0,0,0.65)",
      line1Text: "#f0f0f0",
      line2Top: "#ffffff",
      line2Bottom: "#ff4dff"
    }
  }, {
    label: "Neon Blue",
    boxedColors: {
      lineColor: "#4dffff",
      boxBg: "rgba(0,0,0,0.65)",
      line1Text: "#f0f0f0",
      line2Top: "#ffffff",
      line2Bottom: "#4dffff"
    }
  }, {
    label: "Neon White",
    boxedColors: {
      lineColor: "#ffffff",
      boxBg: "rgba(0,0,0,0.65)",
      line1Text: "#f0f0f0",
      line2Top: "#ffffff",
      line2Bottom: "#ffffff"
    }
  }, {
    label: "Orange",
    boxedColors: {
      lineColor: "#ff9a3c",
      boxBg: "rgba(0,0,0,0.65)",
      line1Text: "#f0f0f0",
      line2Top: "#ffffff",
      line2Bottom: "#ff9a3c"
    }
  }, {
    label: "Coral",
    boxedColors: {
      lineColor: "#ff6b6b",
      boxBg: "rgba(0,0,0,0.65)",
      line1Text: "#f0f0f0",
      line2Top: "#ffffff",
      line2Bottom: "#ff6b6b"
    }
  }, {
    label: "Violet",
    boxedColors: {
      lineColor: "#a78bfa",
      boxBg: "rgba(0,0,0,0.65)",
      line1Text: "#f0f0f0",
      line2Top: "#ffffff",
      line2Bottom: "#a78bfa"
    }
  }, {
    label: "Gold",
    boxedColors: {
      lineColor: "#ffd700",
      boxBg: "rgba(0,0,0,0.65)",
      line1Text: "#f0f0f0",
      line2Top: "#ffffff",
      line2Bottom: "#ffd700"
    }
  }],
  disableTransitions: !0,
  tags: ["Two-line", "Boxed"]
}), HE({
  id: "notification",
  name: "Notification",
  description: "iOS-style notification banner \u2014 pick any social/app icon (Instagram, WhatsApp, Snapchat, Phone, Email, LinkedIn, Facebook, Messages)",
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  fontSize: 16,
  fontWeight: 400,
  color: "#111111",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 5,
  fontBorderWidth: 0,
  notificationBanner: !0,
  notifAppType: "instagram",
  notifDefaultTransition: "notif-slide-down",
  tags: ["Notification", "Social"]
}), HE({
  id: "mint-punch",
  name: "Mint Punch",
  description: "Neon mint uppercase text with a fast punch-in pop animation",
  fontFamily: "Archivo Black",
  fontSize: 52,
  fontWeight: 400,
  color: "#8afbaf",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  fontBorderWidth: 0,
  animation: "scale",
  customCSS: {
    textTransform: "uppercase",
    letterSpacing: "-3px",
    textShadow: "4px 4px 15px rgba(0, 0, 0, 0.6)"
  },
  oneWordEligible: !0,
  tags: ["Single-line", "Bold"]
}), HE({
  id: "dynamic-sliding-highlight",
  name: "Sliding Highlight",
  description: "Gold highlight sliding over white text",
  fontFamily: "Montserrat",
  fontSize: 40,
  fontWeight: 800,
  color: "#ffffff",
  singleLine: !0,
  fixedChunking: !0,
  fontBorderWidth: 0,
  slidingHighlight: !0,
  slidingHighlightColor: "#f5c451",
  slidingHighlightBg: "rgba(247, 213, 137, 0.35)",
  slidingHighlightText: "#ffffff",
  disableTransitions: !0,
  customCSS: {
    letterSpacing: "-1px"
  },
  colorTemplates: [{
    label: "Green",
    slidingHighlightColors: {
      text: "#2f8f68",
      color: "#63c69f",
      bg: "rgba(144, 219, 187, 0.35)"
    }
  }, {
    label: "Blue",
    slidingHighlightColors: {
      text: "#2167a8",
      color: "#4fa3e3",
      bg: "rgba(125, 181, 235, 0.35)"
    }
  }, {
    label: "Pink",
    slidingHighlightColors: {
      text: "#b92d5d",
      color: "#e879a5",
      bg: "rgba(244, 164, 192, 0.35)"
    }
  }, {
    label: "Purple",
    slidingHighlightColors: {
      text: "#6d44d4",
      color: "#a78bfa",
      bg: "rgba(186, 168, 246, 0.35)"
    }
  }, {
    label: "Gold",
    slidingHighlightColors: {
      text: "#b8860b",
      color: "#f5c451",
      bg: "rgba(247, 213, 137, 0.35)"
    }
  }, {
    label: "Coral",
    slidingHighlightColors: {
      text: "#d23f2d",
      color: "#ff7a6b",
      bg: "rgba(255, 168, 158, 0.35)"
    }
  }, {
    label: "Cyan",
    slidingHighlightColors: {
      text: "#1899ab",
      color: "#4dd0e1",
      bg: "rgba(128, 220, 232, 0.35)"
    }
  }, {
    label: "White",
    slidingHighlightColors: {
      text: "#6b7280",
      color: "#e5e7eb",
      bg: "rgba(229, 231, 235, 0.30)"
    }
  }],
  tags: ["Single-line", "Highlight"]
}), HE({
  id: "popup-chat-bubble",
  name: "Pop-up Chat",
  description: "Mint green speech bubble with pop animation",
  fontFamily: "Nunito",
  fontSize: 36,
  fontWeight: 800,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  fontBorderWidth: 0,
  popupChat: !0,
  popupChatColor: "#5EE5AC",
  popupChatDirection: "right",
  disableTransitions: !0,
  customCSS: {
    letterSpacing: "-0.5px"
  },
  tags: ["Single-line", "Chat"]
}), HE({
  id: "popup-chat-bubble-left",
  name: "Pop-up Chat Left",
  description: "Mint green speech bubble popping from the left",
  fontFamily: "Nunito",
  fontSize: 36,
  fontWeight: 800,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  fontBorderWidth: 0,
  popupChat: !0,
  popupChatColor: "#5EE5AC",
  popupChatDirection: "left",
  disableTransitions: !0,
  customCSS: {
    letterSpacing: "-0.5px"
  },
  tags: ["Single-line", "Chat"]
}), HE({
  id: "glowly-1",
  name: "Glowly",
  description: "Soft ethereal glow \u2014 layered text-shadow bloom, single line",
  fontFamily: "Montserrat",
  fontSize: 48,
  fontWeight: 900,
  color: "#00E5FF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  fontBorderWidth: 0,
  glowEffect: !1,
  glowColor: "#00E5FF",
  customCSS: {
    backgroundColor: "transparent",
    boxShadow: "none",
    textShadow: "0 0 2px rgba(0,229,255,0.6), 0 0 5px rgba(0,229,255,0.4), 0 0 8px rgba(0,229,255,0.1)"
  },
  colorTemplates: [{
    label: "Cyan",
    color: "#00E5FF",
    rgbGlow: "0,229,255"
  }, {
    label: "Green",
    color: "#00FF66",
    rgbGlow: "0,255,102"
  }, {
    label: "Purple",
    color: "#D500FF",
    rgbGlow: "213,0,255"
  }, {
    label: "Gold",
    color: "#FFD700",
    rgbGlow: "255,215,0"
  }, {
    label: "Blue",
    color: "#2979FF",
    rgbGlow: "41,121,255"
  }, {
    label: "Pink",
    color: "#F50057",
    rgbGlow: "245,0,87"
  }, {
    label: "Orange",
    color: "#FF9100",
    rgbGlow: "255,145,0"
  }],
  oneWordEligible: !0,
  tags: ["Single-line", "Glow"]
}), HE({
  id: "shine-1",
  name: "Shine",
  description: "Slanted dual-shine gradient text with a color-matched glow \u2014 single line",
  fontFamily: "Montserrat",
  fontSize: 48,
  fontWeight: 700,
  color: "#0869b3",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  fontBorderWidth: 0,
  shineColors: {
    base: "#0869b3",
    shine: "#cceaff",
    glow: "rgba(8,105,179,0.1)"
  },
  colorTemplates: [{
    label: "Blue",
    shineColors: {
      base: "#0869b3",
      shine: "#cceaff",
      glow: "rgba(8,105,179,0.5)"
    }
  }, {
    label: "Green",
    shineColors: {
      base: "#099c30",
      shine: "#c4ffda",
      glow: "rgba(9,156,48,0.5)"
    }
  }, {
    label: "Pink",
    shineColors: {
      base: "#a6086a",
      shine: "#ffccf0",
      glow: "rgba(166,8,106,0.5)"
    }
  }, {
    label: "Purple",
    shineColors: {
      base: "#6006a3",
      shine: "#ebd1ff",
      glow: "rgba(96,6,163,0.5)"
    }
  }, {
    label: "Gold",
    shineColors: {
      base: "#ad7100",
      shine: "#ffe8ba",
      glow: "rgba(173,113,0,0.5)"
    }
  }, {
    label: "Red",
    shineColors: {
      base: "#a30808",
      shine: "#ffcccc",
      glow: "rgba(163,8,8,0.5)"
    }
  }],
  oneWordEligible: !0,
  tags: ["Single-line", "Shine"]
}), HE({
  id: "fusion-1",
  name: "Fusion",
  description: "Bold dual-tone gradient text with a bright center peak \u2014 single line",
  fontFamily: "Outfit",
  fontSize: 50,
  fontWeight: 700,
  color: "#fdf955",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  fontBorderWidth: 0,
  fusionColors: {
    peak: "#fdf955",
    mid: "#9cd843",
    dark: "#387320"
  },
  colorTemplates: [{
    label: "Green",
    fusionColors: {
      peak: "#fdf955",
      mid: "#9cd843",
      dark: "#387320"
    }
  }, {
    label: "Red",
    fusionColors: {
      peak: "#ffe259",
      mid: "#ed5151",
      dark: "#850b0b"
    }
  }, {
    label: "Blue",
    fusionColors: {
      peak: "#d5fbff",
      mid: "#3b9df0",
      dark: "#0f2b84"
    }
  }, {
    label: "Purple",
    fusionColors: {
      peak: "#ffddfe",
      mid: "#9d4cf0",
      dark: "#380a82"
    }
  }, {
    label: "Gold",
    fusionColors: {
      peak: "#fff3ba",
      mid: "#f08922",
      dark: "#7a2202"
    }
  }],
  oneWordEligible: !0,
  tags: ["Single-line", "Fusion"]
}), HE({
  id: "triple",
  name: "Triple",
  description: "Three-line: small white top, highlighted middle block, small white bottom",
  fontFamily: "Outfit",
  fontSize: 56,
  fontWeight: 900,
  color: "#000000",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  textCase: "uppercase",
  tripleColors: {
    bg: "#b7ff29",
    text: "#000000"
  },
  colorTemplates: [{
    label: "Green",
    tripleColors: {
      bg: "#b7ff29",
      text: "#000000"
    }
  }, {
    label: "Yellow",
    tripleColors: {
      bg: "#ffd000",
      text: "#000000"
    }
  }, {
    label: "Cyan",
    tripleColors: {
      bg: "#00f0ff",
      text: "#000000"
    }
  }, {
    label: "Magenta",
    tripleColors: {
      bg: "#ff0055",
      text: "#ffffff"
    }
  }, {
    label: "White",
    tripleColors: {
      bg: "#ffffff",
      text: "#000000"
    }
  }, {
    label: "Red",
    tripleColors: {
      bg: "#ff2a2a",
      text: "#ffffff"
    }
  }, {
    label: "Blue",
    tripleColors: {
      bg: "#2a75ff",
      text: "#ffffff"
    }
  }, {
    label: "Orange",
    tripleColors: {
      bg: "#ff8c00",
      text: "#000000"
    }
  }, {
    label: "Purple",
    tripleColors: {
      bg: "#a22aff",
      text: "#ffffff"
    }
  }],
  tags: ["Three-line", "Triple"]
}), HE({
  id: "smooth",
  name: "Smooth",
  description: "Three-line kinetic: small prefix slides in, big glowing main word pops up, small suffix slides in",
  fontFamily: "Poppins",
  fontSize: 54,
  fontWeight: 900,
  color: "#ef4444",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  textCase: "capitalize",
  smooth: !0,
  smoothColors: {
    main: "#ef4444",
    glow: "#ef4444"
  },
  lineFonts: ["Outfit", "Poppins", "Outfit"],
  colorTemplates: [{
    label: "Red",
    color: "#ef4444",
    smoothColors: {
      main: "#ef4444",
      glow: "#ef4444"
    }
  }, {
    label: "Cyan",
    color: "#22d3ee",
    smoothColors: {
      main: "#22d3ee",
      glow: "#22d3ee"
    }
  }, {
    label: "Green",
    color: "#4ade80",
    smoothColors: {
      main: "#4ade80",
      glow: "#4ade80"
    }
  }, {
    label: "Yellow",
    color: "#facc15",
    smoothColors: {
      main: "#facc15",
      glow: "#facc15"
    }
  }, {
    label: "Orange",
    color: "#fb923c",
    smoothColors: {
      main: "#fb923c",
      glow: "#fb923c"
    }
  }, {
    label: "Pink",
    color: "#f472b6",
    smoothColors: {
      main: "#f472b6",
      glow: "#f472b6"
    }
  }, {
    label: "Purple",
    color: "#a78bfa",
    smoothColors: {
      main: "#a78bfa",
      glow: "#a78bfa"
    }
  }, {
    label: "White",
    color: "#ffffff",
    smoothColors: {
      main: "#ffffff",
      glow: "#ffffff"
    }
  }],
  disableTransitions: !0,
  tags: ["Three-line", "Kinetic"]
}), HE({
  id: "smooth-fusion",
  name: "Smooth Fusion",
  description: "Smooth 3-line layout \u2014 big middle word in a Fusion gradient; every word types in (transition changeable, default Typewriter)",
  fontFamily: "Outfit",
  fontSize: 54,
  fontWeight: 900,
  color: "#fdf955",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  textCase: "capitalize",
  smoothFusion: !0,
  fusionColors: {
    peak: "#fdf955",
    mid: "#9cd843",
    dark: "#387320"
  },
  colorTemplates: [{
    label: "Green",
    fusionColors: {
      peak: "#fdf955",
      mid: "#9cd843",
      dark: "#387320"
    }
  }, {
    label: "Red",
    fusionColors: {
      peak: "#ffe259",
      mid: "#ed5151",
      dark: "#850b0b"
    }
  }, {
    label: "Blue",
    fusionColors: {
      peak: "#d5fbff",
      mid: "#3b9df0",
      dark: "#0f2b84"
    }
  }, {
    label: "Purple",
    fusionColors: {
      peak: "#ffddfe",
      mid: "#9d4cf0",
      dark: "#380a82"
    }
  }, {
    label: "Gold",
    fusionColors: {
      peak: "#fff3ba",
      mid: "#f08922",
      dark: "#7a2202"
    }
  }],
  notifDefaultTransition: "typewriter",
  tags: ["Three-line", "Fusion"]
}), HE({
  id: "girly-sparkle",
  name: "Girly",
  description: 'Soft two-line girly caption \u2014 small serif lead-in over a big flowing script word, every "i" dotted with a sparkle',
  fontFamily: "DM Serif Display",
  fontSize: 84,
  fontWeight: 400,
  color: "#f9dced",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 3,
  linesPerBlock: 1,
  fontBorderWidth: 0,
  textCase: "none",
  girly: !0,
  lineFonts: ["DM Serif Display", "Great Vibes"],
  colorTemplates: [{
    label: "Blush Pink",
    color: "#f9dced"
  }, {
    label: "Hot Pink",
    color: "#ff5fa2"
  }, {
    label: "Pale Yellow",
    color: "#fdf2b8"
  }, {
    label: "Sea Green",
    color: "#a7e8c9"
  }, {
    label: "Lavender",
    color: "#d7c4f5"
  }, {
    label: "Peach",
    color: "#ffd1ba"
  }, {
    label: "Sky Blue",
    color: "#bfe3ff"
  }, {
    label: "Lilac",
    color: "#e6b9f0"
  }, {
    label: "Cream",
    color: "#fff4e6"
  }, {
    label: "Coral",
    color: "#ff9a8b"
  }],
  disableTransitions: !0,
  tags: ["Two-line", "Girly"]
}), HE({
  id: "bubble-pop",
  name: "Bubble",
  description: "Thick rounded bubble font with a dark outline + hard drop-shadow \u2014 soft pastel two-line caption",
  fontFamily: "Fredoka One",
  fontSize: 46,
  fontWeight: 400,
  color: "#ffdaec",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 2,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  textCase: "capitalize",
  bubble: !0,
  outlineColor: GE,
  oneWordEligible: !0,
  customCSS: {
    letterSpacing: "0.02em"
  },
  colorTemplates: [{
    label: "Baby Pink",
    color: "#ffdaec"
  }, {
    label: "Mint",
    color: "#c9f2e0"
  }, {
    label: "Butter",
    color: "#fdf3c0"
  }, {
    label: "Lavender",
    color: "#e3d4fa"
  }, {
    label: "Peach",
    color: "#ffd9c2"
  }, {
    label: "Sky",
    color: "#cfe8ff"
  }, {
    label: "Sage",
    color: "#d6ecc9"
  }, {
    label: "Lilac",
    color: "#f0cdf2"
  }, {
    label: "Coral",
    color: "#ffc4bd"
  }, {
    label: "Cream",
    color: "#fff3df"
  }],
  tags: ["Two-line", "Bubble"]
}), HE({
  id: "spotlight",
  name: "Spotlight",
  description: "Kinetic SaaS-reel layout \u2014 one giant hero word with the other words scattered around it (top/bottom rows + vertical side accents)",
  fontFamily: "Montserrat",
  fontSize: 112,
  fontWeight: 900,
  color: "#8af7ff",
  spotlightContextColor: "#ffffff",
  spotlightTuckColor: "#ffffff",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 4,
  maxWordsPerChunk: 5,
  linesPerBlock: 1,
  fontBorderWidth: 0,
  position: "center",
  textCase: "capitalize",
  spotlight: !0,
  colorTemplates: [{
    label: "Aqua",
    color: "#8af7ff",
    spotlightContextColor: "#ffffff"
  }, {
    label: "Blue",
    color: "#2864f1",
    spotlightContextColor: "#ffffff"
  }, {
    label: "Ink",
    color: "#15191f",
    spotlightContextColor: "#2864f1"
  }, {
    label: "Pink",
    color: "#ff4d8d",
    spotlightContextColor: "#15191f"
  }, {
    label: "Green",
    color: "#16a34a",
    spotlightContextColor: "#15191f"
  }, {
    label: "Orange",
    color: "#f97316",
    spotlightContextColor: "#15191f"
  }, {
    label: "Purple",
    color: "#7c3aed",
    spotlightContextColor: "#15191f"
  }, {
    label: "Red",
    color: "#ef4444",
    spotlightContextColor: "#15191f"
  }, {
    label: "White",
    color: "#ffffff",
    spotlightContextColor: "#2864f1"
  }],
  disableTransitions: !0,
  tags: ["Dynamic", "Spotlight"]
}), HE({
  id: "sticker",
  name: "Sticker",
  description: "Contoured sticker \u2014 a giant hand-drawn marker word on a thick die-cut paper border with a black outline + hard shadow, smaller words tucked above/below",
  fontFamily: "Alfa Slab One",
  fontSize: 60,
  fontWeight: 400,
  color: "#f25555",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 4,
  linesPerBlock: 1,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  sticker: !0,
  stickerPaperColor: "#f7f4ec",
  stickerOutlineColor: "#1f1f1f",
  stickerShadowColor: "#141414",
  colorTemplates: [{
    label: "Pink",
    color: "#f877a5"
  }, {
    label: "Mint",
    color: "#5fd4a0"
  }, {
    label: "Yellow",
    color: "#ffd23f"
  }, {
    label: "Blue",
    color: "#4ea8f7"
  }, {
    label: "Purple",
    color: "#a86bf0"
  }, {
    label: "Orange",
    color: "#ff8a4c"
  }, {
    label: "Red",
    color: "#f25555"
  }, {
    label: "White",
    color: "#fbfbfb"
  }],
  disableTransitions: !0,
  tags: ["Dynamic", "Sticker"]
}), HE({
  id: "ransom",
  name: "Ransom Note",
  description: "Magazine cut-out letters \u2014 every glyph a different font + colour on torn paper, assembled with a quick pop-in",
  fontFamily: "Anton",
  fontSize: 30,
  fontWeight: 700,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 3,
  linesPerBlock: 1,
  fontBorderWidth: 0,
  position: "bottom",
  textCase: "uppercase",
  ransom: !0,
  lineFonts: oC,
  oneWordEligible: !0,
  disableTransitions: !0,
  tags: ["Cut-out", "Ransom"]
}), HE({
  id: "ransom-animate",
  name: "Ransom Live",
  description: "Ransom-note cut-outs in stop-motion \u2014 every letter keeps re-randomising its font, colour and tilt",
  fontFamily: "Anton",
  fontSize: 30,
  fontWeight: 700,
  color: "#FFFFFF",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 3,
  linesPerBlock: 1,
  fontBorderWidth: 0,
  position: "bottom",
  textCase: "uppercase",
  ransom: !0,
  ransomAnimate: !0,
  lineFonts: oC,
  oneWordEligible: !0,
  disableTransitions: !0,
  tags: ["Cut-out", "Ransom", "Animated"]
}), HE({
  id: "torn-paper",
  name: "Torn Paper",
  description: "Torn-paper sticker caption \u2014 heavy plum text on a thick torn warm-paper cutout with a soft shadow",
  fontFamily: "Archivo Black",
  fontSize: 42,
  fontWeight: 400,
  color: "#6b3f7a",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 4,
  linesPerBlock: 1,
  fontBorderWidth: 0,
  textCase: "none",
  tornPaper: !0,
  tornPaperColor: "#f4efe2",
  tornShadowColor: "rgba(0,0,0,0.30)",
  colorTemplates: [{
    label: "Plum",
    color: "#6b3f7a"
  }, {
    label: "Cocoa",
    color: "#6b4b53"
  }, {
    label: "Ink",
    color: "#2b2b2b"
  }, {
    label: "Berry",
    color: "#9c3b5a"
  }, {
    label: "Forest",
    color: "#3f6b4a"
  }, {
    label: "Navy",
    color: "#2f456e"
  }, {
    label: "Rust",
    color: "#a4532b"
  }, {
    label: "Teal",
    color: "#2b6e6a"
  }],
  disableTransitions: !1,
  tags: ["Sticker", "Paper"]
}), HE({
  id: "glow-word",
  name: "Glow",
  description: "One clean line that arrives together, with an italic highlight word that glows the moment it is spoken",
  fontFamily: "Montserrat",
  fontSize: 30,
  fontWeight: 500,
  color: "#FFFFFF",
  textCase: "lowercase",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  linesPerBlock: 1,
  oneWordEligible: !0,
  fontBorderWidth: 0,
  position: "bottom",
  cursive: !0,
  cursiveGlow: !0,
  cursiveFont: "Playfair Display",
  cursiveColor: "#FFFFFF",
  notifDefaultTransition: "slide-up",
  colorTemplates: [{
    label: "White",
    cursiveColor: "#FFFFFF"
  }, {
    label: "Gold",
    cursiveColor: "#F6D77A"
  }, {
    label: "Pink",
    cursiveColor: "#F9A8D4"
  }, {
    label: "Sky",
    cursiveColor: "#A5D8FF"
  }, {
    label: "Mint",
    cursiveColor: "#A7F3D0"
  }],
  tags: ["Glow", "Minimal"]
}), HE({
  id: "shadow-3d",
  name: "Shadow 3D",
  description: "One huge yellow word with a solid 3D shadow, and two handwritten words tucked under its corner",
  fontFamily: Sv,
  lineFonts: [Sv, Rv],
  fontSize: 60,
  fontWeight: 900,
  color: Tv,
  scriptMixAccent: "#FFFF1A",
  scriptMixExtrude: null,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 3,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  scriptMix: !0,
  scriptMixVariant: "shadow3d",
  solo: !0,
  disableTransitions: !1,
  tags: ["3D", "Bold"]
}), HE({
  id: "gilded",
  name: "Gilded",
  description: "A huge serif headline word up top that rises in as it is spoken, with the rest of the line building word by word near the bottom",
  fontFamily: eE,
  lineFonts: [eE, Jv, Jv],
  fontSize: 60,
  fontWeight: 900,
  color: tE,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 4,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  gilded: !0,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-up",
  tags: ["Serif", "Elegant"]
})];

const YE = [HE({
  id: "oneword-pill",
  name: "Pill",
  description: "Bold word inside a rounded pill badge with soft text glow",
  fontFamily: "Poppins",
  fontSize: 52,
  fontWeight: 800,
  color: "#e7f3dd",
  singleLine: !0,
  fontBorderWidth: 0,
  sampleWord: "TOOL",
  pillBg: "#5a6e41",
  customCSS: {
    textTransform: "uppercase",
    padding: "2px 28px",
    borderRadius: "9999px",
    backgroundColor: "#5a6e41",
    boxShadow: "none",
    border: "1px solid rgba(255,255,255,0.08)",
    textShadow: "0 0 12px rgba(231,243,221,0.4)",
    display: "inline-block"
  },
  colorTemplates: [{
    label: "Olive",
    color: "#e7f3dd",
    pillBg: "#5a6e41"
  }, {
    label: "Blue",
    color: "#daecff",
    pillBg: "#2b5c8f"
  }, {
    label: "Red",
    color: "#ffe0e3",
    pillBg: "#8f2b38"
  }, {
    label: "Purple",
    color: "#ebdaff",
    pillBg: "#5c2b8f"
  }, {
    label: "Orange",
    color: "#ffebda",
    pillBg: "#f6bb55"
  }, {
    label: "Teal",
    color: "#dafffa",
    pillBg: "#2b8f84"
  }],
  tags: ["One-word", "Pill"]
})];

const QE = [];

const XE = [HE({
  id: "dyn-estate",
  name: "Estate",
  description: "Cycles through four compositions as the reel runs \u2014 an opener, a stacked pair, one word at a time, and a three-line block \u2014 each with its own blended main word",
  fontFamily: "Montserrat",
  lineFonts: [Nx, Nx, "Montserrat"],
  fontSize: 60,
  fontWeight: 700,
  color: Sx,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 4,
  maxWordsPerChunk: 7,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  estate: !0,
  dynamicLayout: !0,
  dynEstate: !0,
  estateLightColor: kx,
  estateDarkColor: Bx,
  estateSubColor: Sx,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-left",
  tags: ["Dynamic", "Blend", "Real-estate"]
}), HE({
  id: "dyn-classic",
  name: "Classic",
  description: "Cycles through four white-on-video compositions as the reel runs \u2014 a headline over a three-line block, one word at a time, a spaced pair, and a pinned three-line block",
  fontFamily: rb,
  lineFonts: [rb, rb, rb],
  fontSize: 60,
  fontWeight: ib,
  color: ob,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 5,
  maxWordsPerChunk: 5,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  dynamicLayout: !0,
  dynClassic: !0,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "default",
  tags: ["Dynamic", "Minimal"]
}), HE({
  id: "dyn-creator",
  name: "Creator",
  description: "Cycles four compositions built on Creator 4 \u2014 a 3+2 gradient headline over its script line, a thin-framed script pair, one word at a time, then a 2+3 headline",
  fontFamily: yC,
  lineFonts: [yC, CC, uE],
  fontSize: 30,
  fontWeight: bC,
  color: aE,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 5,
  maxWordsPerChunk: 5,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  dynamicLayout: !0,
  dynCreator: !0,
  dynCreatorColor: aE,
  dynCreatorSubColor: sE,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-down-fade",
  tags: ["Dynamic", "Creator", "Gradient"]
}), HE({
  id: "dyn-simple",
  name: "Simple",
  description: "Cycles three compositions in one face \u2014 a boxed pair under a thin line, a big word two words take turns in, and a staggered three-line block whose box starts where the thin line ends",
  fontFamily: _g,
  lineFonts: [_g, _g, _g],
  fontSize: 33,
  fontWeight: 400,
  color: Pg,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 5,
  maxWordsPerChunk: 5,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  dynamicLayout: !0,
  dynSimple: !0,
  simpleBoxColor: Ng,
  simpleBoxTextColor: Wg,
  simpleTextColor: Pg,
  simpleBoldWeight: 800,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-left",
  tags: ["Dynamic", "Minimal", "Boxed"]
}), HE({
  id: "dyn-poster",
  name: "Poster",
  description: "Cycles four poster compositions \u2014 small words sandwiching a huge red headline, a red tag box, a small line over a big word that keeps swapping, and one giant word with a tag",
  fontFamily: CE,
  lineFonts: [yE, CE, CE],
  fontSize: 33,
  fontWeight: 700,
  color: AE,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 3,
  maxWordsPerChunk: 7,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  dynamicLayout: !0,
  dynPoster: !0,
  posterHeroColor: wE,
  posterSubColor: AE,
  posterBoxColor: kE,
  posterBoxTextColor: BE,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-up",
  tags: ["Dynamic", "Bold", "Poster"]
}), HE({
  id: "dyn-doctor",
  name: "Doctor",
  description: "Green-on-black condensed captions that cycle four compositions \u2014 a badge laid inside a headline word, reversed badges arriving in two groups, a three-line stack, and a two-line block",
  fontFamily: Eb,
  lineFonts: [Eb, Eb, Eb],
  fontSize: 60,
  fontWeight: 400,
  color: bb,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 5,
  maxWordsPerChunk: 5,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "uppercase",
  dynamicLayout: !0,
  dynDoctor: !0,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-up",
  doctorInk: bb,
  doctorBox: vb,
  tags: ["Dynamic", "Bold", "Green"]
}), HE({
  id: "dyn-luxe",
  name: "Luxe",
  description: "Kinetic reel captions \u2014 tight overlapping stacks with a big gradient hero word that changes colour every chunk, single italic words, a headline, and a clean two-line pair",
  fontFamily: Rb,
  lineFonts: [Rb, Ob, Rb],
  fontSize: 60,
  fontWeight: 900,
  color: Ub,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 5,
  maxWordsPerChunk: 5,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  estate: !0,
  estateSubColor: Ub,
  dynamicLayout: !0,
  dynLuxe: !0,
  luxePalette: Vb,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "blur-reveal",
  tags: ["Dynamic", "Bold", "Gradient"]
}), HE({
  id: "dyn-villa",
  name: "Villa",
  description: "Real-estate reel captions \u2014 thin and bold white words around a big blended hero, rising in, gliding in from the left, one word at a time, and flickering, with a funnel exit",
  fontFamily: Rb,
  lineFonts: [Rb, Nx, Rb],
  fontSize: 46,
  fontWeight: 700,
  color: Ub,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 5,
  maxWordsPerChunk: 5,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  estate: !0,
  estateSubColor: Ub,
  dynamicLayout: !0,
  dynLuxe: !0,
  luxeVariant: "villa",
  luxePalette: "custom",
  luxeLight: nv[0],
  luxeDark: nv[1],
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-up",
  tags: ["Dynamic", "Blend", "Real-estate"]
}), HE({
  id: "script-mix",
  name: "Script Mix",
  description: "Bold sans lines mixed with a big flowing script word, in white and yellow, with four layouts that rotate every chunk",
  fontFamily: Sv,
  lineFonts: [Sv, jv],
  fontSize: 60,
  fontWeight: 900,
  color: Tv,
  scriptMixAccent: Mv,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 5,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  dynamicLayout: !0,
  scriptMix: !0,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-up",
  tags: ["Dynamic", "Script", "Bold"]
}), HE({
  id: "scribble",
  name: "Scribble",
  description: "White words around one big orange brush-script word, with three layouts that rotate every chunk",
  fontFamily: Pv,
  lineFonts: [Pv, "Kaushan Script"],
  fontSize: 56,
  fontWeight: 600,
  color: Tv,
  scriptMixAccent: "#F4A12E",
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 1,
  maxWordsPerChunk: 4,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  dynamicLayout: !0,
  scriptMix: !0,
  scriptMixVariant: "scribble",
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-up",
  tags: ["Dynamic", "Script", "Brush"]
})];

const $E = [...ZE, ...YE, ...QE, ...XE];

const ew = {
  "wa-notification": "notification",
  "snap-notification": "notification",
  "green-pop-gradient": "shine-1",
  "thin-white": "mrbeast-classic",
  "gradient-blue-shine": "shine-1",
  "shine-2": "shine-1",
  "fusion-2": "fusion-1",
  "glowly-2": "glowly-1",
  "classic-2": "mrbeast-classic",
  mashup: "mrbeast-classic",
  "oneword-green": "oneword-pill"
};

let tw = [];

const ow = e => {
  const t = ew[e] || e;
  return tw.find(e => e.id === t) || $E.find(e => e.id === t);
};

const yw = {
  instagram: {
    id: "instagram",
    label: "Instagram",
    appName: "Instagram",
    bg: "#FFFFFF",
    fg: "#FFFFFF",
    gradient: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
    viewBox: "0 0 24 24",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
  },
  whatsapp: {
    id: "whatsapp",
    label: "WhatsApp",
    appName: "WhatsApp",
    bg: "#25D366",
    fg: "#FFFFFF",
    viewBox: "0 0 24 24",
    path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
  },
  snapchat: {
    id: "snapchat",
    label: "Snapchat",
    appName: "Snapchat",
    bg: "#FFFC00",
    fg: "#000000",
    viewBox: "0 0 448 512",
    path: "M432.8 333.6c-7.9-6-19.1-13.7-36.9-18-5-1.2-12-2.9-19-4.8 1-3.4 1.9-6.8 2.6-10.4 2.8-13.2 2.9-24.8 2.8-31.1-12.7-3-21.4-8-27-14.7-6-7.2-7.5-14.7-4.4-22.3 3.4-8.5 12.3-13.8 23.3-13.8 2.4 0 5 .4 7.6 1.1 5.4-23.7 10-53 10-72.3 0-51-32.9-88-88-88-12.7 0-48.4 5-64.6 30-16.2-25-51.9-30-64.6-30-55.1 0-88 37-88 88 0 19.3 4.6 48.6 10 72.3 2.6-.8 5.3-1.1 7.6-1.1 11.1 0 19.9 5.3 23.3 13.8 3 7.6 1.5 15.1-4.4 22.3-5.6 6.7-14.3 11.7-27 14.7-.1 6.3 0 17.9 2.8 31.1.7 3.6 1.6 7 2.6 10.4-7 1.9-14 3.5-19 4.8-17.8 4.3-29 12-36.9 18-5.3 4-13.6 11.8-13.6 24.3 0 18.2 14.8 25.6 30.8 25.6 2.7 0 5.4-.3 7.9-.9 26.6-6.4 57.6-13.9 91.5-13.9 24.4 0 47.9 14.1 61.1 27.5 15.6-16.2 41.7-27.5 61.1-27.5 33.9 0 64.9 7.4 91.5 13.9 2.6.6 5.2.9 7.9.9 16 0 30.8-7.4 30.8-25.6 0-12.5-8.3-20.3-13.6-24.3z"
  },
  phone: {
    id: "phone",
    label: "Phone",
    appName: "Phone",
    bg: "#34C759",
    fg: "#FFFFFF",
    viewBox: "0 0 24 24",
    path: "M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"
  },
  email: {
    id: "email",
    label: "Mail",
    appName: "Mail",
    bg: "#0A84FF",
    fg: "#FFFFFF",
    viewBox: "0 0 24 24",
    path: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
  },
  messages: {
    id: "messages",
    label: "Messages",
    appName: "Messages",
    bg: "#34C759",
    fg: "#FFFFFF",
    viewBox: "0 0 24 24",
    path: "M12 2C6.5 2 2 5.94 2 10.8c0 2.65 1.36 5.02 3.5 6.6V22l4.3-2.36c.71.14 1.44.22 2.2.22 5.5 0 10-3.94 10-8.8S17.5 2 12 2z"
  },
  linkedin: {
    id: "linkedin",
    label: "LinkedIn",
    appName: "LinkedIn",
    bg: "#0A66C2",
    fg: "#FFFFFF",
    viewBox: "0 0 24 24",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
  },
  facebook: {
    id: "facebook",
    label: "Facebook",
    appName: "Facebook",
    bg: "#1877F2",
    fg: "#FFFFFF",
    viewBox: "0 0 24 24",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
  }
};

const bw = e => yw[e] || yw.instagram;

const vw = (() => {
  const e = [];
  for (let t = 0; t < 16; t += 1) {
    const n = t / 16 * 2 * Math.PI;
    e.push({
      dx: Number((.045 * Math.cos(n)).toFixed(4)),
      dy: Number((.045 * Math.sin(n)).toFixed(4))
    });
  }
  return e.push({
    dx: .07,
    dy: .09
  }), e;
})();

function Ew(e) {
  let t = e.text,
    n = e.fillColor,
    o = e.outlineColor;
  const r = t && t.length ? t : "\xa0",
    i = {
      position: "absolute",
      left: 0,
      top: 0,
      whiteSpace: "nowrap"
    };
  return (0, nC.jsxs)("span", {
    style: {
      position: "relative",
      display: "inline-block",
      whiteSpace: "nowrap"
    },
    children: [(0, nC.jsx)("span", {
      "aria-hidden": "true",
      style: {
        visibility: "hidden",
        display: "inline-block",
        whiteSpace: "nowrap"
      },
      children: r
    }), vw.map((e, t) => (0, nC.jsx)("span", {
      "aria-hidden": "true",
      style: F(F({}, i), {}, {
        left: "".concat(e.dx, "em"),
        top: "".concat(e.dy, "em"),
        color: o,
        WebkitTextFillColor: o,
        pointerEvents: "none"
      }),
      children: r
    }, t)), (0, nC.jsx)("span", {
      style: F(F({}, i), {}, {
        color: n,
        WebkitTextFillColor: n
      }),
      children: r
    })]
  });
}

function ww(e) {
  let t = e.text,
    n = e.fillColor,
    o = void 0 === n ? "#ffdaec" : n,
    r = e.outlineColor,
    i = void 0 === r ? "#594c52" : r,
    a = e.textCase,
    s = void 0 === a ? "capitalize" : a,
    l = e.letterSpacing,
    u = void 0 === l ? "0.02em" : l,
    c = e.className,
    d = e.style;
  const p = String(null == t ? "" : t).replace(/\r\n/g, "\n").split("\n");
  return (0, nC.jsx)("span", {
    className: c,
    style: F({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1.08,
      textTransform: s || "capitalize",
      letterSpacing: u
    }, d),
    children: p.map((e, t) => (0, nC.jsx)(Ew, {
      text: e,
      fillColor: o,
      outlineColor: i
    }, t))
  });
}

const Aw = "#fde047";

const kw = "#ffffff";

const Bw = "#fef08a";

const Sw = "Anton";

const jw = {
  huge: 1,
  big: .78,
  mid: .6,
  small: .42
};

const Mw = {
  hero: "huge",
  accent: "highlight",
  plain: "secondary"
};

const Tw = {
  1: [[["huge|hero"]]],
  2: [[["mid|accent"], ["huge|hero"]], [["small|plain"], ["huge|hero"]], [["big|accent"], ["mid|plain"]]],
  3: [[["mid|accent", "small|plain"], ["huge|hero"]], [["small|plain", "small|plain", "wide"], ["huge|hero"]], [["small|plain", "small|plain"], ["huge|hero"]]],
  4: [[["small|plain", "small|plain"], ["mid|accent", "big|hero"]], [["small|plain", "small|plain", "wide"], ["mid|accent", "big|hero"]], [["small|plain", "small|plain"], ["mid|accent"], ["huge|hero"]]],
  5: [[["small|plain", "small|plain"], ["huge|hero"], ["mid|accent", "mid|accent"]], [["small|plain", "small|plain", "wide"], ["huge|hero"], ["mid|accent", "mid|accent"]], [["small|plain", "small|plain"], ["mid|accent", "mid|accent"], ["huge|hero"]]]
};

const Iw = e => {
  const t = Math.max(1, Math.ceil(e / 3)),
    n = Math.max(1, Math.min(5, Math.ceil(e / 2))),
    o = [];
  for (let r = t; r <= n; r += 1) Tw[r] && o.push(r);
  return o.length ? o : [Math.min(5, Math.max(1, t))];
};

const _w = (e, t) => {
  const n = [],
    o = Math.floor(e.length / t);
  let r = e.length % t,
    i = 0;
  for (let a = 0; a < t; a += 1) {
    const t = Math.max(1, o + (r > 0 ? 1 : 0));
    r > 0 && (r -= 1), n.push({
      words: e.slice(i, i + t),
      firstWord: i
    }), i += t;
  }
  if (i < e.length && n.length) {
    const t = n[n.length - 1];
    t.words = t.words.concat(e.slice(i));
  }
  return n.filter(e => e.words.length);
};

function zw(e, t, n) {
  const o = String(e || "").replace(/\n/g, " ").split(/\s+/).filter(Boolean);
  if (!o.length) return {
    rows: []
  };
  const r = n || {},
    i = r.layoutIndex,
    a = r.heroRange,
    s = r.accentSet,
    l = r.noHero,
    u = (e => {
      let t = 2166136261;
      const n = String(e);
      for (let o = 0; o < n.length; o += 1) t ^= n.charCodeAt(o), t = Math.imul(t, 16777619);
      return t >>> 0;
    })("".concat(null == t ? "" : t, "|").concat(e));
  let c, d;
  if (Number.isInteger(null === a || void 0 === a ? void 0 : a[0])) {
    var h = Lw(o, a, i, u);
    c = h.cells, d = h.shape;
  } else if (Number.isInteger(i)) {
    const e = ((e, t) => {
        const n = Iw(e),
          o = [];
        for (const i of n) (Tw[i] || []).forEach((e, t) => o.push([i, t]));
        if (!o.length) return [1, 0];
        const r = (t % o.length + o.length) % o.length;
        return o[r];
      })(o.length, i),
      t = p(e, 2),
      n = t[0],
      r = t[1];
    c = _w(o, n), d = (Tw[c.length] || Tw[1])[r] || (Tw[c.length] || Tw[1])[0];
  } else {
    const e = Iw(o.length);
    c = _w(o, e[u % e.length]);
    const t = Tw[c.length] || Tw[1];
    d = t[(u >>> 8) % t.length];
  }
  const f = [];
  let D = 0;
  for (const m of d) {
    const e = m.filter(e => "wide" !== e),
      t = m.includes("wide"),
      n = [];
    for (const o of e) {
      if (D >= c.length) break;
      const e = p(String(o).split("|"), 2),
        t = e[0],
        r = e[1],
        i = c[D];
      n.push(F(F({}, i), {}, {
        size: t,
        tone: r,
        isHero: "hero" === r,
        text: i.words.join(" ")
      })), D += 1;
    }
    n.length && f.push({
      wide: t,
      cells: n
    });
  }
  for (; D < c.length;) {
    const e = c[D];
    f.push({
      wide: !1,
      cells: [F(F({}, e), {}, {
        size: "small",
        tone: "plain",
        text: e.words.join(" ")
      })]
    }), D += 1;
  }
  if (l && !Number.isInteger(null === a || void 0 === a ? void 0 : a[0])) for (const p of f) for (const e of p.cells) e.isHero && (e.isHero = !1, e.wasHero = !0, e.tone = "plain", e.size = "big");
  if (s) for (const p of f) for (const e of p.cells) {
    const t = e.words.some((t, n) => s.has(e.firstWord + n));
    e.isHero ? t && (e.tone = "accent") : (e.tone = t ? "accent" : "plain", e.size = t ? "mid" : e.wasHero ? "big" : "small");
  }
  return {
    rows: f
  };
}

const Lw = (e, t, n, o) => {
  let r = p(t, 2),
    i = r[0],
    a = r[1];
  const s = Math.max(0, Math.min(e.length - 1, i)),
    l = Math.max(s, Math.min(e.length - 1, Number.isInteger(a) ? a : i)),
    u = e.slice(0, s),
    c = e.slice(l + 1),
    d = Number.isInteger(n) ? n : o >>> 8,
    h = (e, t) => {
      if (!e.length) return [];
      const n = Math.max(1, Math.min(2, Math.ceil(e.length / 3)));
      return _w(e, n).map(e => F(F({}, e), {}, {
        firstWord: e.firstWord + t
      }));
    },
    f = h(u, 0),
    D = h(c, l + 1),
    m = {
      words: e.slice(s, l + 1),
      firstWord: s
    },
    g = [...f, m, ...D],
    x = d % 2 === 1,
    y = [];
  return f.length && y.push([...f.map(() => "small|plain"), ...(x ? ["wide"] : [])]), y.push(["huge|hero"]), D.length && y.push(D.map(() => "mid|accent")), {
    cells: g,
    shape: y
  };
};

function Pw(e) {
  let t = e.text,
    n = e.highlightColor,
    r = void 0 === n ? Aw : n,
    i = e.secondaryColor,
    a = void 0 === i ? kw : i,
    s = e.hugeColor,
    l = void 0 === s ? Bw : s,
    u = e.fontFamily,
    c = void 0 === u ? Sw : u,
    d = e.className,
    p = e.style,
    h = e.animate,
    f = void 0 === h || h,
    D = e.seed,
    m = e.wordDelays,
    g = e.wordColors,
    x = e.seekStyle,
    y = e.wrapWord;
  const C = zw(t, D, {
    layoutIndex: e.layoutIndex,
    heroRange: e.heroRange,
    accentSet: e.accentSet,
    noHero: e.noHero
  });
  if (!C.rows.length) return null;
  const b = cg("'".concat(c, "', sans-serif"), t);
  let v = 0;
  return (0, nC.jsx)("span", {
    className: d,
    style: F({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      fontFamily: b,
      lineHeight: .92,
      textTransform: "uppercase",
      textAlign: "center"
    }, p),
    children: C.rows.map((e, t) => (0, nC.jsx)("span", {
      style: {
        display: "flex",
        alignItems: "baseline",
        justifyContent: "center",
        gap: e.wide ? "1.1em" : "0.32em",
        whiteSpace: "nowrap"
      },
      children: e.cells.map(e => {
        const t = .3 * v++,
          n = Array.isArray(m) ? Number(m[e.firstWord]) : NaN,
          i = Number.isFinite(n) && n >= 0 ? n : t,
          s = jw[e.size] || jw.small;
        return (0, nC.jsx)("span", {
          style: {
            display: "inline-block",
            fontSize: "".concat(s, "em")
          },
          children: e.words.map((t, n) => {
            const s = e.firstWord + n,
              u = (g ? g[s] : null) || (c = e.tone, d = r, p = a, h = l, "hero" === c ? h : "plain" === c ? p : d);
            var c, d, p, h;
            const D = Array.isArray(m) ? Number(m[s]) : NaN,
              C = Number.isFinite(D) && D >= 0 ? D : i + .12 * n,
              b = (e => "function" === typeof f ? !!f(e) : !!f)(s),
              v = (0, nC.jsx)("span", {
                className: b ? "scatter-fly" : void 0,
                style: F({
                  display: "inline-block",
                  color: u,
                  WebkitTextFillColor: u
                }, b ? F({
                  animationDelay: "".concat(C, "s")
                }, x ? x(C) : null) : null),
                children: t
              });
            return (0, nC.jsxs)(o.Fragment, {
              children: [n > 0 ? " " : "", y ? y(v, s, t, Mw[e.tone] || "secondary", "w".concat(s)) : v]
            }, s);
          })
        }, "c".concat(e.firstWord));
      })
    }, "r".concat(t)))
  });
}

const Nw = "#f25555";

const Ww = "#f7f4ec";

const Rw = "#1f1f1f";

const Ow = "#141414";

const Uw = "'Alfa Slab One', cursive";

const Hw = (e, t) => {
  const n = String(e || "").replace("#", "");
  if (!/^[0-9a-fA-F]{3,6}$/.test(n)) return e;
  const o = 3 === n.length ? n.split("").map(e => e + e).join("") : n.padEnd(6, "0"),
    r = Math.round((parseInt(o.slice(0, 2), 16) || 0) * t),
    i = Math.round((parseInt(o.slice(2, 4), 16) || 0) * t),
    a = Math.round((parseInt(o.slice(4, 6), 16) || 0) * t);
  return "rgb(".concat(r, ", ").concat(i, ", ").concat(a, ")");
};

const Gw = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
    o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
  const r = [];
  for (let i = 0; i < e; i += 1) {
    const a = i / e * 2 * Math.PI;
    r.push({
      dx: Number((Math.cos(a) * t + n).toFixed(4)),
      dy: Number((Math.sin(a) * t + o).toFixed(4))
    });
  }
  return r;
};

function Vw(e, t) {
  const n = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean);
  if (!n.length) return null;
  let o = 0,
    r = -1;
  n.forEach((e, t) => {
    const n = (e => String(e).replace(/[^a-zA-Z0-9]/g, "").length)(e);
    n >= r && (r = n, o = t);
  });
  let i = o,
    a = o;
  const s = e => Number.isInteger(e) && e >= 0 && e < n.length;
  Array.isArray(t) && s(t[0]) ? (i = t[0], a = s(t[1]) && t[1] >= i ? t[1] : i) : s(t) && (i = t, a = t);
  const l = n.slice(i, a + 1);
  return {
    topWords: n.slice(0, i),
    hero: l.join(" "),
    heroWords: l,
    bottomWords: n.slice(a + 1),
    heroIdx: i,
    heroEnd: a
  };
}

function qw(e) {
  let t = e.text,
    n = e.fillColor,
    o = e.paperColor,
    r = e.outlineColor,
    i = e.shadowColor;
  const a = t && t.length ? t : " ",
    s = {
      position: "absolute",
      left: 0,
      top: 0,
      whiteSpace: "nowrap",
      pointerEvents: "none"
    },
    l = "repeating-linear-gradient(-14deg, ".concat(n, " 0, ").concat(n, " 0.055em, ").concat(Hw(n, .82), " 0.055em, ").concat(Hw(n, .82), " 0.09em)"),
    u = [{
      color: i,
      offs: Gw(28, .165, .06, .105)
    }, {
      color: o,
      offs: Gw(28, .165)
    }, {
      color: r,
      offs: Gw(18, .07)
    }];
  return (0, nC.jsxs)("span", {
    style: {
      position: "relative",
      display: "inline-block",
      whiteSpace: "nowrap"
    },
    children: [(0, nC.jsx)("span", {
      "aria-hidden": "true",
      style: {
        visibility: "hidden",
        display: "inline-block",
        whiteSpace: "nowrap"
      },
      children: a
    }), u.map((e, t) => e.offs.map((n, o) => (0, nC.jsx)("span", {
      "aria-hidden": "true",
      style: F(F({}, s), {}, {
        left: "".concat(n.dx, "em"),
        top: "".concat(n.dy, "em"),
        color: e.color,
        WebkitTextFillColor: e.color
      }),
      children: a
    }, "".concat(t, "_").concat(o)))), (0, nC.jsx)("span", {
      style: F(F({}, s), {}, {
        backgroundImage: l,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent"
      }, $y(a)),
      children: a
    })]
  });
}

function Zw(e) {
  let t = e.text,
    n = e.fontFamily,
    o = void 0 === n ? Uw : n,
    r = e.fillColor,
    i = void 0 === r ? Nw : r,
    a = e.paperColor,
    s = void 0 === a ? Ww : a,
    l = e.outlineColor,
    u = void 0 === l ? Rw : l,
    c = e.shadowColor,
    d = void 0 === c ? Ow : c,
    p = e.scale,
    h = void 0 === p ? 1 : p,
    f = e.animate,
    D = void 0 === f || f,
    m = e.className,
    g = e.style,
    x = e.heroPick,
    y = e.wordDelays,
    C = e.wordColors,
    b = e.wrapWord;
  const v = Vw(t, x);
  if (!v) return null;
  const E = v.topWords,
    w = v.hero,
    A = v.heroWords,
    k = v.bottomWords,
    B = 1 * h,
    S = .42 * h;
  let j = 0;
  const M = {
    fillColor: i,
    paperColor: s,
    outlineColor: u,
    shadowColor: d
  };
  let T = 0;
  const I = function (e, t) {
      let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const o = j;
      j += .08;
      const r = T++,
        i = Array.isArray(y) ? Number(y[r]) : NaN,
        a = Number.isFinite(i) && i >= 0 ? i : o,
        s = Array.isArray(C) ? C[r] : null,
        l = (0, nC.jsx)("span", {
          className: D ? "sticker-word" : void 0,
          style: {
            display: "inline-block",
            animationDelay: D ? "".concat(a, "s") : void 0,
            margin: "0 0.1em"
          },
          children: (0, nC.jsx)(qw, F(F({
            text: n ? String(e).toUpperCase() : String(e).toLowerCase()
          }, M), s ? {
            fillColor: s
          } : null))
        }, t);
      return b ? b(l, r, e, n, t) : l;
    },
    _ = (e, t, n) => e.length > 0 ? (0, nC.jsx)("div", {
      style: {
        fontFamily: o,
        fontWeight: 400,
        fontSize: "".concat(n, "em"),
        lineHeight: 1.05,
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        whiteSpace: "nowrap"
      },
      children: e.map((e, n) => I(e, "".concat(t).concat(n)))
    }) : null;
  return (0, nC.jsxs)("span", {
    className: m,
    style: F({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: 1.05,
      textAlign: "center"
    }, g),
    children: [_(E, "t", S), (0, nC.jsx)("div", {
      style: {
        fontFamily: o,
        fontWeight: 400,
        fontSize: "".concat(B, "em"),
        lineHeight: 1,
        marginTop: E.length ? "0.04em" : 0,
        display: "flex",
        justifyContent: "center",
        whiteSpace: "nowrap"
      },
      children: (A && A.length ? A : [w]).map((e, t) => I(e, "hero".concat(t), !0))
    }), _(k, "b", S)]
  });
}

const Yw = e => (e => String(e).replace(/[^a-zA-Z0-9]/g, "").length)(e) >= 4;

function Qw(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n += 1) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return t >>> 0;
}

function Kw(e) {
  let t = e >>> 0;
  return () => {
    t |= 0, t = t + 1831565813 | 0;
    let e = Math.imul(t ^ t >>> 15, 1 | t);
    return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
  };
}

const Xw = "#f1ebd9";

const $w = "#6a9bd1";

function Jw(e) {
  let t = e.word,
    n = e.seed,
    o = e.animDelay,
    r = 0,
    i = t.length - 1;
  for (; r <= i && !/[a-zA-Z0-9]/.test(t[r]);) r += 1;
  for (; i >= r && !/[a-zA-Z0-9]/.test(t[i]);) i -= 1;
  const a = r <= i ? t.slice(0, r) : "",
    s = r <= i ? t.slice(r, i + 1) : t,
    l = r <= i ? t.slice(i + 1) : "",
    u = function (e) {
      let t = e() > .5 ? Xw : $w,
        n = t === Xw ? $w : Xw;
      const o = 2 + Math.floor(3 * e()),
        r = [];
      let i = 0;
      for (let u = 0; u < o; u += 1) {
        const a = u === o - 1 ? 100 : Math.min(100, i + 15 + Math.floor(30 * e()));
        r.push("".concat(t, " ").concat(i, "%"), "".concat(t, " ").concat(a, "%")), i = a;
        const s = t;
        t = n, n = s;
      }
      const a = Math.floor(100 * e()),
        s = Math.floor(100 * e()),
        l = e() > .5 ? "circle" : "ellipse";
      return "radial-gradient(ellipse at 50% 120%, rgba(0,0,0,0.55) 0%, transparent 40%), radial-gradient(".concat(l, " at ").concat(a, "% ").concat(s, "%, ").concat(r.join(", "), ")");
    }(Kw(n));
  return (0, nC.jsxs)("span", {
    className: "master-big master-pop",
    style: {
      animationDelay: "".concat(o, "s")
    },
    children: [a, (0, nC.jsx)("span", {
      className: "master-big-fill",
      style: {
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        backgroundImage: u
      },
      children: s
    }), l]
  });
}

function eA(e) {
  let t = e.text,
    n = e.className,
    o = e.style;
  const r = function (e) {
      const t = (e || []).map(String).filter(Boolean);
      if (!t.length) return {
        lines: []
      };
      const n = Kw(Qw(t.join(" "))),
        o = e => e[Math.floor(n() * e.length)],
        r = t.length,
        i = t.map((e, t) => Yw(e) ? t : -1).filter(e => e >= 0),
        a = i.length > 0,
        s = [];
      r >= 1 && r <= 3 && s.push(1), r >= 2 && r <= 4 && a && s.push(2), r >= 2 && a && s.push(3), r >= 3 && a && s.push(4), s.length || s.push(1);
      const l = o(s),
        u = function (e) {
          return {
            word: e,
            big: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
          };
        },
        c = (e, t) => {
          const n = i.filter(n => n >= e && n < t);
          return n.length ? o(n) : -1;
        };
      if (1 === l) return {
        lines: [t.map(e => u(e))]
      };
      if (2 === l) {
        const e = c(0, r);
        return {
          lines: [t.map((t, n) => u(t, n === e))]
        };
      }
      if (3 === l) {
        const e = i[i.length - 1],
          n = t.slice(0, e).map(e => u(e)),
          o = t.slice(e).map((e, t) => u(e, 0 === t));
        return n.length ? {
          lines: [n, o]
        } : {
          lines: [t.map((t, n) => u(t, n === e))]
        };
      }
      const d = Math.max(2, r - Math.min(2, r - 1)),
        p = i.filter(e => e < d);
      if (!p.length) {
        const e = c(0, r);
        return {
          lines: [t.map((t, n) => u(t, n === e))]
        };
      }
      const h = o(p);
      return {
        lines: [t.slice(0, d).map((e, t) => u(e, t === h)), t.slice(d).map(e => u(e))]
      };
    }(String(t).replace(/\n/g, " ").split(/\s+/).filter(Boolean)),
    i = r.lines;
  if (!i.length) return null;
  let a = 0;
  return (0, nC.jsx)("span", {
    className: "master-caption".concat(n ? " ".concat(n) : ""),
    style: F({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1
    }, o),
    children: i.map((e, t) => (0, nC.jsx)("span", {
      className: "master-line",
      children: e.map((e, n) => {
        const o = (() => {
          const e = .09 * a;
          return a += 1, e;
        })();
        return e.big ? (0, nC.jsx)(Jw, {
          word: e.word,
          seed: Qw(e.word) + 7 * t + n,
          animDelay: o
        }, n) : (0, nC.jsx)("span", {
          className: "master-simple master-pop",
          style: {
            animationDelay: "".concat(o, "s")
          },
          children: e.word
        }, n);
      })
    }, t))
  });
}

const tA = "#6b3f7a";

const nA = "#f4efe2";

const oA = "rgba(0,0,0,0.30)";

const rA = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
  const o = [];
  for (let r = 0; r < e; r += 1) {
    const i = r / e * 2 * Math.PI + n;
    o.push({
      dx: Number((Math.cos(i) * t).toFixed(4)),
      dy: Number((Math.sin(i) * t).toFixed(4))
    });
  }
  return o;
};

const iA = [...rA(15, .275, .21), ...rA(36, .22)];

function aA(e) {
  let t = e.text,
    n = e.fillColor,
    o = e.paperColor,
    r = e.layer,
    i = void 0 === r ? "all" : r;
  const a = t && t.length ? t : " ",
    s = {
      position: "absolute",
      left: 0,
      top: 0,
      whiteSpace: "nowrap",
      pointerEvents: "none"
    };
  return (0, nC.jsxs)("span", {
    style: {
      position: "relative",
      display: "inline-block",
      whiteSpace: "nowrap"
    },
    children: [(0, nC.jsx)("span", {
      "aria-hidden": "true",
      style: {
        visibility: "hidden",
        display: "inline-block",
        whiteSpace: "nowrap"
      },
      children: a
    }), "fill" !== i && iA.map((e, t) => (0, nC.jsx)("span", {
      "aria-hidden": "true",
      style: F(F({}, s), {}, {
        left: "".concat(e.dx, "em"),
        top: "".concat(e.dy, "em"),
        color: o,
        WebkitTextFillColor: o
      }),
      children: a
    }, t)), "paper" !== i && (0, nC.jsx)("span", {
      style: F(F({}, s), {}, {
        color: n,
        WebkitTextFillColor: n
      }),
      children: a
    })]
  });
}

function sA(e) {
  let t = e.text,
    n = e.fontFamily,
    o = e.fillColor,
    r = void 0 === o ? tA : o,
    i = e.paperColor,
    a = void 0 === i ? nA : i,
    s = e.shadowColor,
    l = void 0 === s ? oA : s,
    u = e.textCase,
    c = void 0 === u ? "none" : u,
    d = e.className,
    p = e.style,
    h = e.layer,
    f = void 0 === h ? "all" : h,
    D = e.castShadow,
    m = void 0 === D || D;
  const g = n ? /[,'"]/.test(n) ? n : "'".concat(n, "', sans-serif") : "'Archivo Black', sans-serif",
    x = String(null == t ? "" : t).replace(/\r\n/g, "\n").split("\n");
  return (0, nC.jsx)("span", {
    className: d,
    style: F(F({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      fontFamily: cg(g, t),
      fontWeight: 400,
      lineHeight: 1.5,
      textTransform: c || "none"
    }, "fill" !== f && m ? {
      filter: "drop-shadow(0 0.07em 0.05em ".concat(l, ")")
    } : null), p),
    children: x.map((e, t) => (0, nC.jsx)(aA, {
      text: e,
      fillColor: r,
      paperColor: a,
      layer: f
    }, t))
  });
}

const lA = ["#46d9ff", "#ff9b3d", "#63ff6b"];

const uA = "Playfair Display";

const dA = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
    n = (Math.imul(e + 1, 2654435761) ^ Math.imul(t + 1, 40503)) >>> 0;
  return n ^= n << 13, n >>>= 0, n ^= n >> 17, n ^= n << 5, n >>>= 0, n >>> 0;
};

const pA = (e, t, n) => {
  const o = Array.isArray(e) ? e : [],
    r = Array.isArray(t) ? t : [];
  if (0 === o.length && 0 === r.length) return null;
  const i = lA[dA(n, 101) % lA.length],
    a = [],
    s = (e, t) => {
      0 !== t.length && (a.push({
        lineIndex: e,
        wordIndex: 0
      }), t.length > 1 && a.push({
        lineIndex: e,
        wordIndex: t.length - 1
      }));
    };
  s(0, o), s(1, r);
  const l = o.join(" ").length >= r.join(" ").length ? 0 : 1,
    u = a.filter(e => {
      return t = (e => (0 === e.lineIndex ? o : r)[e.wordIndex] || "")(e), String(t).replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length >= 4;
      var t;
    });
  let c;
  if (u.length > 0) {
    const e = u.filter(e => e.lineIndex === l);
    c = e.length > 0 ? e : u;
  } else {
    const e = a.filter(e => e.lineIndex === l);
    c = e.length > 0 ? e : a;
  }
  if (0 === c.length) return null;
  const d = c[dA(n, 211) % c.length];
  return {
    lineIndex: d.lineIndex,
    wordIndex: d.wordIndex,
    color: i
  };
};

const hA = (e, t, n) => {
  const o = Array.isArray(e) ? e : [];
  let r = 0;
  for (let i = 0; i < t; i += 1) r += (o[i] || []).length;
  return r + n;
};

const fA = (e, t) => {
  const n = Array.isArray(e) ? e : [];
  let o = t;
  for (let r = 0; r < n.length; r += 1) {
    const e = (n[r] || []).length;
    if (o < e) return {
      lineIndex: r,
      wordIndex: o
    };
    o -= e;
  }
  return null;
};

const DA = (e, t) => {
  if (!e || !t) return [];
  const n = "".concat(e, ":"),
    o = [];
  return Object.keys(t).forEach(e => {
    var r;
    if (!e.startsWith(n) || null === (r = t[e]) || void 0 === r || !r.hindWord) return;
    const i = parseInt(e.slice(n.length), 10);
    Number.isFinite(i) && o.push(i);
  }), o.sort((e, t) => e - t);
};

const FA = (e, t) => {
  const n = e && e.hindColors || null,
    o = n && Array.isArray(n.accents) && n.accents.length ? n.accents : lA;
  return e && e.hindColor || o[dA(t, 101) % o.length];
};

const gA = ["DM Serif Display", "Great Vibes"];

const xA = "#f9dced";

function yA(e) {
  let t = e.word,
    n = e.fontFamily,
    r = e.color,
    i = void 0 === r ? xA : r,
    a = e.isScript,
    s = void 0 !== a && a;
  if (!t) return null;
  const l = String(t).split(/[iI]/),
    u = s ? "0.28em" : "0.45em",
    c = s ? "0.05em" : "-0.15em",
    d = s ? "0.12em" : "0em";
  return (0, nC.jsx)("span", {
    style: {
      fontFamily: cg("'".concat(n, "', serif")),
      color: i,
      display: "inline-block",
      filter: "drop-shadow(2px 4px 3px rgba(0,0,0,0.15))"
    },
    children: l.map((e, t) => (0, nC.jsxs)(o.Fragment, {
      children: [e, t < l.length - 1 && (0, nC.jsxs)("span", {
        style: {
          position: "relative",
          display: "inline-block",
          margin: "0 0.02em"
        },
        children: [(0, nC.jsx)("span", {
          style: {
            opacity: 0
          },
          children: "i"
        }), (0, nC.jsx)("span", {
          style: {
            position: "absolute",
            inset: 0,
            clipPath: "inset(28% 0 0 0)"
          },
          children: "i"
        }), (0, nC.jsx)("svg", {
          viewBox: "0 0 512 512",
          style: {
            position: "absolute",
            top: c,
            left: "50%",
            transform: "translateX(-50%) translateX(".concat(d, ")"),
            width: u,
            height: u,
            fill: i
          },
          children: (0, nC.jsx)("path", {
            d: "M256 0C256 141.4 370.6 256 512 256C370.6 256 256 370.6 256 512C256 370.6 141.4 256 0 256C141.4 256 256 141.4 256 0Z"
          })
        })]
      })]
    }, t))
  });
}

function CA(e, t) {
  const n = String(e || "").replace(/\n/g, " ").split(/\s+/).filter(Boolean);
  if (!n.length) return {
    line1Words: [],
    line1Idx: [],
    line2Word: "",
    line2Idx: -1
  };
  if (1 === n.length) return {
    line1Words: n,
    line1Idx: [0],
    line2Word: "",
    line2Idx: -1
  };
  const o = e => Number.isInteger(e) && e >= 0 && e < n.length;
  let r = n.length - 1,
    i = r;
  Array.isArray(t) && o(t[0]) ? (r = t[0], i = o(t[1]) && t[1] >= r ? t[1] : r) : o(t) && (r = t, i = t);
  const a = [],
    s = [],
    l = [],
    u = [];
  return n.forEach((e, t) => {
    t >= r && t <= i ? (u.push(e), l.push(t)) : (s.push(e), a.push(t));
  }), {
    line1Words: s,
    line1Idx: a,
    line2Words: u,
    line2Idxs: l,
    line2Word: u.join(" "),
    line2Idx: u.length ? r : -1
  };
}

function bA(e) {
  let t = e.text,
    n = e.color,
    r = void 0 === n ? xA : n,
    i = e.fonts,
    a = void 0 === i ? gA : i,
    s = e.className,
    l = e.style,
    u = e.textCase,
    c = void 0 === u ? "none" : u,
    d = e.line1Em,
    p = void 0 === d ? .52 : d,
    h = e.line2Em,
    f = void 0 === h ? 1 : h,
    D = e.gapEm,
    m = void 0 === D ? -.3 : D,
    g = e.heroPick,
    x = e.wordDelays,
    y = e.seekStyle;
  const C = CA(t, g),
    b = C.line1Words,
    v = C.line1Idx,
    E = C.line2Words,
    w = C.line2Idxs,
    A = C.line2Word;
  if (!b.length && !A) return null;
  const k = a[0] || gA[0],
    B = a[1] || gA[1],
    S = Array.isArray(x),
    j = (e, t, n) => {
      if (!S) return e;
      const o = (e => {
        const t = S ? Number(x[e]) : NaN;
        return Number.isFinite(t) && t >= 0 ? t : 0;
      })(t);
      return (0, nC.jsx)("span", {
        className: "girly-word",
        style: F({
          animationDelay: "".concat(o, "s")
        }, y ? y(o) : null),
        children: e
      }, n);
    };
  return (0, nC.jsxs)("span", {
    className: s,
    style: F({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: 1,
      textTransform: c || "none"
    }, l),
    children: [b.length > 0 && (0, nC.jsx)("span", {
      style: {
        display: "inline-block",
        fontSize: "".concat(p, "em"),
        lineHeight: 1.05,
        whiteSpace: "nowrap"
      },
      children: b.map((e, t) => (0, nC.jsxs)(o.Fragment, {
        children: [j((0, nC.jsx)(yA, {
          word: e,
          fontFamily: k,
          color: r,
          isScript: !1
        }), v && null != v[t] ? v[t] : t, "l1_".concat(t)), t < b.length - 1 ? "\xa0" : ""]
      }, t))
    }), A && (0, nC.jsx)("span", {
      style: {
        display: "inline-block",
        fontSize: "".concat(f, "em"),
        lineHeight: 1,
        marginTop: "".concat(m, "em"),
        whiteSpace: "nowrap"
      },
      children: E.map((e, t) => (0, nC.jsxs)(o.Fragment, {
        children: [j((0, nC.jsx)(yA, {
          word: e,
          fontFamily: B,
          color: r,
          isScript: !0
        }), w && null != w[t] ? w[t] : t, "l2_".concat(t)), t < E.length - 1 ? " " : ""]
      }, "l2_".concat(t)))
    })]
  });
}

const vA = "#ececec";

function wA(e) {
  const t = function (e) {
      const t = String(e || "").replace("#", "");
      if (t.length < 6) return {
        h: 205,
        s: 100,
        l: 60
      };
      const n = parseInt(t.slice(0, 2), 16) / 255,
        o = parseInt(t.slice(2, 4), 16) / 255,
        r = parseInt(t.slice(4, 6), 16) / 255,
        i = Math.max(n, o, r),
        a = Math.min(n, o, r);
      let s, l;
      const u = (i + a) / 2;
      if (i === a) s = 0, l = 0;else {
        const e = i - a;
        switch (l = u > .5 ? e / (2 - i - a) : e / (i + a), i) {
          case n:
            s = (o - r) / e + (o < r ? 6 : 0);
            break;
          case o:
            s = (r - n) / e + 2;
            break;
          default:
            s = (n - o) / e + 4;
        }
        s /= 6;
      }
      return {
        h: 360 * s,
        s: 100 * l,
        l: 100 * u
      };
    }(e),
    n = "hsl(".concat(t.h, ", ").concat(Math.max(10, t.s - 40), "%, 95%)"),
    o = "hsl(".concat(t.h, ", ").concat(t.s, "%, ").concat(Math.min(90, t.l + 30), "%)"),
    r = "hsl(".concat(t.h, ", ").concat(t.s, "%, ").concat(t.l, "%)"),
    i = Math.max(8, t.l - 50);
  return {
    lightest: n,
    light: o,
    base: r,
    dark: "hsl(".concat(t.h, ", ").concat(Math.min(100, t.s + 30), "%, ").concat(i, "%)")
  };
}

function AA(e) {
  const t = wA(e),
    n = t.light,
    o = t.base,
    r = t.dark;
  return "radial-gradient(ellipse 65% 300% at 50% 50%, #ffffff 0%, #ffffff 12%, ".concat(n, " 34%, ").concat(o, " 74%, ").concat(r, " 98%)");
}

const kA = "#1cd0ff";

const BA = "#ffffff";

const SA = e => Math.min(255, Math.max(0, e));

function jA(e, t) {
  const n = String(e || "").replace(/^#/, "");
  if (n.length < 6) return e;
  let o = parseInt(n.slice(0, 2), 16),
    r = parseInt(n.slice(2, 4), 16),
    i = parseInt(n.slice(4, 6), 16);
  o = SA(o + o * t / 100), r = SA(r + r * t / 100), i = SA(i + i * t / 100);
  const a = e => Math.round(e).toString(16).padStart(2, "0");
  return "#".concat(a(o)).concat(a(r)).concat(a(i));
}

function MA(e) {
  const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  return t ? "".concat(parseInt(t[1], 16), ", ").concat(parseInt(t[2], 16), ", ").concat(parseInt(t[3], 16)) : "28, 208, 255";
}

function TA(e) {
  const t = e || kA;
  return {
    light: jA(t, 50),
    base: t,
    dark: jA(t, -30),
    glow: "rgba(".concat(MA(t), ", 0.6)")
  };
}

function IA(e) {
  const t = TA(e),
    n = t.light,
    o = t.base,
    r = t.dark;
  return ["linear-gradient(65deg,\n      transparent 20%,\n      rgba(255, 255, 255, 0.5) 23%,\n      rgba(255, 255, 255, 1) 25%,\n      rgba(255, 255, 255, 0.5) 27%,\n      transparent 30%,\n      transparent 65%,\n      rgba(255, 255, 255, 0.5) 68%,\n      rgba(255, 255, 255, 1) 70%,\n      rgba(255, 255, 255, 0.5) 72%,\n      transparent 75%)", "linear-gradient(180deg, ".concat(n, " 0%, ").concat(o, " 45%, ").concat(r, " 100%)")].join(", ");
}

function _A(e) {
  const t = TA(e).glow;
  return "drop-shadow(0px 0px 15px ".concat(t, ") drop-shadow(2px 4px 5px rgba(0, 0, 0, 0.8))");
}

const zA = "#00a3e0";

const LA = "#ffffff";

const PA = "Bebas Neue";

const NA = "Montserrat";

function WA(e, t) {
  const n = String(e || "").replace(/^#/, "");
  if (n.length < 6) return e;
  const o = parseInt(n, 16),
    r = Math.round(2.55 * t);
  let i = (o >> 16) + r,
    a = (o >> 8 & 255) + r,
    s = (255 & o) + r;
  return i = i > 255 ? 255 : i < 0 ? 0 : i, a = a > 255 ? 255 : a < 0 ? 0 : a, s = s > 255 ? 255 : s < 0 ? 0 : s, "#" + (16777216 + 65536 * i + 256 * a + s).toString(16).slice(1);
}

function RA(e) {
  const t = e || zA;
  return "linear-gradient(60deg, ".concat(t, " 0%, ").concat(WA(t, 40), " 100%)");
}

function OA(e) {
  const t = e || zA;
  return ["drop-shadow(0px 0px 3px ".concat(t, ")"), "drop-shadow(0px 0px 6px ".concat(t, ")"), "drop-shadow(0px 0px 12px ".concat(t, ")"), "drop-shadow(0px 2px 4px rgba(0,0,0,0.55))"].join(" ");
}

function UA(e) {
  const t = e || LA;
  return ["drop-shadow(0px 0px 4px ".concat(t, ")"), "drop-shadow(0px 0px 8px ".concat(t, ")"), "drop-shadow(0px 0px 16px ".concat(t, ")"), "drop-shadow(0px 2px 4px rgba(0,0,0,0.55))"].join(" ");
}

const HA = "Inter";

const GA = "'Inter', 'SF Pro Display', -apple-system, 'Helvetica Neue', sans-serif";

const VA = 1.02;

const qA = .56;

const ZA = 550;

const YA = "-0.02em";

const QA = .1;

const KA = "drop-shadow(0 .04em .14em rgba(0,10,25,.55)) drop-shadow(0 0 .22em rgba(200,236,255,.35))";

const XA = "linear-gradient(#ffffff, #f3faff)";

const $A = 900;

const JA = "-0.025em";

const ek = "drop-shadow(0 .045em .015em rgba(6,38,88,.6)) drop-shadow(0 0 .06em rgba(150,232,255,.5)) drop-shadow(0 0 .32em rgba(84,196,255,.6))";

const tk = "linear-gradient(180deg, rgba(255,255,255,.10), rgba(255,255,255,0) 40%, rgba(0,40,110,.12)), linear-gradient(58deg, #4faff3 0%, #56bcf6 9%, #5fcaf5 17%, #7af0f7 26%, #6bdcf4 33%, #57c0f6 41%, #5ac5f4 50%, #70e4f3 58%, #7cf4f2 65%, #6ad9ef 72%, #56bcf5 82%, #52b4f6 91%, #4eacf2 100%)";

const nk = e => ({
  paddingInline: ".12em",
  marginInline: "-.12em",
  paddingTop: ".25em",
  paddingBottom: ".25em",
  marginTop: "-.25em",
  marginBottom: "-.25em",
  WebkitBoxDecorationBreak: "clone",
  boxDecorationBreak: "clone",
  backgroundImage: e,
  backgroundRepeat: "no-repeat",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent"
});

const ok = [[0, .04], [9, .22], [17, .42], [26, .94], [33, .67], [41, .28], [50, .35], [58, .78], [65, 1], [72, .63], [82, .22], [91, .11], [100, 0]];

const rk = e => {
  const t = String(e).replace("#", "");
  return [0, 2, 4].map(e => parseInt(t.slice(e, e + 2), 16));
};

const ik = (e, t, n) => {
  const o = rk(e),
    r = rk(t);
  return "#".concat(o.map((e, t) => Math.round(e + (r[t] - e) * n).toString(16).padStart(2, "0")).join(""));
};

const ak = (e, t) => "rgba(".concat(e.join(","), ",").concat(t, ")");

const sk = e => {
  let t = e.deep,
    n = e.light,
    o = e.shade,
    r = e.rim,
    i = e.glow,
    a = e.halo;
  return {
    l1Fill: XA,
    l2Fill: "linear-gradient(180deg, rgba(255,255,255,.10), rgba(255,255,255,0) 40%, ".concat(ak(o, .12), "), ") + "linear-gradient(58deg, ".concat(ok.map(e => {
      let o = p(e, 2),
        r = o[0],
        i = o[1];
      return "".concat(ik(t, n, i), " ").concat(r, "%");
    }).join(", "), ")"),
    l2Filter: "drop-shadow(0 .045em .015em ".concat(ak(o, .6), ") drop-shadow(0 0 .06em ").concat(ak(r, .5), ") ") + "drop-shadow(0 0 .32em ".concat(ak(i, .6), ")"),
    l1Filter: "drop-shadow(0 .04em .14em rgba(0,10,25,.55)) drop-shadow(0 0 .22em ".concat(ak(a, .35), ")")
  };
};

const lk = "aqua";

const uk = [{
  id: "aqua",
  name: "Aqua",
  deep: "#4eacf2",
  light: "#7cf4f2",
  l1Fill: XA,
  l2Fill: tk,
  l2Filter: ek,
  l1Filter: KA
}, F(F({
  id: "green",
  name: "Green"
}, sk({
  deep: "#1fb04f",
  light: "#b4f77c",
  shade: [4, 60, 24],
  rim: [180, 255, 190],
  glow: [60, 220, 110],
  halo: [205, 255, 215]
})), {}, {
  deep: "#1fb04f",
  light: "#b4f77c"
}), F(F({
  id: "red",
  name: "Red"
}, sk({
  deep: "#e0202f",
  light: "#ff8f84",
  shade: [90, 6, 14],
  rim: [255, 175, 170],
  glow: [255, 60, 75],
  halo: [255, 210, 210]
})), {}, {
  deep: "#e0202f",
  light: "#ff8f84"
}), F(F({
  id: "yellow",
  name: "Yellow"
}, sk({
  deep: "#f2b705",
  light: "#fff47a",
  shade: [92, 62, 0],
  rim: [255, 246, 170],
  glow: [255, 205, 40],
  halo: [255, 245, 200]
})), {}, {
  deep: "#f2b705",
  light: "#fff47a"
}), F(F({
  id: "orange",
  name: "Orange"
}, sk({
  deep: "#f46a0c",
  light: "#ffc463",
  shade: [100, 38, 0],
  rim: [255, 215, 160],
  glow: [255, 135, 35],
  halo: [255, 225, 195]
})), {}, {
  deep: "#f46a0c",
  light: "#ffc463"
}), F(F({
  id: "pink",
  name: "Pink"
}, sk({
  deep: "#e8358f",
  light: "#ffa8dc",
  shade: [90, 10, 50],
  rim: [255, 190, 230],
  glow: [255, 90, 180],
  halo: [255, 215, 235]
})), {}, {
  deep: "#e8358f",
  light: "#ffa8dc"
}), F(F({
  id: "purple",
  name: "Purple"
}, sk({
  deep: "#7c4dff",
  light: "#d6b8ff",
  shade: [40, 14, 92],
  rim: [222, 202, 255],
  glow: [160, 110, 255],
  halo: [226, 216, 255]
})), {}, {
  deep: "#7c4dff",
  light: "#d6b8ff"
})];

const ck = "#ffffff";

const dk = e => /^#[0-9a-f]{6}$/i.test(String(e || ""));

const pk = e => {
  const t = e && e.editorColor || lk,
    n = uk.find(e => e.id === t) || uk[0],
    o = dk(e && e.editorMainColor) ? e.editorMainColor : null,
    r = dk(e && e.editorShineColor) ? e.editorShineColor : null,
    i = dk(e && e.editorTextColor) ? e.editorTextColor : null;
  let a = n;
  if (o && o.toLowerCase() !== n.deep || r && r.toLowerCase() !== n.light) {
    const e = o || n.deep,
      t = r || n.light;
    a = F(F(F({}, n), sk({
      deep: e,
      light: t,
      shade: rk(ik(e, "#000000", .7)),
      rim: rk(ik(t, "#ffffff", .45)),
      glow: rk(ik(e, t, .3)),
      halo: rk(ik(t, "#ffffff", .6))
    })), {}, {
      l1Filter: n.l1Filter,
      deep: e,
      light: t
    });
  }
  return i && i.toLowerCase() !== ck && (a = F(F({}, a), {}, {
    l1Fill: "linear-gradient(".concat(i, ", ").concat(ik(i, a.light, .06), ")")
  })), F(F({}, a), {}, {
    text: i || ck
  });
};

const fk = (e, t) => e ? "editorPop calc(.65s * var(--entrance-scale, 1)) cubic-bezier(.2,.8,.2,1) ".concat(t, "s both") : "editorRise calc(.5s * var(--entrance-scale, 1)) cubic-bezier(.2,.8,.2,1) ".concat(t, "s both");

const Dk = "#76ff03";

const mk = "#d0d0d0";

const Fk = e => Math.min(255, Math.max(0, e));

function gk(e, t) {
  const n = String(e || "").replace(/^#/, "");
  if (n.length < 6) return e;
  let o = parseInt(n.slice(0, 2), 16),
    r = parseInt(n.slice(2, 4), 16),
    i = parseInt(n.slice(4, 6), 16);
  o = Fk(o + o * t / 100), r = Fk(r + r * t / 100), i = Fk(i + i * t / 100);
  const a = e => Math.round(e).toString(16).padStart(2, "0");
  return "#".concat(a(o)).concat(a(r)).concat(a(i));
}

function xk(e) {
  const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  return t ? "".concat(parseInt(t[1], 16), ", ").concat(parseInt(t[2], 16), ", ").concat(parseInt(t[3], 16)) : "118, 255, 3";
}

function yk(e) {
  const t = e || Dk;
  return {
    light: gk(t, 35),
    base: t,
    dark: gk(t, -30),
    glow: xk(t)
  };
}

function Ck(e) {
  const t = yk(e),
    n = t.light,
    o = t.base,
    r = t.dark;
  return ["linear-gradient(115deg,\n      transparent 18%,\n      rgba(255,255,255,0.15) 22%,\n      rgba(255,255,255,0.85) 25%,\n      rgba(255,255,255,0.15) 28%,\n      transparent 34%,\n      transparent 60%,\n      rgba(255,255,255,0.15) 64%,\n      rgba(255,255,255,0.85) 67%,\n      rgba(255,255,255,0.15) 70%,\n      transparent 76%)", "linear-gradient(180deg, ".concat(n, " 0%, ").concat(o, " 50%, ").concat(r, " 100%)")].join(", ");
}

function bk(e) {
  const t = yk(e).glow;
  return "drop-shadow(0 0 8px rgba(".concat(t, ", 0.7)) drop-shadow(0 2px 3px rgba(0,0,0,0.6))");
}

const vk = "#FF8F00";

const Ek = "#FFFFFF";

function wk(e) {
  const t = String(e || "").replace("#", "");
  if (t.length < 6) return {
    h: 34,
    s: 100,
    l: 50
  };
  const n = parseInt(t.slice(0, 2), 16) / 255,
    o = parseInt(t.slice(2, 4), 16) / 255,
    r = parseInt(t.slice(4, 6), 16) / 255,
    i = Math.max(n, o, r),
    a = Math.min(n, o, r);
  let s, l;
  const u = (i + a) / 2;
  if (i === a) s = 0, l = 0;else {
    const e = i - a;
    switch (l = u > .5 ? e / (2 - i - a) : e / (i + a), i) {
      case n:
        s = (o - r) / e + (o < r ? 6 : 0);
        break;
      case o:
        s = (r - n) / e + 2;
        break;
      default:
        s = (n - o) / e + 4;
    }
    s /= 6;
  }
  return {
    h: 360 * s,
    s: 100 * l,
    l: 100 * u
  };
}

function Ak(e, t, n) {
  const o = (e % 360 + 360) % 360 / 360,
    r = Math.min(100, Math.max(0, t)) / 100,
    i = Math.min(100, Math.max(0, n)) / 100,
    a = (e, t, n) => {
      let o = n;
      return o < 0 && (o += 1), o > 1 && (o -= 1), o < 1 / 6 ? e + 6 * (t - e) * o : o < .5 ? t : o < 2 / 3 ? e + (t - e) * (2 / 3 - o) * 6 : e;
    };
  let s, l, u;
  if (0 === r) s = l = u = i;else {
    const e = i < .5 ? i * (1 + r) : i + r - i * r,
      t = 2 * i - e;
    s = a(t, e, o + 1 / 3), l = a(t, e, o), u = a(t, e, o - 1 / 3);
  }
  const c = e => Math.round(255 * e).toString(16).padStart(2, "0");
  return "#".concat(c(s)).concat(c(l)).concat(c(u));
}

function kk(e) {
  const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  return t ? "".concat(parseInt(t[1], 16), ", ").concat(parseInt(t[2], 16), ", ").concat(parseInt(t[3], 16)) : "230, 81, 0";
}

function Bk(e) {
  const t = e || vk;
  if (t.toLowerCase() === vk.toLowerCase()) return {
    top: "#FFA726",
    mid: "#FF8F00",
    low: "#E65100",
    bottom: "#D84315"
  };
  const n = wk(t),
    o = n.h,
    r = n.s,
    i = n.l;
  return {
    top: Ak(o + 4, r, Math.min(100, i + 7)),
    mid: t,
    low: Ak(o - 13, r, Math.max(0, i - 5)),
    bottom: Ak(o - 18, r, Math.max(0, i - 4))
  };
}

function Sk(e, t) {
  const n = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  if (!n) return "255, 255, 255";
  const o = e => Math.min(255, Math.max(0, parseInt(e, 16) + (255 - parseInt(e, 16)) * t));
  return "".concat(Math.round(o(n[1])), ", ").concat(Math.round(o(n[2])), ", ").concat(Math.round(o(n[3])));
}

function jk(e, t, n) {
  const o = e ? String(e).trim().length : 6,
    r = Math.max(1, Math.round(o / 3)),
    i = function (e, t) {
      if (t) return {
        edge: kk(t),
        center: Sk(t, .35)
      };
      const n = e || vk;
      if (n.toLowerCase() === vk.toLowerCase()) return {
        edge: "255, 245, 100",
        center: "255, 255, 180"
      };
      const o = wk(n),
        r = Ak(o.h, o.s, 74);
      return {
        edge: kk(r),
        center: Sk(r, .4)
      };
    }(t, n),
    a = [];
  for (let h = 0; h < r; h += 1) {
    const e = Math.round((h + 1) / (r + 1) * 100),
      t = Math.max(0, e - 22),
      n = Math.max(0, e - 10),
      o = e,
      s = Math.min(100, e + 10),
      l = Math.min(100, e + 22);
    a.push("linear-gradient(60deg, transparent ".concat(t, "%, rgba(").concat(i.edge, ", 0.65) ").concat(n, "%, rgba(").concat(i.center, ", 0.98) ").concat(o, "%, rgba(").concat(i.edge, ", 0.65) ").concat(s, "%, transparent ").concat(l, "%)"));
  }
  const s = Bk(t),
    l = s.top,
    u = s.mid,
    c = s.low,
    d = s.bottom,
    p = "linear-gradient(180deg, ".concat(l, " 0%, ").concat(u, " 45%, ").concat(c, " 85%, ").concat(d, " 100%)");
  return [...a, p].join(", ");
}

function Mk(e) {
  const t = e || vk,
    n = t.toLowerCase() === vk.toLowerCase() ? "230, 81, 0" : kk(Bk(t).low);
  return "drop-shadow(0 3px 8px rgba(".concat(n, ", 0.55)) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.5))");
}

const Tk = "#04aefc";

const Ik = "#FFFFFF";

const _k = .045;

function Lk(e, t) {
  if (!t) return "0px 0px 12px ".concat(Nk(e || Ik, .35));
  const n = e || Tk;
  return "0px 0px 8px ".concat(n, "66, 0px 0px 16px ").concat(n, "44");
}

function Pk(e, t) {
  if (!t) return "drop-shadow(0 0 6px ".concat(Nk(e || Ik, .35), ")");
  const n = e || Tk;
  return "drop-shadow(0 0 4px ".concat(n, "66) drop-shadow(0 0 8px ").concat(n, "44)");
}

function Nk(e, t) {
  const n = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  return n ? "rgba(".concat(parseInt(n[1], 16), ", ").concat(parseInt(n[2], 16), ", ").concat(parseInt(n[3], 16), ", ").concat(t, ")") : "rgba(255, 255, 255, ".concat(t, ")");
}

const Ok = "#9EFF12";

const Uk = "#FFFFFF";

function Hk(e) {
  const t = e || Ok;
  return "linear-gradient(0deg, ".concat(t, ", ").concat(t, ")");
}

function Gk(e) {
  const t = function (e) {
    const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
    return t ? "".concat(parseInt(t[1], 16), ", ").concat(parseInt(t[2], 16), ", ").concat(parseInt(t[3], 16)) : "158, 255, 18";
  }(e);
  return "drop-shadow(0 0 4px rgba(".concat(t, ", 0.5)) drop-shadow(0 1px 3px rgba(0, 0, 0, 0.8))");
}

const Vk = {
  blue: {
    top: "#005ce6",
    mid: "#28c4ff",
    bot: "#005ce6"
  },
  yellow: {
    top: "#bd5300",
    mid: "#ffea2d",
    bot: "#bd5300"
  },
  purple: {
    top: "#5b027d",
    mid: "#ff13f0",
    bot: "#5b027d"
  },
  green: {
    top: "#13702d",
    mid: "#52ff6e",
    bot: "#13702d"
  },
  white: {
    top: "#9aa0a6",
    mid: "#ffffff",
    bot: "#9aa0a6"
  }
};

const qk = ["blue", "yellow", "purple", "green", "white"];

const Zk = "blue";

function Yk(e, t) {
  const n = "".concat(e, "|").concat(Math.round(1e3 * (Number(t) || 0)));
  let o = 2166136261;
  for (let r = 0; r < n.length; r += 1) o ^= n.charCodeAt(r), o = Math.imul(o, 16777619);
  return o >>> 0;
}

function Qk(e, t, n) {
  if (e && e.gamerDynamicColor) {
    const e = qk[Yk(t, n) % qk.length];
    return Vk[e] || Vk[Zk];
  }
  return Vk[e && e.gamerColor || Zk] || Vk[Zk];
}

function Kk(e) {
  const t = e || Vk[Zk];
  return "linear-gradient(180deg, ".concat(t.top, " 0%, ").concat(t.mid, " 50%, ").concat(t.bot, " 100%)");
}

function Xk(e) {
  let t = e.text;
  const n = Kk(e.palette),
    o = {
      fontFamily: "'Fredoka', 'Fredoka One', 'Inter', sans-serif",
      fontWeight: 700,
      letterSpacing: "-0.005em",
      whiteSpace: "nowrap",
      lineHeight: 1.1
    };
  return (0, nC.jsxs)("span", {
    style: F(F({
      position: "relative",
      display: "inline-block"
    }, o), {}, {
      filter: "drop-shadow(0 0.067em 0.117em rgba(0,0,0,0.65))"
    }),
    children: [(0, nC.jsx)("span", {
      "aria-hidden": "true",
      style: F({
        position: "absolute",
        left: 0,
        top: "0.05em",
        color: "#000000",
        WebkitTextFillColor: "#000000",
        WebkitTextStroke: "0.158em #000000",
        paintOrder: "stroke fill",
        zIndex: 1
      }, o),
      children: t
    }), (0, nC.jsx)("span", {
      "aria-hidden": "true",
      style: F({
        position: "absolute",
        left: 0,
        top: 0,
        color: "#040711",
        WebkitTextFillColor: "#040711",
        WebkitTextStroke: "0.117em #040711",
        paintOrder: "stroke fill",
        zIndex: 2
      }, o),
      children: t
    }), (0, nC.jsx)("span", {
      style: F({
        position: "relative",
        zIndex: 3,
        background: n,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent"
      }, o),
      children: t
    })]
  });
}

const Jk = "Dancing Script";

const eB = "#F472B6";

const tB = "#FFFFFF";

const nB = e => String(e || "").toLowerCase().includes("playfair");

function oB(e) {
  const t = e && e.cursiveColor || eB,
    n = e && e.cursiveFont || Jk;
  return {
    display: "inline-block",
    fontFamily: "'".concat(n, "', cursive"),
    fontStyle: nB(n) ? "italic" : "normal",
    fontWeight: 700,
    fontSize: "1.6em",
    lineHeight: 1,
    color: t,
    WebkitTextFillColor: t,
    textTransform: "none",
    padding: "0 0.08em",
    textShadow: "0 2px 4px rgba(0,0,0,0.6)"
  };
}

function rB(e) {
  const t = e && e.color || tB;
  return {
    display: "inline-block",
    fontWeight: 600,
    lineHeight: 1.15,
    color: t,
    WebkitTextFillColor: t,
    padding: "0 0.05em",
    textShadow: "0 2px 4px rgba(0,0,0,0.6)"
  };
}

function iB(e, t) {
  const n = Array.isArray(e) ? e : [];
  if (!n.length) return 0;
  const o = n.map((e, t) => t).filter(e => {
      return t = n[e], String(t || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length >= 4;
      var t;
    }),
    r = o.length ? o : n.map((e, t) => t);
  return r[(e => {
    const t = String(null == e ? "" : e);
    let n = 2166136261;
    for (let o = 0; o < t.length; o += 1) n ^= t.charCodeAt(o), n = Math.imul(n, 16777619);
    return n >>> 0;
  })(t) % r.length];
}

const aB = [{
  key: "hwBold",
  label: "Bold"
}, {
  key: "hwUnderline",
  label: "Underline"
}, {
  key: "hwCircle",
  label: "Circle"
}, {
  key: "hwHighlight",
  label: "Highlight"
}, {
  key: "hwItalic",
  label: "Slant"
}, {
  key: "hwShake",
  label: "Shake"
}];

const uB = {
  underline: "hwUnderline",
  circle: "hwCircle",
  highlight: "hwHighlight",
  shake: "hwShake"
};

const cB = e => {
  let t = 2166136261;
  const n = String(e || "");
  for (let o = 0; o < n.length; o += 1) t ^= n.charCodeAt(o), t = Math.imul(t, 16777619);
  return t >>> 0;
};

function dB(e, t, n) {
  const o = Array.isArray(e) ? e : [],
    r = n || {};
  if (o.some((e, n) => {
    var o;
    return void 0 !== (null === (o = r["".concat(t, ":").concat(n)]) || void 0 === o ? void 0 : o.hwPick);
  })) return new Set(o.map((e, t) => t).filter(e => {
    var n;
    return !(null === (n = r["".concat(t, ":").concat(e)]) || void 0 === n || !n.hwPick);
  }));
  if (o.length < 2) return new Set();
  const i = o.map((e, t) => t).filter(e => {
      return t = o[e], String(t || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length >= 4;
      var t;
    }),
    a = i.length ? i : o.map((e, t) => t),
    s = a[cB(t) % a.length],
    l = new Set([s]);
  if (o.length >= 3 && cB("".concat(t, "#2")) % 2 === 0) {
    const e = (a.length > 1 ? a : o.map((e, t) => t)).filter(e => e !== s);
    e.length && l.add(e[cB("".concat(t, "#3")) % e.length]);
  }
  return l;
}

function pB(e, t, n, o, r) {
  const i = {};
  if (n) {
    let n = t && t.hwStyle || e && e.handwrittenMark || "mixed";
    if ("mixed" === n) {
      const e = String(o || ""),
        t = e.lastIndexOf(":"),
        i = t >= 0 ? e.slice(0, t) : e,
        a = t >= 0 ? Number(e.slice(t + 1)) : NaN,
        s = r && Number.isFinite(a) ? [...r].sort((e, t) => e - t).indexOf(a) : -1;
      n = (s >= 0 ? cB("hw:".concat(i)) + s : cB("hw:".concat(e))) % 2 ? "shake" : "circle";
    }
    i[uB[n] || "hwUnderline"] = !0, e && !0 === e.handwrittenBold && (i.hwBold = !0);
  }
  return t && aB.forEach(e => {
    let n = e.key;
    void 0 !== t[n] && (i[n] = !!t[n]);
  }), i;
}

const hB = "polygon(.16em 0, calc(100% - .26em) 0, 100% 30%, calc(100% - .2em) 52%, calc(100% - .09em) 76%, calc(100% - .24em) 100%, .16em 100%, 0 88%, .17em 69%, 0 50%, .17em 31%, 0 12%)";

const fB = {
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  vectorEffect: "non-scaling-stroke"
};

function DB(e) {
  let t = e.ov,
    n = e.markColor,
    o = void 0 === n ? "#2f6bff" : n,
    r = e.animate,
    i = void 0 === r || r,
    a = e.drawDelay,
    s = void 0 === a ? 0 : a,
    l = e.seek,
    u = void 0 === l ? null : l,
    c = e.children;
  const d = t || {};
  if (!d.hwUnderline && !d.hwCircle && !d.hwHighlight && !d.hwItalic && !d.hwShake) return c;
  const p = i ? "hw-draw" : void 0,
    h = i ? F({
      animationDelay: "".concat(s, "s")
    }, u || {}) : void 0;
  return (0, nC.jsxs)("span", {
    style: {
      position: "relative",
      display: "inline-block",
      isolation: "isolate",
      transform: d.hwItalic ? "skewX(-8deg)" : void 0
    },
    children: [d.hwHighlight && (0, nC.jsx)("span", {
      "aria-hidden": "true",
      style: {
        position: "absolute",
        left: "-0.24em",
        right: "-0.3em",
        top: "0.2em",
        bottom: "0.12em",
        zIndex: -1,
        background: o,
        clipPath: hB,
        WebkitClipPath: hB
      }
    }), d.hwShake ? (0, nC.jsx)("span", {
      className: i ? "hw-shake" : void 0,
      style: F({
        display: "inline-block",
        filter: "drop-shadow(0 0 0.12em currentColor) drop-shadow(0 0 0.28em rgba(255,255,255,0.35))"
      }, i ? F({
        animationDelay: "".concat(s, "s")
      }, u || {}) : null),
      children: c
    }) : c, d.hwUnderline && (0, nC.jsxs)("svg", {
      className: p,
      "aria-hidden": "true",
      viewBox: "0 0 100 16",
      preserveAspectRatio: "none",
      style: F({
        position: "absolute",
        left: "4%",
        width: "94%",
        top: "76%",
        height: "0.36em",
        overflow: "visible",
        pointerEvents: "none"
      }, h),
      children: [(0, nC.jsx)("path", {
        d: "M1,11 C16,7.6 46,5 80,4.3 C90,4.1 96,4.3 99,4.8",
        style: F(F({}, fB), {}, {
          stroke: o,
          strokeWidth: "0.075em"
        })
      }), (0, nC.jsx)("path", {
        d: "M99,4.8 C82,6.6 54,8.6 20,12.4",
        style: F(F({}, fB), {}, {
          stroke: o,
          strokeWidth: "0.05em"
        })
      })]
    }), d.hwCircle && (0, nC.jsx)("svg", {
      className: p,
      "aria-hidden": "true",
      viewBox: "0 0 100 64",
      preserveAspectRatio: "none",
      style: F({
        position: "absolute",
        left: "-20%",
        width: "140%",
        top: "-22%",
        height: "144%",
        overflow: "visible",
        pointerEvents: "none"
      }, h),
      children: (0, nC.jsx)("path", {
        d: "M22 56 C4 46 6 18 38 9 C64 2 94 10 96 28 C98 48 70 60 44 59 C20 58 4 46 10 30 C15 17 34 9 50 8",
        style: F(F({}, fB), {}, {
          stroke: o,
          strokeWidth: "0.06em"
        })
      })
    })]
  });
}

const mB = "#FFFFFF";

const FB = "#E50012";

const RB = "#8af7ff";

const OB = "#ffffff";

const UB = "#ffffff";

const HB = e => String(e).replace(/[^a-zA-Z]/g, "").length;

function GB(e, t) {
  if (!e.length) return null;
  let n = 0,
    o = -1;
  e.forEach((e, t) => {
    const r = HB(e);
    r > o && (o = r, n = t);
  });
  let r = n,
    i = n;
  const a = t => Number.isInteger(t) && t >= 0 && t < e.length;
  Array.isArray(t) && a(t[0]) ? (r = t[0], i = a(t[1]) && t[1] >= r ? t[1] : r) : a(t) && (r = t, i = t), n = r;
  const s = e.slice(r, i + 1),
    l = s.join(" "),
    u = e.slice(0, r),
    c = e.slice(i + 1);
  let d = null,
    p = null;
  if (u.length) {
    const e = HB(u[u.length - 1]);
    e >= 3 && e <= 9 && (d = u.pop());
  }
  if (!d && c.length) {
    const e = HB(c[0]);
    e >= 3 && e <= 9 && (p = c.shift());
  }
  return {
    topWords: u,
    hero: l,
    heroWords: s,
    heroIdx: r,
    heroEnd: i,
    bottomWords: c,
    lvWord: null,
    rvWord: null,
    lWord: d,
    rWord: p
  };
}

function VB(e) {
  let t = e.text,
    n = e.heroColor,
    r = void 0 === n ? RB : n,
    i = e.contextColor,
    a = void 0 === i ? OB : i,
    s = e.tuckColor,
    l = void 0 === s ? UB : s,
    u = e.className,
    c = e.style,
    d = e.wrapWord,
    p = e.heroPick,
    h = e.wordDelays;
  const f = GB(String(t).replace(/\n/g, " ").split(/\s+/).filter(Boolean), p);
  if (!f) return null;
  const D = f.topWords,
    m = f.hero,
    g = f.heroWords,
    x = f.bottomWords,
    y = f.lWord,
    C = f.rWord;
  let b = 0;
  let v = 0;
  const E = (e, t) => {
      const n = Array.isArray(h) ? Number(h[e]) : NaN;
      return Number.isFinite(n) && n >= 0 ? n : t;
    },
    w = (e, t, n) => {
      const o = b;
      b += .1;
      const r = v++,
        i = E(r, o),
        a = (0, nC.jsx)("span", {
          className: "spotlight-pop spotlight-inner",
          style: {
            animationDelay: "".concat(i, "s")
          },
          children: e
        }, t);
      return d ? d(a, r, e, !!n, t) : a;
    },
    A = D.map((e, t) => w(e, "t".concat(t))),
    k = y ? w(y, "l") : null,
    B = (g && g.length ? g : [m]).map((e, t) => {
      const n = v++,
        o = b;
      return b += .1, {
        word: e,
        idx: n,
        delay: E(n, o),
        key: "hero".concat(t)
      };
    }),
    S = C ? w(C, "r") : null,
    j = x.map((e, t) => w(e, "b".concat(t)));
  return (0, nC.jsxs)("span", {
    className: "spotlight-hero".concat(u ? " ".concat(u) : ""),
    style: F({
      color: r
    }, c),
    children: [A.length > 0 && (0, nC.jsx)("span", {
      className: "spotlight-context spotlight-tc",
      style: {
        color: a
      },
      children: A
    }), k && (0, nC.jsx)("span", {
      className: "spotlight-context spotlight-l",
      style: {
        color: l
      },
      children: k
    }), B.map((e, t) => {
      const n = (0, nC.jsx)("span", {
          className: "spotlight-pop spotlight-hero-text",
          style: {
            animationDelay: "".concat(e.delay, "s")
          },
          children: e.word
        }, e.key),
        r = d ? d(n, e.idx, e.word, !0, e.key) : n;
      return 0 === t ? r : (0, nC.jsxs)(o.Fragment, {
        children: [" ", r]
      }, "".concat(e.key, "_s"));
    }), S && (0, nC.jsx)("span", {
      className: "spotlight-context spotlight-r",
      style: {
        color: l
      },
      children: S
    }), j.length > 0 && (0, nC.jsx)("span", {
      className: "spotlight-context spotlight-bc",
      style: {
        color: a
      },
      children: j
    })]
  });
}

const qB = "cook-in-pop";

const ZB = {
  fade: "cook-in-fade",
  "slide-up": "cook-in-up",
  "slide-from-bottom": "cook-in-up",
  "slide-down": "cook-in-down",
  "slide-from-top": "cook-in-down",
  "slide-left": "cook-in-left",
  "slide-from-left": "cook-in-left",
  "slide-right": "cook-in-right",
  "slide-from-right": "cook-in-right",
  pop: "cook-in-pop",
  bounce: "cook-in-pop",
  zoom: "cook-in-pop",
  scale: "cook-in-pop"
};

const YB = /[\u0900-\u0dff\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]/;

function QB(e) {
  let t = e.text,
    n = e.layout,
    o = void 0 === n ? "word" : n,
    r = e.frameW,
    i = void 0 === r ? 360 : r,
    a = e.frameH,
    s = void 0 === a ? 640 : a,
    l = e.fontFamily,
    u = void 0 === l ? "Archivo Black" : l,
    c = e.fontSize,
    d = void 0 === c ? 120 : c,
    p = e.textCase,
    h = void 0 === p ? "uppercase" : p,
    f = e.blockId,
    D = void 0 === f ? "none" : f,
    m = e.wordOverrides,
    F = void 0 === m ? {} : m,
    g = e.editable,
    x = void 0 !== g && g,
    y = e.selectedKey,
    C = void 0 === y ? null : y,
    b = e.onWordDown,
    v = e.onWordTouchDown,
    E = e.onWordResize,
    w = e.maskId,
    A = e.wordDelays,
    k = void 0 === A ? null : A,
    B = e.wordAnimClass,
    S = void 0 === B ? null : B,
    j = e.capSeekFor,
    M = void 0 === j ? null : j;
  const T = function (e, t) {
    const n = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean);
    return n.length ? "lines" === t ? n.slice(0, 3).map(e => [e]) : [n] : [];
  }(t, o);
  if (!T.length) return null;
  const I = w || "cook-mask-".concat(D),
    _ = .88 * i,
    z = [];
  let L = 0;
  return T.forEach((e, t) => {
    e.forEach((n, o) => {
      const r = "".concat(D, ":").concat(L),
        a = F[r] || null,
        l = (c = t, p = T.length, f = o, m = e.length, {
          xPct: 50 + 34 * (f - (m - 1) / 2),
          yPct: 50 + 26 * (c - (p - 1) / 2)
        });
      var c, p, f, m;
      const g = a && "number" === typeof a.dx ? a.dx : 0,
        y = a && "number" === typeof a.dy ? a.dy : 0,
        b = a && "number" === typeof a.scale ? a.scale : 1,
        v = l.xPct + g,
        E = l.yPct + y,
        w = (e => "uppercase" === h ? e.toUpperCase() : "lowercase" === h ? e.toLowerCase() : e)(n),
        A = ((e, t, n) => {
          const o = Math.max(1, e.length) * t * .66,
            r = n > 1 ? _ / n : _;
          return o > r ? t * (r / o) : t;
        })(w, d, e.length),
        B = k && "number" === typeof k[L] ? k[L] : 0,
        j = S && S(L) || qB;
      var I;
      z.push({
        key: r,
        word: w,
        x: v / 100 * i,
        y: E / 100 * s,
        size: A * b,
        font: a && a.fontFamily || u,
        complex: (I = w, YB.test(String(I))),
        selected: x && C === r,
        delay: B,
        animCls: j,
        capSeek: M ? M(B) : null
      }), L += 1;
    });
  }), (0, nC.jsxs)("div", {
    style: {
      position: "absolute",
      inset: 0,
      pointerEvents: "none",
      overflow: "hidden"
    },
    children: [(() => {
      const e = Math.max(16, Math.ceil(.04 * Math.max(i, s))),
        t = i + 2 * e,
        n = s + 2 * e;
      return (0, nC.jsxs)("svg", {
        width: t,
        height: n,
        viewBox: "".concat(-e, " ").concat(-e, " ").concat(t, " ").concat(n),
        preserveAspectRatio: "none",
        style: {
          position: "absolute",
          left: "".concat(-e, "px"),
          top: "".concat(-e, "px"),
          width: "".concat(t, "px"),
          height: "".concat(n, "px"),
          display: "block",
          pointerEvents: "none"
        },
        children: [(0, nC.jsx)("defs", {
          children: (0, nC.jsxs)("mask", {
            id: I,
            children: [(0, nC.jsx)("rect", {
              x: -e,
              y: -e,
              width: t,
              height: n,
              fill: "white"
            }), z.map(e => (0, nC.jsx)("text", {
              x: e.x,
              y: e.y,
              fill: "black",
              textAnchor: "middle",
              dominantBaseline: "central",
              style: {
                fontFamily: cg("'".concat(e.font, "', 'Archivo Black', sans-serif")),
                fontWeight: 900,
                fontSize: "".concat(e.size, "px"),
                letterSpacing: e.complex ? "normal" : "-0.04em"
              },
              children: e.word
            }, e.key))]
          })
        }), (0, nC.jsx)("rect", {
          x: -e,
          y: -e,
          width: t,
          height: n,
          fill: "#000000",
          mask: "url(#".concat(I, ")")
        })]
      });
    })(), x && z.map(e => {
      const t = Math.max(40, e.word.length * e.size * .6),
        n = 1.1 * e.size;
      return (0, nC.jsx)("div", {
        "data-export-exclude": "1",
        "data-solo-key": e.key,
        onMouseDown: b ? t => b(t, e.key) : void 0,
        onTouchStart: v || b ? t => (v || b)(t, e.key) : void 0,
        style: {
          position: "absolute",
          left: e.x - t / 2,
          top: e.y - n / 2,
          width: t,
          height: n,
          cursor: "move",
          pointerEvents: "auto",
          touchAction: "none",
          outline: e.selected ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "4px",
          zIndex: 5
        },
        children: e.selected && E && (0, nC.jsx)("div", {
          "data-export-exclude": "1",
          onMouseDown: t => E(t, e.key),
          onTouchStart: t => E(t, e.key),
          style: {
            position: "absolute",
            right: "-11px",
            bottom: "-11px",
            width: "18px",
            height: "18px",
            borderRadius: "50%",
            background: "#FFFFFF",
            border: "1px solid rgba(17,24,39,0.22)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
            cursor: "se-resize",
            zIndex: 30,
            touchAction: "none"
          },
          title: "Resize word"
        })
      }, "hit_".concat(e.key));
    })]
  });
}

const KB = "flashHero";

const XB = (e, t, n, o) => {
  if (!e || !t) return -1;
  for (let r = 0; r < o; r += 1) {
    const o = t["".concat(e, ":").concat(n + r)];
    if (o && o[KB]) return r;
  }
  return -1;
};

const $B = "#F2EC7E";

const JB = new Set("a an the of to in on at by for from with into onto over under and or but so\nif as is are was were be been being am i me my we our us you your you're youre he she it its it's\nthey them their this that these those there here what which who whom when where why how not no\nyes do does did done have has had get got just very really also too than then now one some any\nall more most such will would can could should may might must want wanna gonna going's let let's\nlets about up down out off\nko ki ka ke ne se me mein mai main hai hain tha thi the ho hoga hogi aur ya ye yeh wo woh ek kya\nbhi toh na nahi nahin par pe tum aap hum mera meri mere tera teri tere apna apni apne uska uski\nunka unki iska iski jo jab tab ab kar karo karna kare kiya".split(/\s+/).filter(Boolean));

const eS = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "");

const tS = e => JB.has(String(e || "").toLowerCase().replace(/(?:[\0-&\(-@\[-`\{-\xA9\xAB-\xB4\xB6-\xB9\xBB-\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06F0-\u06F9\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07C9\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09EF\u09F2-\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B70\u0B72-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57-\u0D5E\u0D62-\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0EDB\u0EE0-\u0EFF\u0F01-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u1040-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16F0\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u194F\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19FF\u1A17-\u1A1F\u1A55-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B82\u1BA1-\u1BAD\u1BB0-\u1BB9\u1BE6-\u1BFF\u1C24-\u1C4C\u1C50-\u1C59\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u2018\u201A-\u2070\u2072-\u207E\u2080-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F-\u2182\u2185-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3007-\u3030\u3036-\u303A\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u319F\u31C0-\u31EF\u3200-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA620-\uA629\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6E6-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA83F\uA874-\uA881\uA8B4-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF-\uA909\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9D0-\uA9DF\uA9E5\uA9F0-\uA9F9\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEFF\uDF20-\uDF2C\uDF41\uDF4A-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0-\uDFFF]|\uD801[\uDC9E-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56-\uDC5F\uDC77-\uDC7F\uDC9F-\uDCDF\uDCF3\uDCF6-\uDCFF\uDD16-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBD\uDDC0-\uDDFF\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE5F\uDE7D-\uDE7F\uDE9D-\uDEBF\uDEC8\uDEE5-\uDEFF\uDF36-\uDF3F\uDF56-\uDF5F\uDF73-\uDF7F\uDF92-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCFF\uDD24-\uDD49\uDD66-\uDD6E\uDD86-\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF1D-\uDF26\uDF28-\uDF2F\uDF46-\uDF6F\uDF82-\uDFAF\uDFC5-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDD02\uDD27-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDD9\uDDDB\uDDDD-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEFF\uDF1B-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCE0-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDDAF\uDDDC-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDFAF\uDFB1-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC00-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD834\uD836\uD83C-\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F-\uDE6F\uDEBF-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDE3F\uDE80-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF4-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC-\uDFFF]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDDCF\uDDEE\uDDEF\uDDF1-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5-\uDCFF\uDD44-\uDD4A\uDD4C-\uDFFF]|\uD83B[\uDC00-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").replace(/\u2019/g, "'"));

const nS = e => /[.!?\u2026]["'\u201d\u2019)]*$/.test(String(e || ""));

const oS = e => Ag(e) ? 100 : tS(e) ? 0 : eS(e).length;

const rS = e => !tS(e) && eS(e).length >= 4;

const iS = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  if (!e.length) return -1;
  const n = e.findIndex(e => Ag(e));
  if (n >= 0) return n;
  let o = e.findIndex(rS);
  if (!t && o >= 0 && o < 2 && eS(e[o]).length < 7) {
    const t = e.findIndex((e, t) => t >= 2 && rS(e));
    t >= 0 && (o = t);
  }
  if (o >= 0) return t && o + 1 < e.length && rS(e[o + 1]) && !nS(e[o]) ? o + 1 : o;
  let r = 0;
  return e.forEach((t, n) => {
    oS(t) > oS(e[r]) && (r = n);
  }), r;
};

const aS = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e,
    n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
  const r = e.map(t),
    i = Number.isInteger(o) && o >= 0 && o < e.length ? o : iS(r, n);
  return i < 0 ? {
    lead: [],
    hero: null,
    tail: [],
    heroIdx: -1
  } : {
    lead: e.slice(0, i),
    hero: e[i],
    tail: e.slice(i + 1),
    heroIdx: i
  };
};

const sS = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
  const n = [];
  let o = 0;
  const r = e.length;
  for (; o < r;) {
    const i = e.slice(o, Math.min(r, o + 5));
    let a = iS(i.map(t));
    const s = i.findIndex(e => nS(t(e)));
    s >= 0 && a > s && (a = iS(i.slice(0, s + 1).map(t)));
    const l = o + Math.max(0, a) + 1,
      u = e.slice(o, l);
    let c = l,
      d = [];
    if (!Ag(t(e[l - 1])) && !nS(t(e[l - 1])) && c < r) {
      const n = e.slice(c, Math.min(r, c + 4));
      let o = iS(n.map(t), !0);
      const i = n.findIndex(e => nS(t(e)));
      i >= 0 && o > i && (o = iS(n.slice(0, i + 1).map(t), !0));
      let a = c + o + 1;
      if (!nS(t(e[a - 1]))) {
        let n = a;
        const o = Math.min(r, a + 3);
        for (; n < o && !nS(t(e[n]));) n += 1;
        let i = a;
        n < o ? i = n + 1 : o === r && (i = r);
        e.slice(a, i).map(t).join(" ").length <= 18 && (a = i);
      }
      r - a > 0 && r - a < 2 && (a = r), d = e.slice(c, a), c = a;
    } else r - c > 0 && r - c < 2 && u.length < 5 && (d = e.slice(c, r), c = r);
    n.push({
      line1: u,
      line2: d,
      main: []
    }), o = c;
  }
  return n;
};

const lS = function (e) {
  const t = sS(e, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e);
  if (!t.length) return [e];
  const n = d(t),
    o = n[0],
    r = s(n).slice(1),
    i = o.line1,
    a = [...o.line2, ...r.flatMap(e => [...e.line1, ...e.line2])];
  return a.length ? [i, a] : [i];
};

let uS = null;

function cS(e, t) {
  let n = t.text,
    o = t.x,
    r = t.y,
    i = t.fontPx,
    a = t.family,
    s = t.color,
    l = void 0 === s ? $B : s,
    u = t.number,
    c = void 0 !== u && u,
    d = t.tSec,
    h = void 0 === d ? 0 : d;
  if (!n || !(i > 0)) return;
  const f = e.canvas.width,
    D = e.canvas.height,
    m = ((e, t) => "undefined" === typeof document ? null : (uS || (uS = document.createElement("canvas")), uS.width !== e && (uS.width = e), uS.height !== t && (uS.height = t), uS))(f, D);
  if (!m) return;
  const F = m.getContext("2d");
  F.setTransform(e.getTransform()), F.clearRect(-1e5, -1e5, 2e5, 2e5), F.font = "900 ".concat(i, "px ").concat(a), F.textAlign = "left", F.textBaseline = "alphabetic";
  const g = i * (c ? .03 : .032);
  F.lineJoin = "round", F.lineWidth = 2 * g, F.strokeStyle = l, F.globalCompositeOperation = "source-over", F.strokeText(n, o, r), F.globalCompositeOperation = "destination-out", F.fillStyle = "#000", F.globalAlpha = 1, F.fillText(n, o, r), F.globalCompositeOperation = "source-over";
  const x = F.getTransform(),
    y = Math.hypot(x.a, x.b) || 1;
  if (e.save(), e.setTransform(1, 0, 0, 1, 0, 0), !c) return e.shadowColor = "rgba(242,236,126,0.45)", e.shadowBlur = .05 * i * y, e.drawImage(m, 0, 0), void e.restore();
  const C = F.measureText(n).width,
    b = o + C * (v = h, Math.max(0, v) % 1.8 / 1.8 * 1.5 - .25);
  var v;
  const E = r - .36 * i,
    w = Math.max(0, Math.min(1, Math.min(b - o, o + C - b) / (.18 * C)));
  e.setTransform(x), e.translate(b, E), e.scale(Math.min(.3 * C, .9 * i), .5 * i);
  const A = e.createRadialGradient(0, 0, 0, 0, 0, 1);
  A.addColorStop(0, "rgba(225,245,120,".concat((.3 * w).toFixed(3), ")")), A.addColorStop(.55, "rgba(225,245,120,".concat((.1 * w).toFixed(3), ")")), A.addColorStop(1, "rgba(225,245,120,0)"), e.fillStyle = A, e.beginPath(), e.arc(0, 0, 1, 0, 2 * Math.PI), e.fill(), e.setTransform(1, 0, 0, 1, 0, 0), e.shadowColor = "rgba(0,0,0,0.45)", e.shadowBlur = .05 * i * y, e.drawImage(m, 0, 0), [[.22, "rgba(214,245,80,0.9)"], [.1, "rgba(226,250,110,1)"], [.035, "rgba(240,255,150,1)"]].forEach(t => {
    let n = p(t, 2),
      o = n[0],
      r = n[1];
    e.shadowColor = r, e.shadowBlur = i * o * y, e.drawImage(m, 0, 0);
  }), e.shadowColor = "transparent", e.shadowBlur = 0, F.setTransform(1, 0, 0, 1, 0, 0), F.globalCompositeOperation = "source-in", F.fillStyle = "rgba(255,255,225,1)", F.fillRect(0, 0, f, D), F.globalCompositeOperation = "source-over", e.globalAlpha *= .75, e.drawImage(m, 0, 0), e.globalAlpha /= .75, F.setTransform(x), F.globalCompositeOperation = "source-atop";
  const k = F.createRadialGradient(b, E, 0, b, E, .32 * C);
  k.addColorStop(0, "rgba(255,255,225,1)"), k.addColorStop(.6, "rgba(240,255,150,0.55)"), k.addColorStop(1, "rgba(240,255,150,0)"), F.fillStyle = k, F.fillRect(-1e5, -1e5, 2e5, 2e5), F.globalCompositeOperation = "destination-in", F.fillRect(-1e5, -1e5, 2e5, 2e5), F.globalCompositeOperation = "source-over", e.shadowColor = "rgba(220,250,110,1)", e.shadowBlur = .26 * i * y, e.drawImage(m, 0, 0), e.shadowBlur = .1 * i * y, e.drawImage(m, 0, 0), e.drawImage(m, 0, 0), e.restore();
}

function dS(e) {
  let t = e.canvasRef,
    n = e.textRef,
    r = e.probeRef,
    i = e.text,
    a = e.family,
    s = e.color,
    l = e.number,
    u = e.startSec,
    c = void 0 === u ? 0 : u,
    d = e.timeSec,
    p = void 0 === d ? 0 : d,
    h = e.videoRef,
    f = void 0 === h ? null : h,
    D = e.isCapturing,
    m = void 0 !== D && D,
    F = e.padEm,
    g = void 0 === F ? .35 : F;
  const x = (0, o.useRef)(p);
  x.current = p;
  const y = (0, o.useRef)(null);
  (0, o.useLayoutEffect)(() => {
    m && y.current && y.current();
  }), (0, o.useEffect)(() => {
    if (!i) return;
    let e = 0,
      o = !1,
      u = "";
    const d = () => {
      const e = t.current,
        o = n.current,
        d = r.current;
      if (!e || !o || !d) return;
      const p = getComputedStyle(o),
        h = parseFloat(p.fontSize) || 0,
        D = e.offsetWidth,
        F = e.offsetHeight;
      if (!D || !F || !h) return;
      const g = !m && f && f.current ? Number(f.current.currentTime) || 0 : Number(x.current) || 0,
        y = l ? Math.max(0, g - c) : 0,
        C = Math.min(3, 1.5 * (window.devicePixelRatio || 1)),
        b = "".concat(D, "x").concat(F, "|").concat(h, "|").concat(i, "|").concat(a, "|").concat(s, "|").concat(l ? y.toFixed(3) : "");
      if (b === u) return;
      u = b;
      const v = Math.round(D * C),
        E = Math.round(F * C);
      e.width !== v && (e.width = v), e.height !== E && (e.height = E);
      const w = e.getContext("2d");
      w.setTransform(1, 0, 0, 1, 0, 0), w.clearRect(0, 0, v, E), w.setTransform(C, 0, 0, C, 0, 0);
      const A = e.getBoundingClientRect(),
        k = A.width ? D / A.width : 1,
        B = A.height ? F / A.height : 1,
        S = o.getBoundingClientRect(),
        j = d.getBoundingClientRect();
      cS(w, {
        text: i,
        x: (S.left - A.left) * k,
        y: (j.bottom - A.top) * B,
        fontPx: h,
        family: a,
        color: s,
        number: l,
        tSec: y
      });
    };
    y.current = d;
    const p = () => {
      o || (d(), e = requestAnimationFrame(p));
    };
    d(), e = requestAnimationFrame(p);
    const h = "undefined" !== typeof document ? document.fonts : null,
      D = () => {
        u = "", d();
      };
    if (h && h.addEventListener && h.addEventListener("loadingdone", D), h && h.load) try {
      h.load("900 40px ".concat(a), i).then(D).catch(() => {});
    } catch (F) {}
    return () => {
      o = !0, cancelAnimationFrame(e), h && h.removeEventListener && h.removeEventListener("loadingdone", D);
    };
  }, [t, n, r, i, a, s, l, c, f, m, g]);
}

function pS(e) {
  let t = e.textRef,
    n = e.probeRef,
    o = e.canvasRef,
    r = e.text,
    i = e.fontFamilyCss,
    a = e.padEm,
    s = void 0 === a ? .35 : a;
  return (0, nC.jsxs)(nC.Fragment, {
    children: [(0, nC.jsxs)("span", {
      ref: t,
      style: {
        position: "relative",
        fontFamily: i,
        fontWeight: 900,
        color: "transparent",
        WebkitTextFillColor: "transparent"
      },
      children: [r, (0, nC.jsx)("span", {
        ref: n,
        style: {
          display: "inline-block",
          width: 0,
          height: 0
        }
      })]
    }), (0, nC.jsx)("canvas", {
      ref: o,
      style: {
        position: "absolute",
        left: "-".concat(s, "em"),
        top: "-".concat(s, "em"),
        width: "calc(100% + ".concat(2 * s, "em)"),
        height: "calc(100% + ".concat(2 * s, "em)"),
        pointerEvents: "none"
      }
    })]
  });
}

function hS(e) {
  let t = e.text,
    n = e.fontFamily,
    r = void 0 === n ? "Montserrat" : n,
    i = e.delaySec,
    a = void 0 === i ? 0 : i,
    s = e.entranceScale,
    l = void 0 === s ? 1 : s,
    u = e.outline,
    c = void 0 === u ? $B : u,
    d = e.startSec,
    h = void 0 === d ? 0 : d,
    f = e.timeSec,
    D = void 0 === f ? 0 : f,
    m = e.videoRef,
    F = void 0 === m ? null : m,
    g = e.isCapturing,
    x = void 0 !== g && g;
  const y = (0, o.useRef)(null),
    C = (0, o.useRef)(null),
    b = (0, o.useRef)(null),
    v = (0, o.useRef)(null),
    E = p((0, o.useState)(1), 2),
    w = E[0],
    A = E[1],
    k = Ag(t),
    B = "'".concat(r, "', Montserrat, sans-serif"),
    S = k ? .6 : .35;
  return (0, o.useEffect)(() => {
    const e = y.current;
    if (!e) return;
    const t = function (e) {
        for (let t = e && e.parentElement; t && t !== document.body; t = t.parentElement) if ("absolute" === getComputedStyle(t).position) return t.parentElement ? t.parentElement.getBoundingClientRect().width : 0;
        return 0;
      }(e),
      n = e.offsetWidth;
    if (!t || !n) return;
    const o = n / w,
      r = Math.min(1, .9 * t / o);
    Math.abs(r - w) > .01 && A(r);
  }, [t, w]), dS({
    canvasRef: v,
    textRef: C,
    probeRef: b,
    text: t,
    family: B,
    color: c,
    number: k,
    startSec: h,
    timeSec: D,
    videoRef: F,
    isCapturing: x
  }), (0, nC.jsx)("span", {
    ref: y,
    className: "anim-estateflash-outline",
    "data-bp-unit": "1",
    style: {
      display: "inline-block",
      position: "relative",
      whiteSpace: "nowrap",
      fontSize: "".concat((1.9 * w).toFixed(3), "em"),
      lineHeight: 1,
      padding: "0 0.08em",
      animationDelay: "".concat(a, "s"),
      "--entrance-scale": l
    },
    children: (0, nC.jsx)(pS, {
      textRef: C,
      probeRef: b,
      canvasRef: v,
      text: t,
      fontFamilyCss: B,
      padEm: S
    })
  });
}

const fS = e => {
  const t = String(e || "").trim().replace(/^['"]|['"]$/g, "");
  return t ? /^(sans-serif|serif|monospace|cursive|fantasy|system-ui)$/i.test(t) ? t : "'".concat(t, "'") : "";
};

const DS = e => String(e || "").split(",").map(e => e.trim().replace(/^['"]|['"]$/g, "")).filter(e => e && !/^(sans-serif|serif|monospace|cursive|fantasy|system-ui)$/i.test(e));

function mS(e) {
  for (let t = e && e.parentElement; t && t !== document.body; t = t.parentElement) if ("absolute" === getComputedStyle(t).position) return t.parentElement ? t.parentElement.getBoundingClientRect() : null;
  return null;
}

const FS = "undefined" !== typeof navigator && (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "") || /Macintosh/.test(navigator.userAgent || "") && (navigator.maxTouchPoints || 0) > 1);

function gS(e) {
  let t = e.videoRef,
    n = e.mainWord,
    r = e.subWords,
    i = void 0 === r ? [] : r,
    a = e.subTimings,
    s = void 0 === a ? [] : a,
    l = e.blockStart,
    u = void 0 === l ? 0 : l,
    c = e.blockEnd,
    d = void 0 === c ? 0 : c,
    h = e.blockId,
    f = void 0 === h ? "estate" : h,
    D = e.mainStart,
    m = void 0 === D ? null : D,
    g = e.lightHex,
    x = e.darkHex,
    y = e.subColor,
    C = e.fontFamily,
    b = void 0 === C ? "Montserrat" : C,
    v = e.subFontFamily,
    E = void 0 === v ? "Inter" : v,
    w = e.textCase,
    A = void 0 === w ? "none" : w,
    k = e.isCapturing,
    B = void 0 !== k && k,
    S = e.currentTime,
    j = void 0 === S ? 0 : S,
    M = e.overlay,
    T = void 0 !== M && M,
    I = e.mainScale,
    _ = void 0 === I ? null : I,
    z = e.subPlacement,
    L = void 0 === z ? "center" : z,
    P = e.bpMain,
    N = void 0 === P || P,
    W = e.flash,
    R = void 0 !== W && W,
    O = e.flashGlow,
    U = void 0 === O ? Eg : O;
  const H = (0, o.useRef)(null),
    G = R ? "anim-estateflash-mainword" : "anim-estate-mainword",
    V = !!R && Ag(n),
    q = (0, o.useRef)(null),
    Z = (0, o.useRef)(null),
    Y = (0, o.useRef)(null),
    Q = (0, o.useRef)(null),
    K = p((0, o.useState)(1), 2),
    X = K[0],
    $ = K[1],
    J = Number(_) > 0 ? Number(_) : T ? 1.62 : 1.32,
    ee = Number(_) > 0 ? 1.75 * Number(_) / 1.32 : 1.75,
    te = Math.max(0, (Number.isFinite(Number(m)) ? Number(m) : u) - u),
    ne = {
      animationDelay: "".concat(te, "s")
    },
    oe = p((0, o.useState)(!1), 2),
    re = oe[0],
    ie = oe[1],
    ae = p((0, o.useState)(!1), 2),
    se = ae[0],
    le = ae[1],
    ue = (0, o.useRef)(!1),
    ce = (0, o.useRef)(0),
    de = (0, o.useRef)(!1),
    pe = (0, o.useRef)(null),
    he = (0, o.useRef)(i),
    fe = (0, o.useRef)(s);
  he.current = i, fe.current = s;
  const De = "".concat(i.join("\x01"), "\x02").concat(s.map(e => "".concat(null === e || void 0 === e ? void 0 : e.start, ":").concat(null === e || void 0 === e ? void 0 : e.end)).join("\x01")),
    me = (0, o.useRef)(null),
    Fe = (0, o.useMemo)(() => ix(g), [g]),
    ge = (0, o.useMemo)(() => ix(x), [x]),
    xe = (0, o.useMemo)(() => {
      const e = ix(g) || {
          r: 125,
          g: 125,
          b: 125
        },
        t = ix(x) || {
          r: 35,
          g: 35,
          b: 35
        },
        n = (e, t) => Math.round((Number(e) + Number(t)) / 2);
      return "rgb(".concat(n(e.r, t.r), ", ").concat(n(e.g, t.g), ", ").concat(n(e.b, t.b), ")");
    }, [g, x]),
    ye = (0, o.useMemo)(() => (e, t) => {
      const n = String(e);
      return "uppercase" === A ? n.toUpperCase() : "lowercase" === A ? n.toLowerCase() : t ? n.replace(/\S+/g, e => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()) : n.toLowerCase();
    }, [A]),
    Ce = (0, o.useMemo)(() => ye(n, !0), [ye, n]),
    be = (0, o.useMemo)(() => i.map(e => ye(e, !1)).join(" "), [ye, i]),
    ve = (0, o.useMemo)(() => Xy(Ce) && cg(b, Ce) || "".concat(b, ", Montserrat, sans-serif"), [b, Ce]),
    Ee = p((0, o.useState)(0), 2),
    we = Ee[0],
    Ae = Ee[1];
  (0, o.useEffect)(() => {
    const e = "undefined" !== typeof document ? document.fonts : null;
    if (!e) return;
    let t = !0;
    const n = () => {
      t && Ae(e => e + 1);
    };
    return e.ready && e.ready.then(n).catch(() => {}), e.addEventListener && e.addEventListener("loadingdone", n), () => {
      t = !1, e.removeEventListener && e.removeEventListener("loadingdone", n);
    };
  }, []);
  const ke = (0, o.useMemo)(() => {
      const e = String(Ce).length * J * (Xy(Ce) ? .95 : .62) + .5;
      try {
        const t = document.createElement("canvas").getContext("2d");
        t.font = "900 100px ".concat(ve);
        const n = t.measureText(Ce).width;
        return Number.isFinite(n) && n > 0 ? n / 100 * J + .5 : e;
      } catch (t) {
        return e;
      }
    }, [Ce, ve, J, we]),
    Be = (0, o.useMemo)(() => Xy(be) && cg(E, be) || "".concat(E, ", Inter, sans-serif"), [E, be]);
  (0, o.useEffect)(() => {
    if ("undefined" === typeof document || !document.fonts || !document.fonts.load) return;
    const e = [];
    Ce && DS(ve).forEach(t => e.push(["900 40px ".concat(fS(t)), Ce])), be && DS(Be).forEach(t => e.push(["".concat(T ? 800 : 400, " 40px ").concat(fS(t)), be])), e.forEach(e => {
      let t = p(e, 2),
        n = t[0],
        o = t[1];
      try {
        document.fonts.load(n, o).catch(() => {});
      } catch (r) {}
    });
  }, [ve, Be, Ce, be, T]);
  (0, o.useEffect)(() => {
    let e = 0,
      o = !1;
    const r = function (e, t) {
        let o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        const r = e.getBoundingClientRect();
        let a = Math.min(3, 1.6 * (window.devicePixelRatio || 1)) * (B ? 1 : o);
        if (!B) {
          const e = Math.max(1, r.width * r.height);
          a = Math.min(a, Math.max(1, Math.sqrt(i / e)));
        }
        const s = Math.max(2, Math.round(r.width * a)),
          l = Math.max(2, Math.round(r.height * a)),
          u = e.getContext("2d"),
          c = function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            const o = e.videoWidth || 0,
              r = e.videoHeight || 0,
              i = e.getBoundingClientRect(),
              a = n && n.width > 1.1 * i.width ? n : i;
            if (!o || !r || !a.width || !a.height) return null;
            const s = Math.min(a.width / o, a.height / r),
              l = o * s,
              u = r * s,
              c = a.left + (a.width - l) / 2,
              d = a.top + (a.height - u) / 2;
            return {
              sx: (t.left - c) / s,
              sy: (t.top - d) / s,
              sw: t.width / s,
              sh: t.height / s
            };
          }(t, r, mS(e));
        if (!c) return !1;
        e.width !== s && (e.width = s), e.height !== l && (e.height = l), u.clearRect(0, 0, s, l), u.textAlign = "left", u.textBaseline = "alphabetic";
        const d = r.width > 0 ? s / r.width : a,
          p = r.height > 0 ? r.height / ee : parseFloat(getComputedStyle(e).fontSize) || 40,
          h = ye(n, !0);
        let f = Math.round(p * J * d);
        u.font = "900 ".concat(f, "px ").concat(ve);
        const D = () => {
          const e = u.measureText(h),
            t = e.width || 0,
            n = Number.isFinite(e.actualBoundingBoxLeft) ? e.actualBoundingBoxLeft : 0,
            o = Number.isFinite(e.actualBoundingBoxRight) ? e.actualBoundingBoxRight : t,
            r = n + o;
          return {
            adv: t,
            L: n,
            R: o,
            cssW: (r > .5 * t && r < 1.6 * t ? Math.max(t, r) : t) / d
          };
        };
        let m = D(),
          F = m.cssW;
        const g = t.getBoundingClientRect();
        let x = 0,
          y = null;
        for (let n = e.parentElement, i = 0; n && i < 6; n = n.parentElement, i += 1) {
          const e = getComputedStyle(n);
          if (x += (parseFloat(e.paddingLeft) || 0) + (parseFloat(e.paddingRight) || 0) + (parseFloat(e.borderLeftWidth) || 0) + (parseFloat(e.borderRightWidth) || 0), "absolute" === e.position) {
            y = n;
            break;
          }
        }
        if (!y) for (let n = e.parentElement; n && n !== document.body; n = n.parentElement) if ("absolute" === getComputedStyle(n).position) {
          y = n;
          break;
        }
        const C = y && y.parentElement ? y.parentElement.getBoundingClientRect().width : 0,
          b = Math.max(g.width || 0, C || 0) || r.width || 0,
          v = Math.max(8, .9 * b - x - .5 * p);
        v > 0 && F > v && (f = Math.max(2, Math.round(f * (v / F))), u.font = "900 ".concat(f, "px ").concat(ve), m = D(), F = m.cssW);
        {
          const e = Math.round(.72 * l),
            t = u.measureText(h),
            n = t.actualBoundingBoxAscent,
            o = t.actualBoundingBoxDescent;
          if (Number.isFinite(n) && n > 0) {
            const t = Math.min(e / n, Number.isFinite(o) && o > 0 ? (l - e) / o : 1 / 0);
            Number.isFinite(t) && t < 1 && (f = Math.max(2, Math.floor(f * t * .97)), u.font = "900 ".concat(f, "px ").concat(ve), m = D(), F = m.cssW);
          }
        }
        const E = F / p + .5,
          w = r.width || F;
        F > 0 && w > 0 && F > w && (f = Math.max(2, Math.floor(f * (.98 * w) / F)), u.font = "900 ".concat(f, "px ").concat(ve), m = D(), F = m.cssW);
        const A = T ? .035 * f : 0,
          k = g.width || r.width || 1,
          S = g.height || r.height || 1,
          j = s / 2,
          M = (r.left + r.width / 2 - g.left) / k,
          I = (r.top + .72 * r.height - g.top) / S,
          _ = f / d / S;
        e.setAttribute("data-estate-geom", "".concat(M.toFixed(5), ",").concat(I.toFixed(5), ",").concat(_.toFixed(5))), e.setAttribute("data-estate-fontpx", (f / d).toFixed(2)), e.setAttribute("data-estate-fontfam", ve);
        {
          const t = getComputedStyle(e).animationDuration || "",
            n = t.endsWith("ms") ? parseFloat(t) / 1e3 : parseFloat(t);
          Number.isFinite(n) && n > 0 && e.setAttribute("data-estate-entry-sec", n.toFixed(4));
        }
        e.setAttribute("data-estate-bolden", (A / f || 0).toFixed(4));
        const z = parseFloat(e.dataset.estateWidthEm),
          L = Math.ceil(4 * E) / 4;
        (!Number.isFinite(z) || L > z || z - L >= .5) && (e.dataset.estateWidthEm = L.toFixed(4), e.style.width = "".concat(L.toFixed(2), "em"));
        const P = me.current;
        if (P) {
          const e = .58 * p;
          u.font = "".concat(T ? 800 : 400, " ").concat(e, "px ").concat(Be);
          const t = u.measureText("Hxg"),
            n = t.fontBoundingBoxAscent,
            o = t.fontBoundingBoxDescent;
          if (Number.isFinite(n) && Number.isFinite(o)) {
            const t = (Xy(be) ? .5 : 0) * p + (e - (n + o)) / 2 + n,
              r = P.getBoundingClientRect().height || .9 * p;
            r > 0 && P.setAttribute("data-estate-subbase", (t / r).toFixed(4));
          }
        }
        u.font = "900 ".concat(f, "px ").concat(ve), Ax(u, {
          text: h,
          cx: j,
          baselineY: Math.round(.72 * l),
          font: "900 ".concat(f, "px ").concat(ve),
          light: Fe,
          dark: ge,
          width: s,
          height: l,
          bolden: A,
          drawBackground: e => e.drawImage(t, c.sx, c.sy, c.sw, c.sh, 0, 0, s, l)
        });
      },
      i = 14e5,
      a = () => "undefined" !== typeof performance && performance.now ? performance.now() : Date.now();
    let s = 0,
      l = "",
      c = "",
      p = -1e9,
      h = !1,
      f = NaN;
    let D = !1,
      m = -1e9;
    let F = -1e9;
    const g = () => {
      if (o) return;
      const n = H.current,
        i = t && t.current,
        x = a(),
        y = !B && !!n && ((e, t) => {
          if (!D && t - m < 250) return !1;
          m = t;
          let n = !1;
          try {
            n = "hidden" === getComputedStyle(e).visibility;
          } catch (o) {
            n = !1;
          }
          return D && !n && (l = ""), D = n, n;
        })(n, x);
      y && ((e, t) => {
        if (!(t - F < 120)) {
          F = t;
          try {
            const t = e.getAttribute("data-estate-slot"),
              n = e.getAttribute("data-estate-text"),
              o = document.querySelectorAll("canvas[data-estate-mainword]");
            for (const r of o) {
              if (r === e || r.getAttribute("data-estate-slot") !== t || r.getAttribute("data-estate-text") !== n) continue;
              const o = r.dataset.estateWidthEm;
              if (o && r.style.width) {
                e.style.width !== r.style.width && (e.style.width = r.style.width, e.dataset.estateWidthEm = o);
                break;
              }
            }
          } catch (n) {}
        }
      })(n, x);
      const C = !B && x < s,
        b = n && i && !B && !C && !y,
        v = b ? ((e, t) => {
          const n = e.getBoundingClientRect(),
            o = t.getBoundingClientRect();
          return "".concat(n.width.toFixed(1), ",").concat(n.height.toFixed(1), ",").concat(n.left.toFixed(1), ",").concat(n.top.toFixed(1)) + "|".concat(o.width.toFixed(1), ",").concat(o.height.toFixed(1), ",").concat(o.left.toFixed(1), ",").concat(o.top.toFixed(1));
        })(n, i) : "",
        E = b ? ((e, t, n) => {
          const o = "undefined" !== typeof document && document.fonts ? document.fonts.status : "";
          return "".concat((t.currentTime || 0).toFixed(3), "|").concat(n, "|").concat(o);
        })(0, i, v) : "",
        w = "" !== v && "" !== c && v !== c,
        A = !B && w ? .6 : 1,
        k = !B && h && !w && !y && !C,
        S = "" !== E && v === c && E.slice(E.indexOf("|")) === l.slice(l.indexOf("|")),
        j = !B && (y || C || FS && !B && S && !k && x - p < 66 || "" !== E && E === l && !k);
      if (i && i.readyState >= 2 ? (ce.current = 0, ue.current && (ue.current = !1, le(!1))) : (ce.current || (ce.current = x), !B && x - ce.current > 400 && !ue.current && (ue.current = !0, le(!0))), n && i && i.readyState >= 2 && !j) {
        l = E, "" !== v && (c = v);
        let e = !1;
        try {
          e = !1 !== r(n, i, A);
        } catch (M) {
          e = !1;
        }
        if (e ? p = x : l = "", h = !B && A < 1, !B) {
          const e = a();
          s = e + Math.min(120, 3 * (e - x));
        }
        if (!de.current && n.width > 0 && n.height > 0) {
          de.current = !0;
          try {
            n.getContext("2d").getImageData(0, 0, 1, 1);
          } catch (T) {
            T && "SecurityError" === T.name && (console.warn("[estate] video is cross-origin \u2014 the canvas is tainted, so the blend cannot be captured. The preview is unaffected; cloud downloads bake the main word as a flat colour instead."), ie(!0));
          }
        }
      }
      if (!B && i) {
        const e = Number(i.currentTime) || 0;
        e !== f && (f = e, (e => {
          const t = pe.current,
            n = he.current || [];
          if (!t || !n.length) return;
          const o = rx(e && Number.isFinite(e.currentTime) ? e.currentTime : u, fe.current || [], u, d),
            r = o && n[o.idx] ? {
              word: ye(n[o.idx], !1),
              xEm: o.xEm,
              op: o.op
            } : null;
          if (!r) return t.style.opacity = "0", void (t.textContent = "");
          t.textContent = r.word, t.style.transform = "translate(-50%, 0) translateX(".concat(r.xEm.toFixed(3), "em)"), t.style.opacity = r.op.toFixed(3);
        })(i));
      }
      e = requestAnimationFrame(g);
    };
    e = requestAnimationFrame(g);
    const x = () => {
      if (o) return;
      const e = H.current,
        n = t && t.current;
      if (e && n && !(n.readyState < 2)) try {
        r(e, n, 1);
      } catch (i) {}
    };
    let y = null;
    return B && "undefined" !== typeof window && (y = window.__estateCapturePaint || (window.__estateCapturePaint = new Set()), y.add(x)), () => {
      o = !0, cancelAnimationFrame(e), y && y.delete(x);
    };
  }, [n, De, u, d, g, x, b, E, ve, Be, be, A, Fe, ge, t, ye, B, T, J, ee]);
  const Se = se ? g : xe;
  if ((0, o.useEffect)(() => {
    if (!V) return;
    let e = 0,
      n = !1;
    const o = () => {
      if (n) return;
      const r = q.current,
        i = Z.current,
        a = Y.current,
        s = t && t.current;
      if (r && i && a) {
        const e = r.getBoundingClientRect(),
          t = r.offsetWidth || 0,
          n = mS(r),
          o = n && n.width || s && s.getBoundingClientRect().width || 0;
        if (t > 0 && o > 0) {
          const e = t / X,
            n = Math.min(1, .9 * o / e);
          Math.abs(n - X) > .01 && $(n);
        }
        const i = s ? s.getBoundingClientRect() : null;
        if (i && i.width && i.height) {
          const t = a.getBoundingClientRect(),
            n = e.height / ee,
            o = (e.left + e.width / 2 - i.left) / i.width,
            s = (t.bottom - i.top) / i.height,
            l = n * J * X / i.height;
          r.setAttribute("data-estate-geom", "".concat(o.toFixed(5), ",").concat(s.toFixed(5), ",").concat(l.toFixed(5)));
        }
        const l = getComputedStyle(r).animationDuration || "",
          u = l.endsWith("ms") ? parseFloat(l) / 1e3 : parseFloat(l);
        Number.isFinite(u) && u > 0 && r.setAttribute("data-estate-entry-sec", u.toFixed(4));
      }
      e = requestAnimationFrame(o);
    };
    return e = requestAnimationFrame(o), () => {
      n = !0, cancelAnimationFrame(e);
    };
  }, [V, X, t, ee, J]), dS({
    canvasRef: Q,
    textRef: Z,
    probeRef: Y,
    text: V ? ye(n, !0) : "",
    family: ve,
    color: U,
    number: !0,
    startSec: u + te,
    timeSec: j,
    videoRef: t,
    isCapturing: B
  }), V) {
    const e = ye(n, !0);
    return (0, nC.jsx)("span", {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1,
        pointerEvents: "none"
      },
      children: (0, nC.jsx)("span", {
        ref: q,
        className: G,
        "data-estate-fx": "flashnum",
        "data-estate-glow": U,
        "data-estate-mainword": "1",
        "data-bp-main": N ? "1" : void 0,
        "data-bp-unit": "1",
        "data-estate-text": e,
        "data-estate-slot": f,
        "data-estate-light": g,
        "data-estate-dark": x,
        "data-estate-fontfam": ve,
        "data-estate-window": "".concat((u + te).toFixed(3), ",").concat(Number(d).toFixed(3)),
        style: F({
          display: "block",
          position: "relative",
          height: "".concat(ee, "em"),
          width: "".concat((ke * X).toFixed(3), "em"),
          fontSize: "1em",
          lineHeight: "".concat(ee, "em"),
          whiteSpace: "nowrap",
          textAlign: "center",
          "--ef-glow": U
        }, ne),
        children: (0, nC.jsx)("span", {
          style: {
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            fontSize: "".concat(J * X, "em"),
            lineHeight: "".concat((ee / (J * X)).toFixed(4), "em")
          },
          children: (0, nC.jsx)(pS, {
            textRef: Z,
            probeRef: Y,
            canvasRef: Q,
            text: e,
            fontFamilyCss: ve,
            padEm: .6
          })
        })
      }, f)
    });
  }
  return (0, nC.jsxs)("span", {
    style: F({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1,
      pointerEvents: "none"
    }, T ? {
      position: "relative"
    } : null),
    children: [re && B || se ? (0, nC.jsx)("span", {
      className: G,
      "data-estate-fx": R ? "flash" : void 0,
      "data-estate-mainword": "1",
      "data-estate-flat": "1",
      "data-bp-main": N ? "1" : void 0,
      "data-bp-unit": "1",
      "data-estate-text": ye(n, !0),
      "data-estate-slot": f,
      "data-estate-light": g,
      "data-estate-dark": x,
      "data-estate-window": "".concat((u + te).toFixed(3), ",").concat(Number(d).toFixed(3)),
      style: F(F({
        display: "block",
        position: "relative",
        height: "".concat(ee, "em"),
        width: "".concat(ke.toFixed(3), "em"),
        fontSize: "1em",
        lineHeight: "".concat(ee, "em"),
        fontFamily: ve,
        fontWeight: 900,
        whiteSpace: "nowrap",
        textAlign: "center",
        color: Se,
        WebkitTextFillColor: Se
      }, ne), B ? {
        filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
      } : {
        textShadow: "0 3px 10px rgba(0,0,0,0.55)"
      }),
      children: (0, nC.jsx)("span", {
        style: {
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          fontSize: "".concat(J, "em"),
          lineHeight: "".concat((ee / J).toFixed(4), "em")
        },
        children: ye(n, !0)
      })
    }, f) : (0, nC.jsx)("canvas", {
      ref: H,
      className: G,
      "data-estate-fx": R ? "flash" : void 0,
      "data-estate-mainword": "1",
      "data-bp-main": N ? "1" : void 0,
      "data-bp-unit": "1",
      "data-estate-text": ye(n, !0),
      "data-estate-slot": f,
      "data-estate-light": g,
      "data-estate-dark": x,
      "data-estate-window": "".concat((u + te).toFixed(3), ",").concat(Number(d).toFixed(3)),
      style: F({
        display: "block",
        width: "".concat((Math.ceil(4 * ke) / 4).toFixed(2), "em"),
        height: "".concat(ee, "em"),
        fontSize: "1em"
      }, ne)
    }, f), i.length > 0 && (() => {
      const e = Xy(be) ? .5 : 0,
        t = F({
          position: "absolute",
          left: "50%",
          top: "".concat((e / .58).toFixed(3), "em"),
          whiteSpace: "nowrap",
          willChange: "transform, opacity",
          fontFamily: Be,
          fontWeight: T ? 800 : 400,
          fontSize: "0.58em",
          letterSpacing: "0.01em",
          color: y,
          WebkitTextFillColor: y
        }, B ? {
          filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.75))"
        } : {
          textShadow: "0 3px 10px rgba(0,0,0,0.75)"
        }),
        n = B ? (e => {
          const t = rx(e, s, u, d);
          return t && i[t.idx] ? {
            word: ye(i[t.idx], !1),
            xEm: t.xEm,
            op: t.op
          } : null;
        })(j) : null;
      return (0, nC.jsx)("span", {
        "data-bp-unit": "1",
        "data-estate-sub": "1",
        "data-estate-subcolor": y,
        "data-estate-subfont": Be,
        "data-estate-subweight": T ? "800" : "400",
        "data-estate-subwords": JSON.stringify(i.map(e => ye(e, !1))),
        "data-estate-subtimes": JSON.stringify(s.map(e => [Number(null === e || void 0 === e ? void 0 : e.start) || 0, Number(null === e || void 0 === e ? void 0 : e.end) || 0])),
        ref: me,
        style: T ? F(F({
          display: "block",
          position: "absolute"
        }, "bottomRight" === L ? {
          left: "56%",
          width: "56%",
          top: "".concat((1.38 - e).toFixed(2), "em")
        } : {
          left: 0,
          width: "100%",
          top: "".concat((.5 - e).toFixed(2), "em")
        }), {}, {
          height: "".concat((.9 + e).toFixed(2), "em"),
          overflow: "hidden",
          zIndex: 2
        }) : {
          display: "block",
          position: "relative",
          width: "100%",
          height: "".concat((.9 + e).toFixed(2), "em"),
          overflow: "hidden",
          marginTop: "".concat((-.26 - e).toFixed(2), "em")
        },
        children: B ? n ? (0, nC.jsx)("span", {
          style: F(F({}, t), {}, {
            transform: "translate(-50%, 0) translateX(".concat(n.xEm.toFixed(3), "em)"),
            opacity: n.op
          }),
          children: n.word
        }) : null : (0, nC.jsx)("span", {
          ref: pe,
          style: F(F({}, t), {}, {
            opacity: 0
          })
        })
      });
    })()]
  });
}

const xS = "#FFED00";

const yS = "#FFFFFF";

const CS = 1 / 8;

const bS = (e, t) => "".concat((e / 128 / t).toFixed(4), "em");

const vS = {
  rem: 8,
  weight: 700,
  font: "Oswald",
  italic: !1,
  cap: "upper",
  ls: 2,
  lh: .9,
  budget: 12,
  outline: 2,
  outlineColor: "#000000",
  shadow: [4, 4, 10, .8]
};

const ES = {
  rem: 4.5,
  weight: 700,
  font: "Merriweather",
  italic: !0,
  cap: "lower",
  ls: 0,
  lh: .9,
  budget: 18,
  outline: 1,
  outlineColor: "#222222",
  shadow: [3, 3, 8, .6]
};

const wS = 15 / 128;

const AS = -5 / 128;

const kS = ["punch-in-left", "punch-in-right", "punch-in-up"];

const BS = {
  "punch-in-left": "punch-out-left",
  "punch-in-right": "punch-out-right",
  "punch-in-up": "punch-out-down"
};

const SS = (e, t) => Math.max(t + .5 + .25, (Number(e) || 0) - .4);

const jS = e => {
  return t = (e => {
    let t = 2166136261;
    for (let n = 0; n < e.length; n += 1) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
    return t >>> 0;
  })(String(e)), () => {
    let e = t += 1831565813;
    return e = Math.imul(e ^ e >>> 15, 1 | e), e ^= e + Math.imul(e ^ e >>> 7, 61 | e), ((e ^ e >>> 14) >>> 0) / 4294967296;
  };
  var t;
};

const LS = e => e.map(e => String(e && "object" === typeof e && null != e.word ? e.word : null == e ? "" : e)).join("\x01");

const NS = function (e, t, n) {
  let o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
  const r = jS("punchc#".concat(e, "#").concat(o)),
    i = t > 0 ? Math.floor(r() * t) : 0,
    a = [],
    s = [];
  for (let l = 0; l < 3; l += 1) {
    a.push(kS[Math.floor(r() * kS.length)]);
    const e = l !== i && (n[l] || 0) > 1,
      t = r(),
      o = Math.floor(r() * Math.max(1, n[l] || 1));
    s.push(e && t > .5 ? o : -1);
  }
  return {
    loud: i,
    anims: a,
    highlights: s
  };
};

const WS = [[-1, -1], [1, -1], [-1, 1], [1, 1]];

function RS(e) {
  let t = e.text,
    n = e.color,
    o = e.line,
    r = e.emSize,
    i = e.renderContent,
    a = e.previewShadow;
  const s = t && t.length ? t : " ",
    l = i ? () => i(s) : () => s,
    u = {
      position: "absolute",
      left: 0,
      top: 0,
      whiteSpace: "nowrap"
    };
  return (0, nC.jsxs)("span", {
    style: {
      position: "relative",
      display: "inline-block",
      whiteSpace: "nowrap"
    },
    children: [(0, nC.jsx)("span", {
      "aria-hidden": "true",
      style: {
        visibility: "hidden",
        display: "inline-block",
        whiteSpace: "nowrap"
      },
      children: s
    }), WS.map((e, t) => {
      let n = p(e, 2),
        i = n[0],
        s = n[1];
      return (0, nC.jsx)("span", {
        "aria-hidden": "true",
        style: F(F({}, u), {}, {
          left: bS(i * o.outline, r),
          top: bS(s * o.outline, r),
          color: o.outlineColor,
          WebkitTextFillColor: o.outlineColor,
          pointerEvents: "none"
        }, a ? {
          textShadow: "none"
        } : null),
        children: l()
      }, t);
    }), (0, nC.jsx)("span", {
      style: F(F({}, u), {}, {
        color: n,
        WebkitTextFillColor: n
      }, a ? {
        textShadow: a
      } : null),
      children: l()
    })]
  });
}

const OS = (e, t) => {
  const n = p(e.shadow, 4),
    o = n[0],
    r = n[1],
    i = n[2],
    a = n[3];
  return "drop-shadow(".concat(bS(o, t), " ").concat(bS(r, t), " ").concat(bS(i, t), " rgba(0,0,0,").concat(a, "))");
};

const US = (e, t) => {
  const n = p(e.shadow, 4),
    o = n[0],
    r = n[1],
    i = n[2],
    a = n[3];
  return "".concat(bS(o, t), " ").concat(bS(r, t), " ").concat(bS(i, t), " rgba(0,0,0,").concat(a, ")");
};

const HS = (e, t) => {
  const n = Math.max(1, e);
  return n <= t.budget ? 1 : Math.max(.5, t.budget / n);
};

const GS = (e, t) => "upper" === t.cap ? String(e).toUpperCase() : String(e).toLowerCase();

const VS = "#E60000";

const qS = "#FFFFFF";

const ZS = 1 / 9;

const YS = 144;

const QS = (e, t) => "".concat((e / YS / t).toFixed(4), "em");

const KS = [{
  rem: 9,
  weight: 700,
  font: "Oswald",
  cap: "upper",
  paint: "accent",
  ls: 2,
  lh: 1,
  budget: 14,
  maxWords: 3,
  glow: [[25, .9], [50, .5]],
  bevel: !0
}, {
  rem: 5.5,
  weight: 700,
  font: "Montserrat",
  cap: "upper",
  paint: "text",
  ls: 0,
  lh: 1,
  budget: 12,
  maxWords: 2,
  glow: [[25, .8], [40, .4]],
  bevel: !1
}];

const $S = [{
  rem: 9,
  weight: 800,
  font: "Inter",
  cap: "asis",
  paint: "accent",
  ls: -6,
  lh: 1,
  budget: 11,
  maxWords: 2,
  glow: [[10, .55, 3], [28, .35, 0]],
  glowColor: "#000000",
  bevel: !1
}, {
  rem: 4.3,
  weight: 700,
  font: "Inter",
  cap: "asis",
  paint: "text",
  ls: -2,
  lh: 1,
  budget: 16,
  maxWords: 3,
  glow: [[6, .6, 2], [18, .3, 0]],
  glowColor: "#000000",
  bevel: !1
}];

const JS = "#FFFFFF";

const ej = e => !(!e || "clean" !== e.impactVariant);

const tj = e => ej(e) ? $S : KS;

const nj = e => ej(e) ? {
  word: .09722222222222222,
  line: -.09722222222222222,
  align: "flex-end",
  pop: "clean-rise"
} : {
  word: .1736111111111111,
  line: -.034722222222222224,
  align: "center",
  pop: "impact-pop"
};

const oj = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const rj = $S[1].rem / $S[0].rem;

const ij = ["hero", "lead", "stack", "sandwich"];

const aj = e => ({
  idx: e,
  big: !1
});

const sj = e => ({
  idx: e,
  big: !0
});

const lj = (e, t) => {
  const n = [];
  for (let o = e; o < t; o++) n.push(o);
  return n;
};

const uj = (e, t) => {
  const n = /_(\d+)$/.exec(String(e || "")),
    o = n ? Number(n[1]) : Math.floor(4 * (e => {
      let t = 2166136261;
      for (let o = 0; o < e.length; o++) t ^= e.charCodeAt(o), t = Math.imul(t, 16777619);
      let n = t >>> 0;
      return () => {
        n = n + 1831565813 | 0;
        let e = Math.imul(n ^ n >>> 15, 1 | n);
        return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
      };
    })("clean#".concat(e))()),
    r = ij[(o % 4 + 4) % 4];
  return ("stack" === r || "sandwich" === r) && t < 3 ? 2 === t ? "lead" : "hero" : "lead" === r && t < 2 ? "hero" : r;
};

const cj = (e, t) => e.reduce((e, n) => e + (oj(t[n.idx]) + .5) * (n.big ? 1 : rj), 0);

const dj = (e, t) => e.reduce((e, n) => e + oj(t[n.idx]) + 1, -1);

const pj = (e, t, n) => {
  let o = e.filter(e => e.items.length);
  const r = o[o.length - 1],
    i = o[o.length - 2];
  r && i && 1 === r.items.length && !r.items[0].big && oj(t[r.items[0].idx]) <= 4 && i.items.some(e => e.big) && (i.items = [...i.items, r.items[0]], o = o.slice(0, -1)), o.forEach((e, r) => {
    if (!e.items.every(e => e.big)) return;
    const i = o[r - 1] && o[r - 1].items.every(e => !e.big) ? o[r - 1] : null,
      a = o[r + 1] && o[r + 1].items.every(e => !e.big) ? o[r + 1] : null,
      s = i || a;
    if (!s) return;
    if (n) for (; s.items.length > 1 && cj(s.items, t) > 1.2 * cj(e.items, t);) {
      const n = s === i ? s.items[s.items.length - 1] : s.items[0];
      if (dj(e.items, t) + 1 + oj(t[n.idx]) > 15) break;
      s === i ? (s.items = s.items.slice(0, -1), e.items = [sj(n.idx), ...e.items]) : (s.items = s.items.slice(1), e.items = [...e.items, sj(n.idx)]);
    }
    const l = cj(s.items, t),
      u = cj(e.items, t);
    "flex-start" === e.align && l > 1.25 * u && (e.indent = Math.min(1.2, .55 * (l - u) / 2));
  });
  const a = o[o.length - 1],
    s = o.find(e => e.items.some(e => e.big));
  return a && a !== s && "flex-end" === a.align && a.items.every(e => !e.big) && s && cj(a.items, t) < .5 * cj(s.items, t) && (a.align = "flex-start"), o;
};

const hj = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
  const o = e.length;
  if (!o) return [];
  const r = uj(t, o),
    i = new Set((Array.isArray(n) ? n : Number.isInteger(n) ? [n] : []).filter(e => Number.isInteger(e) && e >= 0 && e < o));
  if (i.size) {
    const t = [];
    for (let e = 0; e < o; e++) {
      const n = i.has(e);
      t.length && t[t.length - 1].big === n ? t[t.length - 1].idxs.push(e) : t.push({
        big: n,
        idxs: [e]
      });
    }
    const n = [];
    return t.forEach((o, i) => {
      if (o.big) return void n.push({
        align: "lead" === r ? "flex-start" : "center",
        items: o.idxs.map(sj)
      });
      let a = o.idxs;
      const s = n[n.length - 1];
      if ("stack" === r && i > 0 && s && (s.items.push(aj(a[0])), a = a.slice(1)), s && 1 === a.length && i < t.length - 1 && oj(e[a[0]]) <= 4 && (s.items.push(aj(a[0])), a = []), !a.length) return;
      const l = 0 === i,
        u = i === t.length - 1,
        c = "lead" === r || l ? "flex-start" : u ? "flex-end" : "center";
      n.push({
        align: c,
        items: a.map(aj)
      });
    }), pj(n, e, !1);
  }
  let a;
  if ("lead" === r) a = [{
    align: "flex-start",
    items: lj(0, o - 1).map(aj)
  }, {
    align: "flex-start",
    items: [sj(o - 1)]
  }];else if ("stack" === r) a = [], o > 3 && a.push({
    align: "flex-start",
    items: lj(0, o - 3).map(aj)
  }), a.push({
    align: "center",
    items: [sj(o - 3), aj(o - 2)]
  }), a.push({
    align: "center",
    items: [sj(o - 1)]
  });else if ("sandwich" === r) {
    let t = 1;
    for (let n = 1; n < o - 1; n++) oj(e[n]) >= oj(e[t]) && (t = n);
    a = [{
      align: "flex-start",
      items: lj(0, t).map(aj)
    }, {
      align: "center",
      items: [sj(t)]
    }, {
      align: "flex-end",
      items: lj(t + 1, o).map(aj)
    }];
  } else {
    const t = o >= 2 && oj(e[0]) + oj(e[1]) <= 10,
      n = 1 === o ? 1 : t ? 2 : 1;
    a = [{
      align: "center",
      items: lj(0, n).map(sj)
    }], o > n && a.push({
      align: "flex-end",
      items: lj(n, o).map(aj)
    });
  }
  return pj(a, e, !0);
};

const fj = (e, t) => {
  const n = e.items.reduce((e, n) => e + (Math.max(1, String(t[n.idx] || "").length) + .6) * (n.big ? 1 : rj), 0),
    o = $S[0].budget + 1;
  return n <= o ? 1 : Math.max(.5, o / n);
};

const Dj = e => {
  const t = /^#?([0-9a-f]{6})$/i.exec(String(e || "").trim());
  if (!t) return null;
  const n = parseInt(t[1], 16);
  return [n >> 16 & 255, n >> 8 & 255, 255 & n];
};

const mj = e => {
  let t = p(e, 3),
    n = t[0],
    o = t[1],
    r = t[2];
  return "#".concat((1 << 24 | Math.round(n) << 16 | Math.round(o) << 8 | Math.round(r)).toString(16).slice(1));
};

const Fj = e => {
  const t = Dj(e) || [230, 0, 0];
  return [[4, 4, mj(t.map(e => .44 * e))], [-2, -2, mj(t.map(e => e + .667 * (255 - e)))]];
};

function gj(e) {
  let t = e.text,
    n = e.color,
    o = e.emSize,
    r = e.renderContent,
    i = e.glowFilter;
  const a = t && t.length ? t : " ",
    s = r ? () => r(a) : () => a,
    l = {
      gridArea: "1 / 1",
      whiteSpace: "nowrap",
      pointerEvents: "none"
    },
    u = i && "none" !== i;
  return (0, nC.jsxs)("span", {
    style: {
      display: "inline-grid",
      whiteSpace: "nowrap"
    },
    children: [(0, nC.jsx)("span", {
      "aria-hidden": "true",
      style: F(F({}, l), {}, u ? {
        color: n,
        WebkitTextFillColor: n,
        filter: i
      } : {
        visibility: "hidden"
      }),
      children: u ? s() : a
    }), Fj(n).map((e, t) => {
      let n = p(e, 3),
        r = n[0],
        i = n[1],
        a = n[2];
      return (0, nC.jsx)("span", {
        "aria-hidden": "true",
        style: F(F({}, l), {}, {
          position: "relative",
          left: QS(r, o),
          top: QS(i, o),
          color: a,
          WebkitTextFillColor: a
        }),
        children: s()
      }, t);
    }), (0, nC.jsx)("span", {
      style: {
        gridArea: "1 / 1",
        whiteSpace: "nowrap",
        position: "relative",
        color: n,
        WebkitTextFillColor: n
      },
      children: s()
    })]
  });
}

const xj = (e, t, n) => e.glow.map(o => {
  let r = p(o, 3),
    i = r[0],
    a = r[1],
    s = r[2],
    l = void 0 === s ? 0 : s;
  return "drop-shadow(0 ".concat(l ? QS(l, n) : 0, " ").concat(QS(i, n), " ").concat(((e, t) => {
    const n = Dj(e);
    return n ? "rgba(".concat(n[0], ", ").concat(n[1], ", ").concat(n[2], ", ").concat(t, ")") : "rgba(255, 255, 255, ".concat(t, ")");
  })(e.glowColor || t, a), ")");
}).join(" ");

const yj = (e, t) => {
  const n = Math.max(1, e);
  return n <= t.budget ? 1 : Math.max(.5, t.budget / n);
};

const Cj = (e, t) => "upper" === t.cap ? String(e).toUpperCase() : "asis" === t.cap ? String(e) : String(e).toLowerCase();

const Ej = "#D11100";

const wj = "#FFFFFF";

const Aj = 1 / 6.5;

const kj = 104;

const Bj = (e, t) => "".concat((e / kj / t).toFixed(4), "em");

const Sj = [{
  rem: 6.5,
  weight: 700,
  font: "Montserrat",
  italic: !1,
  ls: -2,
  lh: .9,
  budget: 13,
  slot: 0
}, {
  rem: 7.5,
  weight: 700,
  font: "Playfair Display",
  italic: !0,
  ls: 0,
  lh: .9,
  budget: 12,
  slot: 1
}];

const jj = .14423076923076922;

const Mj = .14423076923076922;

const Tj = e => {
  const t = dg(e).length > 0;
  return {
    indic: t,
    lineGapEm: t ? 0 : -.09615384615384616
  };
};

const Ij = 1.0576923076923077;

const _j = .4;

const zj = .4;

const Lj = (e, t) => {
  const n = Math.max(0, Number(t) || 0),
    o = n + .18000000000000002 + .06,
    r = Number(e);
  if (!Number.isFinite(r) || r <= 0) return {
    riseSec: _j,
    boxDelay: o,
    boxDur: zj
  };
  const i = Math.max(0, r - .06);
  let a = Math.min(o, i - zj),
    s = zj;
  return a < n && (a = Math.max(0, Math.min(n, i - .22)), s = Math.max(.22, i - a)), {
    riseSec: _j,
    boxDelay: Math.max(0, a),
    boxDur: s
  };
};

const Nj = e => {
  return t = (e => {
    let t = 2166136261;
    for (let n = 0; n < e.length; n += 1) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
    return t >>> 0;
  })(String(e)), () => {
    let e = t += 1831565813;
    return e = Math.imul(e ^ e >>> 15, 1 | e), e ^= e + Math.imul(e ^ e >>> 7, 61 | e), ((e ^ e >>> 14) >>> 0) / 4294967296;
  };
  var t;
};

const Hj = ["full_red", "end_red", "offset_red"];

const Gj = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
  const o = Nj("redwipec#".concat(e, "#").concat(n));
  let r = Hj[Math.floor(o() * Hj.length)];
  "end_red" === r && t < 2 && (r = "full_red");
  return {
    variant: r,
    plain: "end_red" === r ? Math.max(1, Math.floor(t / 2)) : 0,
    offset: "offset_red" === r
  };
};

const Vj = (e, t) => {
  const n = (e[0] || []).length,
    o = [];
  for (let r = t.plain; r < (e[1] || []).length; r += 1) o.push(n + r);
  return o;
};

const qj = e => {
  const t = [];
  return e.forEach((e, n) => {
    const o = t[t.length - 1];
    o && o.marked === e ? o.to = n : t.push({
      marked: e,
      from: n,
      to: n
    });
  }), t;
};

const Zj = (e, t) => {
  const n = e.join(" ");
  if (!n.length) return 1;
  const o = e.filter((e, n) => t[n]).join(" ").length / n.length,
    r = Sj[0].budget * (1 - o) + Sj[1].budget * o;
  return Yj(n.length, {
    budget: r
  });
};

const Yj = (e, t) => {
  const n = Math.max(1, e);
  return n <= t.budget ? 1 : Math.max(.55, t.budget / n);
};

const Qj = "drop-shadow(0.02em 0.02em 0.11em rgba(0,0,0,0.6))";

const Kj = function (e, t, n, o) {
  let r = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
  const i = t || 1,
    a = -(r ? -.04 : -.02) * i,
    s = -(r ? -.05 : -.19) * i;
  return F({
    backgroundImage: "linear-gradient(".concat(e, ", ").concat(e, ")"),
    paddingTop: "".concat(a.toFixed(4), "em"),
    paddingBottom: "".concat(s.toFixed(4), "em"),
    marginTop: "".concat((-a).toFixed(4), "em"),
    marginBottom: "".concat((-s).toFixed(4), "em"),
    animationDelay: "".concat(n, "s")
  }, o ? {
    animationDuration: "".concat(o, "s")
  } : null);
};

const Xj = "#FFFFFF";

const $j = "#FFF76B";

const Jj = "#00C7FC";

const eM = 1 / 11;

const tM = 1e3 / 176;

const nM = 700 / 176;

const oM = (e, t) => "".concat((e / 176 / t).toFixed(4), "em");

const rM = [{
  rem: 7.5,
  weight: 700,
  lh: .85,
  ls: -1,
  top: 22,
  left: 47,
  centre: !0,
  z: 10,
  anim: "rise",
  paint: "text",
  cap: "first",
  budget: 12
}, {
  rem: 4.5,
  weight: 300,
  lh: .85,
  ls: -1,
  top: 43,
  right: 79,
  z: 10,
  anim: "rise",
  paint: "text",
  cap: "lower",
  budget: 5
}, {
  rem: 10,
  weight: 900,
  lh: .8,
  ls: -3,
  top: 37,
  left: 22,
  z: 5,
  anim: "left",
  paint: "accent",
  cap: "upper",
  budget: 5,
  pairWith: 3
}, {
  rem: 11,
  weight: 900,
  lh: .8,
  ls: -4,
  top: 43,
  left: 58,
  z: 15,
  anim: "right",
  paint: "metal",
  cap: "first",
  budget: 5,
  pairedInto: 2
}, {
  rem: 5,
  weight: 400,
  lh: .85,
  ls: -1,
  top: 57,
  left: 31,
  z: 10,
  anim: "rise",
  paint: "text",
  cap: "lower",
  budget: 9
}, {
  rem: 7.5,
  weight: 700,
  lh: .85,
  ls: -1,
  top: 65,
  left: 17,
  z: 10,
  anim: "rise",
  paint: "text",
  cap: "lower",
  budget: 11
}];

const iM = {
  rise: "kinetic-rise",
  left: "kinetic-from-left",
  right: "kinetic-from-right"
};

const aM = e => iM[e.anim] || "kinetic-rise";

const sM = [.755, .64, .56, .48, .4];

const lM = (e, t) => {
  const n = /^#?([0-9a-f]{6})$/i.exec(String(e || "").trim());
  if (!n) return e;
  const o = parseInt(n[1], 16),
    r = e => Math.max(0, Math.min(255, Math.round(e * t))),
    i = r(o >> 16 & 255),
    a = r(o >> 8 & 255),
    s = r(255 & o);
  return "#".concat((1 << 24 | i << 16 | a << 8 | s).toString(16).slice(1));
};

const uM = e => [...sM.map((t, n) => [5 - n, 5 - n, lM(e, t)]).reverse(), [-1, -1, "#FFFFFF"]];

function cM(e) {
  let t = e.text,
    n = e.color,
    o = e.emSize;
  const r = t && t.length ? t : " ",
    i = n || Jj,
    a = {
      position: "absolute",
      left: 0,
      top: 0,
      whiteSpace: "nowrap"
    };
  return (0, nC.jsxs)("span", {
    style: {
      position: "relative",
      display: "inline-block",
      whiteSpace: "nowrap"
    },
    children: [(0, nC.jsx)("span", {
      "aria-hidden": "true",
      style: {
        visibility: "hidden",
        display: "inline-block",
        whiteSpace: "nowrap"
      },
      children: r
    }), uM(i).map((e, t) => {
      let n = p(e, 3),
        i = n[0],
        s = n[1],
        l = n[2];
      return (0, nC.jsx)("span", {
        "aria-hidden": "true",
        style: F(F({}, a), {}, {
          left: oM(i, o),
          top: oM(s, o),
          color: l,
          WebkitTextFillColor: l,
          pointerEvents: "none"
        }),
        children: r
      }, t);
    }), (0, nC.jsx)("span", {
      style: F(F({}, a), {}, {
        color: i,
        WebkitTextFillColor: i
      }),
      children: r
    })]
  });
}

const dM = [[2, 0], [3, 0], [1, 0]];

const pM = {
  1: [0, 3],
  2: [0, 3],
  3: [0, 4]
};

const hM = () => [[], [], [], [], [], []];

const fM = (e, t) => {
  const n = e => String(t(e) || "").replace(/[^a-zA-Z0-9]/g, "").length,
    o = e.length,
    r = [];
  let i = 0;
  for (; i < o;) {
    const t = o - i;
    if (t <= 3) {
      const n = hM();
      1 === t ? n[3] = [e[i]] : 2 === t ? (n[2] = [e[i]], n[3] = [e[i + 1]]) : (n[0] = [e[i]], n[2] = [e[i + 1]], n[3] = [e[i + 2]]), r.push({
        layout: r.length % 3 + 1,
        slots: n
      });
      break;
    }
    const a = r.length % 3 + 1,
      s = p(pM[a], 2),
      l = s[0],
      u = s[1];
    let c = null,
      d = null;
    for (const r of dM) {
      const t = i + r[0] + r[1],
        a = t + 1;
      if (!(a >= o) && (!d && n(e[a]) >= 4 && (d = r), n(e[t]) >= 4 && n(e[a]) >= 4)) {
        c = r;
        break;
      }
    }
    c || (c = d || dM[0]);
    const h = hM();
    let f = i;
    const D = t => {
      const n = [];
      for (; n.length < t && f < o;) n.push(e[f]), f += 1;
      return n;
    };
    h[0] = D(c[0]), h[1] = D(c[1]), h[2] = D(1), h[3] = D(1), h[4] = D(l), h[5] = D(u), r.push({
      layout: a,
      slots: h
    }), i = Math.max(f, i + 1);
  }
  return r;
};

const mM = (e, t, n) => {
  const o = String(e),
    r = String(n || "").toLowerCase();
  return "uppercase" === r ? o.toUpperCase() : "lowercase" === r ? o.toLowerCase() : "capitalize" === r ? o.charAt(0).toUpperCase() + o.slice(1).toLowerCase() : "none" === r ? o : "upper" === t.cap ? o.toUpperCase() : "first" === t.cap ? o.charAt(0).toUpperCase() + o.slice(1).toLowerCase() : o.toLowerCase();
};

const FM = e => (e - 1.219) / 2 + .968;

const gM = /[gjpqy]/;

const xM = 8;

const yM = 20;

const CM = 16;

const bM = (e, t, n) => {
  const o = rM.map((o, r) => ((e, t, n) => {
      const o = 16 * e.rem * t,
        r = "upper" === e.cap;
      return {
        F: o,
        above: (r ? .7 : .75) * o,
        below: !r && gM.test(String(n || "")) ? .212 * o : 0
      };
    })(o, t[r], e[r].map(e => mM(e, o, n)).join(" "))),
    r = rM.map((e, t) => (e => rM[e].top / 100 * 700 + 16 * rM[e].rem * FM(rM[e].lh))(t));
  r[0] = r[2] - o[2].above - xM - o[0].below;
  let i = Math.max(r[2] + o[2].below, r[3] + o[3].below),
    a = !0;
  return [4, 5].forEach(t => {
    e[t].length && (r[t] = i + (a ? yM : CM) + o[t].above, i = r[t] + o[t].below, a = !1);
  }), rM.map((e, t) => (r[t] - o[t].F * FM(e.lh)) / 700 * 100);
};

const vM = (e, t) => {
  const n = .7 * String(e || "").length * rM[2].rem * 16 * t / 176;
  return -Math.min(.5, .25 * n);
};

const EM = e => {
  const t = rM.map((t, n) => ((e, t) => {
      const n = Math.max(1, e);
      return n <= t.budget ? 1 : Math.max(.5, t.budget / n);
    })(e[n].join(" ").length, t)),
    n = e[2].join(" ").length + e[3].join(" ").length;
  if (n > 8) {
    const e = Math.max(.5, 8 / n);
    t[2] = Math.min(t[2], e), t[3] = Math.min(t[3], e);
  }
  return t;
};

const wM = e => (e[3] - e[2]) / 100 * 700 / 176;

const AM = (e, t) => "metal" === e.paint ? "drop-shadow(".concat(oM(6, t), " ").concat(oM(6, t), " ").concat(oM(15, t), " rgba(0,0,0,0.7))") : "accent" === e.paint ? "drop-shadow(".concat(oM(3, t), " ").concat(oM(3, t), " ").concat(oM(8, t), " rgba(0,0,0,0.4))") : "drop-shadow(".concat(oM(2, t), " ").concat(oM(2, t), " ").concat(oM(8, t), " rgba(0,0,0,0.3))");

const kM = "#FFFFFF";

const BM = 10 / 88;

const SM = 2 / 5.5;

const jM = e => {
  const t = Math.max(1, Number(e) || 1);
  return t <= 5 ? 1 : Math.max(SM, 5 / t);
};

const IM = e => String(e).toUpperCase();

const _M = e => {
  const t = t => "".concat((t / 88 * e).toFixed(4), "em");
  return "drop-shadow(".concat(t(4), " ").concat(t(4), " 0 ").concat("rgba(0, 0, 0, 0.35)", ")");
};

const zM = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
    o = n.accent,
    r = void 0 !== o && o,
    i = n.size;
  return {
    word: e,
    idx: t,
    accent: r,
    size: void 0 === i ? "base" : i
  };
};

function LM(e, t) {
  const n = (t || []).map((e, t) => ({
      w: String(e),
      i: t
    })).filter(e => e.w),
    o = n.length;
  if (!o) return {
    lines: [],
    align: [],
    layout: "stack"
  };
  const r = e => e.w.replace(/[^a-zA-Z0-9]/g, "").length;
  switch (Number(e)) {
    case 1:
      {
        if (1 === o) return {
          lines: [[zM(n[0].w, n[0].i, {
            size: "big"
          })]],
          align: ["center"],
          layout: "stack"
        };
        const e = [zM(n[0].w, n[0].i, {
            size: "big"
          })],
          t = n.slice(1).map((e, t) => zM(e.w, e.i, {
            accent: 0 === t,
            size: "base"
          }));
        return {
          lines: [e, t],
          align: ["center", "center"],
          layout: "stack"
        };
      }
    case 2:
      {
        const e = o > 2 ? 2 : 1,
          t = Math.floor((o - e) / 2),
          r = n.map((n, o) => zM(n.w, n.i, {
            accent: o >= t && o < t + e,
            size: "base"
          }));
        return {
          lines: [r],
          align: ["center"],
          layout: "stack"
        };
      }
    case 3:
      {
        let e = [],
          t = [],
          r = [];
        if (o <= 3) n[0] && (e = [n[0]]), n[1] && (t = [n[1]]), n[2] && (r = [n[2]]);else {
          const i = o - 2;
          t = n.slice(1, 1 + Math.min(2, i));
          const a = n.slice(1 + t.length),
            s = Math.ceil(a.length / 2);
          e = [n[0], ...a.slice(0, s)], r = a.slice(s);
        }
        const i = [],
          a = [];
        return e.length && (i.push(e.map(e => zM(e.w, e.i, {
          accent: !0,
          size: "small"
        }))), a.push("end")), t.length && (i.push(t.map(e => zM(e.w, e.i, {
          accent: !1,
          size: "big"
        }))), a.push("center")), r.length && (i.push(r.map(e => zM(e.w, e.i, {
          accent: !0,
          size: "small"
        }))), a.push("start")), {
          lines: i,
          align: a,
          layout: "stack"
        };
      }
    case 4:
      return {
        lines: [[zM(n[0].w, n[0].i, {
          size: "big"
        })]],
        align: ["center"],
        layout: "stack"
      };
    case 5:
      {
        const e = Math.ceil(o / 2),
          t = n.slice(0, e),
          r = n.slice(e),
          i = [],
          a = [];
        return t.length && (i.push(t.map(e => zM(e.w, e.i, {
          accent: !1,
          size: "base"
        }))), a.push("center")), r.length && (i.push(r.map(e => zM(e.w, e.i, {
          accent: !0,
          size: "base"
        }))), a.push("center")), {
          lines: i,
          align: a,
          layout: "stack"
        };
      }
    case 6:
      {
        const e = Math.min(o, 2),
          t = n.slice(0, e),
          i = n.slice(e);
        let a = t.findIndex(e => r(e) >= 4 && r(e) <= 6);
        -1 === a && (a = t.length - 1);
        const s = [],
          l = [];
        return s.push(t.map((e, t) => zM(e.w, e.i, {
          accent: t === a,
          size: t === a ? "big" : "base"
        }))), l.push("center"), i.length && (s.push(i.map(e => zM(e.w, e.i, {
          accent: !1,
          size: "base"
        }))), l.push("center")), {
          lines: s,
          align: l,
          layout: "stack"
        };
      }
    case 7:
      {
        let e = [],
          t = [],
          r = [];
        o <= 3 ? t = n : o <= 5 ? (e = n.slice(0, 1), t = n.slice(1, 4), r = n.slice(4)) : (e = n.slice(0, 2), t = n.slice(2, 5), r = n.slice(5, 7));
        const i = Math.floor(t.length / 2),
          a = [],
          s = [];
        return e.length && (a.push(e.map(e => zM(e.w, e.i, {
          accent: !1,
          size: "small"
        }))), s.push("center")), t.length && (a.push(t.map((e, t) => zM(e.w, e.i, {
          accent: t === i,
          size: t === i ? "big" : "small"
        }))), s.push("center")), r.length && (a.push(r.map(e => zM(e.w, e.i, {
          accent: !1,
          size: "small"
        }))), s.push("center")), {
          lines: a,
          align: s,
          layout: "stack"
        };
      }
    case 8:
      {
        let e = Math.min(Math.ceil(o / 2), 3);
        1 === o && (e = 1);
        const t = n.slice(0, e),
          r = n.slice(e),
          i = t.slice(0, -1),
          a = t[t.length - 1];
        return {
          lines: [i.map(e => zM(e.w, e.i, {
            accent: !1,
            size: "base"
          })), a ? [zM(a.w, a.i, {
            accent: !0,
            size: "base"
          })] : [], r.map(e => zM(e.w, e.i, {
            accent: !1,
            size: "base"
          }))],
          align: ["end", "start", "start"],
          layout: "grid8"
        };
      }
    default:
      return {
        lines: [n.map(e => zM(e.w, e.i))],
        align: ["center"],
        layout: "stack"
      };
  }
}

const PM = {
  1: {
    big: 1.55,
    base: .9,
    small: .9
  },
  2: {
    big: 1,
    base: 1,
    small: .8
  },
  3: {
    big: 1.55,
    base: 1,
    small: .66
  },
  4: {
    big: 1.15,
    base: 1,
    small: .8
  },
  5: {
    big: 1,
    base: 1,
    small: .9
  },
  6: {
    big: 1.65,
    base: .82,
    small: .82
  },
  7: {
    big: 1.4,
    base: .66,
    small: .66
  },
  8: {
    big: .9,
    base: .9,
    small: .9
  }
};

const NM = {
  1: "typo-pop-up",
  2: "typo-pop-up",
  3: "typo-pop-up",
  4: "typo-pop-scale",
  5: "typo-pop-up",
  6: "typo-pop-up",
  7: "typo-pop-up",
  8: "typo-pop-up"
};

const zI = e => {
  if (!e || 0 === e.length) return "";
  if (1 === e.length) return "M ".concat(e[0].x, ",").concat(e[0].y, " L ").concat(e[0].x, ",").concat(e[0].y);
  if (2 === e.length) return "M ".concat(e[0].x, ",").concat(e[0].y, " L ").concat(e[1].x, ",").concat(e[1].y);
  let t = "M ".concat(e[0].x, ",").concat(e[0].y);
  for (let o = 1; o < e.length - 1; o++) {
    const n = (e[o].x + e[o + 1].x) / 2,
      r = (e[o].y + e[o + 1].y) / 2;
    t += " Q ".concat(e[o].x, ",").concat(e[o].y, " ").concat(n, ",").concat(r);
  }
  const n = e[e.length - 1];
  return t += " L ".concat(n.x, ",").concat(n.y), t;
};

const LI = (e, t, n) => (e || []).map(e => ({
  x: e.x * t,
  y: e.y * n
}));

const PI = e => {
  const t = [];
  for (let n = 0; n < 48; n += 1) {
    const o = n / 47,
      r = .06 + (.94 - .06) * o;
    let i;
    if ("wave" === e) i = .5 - .09 * Math.sin(o * Math.PI * 2);else {
      const e = 2 * o - 1;
      i = .565 - .13 * (1 - e * e);
    }
    t.push({
      x: r,
      y: i
    });
  }
  return t;
};

function f_(e) {
  var t;
  let n = e.videoRef,
    r = e.words,
    i = void 0 === r ? [] : r,
    a = e.timings,
    s = void 0 === a ? [] : a,
    l = e.blockEnd,
    u = void 0 === l ? 0 : l,
    c = e.isCapturing,
    d = void 0 !== c && c,
    p = e.currentTime,
    h = void 0 === p ? 0 : p,
    f = e.fontFamily,
    D = void 0 === f ? "Plus Jakarta Sans" : f,
    m = e.fontWeight,
    g = void 0 === m ? 400 : m,
    x = e.fontSizeEm,
    y = void 0 === x ? .62 : x,
    C = e.letterSpacing,
    b = void 0 === C ? "-0.06em" : C,
    v = e.color,
    E = void 0 === v ? "#FFFFFF" : v,
    w = e.align,
    A = void 0 === w ? "center" : w,
    k = e.minWidthEm,
    B = void 0 === k ? 0 : k,
    S = e.inline,
    j = void 0 !== S && S,
    M = e.lineHeight,
    T = void 0 === M ? 1.25 : M,
    I = e.outDir,
    _ = void 0 === I ? "left" : I,
    z = e.clip,
    L = void 0 === z || z;
  const P = (0, o.useRef)(null),
    N = i.map(e => String(e || "")).join(" "),
    W = Xy(N) ? cg(D, N) || "".concat(D, ", sans-serif") : "'".concat(D, "', sans-serif"),
    R = "".concat(i.join("|"), "//").concat(s.map(e => "".concat(null === e || void 0 === e ? void 0 : e.start, ":").concat(null === e || void 0 === e ? void 0 : e.end)).join("|")),
    O = (0, o.useRef)(i),
    U = (0, o.useRef)(s);
  O.current = i, U.current = s, (0, o.useEffect)(() => {
    if (d) return;
    const e = P.current;
    if (!e) return;
    let t = 0,
      o = -1;
    const r = () => {
      const i = null === n || void 0 === n ? void 0 : n.current,
        a = Number(null === i || void 0 === i ? void 0 : i.currentTime) || 0;
      if (a !== o) {
        o = a;
        const t = Hx(a, U.current, u, _);
        if (t) {
          var s;
          const n = String(null !== (s = O.current[t.idx]) && void 0 !== s ? s : "");
          e.textContent !== n && (e.textContent = n), e.style.transform = "translateX(".concat(t.xEm.toFixed(3), "em)"), e.style.opacity = String(t.op);
        } else e.style.opacity = "0";
      }
      t = requestAnimationFrame(r);
    };
    return t = requestAnimationFrame(r), () => cancelAnimationFrame(t);
  }, [n, R, u, d, _]);
  const H = d ? Hx(h, s, u, _) : null,
    G = F({
      display: "inline-block",
      whiteSpace: "nowrap",
      fontFamily: W,
      fontWeight: g,
      letterSpacing: b,
      color: E,
      WebkitTextFillColor: E,
      willChange: "transform, opacity"
    }, d ? {
      filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
    } : {
      textShadow: "0 3px 10px rgba(0,0,0,0.55)"
    });
  return (0, nC.jsx)("span", {
    "data-bp-unit": "1",
    "data-dyn-slot": "1",
    style: {
      display: j ? "inline-block" : "block",
      verticalAlign: j ? "bottom" : void 0,
      fontSize: "".concat(y, "em"),
      overflow: L ? "hidden" : "visible",
      textAlign: A,
      minWidth: B ? "".concat(B, "em") : void 0,
      lineHeight: T,
      pointerEvents: "none"
    },
    children: d ? H ? (0, nC.jsx)("span", {
      style: F(F({}, G), {}, {
        transform: "translateX(".concat(H.xEm.toFixed(3), "em)"),
        opacity: H.op
      }),
      children: String(null !== (t = i[H.idx]) && void 0 !== t ? t : "")
    }) : (0, nC.jsx)("span", {
      style: F(F({}, G), {}, {
        opacity: 0
      })
    }) : (0, nC.jsx)("span", {
      ref: P,
      style: F(F({}, G), {}, {
        opacity: 0
      })
    })
  });
}

function D_(e) {
  let t = e.videoRef,
    n = e.timings,
    r = void 0 === n ? [] : n,
    i = e.blockEnd,
    a = void 0 === i ? 0 : i,
    s = e.isCapturing,
    l = void 0 !== s && s,
    u = e.currentTime,
    c = void 0 === u ? 0 : u,
    d = e.outDir,
    p = void 0 === d ? "left" : d,
    h = e.children;
  const f = (0, o.useRef)(null),
    D = r.map(e => "".concat(null === e || void 0 === e ? void 0 : e.start, ":").concat(null === e || void 0 === e ? void 0 : e.end)).join("|"),
    m = (0, o.useRef)(r);
  m.current = r, (0, o.useEffect)(() => {
    if (l) return;
    const e = f.current;
    if (!e || m.current.length < 2) return;
    let n = 0,
      o = -1;
    const r = () => {
      var i;
      const s = Number(null === t || void 0 === t || null === (i = t.current) || void 0 === i ? void 0 : i.currentTime) || 0;
      if (s !== o) {
        o = s;
        const t = Hx(s, m.current, a, p);
        t && (e.style.transform = "translateX(".concat(t.xEm.toFixed(3), "em)"), e.style.opacity = String(t.op));
      }
      n = requestAnimationFrame(r);
    };
    return n = requestAnimationFrame(r), () => cancelAnimationFrame(n);
  }, [t, D, a, l, p]);
  const g = r.length < 2,
    x = l && !g ? Hx(c, r, a, p) : null;
  return (0, nC.jsx)("span", {
    ref: f,
    style: F({
      display: "block",
      willChange: "transform, opacity"
    }, x ? {
      transform: "translateX(".concat(x.xEm.toFixed(3), "em)"),
      opacity: x.op
    } : null),
    children: h
  });
}

const m_ = "#FFFFFF";

const F_ = "#FFF995";

const g_ = "#FFFFFF";

const y_ = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const C_ = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
  const n = e.length;
  if (0 === n) return {
    kicker: [],
    hero: -1,
    heroEnd: -1,
    tail: []
  };
  if (Array.isArray(t)) {
    const o = t.map((e, t) => "hero" === e ? t : -1).filter(e => e >= 0 && e < n);
    if (o.length) {
      const t = Math.min(...o),
        n = Math.max(...o),
        r = e.map((e, t) => t);
      return {
        kicker: r.slice(0, t),
        hero: t,
        heroEnd: n,
        tail: r.slice(n + 1)
      };
    }
  }
  let o = n - 1,
    r = -1;
  for (let a = 0; a < n; a += 1) {
    const t = y_(e[a]);
    t >= r && (r = t, o = a);
  }
  const i = e.map((e, t) => t);
  return {
    kicker: i.slice(0, o),
    hero: o,
    heroEnd: o,
    tail: i.slice(o + 1)
  };
};

const v_ = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
  const n = C_(e.map(t)),
    o = n.kicker,
    r = n.hero,
    i = n.heroEnd,
    a = n.tail;
  return [o.map(t => e[t]), r >= 0 ? e.slice(r, i + 1) : [], a.map(t => e[t])].filter(e => e.length > 0);
};

const nX = e => Math.max(1, String(e && e.word || "").trim().split(/\s+/).filter(Boolean).length);

const iX = e => String(e || "").replace(/\n/g, " ").split(/\s+/).filter(Boolean);

const aX = (e, t, n) => {
  const o = Array.isArray(e) ? e.length : 0;
  if (!o) return [];
  const r = ((e, t) => {
    if (!e || !t) return [];
    const n = "".concat(e, ":"),
      o = [];
    return Object.keys(t).forEach(e => {
      var r;
      if (!e.startsWith(n) || null === (r = t[e]) || void 0 === r || !r.boxedBig) return;
      const i = parseInt(e.slice(n.length), 10);
      Number.isFinite(i) && o.push(i);
    }), o.sort((e, t) => e - t);
  })(t, n).filter(e => e >= 0 && e < o);
  if (!r.length) return [o - 1];
  const i = [r[0]];
  for (let a = 1; a < r.length && r[a] === i[i.length - 1] + 1; a += 1) i.push(r[a]);
  return i;
};

const sX = (e, t) => {
  const n = new Set(t || []);
  return {
    small: (e || []).filter((e, t) => !n.has(t)),
    large: (e || []).filter((e, t) => n.has(t))
  };
};

const s$ = ["animationDelay"];

const l$ = ["filter", "fontSize"];

const u$ = ["animationDelay"];

const c$ = ["animationDelay"];

const d$ = ["animationDelay"];

const p$ = ["transform"];

const h$ = ["transform"];

const v$ = [[1, 4], [2, 3], [3, 5], [4, 1], [5, 6], [6, 4], [7, 7], [8, 6]];

const E$ = (e, t) => {
  const n = "".concat(e, "|").concat(Math.round(1e3 * (Number(t) || 0)));
  let o = 2166136261;
  for (let r = 0; r < n.length; r += 1) o ^= n.charCodeAt(r), o = Math.imul(o, 16777619);
  return o >>> 0;
};

const k$ = [[1, .62, 1.18, 1], [1, 1, .62]];

const B$ = [1, 1, 1];

const L$ = (e, t) => {
  const n = String(e);
  switch (String(t || "").toLowerCase()) {
    case "uppercase":
      return n.toUpperCase();
    case "lowercase":
      return n.toLowerCase();
    case "capitalize":
      return n.replace(/\S+/g, e => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase());
    default:
      return n;
  }
};

const P$ = (e, t, n) => {
  const o = Array.isArray(e && e.lineCases) ? e.lineCases : null,
    r = o && null != t && o[t] || e && e.textCase || n;
  return r ? String(r).toLowerCase() : r;
};

const N$ = (e, t) => {
  const n = Array.isArray(e && e.lineCases) ? e.lineCases[t] : null;
  return n ? {
    textTransform: "none" === n ? "none" : n
  } : null;
};

const W$ = e => {
  const t = String(e || "").toLowerCase();
  return "uppercase" === t || "lowercase" === t || "capitalize" === t || "none" === t;
};

const H$ = {
  1: [0, 1],
  2: [1, 1],
  3: [2, 2]
};

const G$ = e => e && e.color ? {
  color: e.color,
  WebkitTextFillColor: e.color,
  backgroundImage: "none"
} : null;

const V$ = .25;

const q$ = e => e <= 0 || !Number.isFinite(e) ? 0 : e >= 1 ? 1 : e;

const Z$ = (e, t, n, o, r) => {
  if (r <= 0) return 0;
  if (r >= 1) return 1;
  const i = (e, t, n) => 3 * e * n * (1 - n) * (1 - n) + 3 * t * n * n * (1 - n) + n * n * n;
  let a = 0,
    s = 1,
    l = r;
  for (let u = 0; u < 30; u += 1) l = (a + s) / 2, i(e, n, l) < r ? a = l : s = l;
  return i(t, o, l);
};

const Y$ = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : V$;
  const n = [];
  let o = [];
  for (let r = 0; r < e.length; r += 1) {
    const i = r > 0 ? Number(e[r].start) - Number(e[r - 1].end) : 0;
    r > 0 && Number.isFinite(i) && i > t && o.length && (n.push(o), o = []), o.push(e[r]);
  }
  return o.length && n.push(o), n.length ? n : [e];
};

function X$(e, t) {
  return e ? t && e >= t ? t / 600 : Math.min(1, e / 340) : 1;
}

const J$ = e => {
  var t;
  if (!e) return !1;
  const n = ow(e.id) || {};
  return !e.smoothFusion && !n.smoothFusion && !e.cursive && !n.cursive && !e.impactGlow && !n.impactGlow && !e.punch && !n.punch && !e.vogue && !n.vogue && !e.redWipe && !n.redWipe && !e.slam && !n.slam && !e.tripleColors && !n.tripleColors && !(null !== (t = e.disableTransitions) && void 0 !== t ? t : n.disableTransitions);
};

const eJ = ((e, t, n, o) => {
  const r = 3 * e,
    i = 3 * (n - e) - r,
    a = 1 - r - i,
    s = 3 * t,
    l = 3 * (o - t) - s,
    u = 1 - s - l,
    c = e => ((a * e + i) * e + r) * e,
    d = e => (3 * a * e + 2 * i) * e + r;
  return e => {
    if (e <= 0) return 0;
    if (e >= 1) return 1;
    let t = e;
    for (let n = 0; n < 8; n += 1) {
      const n = c(t) - e;
      if (Math.abs(n) < 1e-4) break;
      const o = d(t);
      if (Math.abs(o) < 1e-6) break;
      t -= n / o;
    }
    return (e => ((u * e + l) * e + s) * e)(t);
  };
})(.175, .885, .32, 1.275);

const xJ = e => e && e.filter && "none" !== e.filter ? F(F({}, e), {}, {
  "--word-glow": e.filter
}) : e;

const yJ = e => {
  if (!e || "string" !== typeof e || "none" === e.trim()) return "";
  const t = [];
  let n = 0,
    o = "";
  for (const r of e) "(" === r ? n += 1 : ")" === r && (n -= 1), "," === r && 0 === n ? (t.push(o), o = "") : o += r;
  return o.trim() && t.push(o), t.map(e => e.trim()).filter(Boolean).map(e => "drop-shadow(".concat(e, ")")).join(" ");
};

const bJ = (e, t, n) => {
  if (!e || !t || !n) return null;
  const o = new Set();
  let r = !1;
  for (let i = 0; i < n; i += 1) {
    const n = t["".concat(e, ":").concat(i)];
    n && void 0 !== n.scatterAccent && (r = !0, n.scatterAccent && o.add(i));
  }
  return r ? o : null;
};

const vJ = (e, t) => {
  var n;
  return !!(e && t && null !== (n = t["".concat(e, ":0")]) && void 0 !== n && n.scatterNoHero);
};

const EJ = (e, t) => !!(e && t && t.includes(e[0]) && t.includes(e[1]));

const wJ = e => /^you\s*tube[.!?,]*$/i.test(String(e || "").trim());

const AJ = new Set("the a an and or but to of in on at for with from by is are was were be been it this that these those you your we our they them their he she his her i me my so if then than just very really can will would could should have has had do does did not no yes about into over also more most some any all what when where which who why how hai hain ka ki ke ko se me mein par aur ye yeh wo woh to bhi hi na nahi kya kar karo agar jo".split(/\s+/));

const kJ = (e, t) => {
  const n = (t || []).map(e => {
    var t, n, o;
    return String(null !== (t = null !== (n = e && (null !== (o = e.word) && void 0 !== o ? o : e.text)) && void 0 !== n ? n : e) && void 0 !== t ? t : "");
  });
  if (!n.length) return -1;
  let o = -1,
    r = 0;
  return n.forEach((e, t) => {
    const n = e.toLowerCase().replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "");
    n.length >= 4 && !AJ.has(n) && n.length > r && (o = t, r = n.length);
  }), o;
};

const BJ = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
  return e && "boolean" === typeof e.hookHl ? e.hookHl : wJ(t) || n;
};

const SJ = (e, t) => e && "boolean" === typeof e.hookItalic ? e.hookItalic : !!t;

const TJ = (e, t, n) => {
  if (!e || !t || !n) return null;
  const o = [];
  for (let i = 0; i < n; i += 1) {
    var r;
    null !== (r = t["".concat(e, ":").concat(i)]) && void 0 !== r && r.mainWord && o.push(i);
  }
  return o.length ? [o[0], o[o.length - 1]] : null;
};

const IJ = new Map();

let _J = null;

const zJ = (e, t, n, o, r, i) => {
  const a = Math.round(e / 100 * r),
    s = Math.round(t / 100 * i);
  if (a || s || 1 !== n || o) return "translate(".concat(a, "px, ").concat(s, "px) scale(").concat(n, ") rotate(").concat(o, "deg)");
};

const LJ = (e, t, n) => {
  if (!e || !t || !n) return null;
  const o = new Set();
  for (let i = 0; i < n; i += 1) {
    var r;
    null !== (r = t["".concat(e, ":").concat(i)]) && void 0 !== r && r.typoAccent && o.add(i);
  }
  return o.size ? o : null;
};

const PJ = {
  1: 1,
  2: 1.35,
  3: 1,
  4: 1,
  5: 1.15,
  6: 1,
  7: 1,
  8: 1.4
};

const NJ = (e, t, n) => {
  if (!e || !t || !n) return null;
  const o = new Set();
  for (let i = 0; i < n; i += 1) {
    var r;
    null !== (r = t["".concat(e, ":").concat(i)]) && void 0 !== r && r.storyAccent && o.add(i);
  }
  return o.size ? o : null;
};

const WJ = (e, t, n) => {
  const o = v$.filter(e => {
      let t = p(e, 2)[1];
      return n <= t;
    }).map(e => p(e, 1)[0]),
    r = o.length ? o : [2];
  return r[E$(e, t) % r.length];
};

const UJ = new Set(["mrbeast-classic", "classic-2", "hormozi-viral", "mint-punch", "mashup", "oneword-green", "shine-1", "shine-2", "fusion-1", "fusion-2", "glowly-1", "glowly-2", "bubble-pop", "torn-paper", "gradient-blue-shine", "handwritten"]);

const HJ = e => !(!e || !UJ.has(e.id));

const YJ = (e, t) => {
  const n = e && Array.isArray(e.lineScales) ? e.lineScales : null,
    o = n ? Number(n[t]) : NaN;
  return Number.isFinite(o) && o > 0 ? o : 1;
};

const QJ = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1em";
  const o = YJ(e, t);
  return 1 === o ? void 0 : "calc(".concat(n, " * ").concat(o, ")");
};

const KJ = e => !(!e || !e.solo || e.creator || e.creator2 || e.creator3 || e.cyber || e.editor || e.cook || e.podcast || e.typographyDynamic || e.crazy || e.crazy2 || e.spark || e.discipline || e.kinetic || e.impactGlow || e.punch || e.redWipe || e.story || e.vogue || e.estateTri || e.dynEstate || e.dynClassic || e.dynDoctor || e.dynLuxe || e.gilded || e.scriptMix || e.dynCreator || e.dynSimple || e.dynPoster || e.slam || e.creator4);

const XJ = e => Math.max(0, e.length - 1);

const $J = e => {
  const t = e => String((null === e || void 0 === e ? void 0 : e.word) || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;
  if (e.length <= 1) return 0;
  const n = e.findIndex(e => t(e) >= 4);
  if (n >= 0) return n;
  let o = 0;
  return e.forEach((n, r) => {
    t(n) > t(e[o]) && (o = r);
  }), o;
};

const JJ = e => !(!e || !e.estate) && Math.max(1, parseInt(e && e.linesPerBlock || 2, 10)) > 1;

const e0 = e => {
  const t = e => String((null === e || void 0 === e ? void 0 : e.word) || "").replace(/[^a-zA-Z0-9]/g, "").length,
    n = e.length;
  if (n <= 1) return 0;
  let o = 0;
  for (let r = Math.min(2, n - 1); r >= 1; r -= 1) if (t(e[r]) >= 4) {
    o = r;
    break;
  }
  if (0 === o && t(e[0]) < 4) {
    let r = 0;
    for (let o = 1; o < Math.min(3, n); o += 1) t(e[o]) > t(e[r]) && (r = o);
    o = Math.min(r, 2);
  }
  return o;
};

const t0 = e => {
  const t = e => String((null === e || void 0 === e ? void 0 : e.word) || "").replace(/[^a-zA-Z0-9]/g, "").length,
    n = e.length;
  let o = 0;
  for (; o < n && o < 2 && t(e[o]) < 4;) o += 1;
  return (o >= n || t(e[o]) < 4) && (o = 0), o;
};

const o0 = e => !(!e || !(e.smooth || e.smoothFusion || e.tripleColors || e.spark || e.crazy || e.crazy2));

const r0 = e => (e => !(!e || !(e.typographyDynamic || e.story || e.punch || e.redWipe || e.discipline)))(e) || !(!e || !(e.hind || e.spotlight || e.sticker || e.girly || e.scatter));

const a0 = (e, t) => e && W$(t) ? F(F({}, e), {}, {
  textCase: t,
  lineCases: []
}) : e;

const s0 = (e, t) => e && void 0 !== t && null !== t ? F(F(F({}, e), e.cursive ? {
  cursivePick: t
} : null), r0(e) ? {
  miniHighlightPick: t
} : null) : e;

const l0 = (e, t) => {
  const n = null === e || void 0 === e ? void 0 : e.miniHighlightPick;
  if (void 0 === n || null === n || !t) return null;
  const o = u0(n, t);
  if (!o) return null;
  const r = new Set();
  for (let i = o[0]; i <= o[1]; i += 1) r.add(i);
  return r;
};

const u0 = (e, t) => {
  let n, o;
  if (Array.isArray(e)) {
    var r = p(e, 2);
    n = r[0], o = r[1];
  } else Number.isInteger(e) && (n = e, o = e);
  return Number.isInteger(n) && Number.isInteger(o) ? (n = Math.max(0, Math.min(t - 1, n)), o = Math.max(n, Math.min(t - 1, o)), [n, o]) : null;
};

const c0 = (e, t, n) => {
  const o = t.length;
  if (null !== e && void 0 !== e && e.creator3) {
    if (o <= 1) return [t];
    const e = t0(t),
      r = p(u0(n, o) || [e, e], 2),
      i = r[0],
      a = r[1],
      s = t.slice(i, a + 1),
      l = [...t.slice(0, i), ...t.slice(a + 1)];
    return l.length ? [s, l] : [s];
  }
  if (null !== e && void 0 !== e && e.kinetic) {
    const e = () => [[], [], [], [], [], []];
    if (!o) return e();
    const n = fM(t, e => e.word)[0],
      r = n ? n.slots.map(e => e.slice()) : e(),
      i = r.reduce((e, t) => e + t.length, 0);
    return i < o && (r[5] = [...r[5], ...t.slice(i)]), r;
  }
  if (null !== e && void 0 !== e && e.cyber || null !== e && void 0 !== e && e.editor) {
    if (o <= 1) return [t];
    const n = Math.min(null !== e && void 0 !== e && e.editor ? 4 : 3, Math.ceil(o / 2));
    return [t.slice(0, n), t.slice(n)];
  }
  if (null !== e && void 0 !== e && e.vogue) return v_(t);
  if (null !== e && void 0 !== e && e.story) {
    if (o <= 1) return [t];
    const e = Math.min(2, o - 1);
    return [t.slice(0, e), t.slice(e)];
  }
  if (null !== e && void 0 !== e && e.creator2) {
    if (o <= 1) return [t];
    const e = Math.min(2, o - 1);
    return [t.slice(0, e), t.slice(e)];
  }
  if (null !== e && void 0 !== e && e.creator) {
    if (o <= 1) return [[], t];
    const e = Math.floor(o / 2);
    return [t.slice(0, e), t.slice(e)];
  }
  if (o0(e)) {
    if (o <= 1) return [[], t];
    const e = e0(t),
      r = p(u0(n, o) || [e, e], 2),
      i = r[0],
      a = r[1],
      s = t.slice(i, a + 1),
      l = t.slice(0, i),
      u = t.slice(a + 1),
      c = !!u0(n, o);
    return u.length ? [l, s, u] : l.length || c ? [l, s] : [t];
  }
  if (null !== e && void 0 !== e && e.estateFlash) return o <= 1 ? [t] : lS(t, e => e.word);
  if (null !== e && void 0 !== e && e.estateTri) {
    if (o <= 1) return [t];
    const e = p(u0(n, o) || [XJ(t)], 1)[0];
    return Tg(jg(t, e, e => e.word));
  }
  if (null !== e && void 0 !== e && e.estate) {
    if (!JJ(e) || o <= 1) return [t];
    const r = $J(t),
      i = p(u0(n, o) || [r, r], 2),
      a = i[0],
      s = i[1],
      l = t.slice(a, s + 1),
      u = [...t.slice(0, a), ...t.slice(s + 1)];
    return u.length ? [l, u] : [l];
  }
  if (null !== e && void 0 !== e && e.redWipe && o <= 1) return [[], t];
  const r = Math.min(3, Number(null === e || void 0 === e ? void 0 : e.linesPerBlock) || 1);
  if (r >= 2 && o > 1) {
    const e = Math.min(r, o),
      n = t.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "").length + 1),
      i = n.reduce((e, t) => e + t, 0) / e,
      a = [];
    let s = 0;
    for (let r = 0; r < e; r += 1) {
      const l = e - r,
        u = [];
      let c = 0;
      for (; s < o && o - s > l - 1 && (u.push(t[s]), c += n[s], s += 1, !(l > 1 && c >= i)););
      a.push(u);
    }
    for (; s < o;) a[a.length - 1].push(t[s]), s += 1;
    return a.filter(e => e.length);
  }
  return [t];
};

const d0 = ["master", "sticker", "ransom", "girly", "popupChat", "slidingHighlight", "gamer", "spotlight", "boxed"];

const p0 = e => !(!e || !d0.some(t => e[t]));

const h0 = (e, t, n) => c0(e, t, n).map(e => e.map(e => e.word).join(" ")).join("\n");

const f0 = (e, t, n) => c0(e, t, n);

const x0 = (e, t, n) => {
  const o = parseInt(e.slice(1), 16),
    r = parseInt(t.slice(1), 16),
    i = o >> 16 & 255,
    a = o >> 8 & 255,
    s = 255 & o,
    l = r >> 16 & 255,
    u = r >> 8 & 255,
    c = 255 & r;
  return "#" + [Math.round(i + (l - i) * n), Math.round(a + (u - a) * n), Math.round(s + (c - s) * n)].map(e => e.toString(16).padStart(2, "0")).join("");
};

const y0 = e => {
  const t = e.peak,
    n = e.mid,
    o = e.dark,
    r = x0(n, t, .7),
    i = x0(n, o, .5);
  return {
    backgroundImage: "linear-gradient(90deg, ".concat(r, " 0%, ").concat(n, " 22%, ").concat(t, " 45%, ").concat(t, " 58%, ").concat(i, " 82%, ").concat(o, " 100%)"),
    backgroundColor: "transparent",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    color: "transparent"
  };
};

const C0 = ["Alfa Slab One", "Pacifico", "Luckiest Guy", "Permanent Marker", "Chewy", "Amatic SC"];

const b0 = .4;
export function renderCaptionText(text,settings,block,context={}) {
const {Iu = block,
lc = {current:block},
Us = settings,
hc = context.transition || null,
gc = false,
ku = 1,
Fi = {},
On = {current:true},
Ln = context.time || 0,
Hr = context.wordStyles || {},
Rc = {current:null},
In = true,
To = false,
Ai = {},
Kn = context.Qn || {width:1080,height:1920},
ti = null,
ri = [],
Zi = Math.floor((context.time||0)/0.12),
Cd = ()=>{},
vd = ()=>{},
bd = ()=>{},
$r = {},
jn = context.videoRef || {current:null}} = context;
const Nc=function (e, t) {
  var n;
  let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
    i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
  if (!e) return null;
  const a = i ? i.block : Iu || lc.current,
    s = i ? i.settings : Us,
    l = i ? i.wordByWord : gc,
    u = On.current && !(null !== i && void 0 !== i && i.isOverlay),
    c = u ? Math.max(0, Ln - (null !== (n = null === a || void 0 === a ? void 0 : a.start) && void 0 !== n ? n : 0)) : 0,
    d = e => u ? {
      "--cap-delay": "".concat(e - c, "s")
    } : null,
    h = (null === a || void 0 === a ? void 0 : a.theme) || null || s || {},
    f = F(F({}, ow(h.id) || {}), Object.fromEntries(Object.entries(h).filter(e => null !== p(e, 2)[1])));
  if (f.noCaption || "no-caption" === h.id || "no-caption" === (null === a || void 0 === a ? void 0 : a.themeId)) return null;
  if (f.disableTransitions) return e;
  const D = String(e).split("\n").map(e => e.replace(/\r/g, "")),
    m = "".concat(r, "_").concat((null === t || void 0 === t ? void 0 : t.id) || "default"),
    g = f.line2Style || null,
    x = Array.isArray(f.lineFonts) ? f.lineFonts : null,
    y = e => {
      const t = Number(null === a || void 0 === a ? void 0 : a.headlineHl);
      return Number.isFinite(t) && D.length > 1 ? e === t : e >= 1 || 1 === D.length;
    },
    C = e => {
      const t = f.headlineGlow ? y(e) ? 1 : 0 : e,
        n = (e => x && x[e] ? x[e] : null)(t),
        o = Array.isArray(f.lineCases) ? f.lineCases[t] : null;
      if (!g && !n && !o && 1 === YJ(f, t)) return null;
      const r = 0 === t ? f.color || "#FFFFFF" : (null === g || void 0 === g ? void 0 : g.color) || f.color,
        i = (null === g || void 0 === g ? void 0 : g.textCase) || (null === g || void 0 === g ? void 0 : g.textTransform) || "lowercase",
        s = n || (0 === t || null === g || void 0 === g ? void 0 : g.fontFamily) || void 0,
        l = 0 === t || f.headlineGlow ? "none" : (null === g || void 0 === g ? void 0 : g.textShadow) || void 0;
      let u = QJ(f, t);
      if (f.headlineGlow) {
        const n = Array.isArray(null === a || void 0 === a ? void 0 : a.lineWords) && a.lineWords.length === D.length ? a.lineWords[e] : null,
          o = Array.isArray(n) && n.length ? n.map(e => {
            var t;
            return String(null !== (t = null === e || void 0 === e ? void 0 : e.word) && void 0 !== t ? t : "");
          }).join(" ") : String(D[e] || ""),
          r = o.replace(/\s+/g, "").length + .5 * (o.match(/\s+/g) || []).length,
          i = 0 === t ? 20 : 7.5,
          s = r > i ? i / r : 1,
          l = YJ(f, t) * s;
        u = 1 === l ? void 0 : "calc(1em * ".concat(l.toFixed(4), ")");
      }
      const c = F(F({
        color: r,
        WebkitTextFillColor: r,
        fontSize: u
      }, f.headlineGlow ? {
        whiteSpace: "nowrap",
        textRendering: "geometricPrecision",
        WebkitFontSmoothing: "antialiased"
      } : null), {}, {
        textShadow: l,
        textTransform: o ? "none" === o ? "none" : o : 0 === t ? void 0 : i,
        letterSpacing: 0 === t ? void 0 : (null === g || void 0 === g ? void 0 : g.letterSpacing) || void 0,
        fontFamily: cg(s, D[t], f.fontFamily),
        display: "inline"
      });
      if (On.current && l && "none" !== l) {
        const e = yJ(l);
        e && (c.filter = e, c.textShadow = "none", c.display = "inline-block");
      }
      return c;
    };
  if (!t || "default" === t.id || !t.cssClass) return (0, nC.jsx)(nC.Fragment, {
    children: D.map((e, t) => {
      const n = C(t);
      return (0, nC.jsxs)(o.Fragment, {
        children: [n ? (0, nC.jsx)("span", {
          style: n,
          children: e
        }) : e, t < D.length - 1 && (0, nC.jsx)("br", {})]
      }, "".concat(m, "_plain_").concat(t));
    })
  });
  if ("char" === t.type) {
    let e = 0;
    const n = () => {
      const n = e * t.delayBase;
      return e += 1, n;
    };
    return (0, nC.jsx)("span", {
      className: t.cssClass,
      style: {
        display: "inline"
      },
      children: D.map((e, t) => {
        const r = C(t),
          i = e.split(/\s+/).filter(Boolean),
          a = [];
        return i.forEach((e, o) => {
          const r = ay(e);
          if (a.push((0, nC.jsx)("span", {
            style: {
              display: "inline-block"
            },
            children: r.map((e, r) => {
              const i = n();
              return (0, nC.jsx)("span", {
                className: "char-span",
                style: F({
                  animationDelay: "".concat(i, "s")
                }, d(i)),
                children: e
              }, "".concat(t, "_").concat(o, "_").concat(r));
            })
          }, "".concat(t, "_w").concat(o))), o < i.length - 1) {
            const e = n();
            a.push((0, nC.jsx)("span", {
              className: "char-span",
              style: F({
                animationDelay: "".concat(e, "s")
              }, d(e)),
              children: " "
            }, "".concat(t, "_sp").concat(o)));
          }
        }), (0, nC.jsxs)(o.Fragment, {
          children: [r ? (0, nC.jsx)("span", {
            style: r,
            children: a
          }) : a, t < D.length - 1 && (0, nC.jsx)("br", {})]
        }, "".concat(m, "_line_").concat(t));
      })
    }, m);
  }
  const b = (l || t.realTimings) && (null === a || void 0 === a ? void 0 : a.lineWords) && void 0 !== (null === a || void 0 === a ? void 0 : a.start),
    v = (null === a || void 0 === a ? void 0 : a.start) || 0;
  let E = 0,
    w = null,
    A = null;
  const k = e => .5 * e,
    B = t.lineByLine && "headline" !== f.id;
  if (t.zoomAfterAll) {
    let e = 0;
    ((null === a || void 0 === a ? void 0 : a.lineWords) || []).forEach(t => (t || []).forEach(t => {
      var n;
      const o = Number(null !== (n = null === t || void 0 === t ? void 0 : t.end) && void 0 !== n ? n : null === t || void 0 === t ? void 0 : t.start);
      Number.isFinite(o) && (e = Math.max(e, o - v));
    })), e > 0 || (e = Math.max(0, (Number(null === a || void 0 === a ? void 0 : a.end) || v) - v));
    const t = B ? k(Math.max(0, D.length - 1)) : 0;
    w = t, A = Math.max(t + .4, e);
  }
  const S = (0, nC.jsx)("span", {
    className: B ? "".concat(t.cssClass, " az-lines") : t.cssClass,
    style: {
      display: "inline"
    },
    children: D.map((e, n) => {
      const r = C(n),
        i = e.split(/\s+/).filter(Boolean),
        s = b ? a.lineWords[n] || [] : null,
        l = [];
      i.forEach((e, o) => {
        let r;
        const a = B ? 0 : o;
        r = b && s && s[a] ? Math.max(0, s[a].start - v) : (B ? n : E) * t.delayBase, E += 1;
        const u = f.headlineGlow || null;
        if (u && y(n)) {
          var c, p, h;
          const t = null === (c = f.line2Style) || void 0 === c ? void 0 : c.color,
            i = t && t.toLowerCase() !== String(u.color).toLowerCase() && t.toLowerCase() !== String((null === (p = ow("headline")) || void 0 === p || null === (h = p.line2Style) || void 0 === h ? void 0 : h.color) || "").toLowerCase() ? t : u.color,
            a = Mk(i),
            s = jk(e, i, null);
          l.push((0, nC.jsx)("span", {
            className: "word-span",
            style: F(F({
              display: "inline-block",
              animationDelay: "".concat(r, "s")
            }, u.stretchY ? {
              transform: "scaleY(".concat(u.stretchY, ")"),
              transformOrigin: "50% 100%",
              marginTop: "".concat((.9 * (u.stretchY - 1)).toFixed(2), "em")
            } : null), d(r)),
            children: (0, nC.jsx)("span", {
              style: F(F({
                display: "inline-block",
                filter: a,
                textShadow: "none"
              }, nk(s)), $y(e)),
              children: e
            })
          }, "".concat(n, "_").concat(o)));
        } else {
          const t = u && !y(n) ? ((e, t) => {
            if (!On.current) return F(F({}, e), {}, {
              textShadow: t
            });
            const n = yJ(t);
            return F(F({}, e), {}, n ? {
              filter: n,
              textShadow: "none"
            } : {
              textShadow: t
            });
          })({}, "0 2px 4px rgba(0,0,0,0.6)") : null;
          l.push((0, nC.jsx)("span", {
            className: "word-span",
            style: F(F({
              animationDelay: "".concat(r, "s")
            }, t), d(r)),
            children: e
          }, "".concat(n, "_").concat(o)));
        }
        o < i.length - 1 && l.push((0, nC.jsx)("span", {
          className: "word-span",
          style: F({
            animationDelay: "".concat(r, "s"),
            marginInlineEnd: Xy(e) ? "0.15em" : 0
          }, d(r)),
          children: " "
        }, "".concat(n, "_sp").concat(o)));
      });
      let p = r ? (0, nC.jsx)("span", {
        style: r,
        children: l
      }) : l;
      if (B) {
        var h;
        const e = k(n),
          t = Math.max(.3, (null !== (h = A) && void 0 !== h ? h : e + .8) - e);
        if (u) {
          const n = q$((c - e) / .25),
            o = Z$(.25, .6, .4, 1, q$((c - e) / t));
          p = (0, nC.jsx)("span", {
            style: {
              display: "inline-block",
              transformOrigin: "50% 60%",
              opacity: n,
              transform: "scale(".concat((.7 + .3 * o).toFixed(5), ")")
            },
            children: p
          });
        } else p = (0, nC.jsx)("span", {
          className: "az-line",
          style: {
            "--az-dur": "".concat(t, "s"),
            animationDelay: "".concat(e, "s")
          },
          children: p
        });
      }
      return (0, nC.jsxs)(o.Fragment, {
        children: [p, n < D.length - 1 && (0, nC.jsx)("br", {})]
      }, "".concat(m, "_line_").concat(n));
    })
  }, m);
  return null !== w ? (0, nC.jsx)("span", {
    className: u ? void 0 : "headline" === f.id ? "appear-zoom-wrap az-headline-zoom" : "appear-zoom-wrap",
    style: u ? {
      display: "inline-block",
      transformOrigin: "50% 50%",
      transform: "scale(".concat(("headline" === f.id ? .78 + .26 * q$((c - w) / Math.max(.3, A - w)) : .94 + .06 * Z$(.25, .6, .4, 1, q$((c - w) / Math.max(.3, A - w)))).toFixed(5), ")")
    } : {
      animationDelay: "".concat(w, "s"),
      animationDuration: "".concat(Math.max(.3, A - w), "s")
    },
    children: S
  }, "".concat(m, "_zoom")) : S;
};
const original=function (e) {
  var t, n, r, i;
  let s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
  if (!e) return null;
  const l = s ? s.block : Iu || lc.current,
    u = s ? s.settings : Us,
    c = s ? s.transition : hc,
    d = s ? s.wordByWord : gc,
    h = s ? s.captionScale : ku,
    f = s ? {
      current: s.block
    } : lc,
    D = s ? s.transitionAssignments || {} : Fi,
    m = !!s && !s.overlayEditable,
    g = On.current && !(null !== s && void 0 !== s && s.isOverlay),
    x = g ? Math.max(0, Ln - (null !== (t = null === l || void 0 === l ? void 0 : l.start) && void 0 !== t ? t : 0)) : 0,
    y = e => g ? {
      "--cap-delay": "".concat(e - x, "s")
    } : null,
    C = (null === l || void 0 === l ? void 0 : l.theme) || null || u || {},
    b = F(F({}, ow(C.id) || {}), Object.fromEntries(Object.entries(C).filter(e => null !== p(e, 2)[1]))),
    v = (e, t, n, o, r) => r ? (0, nC.jsx)("span", {
      className: "char-span",
      style: F(F({}, r), {}, {
        animationDelay: "".concat(t, "s")
      }, g ? {
        "--cap-delay": "".concat(o - Ln, "s")
      } : null),
      children: String(e)
    }) : ay(String(e)).map((e, r) => (0, nC.jsx)("span", {
      className: "char-span",
      style: F({
        animationDelay: "".concat(t + r * n, "s")
      }, g ? {
        "--cap-delay": "".concat(o + r * n - Ln, "s")
      } : null),
      children: e
    }, r)),
    E = e => e && e.backgroundImage && "none" !== e.backgroundImage ? {
      backgroundImage: e.backgroundImage,
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
      color: "transparent"
    } : null,
    w = (e, t, n, o, r, i) => {
      var a, u;
      const c = n && n.themeId && n.themeId !== b.id ? ow(n.themeId) : null;
      if (!c) return null;
      const d = a0(F(F({}, c), n.themeOverrides || {}), n.textCase);
      let p = [{
          word: e,
          start: o,
          end: r
        }],
        h = e;
      const f = n && n.groupId;
      if (f) {
        const e = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
          n = Array.isArray(null === l || void 0 === l ? void 0 : l.words) ? l.words : [],
          i = n.map((e, t) => t).filter(t => {
            var n;
            return (null === (n = Hr["".concat(e, ":").concat(t)]) || void 0 === n ? void 0 : n.groupId) === f;
          });
        if (i.length > 1) {
          if ("".concat(e, ":").concat(i[0]) !== t) return (0, nC.jsx)("span", {
            style: {
              display: "none"
            }
          });
          p = i.map(e => {
            var t, i, a, s, l;
            return {
              word: String((null === (t = n[e]) || void 0 === t ? void 0 : t.word) || ""),
              start: null !== (i = null === (a = n[e]) || void 0 === a ? void 0 : a.start) && void 0 !== i ? i : o,
              end: null !== (s = null === (l = n[e]) || void 0 === l ? void 0 : l.end) && void 0 !== s ? s : r
            };
          }), h = p.map(e => e.word).join(" ");
        }
      }
      const D = null !== (a = null === n || void 0 === n ? void 0 : n.mainWordRange) && void 0 !== a ? a : null === n || void 0 === n ? void 0 : n.mainWordIdx,
        m = s0(d, D),
        g = i || "pop-in",
        x = Number(null === l || void 0 === l ? void 0 : l.start),
        y = Number(null === l || void 0 === l ? void 0 : l.end),
        C = p0(m) ? Number(null === (u = p[0]) || void 0 === u ? void 0 : u.start) : NaN,
        v = !(Number.isFinite(C) && Number.isFinite(x) && C > x + .001) || Ln + .001 >= C,
        E = Number.isFinite(x) ? x : o,
        w = Number.isFinite(y) ? y : r,
        A = {
          block: {
            blockId: "".concat((null === l || void 0 === l ? void 0 : l.blockId) || "none", "_pw").concat(t),
            start: E,
            end: w,
            lineWords: f0(m, p, D),
            captionPos: {
              x: 50,
              y: 50
            },
            captionScale: 1
          },
          settings: m,
          transition: ty(g),
          wordByWord: !0,
          captionScale: 1,
          focused: !1,
          transitionAssignments: {},
          isOverlay: !0 === (null === s || void 0 === s ? void 0 : s.isOverlay)
        };
      return (0, nC.jsx)("span", {
        className: "pw-crisp",
        style: {
          fontFamily: cg(m.fontFamily, h, b.fontFamily),
          color: m.color || void 0,
          WebkitTextFillColor: "currentcolor",
          textShadow: "none",
          WebkitTextStroke: "0"
        },
        children: (0, nC.jsx)("span", {
          style: v ? void 0 : {
            visibility: "hidden"
          },
          children: Rc.current ? Rc.current(h0(m, p, D), A) : h
        }, v ? "pw-in" : "pw-pre")
      });
    };
  if (b.noCaption || "no-caption" === C.id || "no-caption" === (null === l || void 0 === l ? void 0 : l.themeId)) {
    return !s && !In && !On.current && To ? (0, nC.jsx)("span", {
      style: {
        fontFamily: "'Montserrat', sans-serif",
        fontSize: "12px",
        fontWeight: 600,
        letterSpacing: "0.04em",
        opacity: .85
      },
      children: "No caption"
    }) : null;
  }
  const A = (null === l || void 0 === l ? void 0 : l.blockId) || (null === (n = f.current) || void 0 === n ? void 0 : n.blockId) || "none",
    k = oy(null === c || void 0 === c ? void 0 : c.id),
    B = k ? PI(k) : Ai[A];
  if (!s && ry(null === c || void 0 === c ? void 0 : c.id) && J$(b) && Array.isArray(B) && B.length > 1) {
    const t = A,
      n = Kn.width || 360,
      o = Kn.height || 640,
      r = LI(B, n, o),
      i = zI(r),
      a = "capPath_".concat(t).concat(k ? "_".concat(k) : ""),
      s = k ? 1 : .6 * (h || 1);
    let u = Math.max(10, Math.round((b.fontSize || 36) * s * Math.min(1, n / 340)));
    const c = b.color || "#FFFFFF",
      d = b.fontFamily || "Arial",
      p = e => {
        const t = b.textCase;
        return "uppercase" === t ? e.toUpperCase() : "lowercase" === t ? e.toLowerCase() : e;
      },
      f = (null === l || void 0 === l ? void 0 : l.start) || 0,
      D = (null === l || void 0 === l ? void 0 : l.end) || f + 2;
    let m = [];
    const F = null === l || void 0 === l ? void 0 : l.lineWords;
    if (Array.isArray(F) && F.length ? F.forEach(e => (e || []).forEach(e => m.push(e))) : Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length && (m = l.words.slice()), !m.length) {
      const t = String(e).split(/\s+/).filter(Boolean),
        n = t.length ? (D - f) / t.length : 0;
      m = t.map((e, t) => ({
        word: e,
        start: f + t * n
      }));
    }
    const g = k ? "middle" : "start",
      x = k ? "50%" : .4 * u;
    if (k) {
      const e = m.map(e => {
          var t, n;
          return p(String(null !== (t = null !== (n = null === e || void 0 === e ? void 0 : e.word) && void 0 !== n ? n : null === e || void 0 === e ? void 0 : e.text) && void 0 !== t ? t : ""));
        }).join(" "),
        t = m.reduce((e, t) => {
          var n, o;
          return e + String(null !== (n = null !== (o = null === t || void 0 === t ? void 0 : t.word) && void 0 !== o ? o : null === t || void 0 === t ? void 0 : t.text) && void 0 !== n ? n : "").length + 1;
        }, -1),
        n = ((e, t) => {
          const n = "".concat(t, "\0").concat(e),
            o = IJ.get(n);
          if (void 0 !== o) return o;
          let r = 0;
          try {
            _J || "undefined" === typeof document || (_J = document.createElement("canvas").getContext("2d")), _J && (_J.font = t, r = _J.measureText(e).width || 0);
          } catch (i) {
            r = 0;
          }
          return ("undefined" === typeof document || !document.fonts || "loaded" === document.fonts.status) && IJ.set(n, r), r;
        })(e, "700 ".concat(u, "px ").concat(d)),
        o = Math.max(Math.max(0, t) * u * .52, n),
        i = .94 * (e => {
          if (!e || e.length < 2) return 0;
          let t = 0;
          for (let n = 1; n < e.length; n++) {
            const o = e[n].x - e[n - 1].x,
              r = e[n].y - e[n - 1].y;
            t += Math.hypot(o, r);
          }
          return t;
        })(r);
      o > i && o > 0 && (u = Math.max(10, Math.floor(u * (i / o))));
    }
    return (0, nC.jsxs)("svg", {
      "data-drawn-path": "1",
      width: n,
      height: o,
      viewBox: "0 0 ".concat(n, " ").concat(o),
      style: {
        position: "absolute",
        inset: 0,
        overflow: "visible",
        pointerEvents: "none"
      },
      children: [(0, nC.jsx)("defs", {
        children: (0, nC.jsx)("path", {
          id: a,
          d: i,
          fill: "none"
        })
      }), (0, nC.jsx)("text", {
        fill: c,
        fontFamily: d,
        fontSize: u,
        fontWeight: 700,
        dominantBaseline: "middle",
        textAnchor: g,
        style: {
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.55))"
        },
        children: (0, nC.jsx)("textPath", {
          href: "#".concat(a),
          startOffset: x,
          children: m.map((e, t) => {
            var n, o;
            const r = e && Number.isFinite(e.start) ? e.start : f,
              i = Ln >= r - 1e-4,
              a = p(String(null !== (n = null !== (o = null === e || void 0 === e ? void 0 : e.word) && void 0 !== o ? o : null === e || void 0 === e ? void 0 : e.text) && void 0 !== n ? n : ""));
            return (0, nC.jsxs)("tspan", {
              opacity: i ? 1 : 0,
              children: [t > 0 ? " " : "", a]
            }, "dp_".concat(t));
          })
        })
      })]
    });
  }
  const S = (null === l || void 0 === l ? void 0 : l.blockId) || (null === (r = f.current) || void 0 === r ? void 0 : r.blockId) || "none",
    j = !(!c || "default" === c.id || !c.cssClass),
    M = e => {
      if (!j || b.disableTransitions) return e;
      const t = "".concat(S, "_").concat(c.id);
      return (0, nC.jsx)("span", {
        className: c.cssClass,
        style: {
          display: "inline-block"
        },
        children: (0, nC.jsx)("span", {
          className: "block-anim-target",
          style: F({
            display: "inline-block"
          }, y(0)),
          children: e
        })
      }, t);
    },
    T = (null === l || void 0 === l ? void 0 : l.start) || 0,
    I = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
    _ = d && j && !b.disableTransitions && I,
    z = j && !b.disableTransitions && "char" === (null === c || void 0 === c ? void 0 : c.type),
    L = j && !b.disableTransitions && "char" !== (null === c || void 0 === c ? void 0 : c.type) && _,
    P = {
      n: 0
    },
    N = {
      n: 0
    },
    W = (null === c || void 0 === c ? void 0 : c.delayBase) || .04,
    R = (null === c || void 0 === c ? void 0 : c.delayBase) || .06,
    O = function (e, t) {
      let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "w",
        o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      if (z) return function (e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "c",
          o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        return ay(String(e)).map((e, r) => {
          const i = P.n++ * W;
          return (0, nC.jsx)("span", {
            className: "char-span",
            style: F(F({}, o), {}, {
              animationDelay: "".concat(i, "s")
            }, y(i)),
            children: e
          }, "".concat(n, "_").concat(t, "_").concat(r));
        });
      }(e, t, n, o);
      if (!L) return e;
      const r = _ && I ? I[t] || [] : null,
        i = String(e).split(/\s+/).filter(Boolean);
      return i.length ? i.map((e, a) => {
        const s = r && r[a],
          l = s ? Math.max(0, s.start - T) : N.n * R;
        return N.n += 1, (0, nC.jsxs)("span", {
          className: "word-span",
          style: F(F({}, o), {}, {
            fontSize: QJ(b, t),
            animationDelay: "".concat(l, "s")
          }, y(l)),
          children: [e, a < i.length - 1 ? " " : ""]
        }, "".concat(n, "_").concat(t, "_").concat(a));
      }) : e;
    },
    U = e => z || L ? (0, nC.jsx)("span", {
      className: c.cssClass,
      style: {
        display: "inline"
      },
      children: e
    }, "".concat(S, "_").concat(c.id, "_u")) : M(e),
    H = function (e, t, n) {
      const o = QJ(b, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
      return o && (t = F(F({}, t), {}, {
        fontSize: o
      })), !j || b.disableTransitions ? (0, nC.jsx)("span", {
        style: t,
        children: e
      }, n) : (0, nC.jsx)("span", {
        className: c.cssClass,
        style: {
          display: "inline-block"
        },
        children: (0, nC.jsx)("span", {
          className: "block-anim-target",
          style: F(F({}, t), y(0)),
          children: e
        })
      }, "".concat(S, "_").concat(c.id, "_").concat(n));
    },
    G = (z || _) && "anim-blur" !== (null === c || void 0 === c ? void 0 : c.cssClass),
    V = t => F(F({
      backgroundImage: t.backgroundImage,
      backgroundColor: "transparent",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
      color: "transparent"
    }, t.textShadow ? {
      textShadow: t.textShadow
    } : {}), $y(e));
  if (!m && null !== l && void 0 !== l && l.blockId && HJ(b) && !b.disableTransitions) return function () {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      r = !In && !On.current,
      i = Kn.width || 360,
      a = Kn.height || 640,
      s = b.color || "#FFFFFF",
      u = String(e).split("\n").map(e => e.replace(/\r/g, "")),
      p = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      h = (d || !!b.handwritten) && p && void 0 !== (null === l || void 0 === l ? void 0 : l.start),
      f = c && "default" !== c.id && c.cssClass ? c : null,
      D = b.line2Style || null,
      m = Array.isArray(b.lineFonts) ? b.lineFonts : null,
      g = b.handwritten ? dB(u.flatMap(e => e.split(/\s+/).filter(Boolean)), t, Hr) : null,
      x = !!b.bubble,
      C = !!b.tornPaper,
      v = x || C,
      E = b.textCase || (x ? "capitalize" : "none"),
      w = e => "uppercase" === E ? e.toUpperCase() : "lowercase" === E ? e.toLowerCase() : "capitalize" === E ? e.replace(/(^|\s+)(\S)/g, (e, t, n) => t + n.toUpperCase()) : e;
    let A = "all";
    const k = (e, t, n) => x ? (0, nC.jsx)(ww, {
        text: e,
        fillColor: t,
        outlineColor: qE(b),
        textCase: "none"
      }) : (0, nC.jsx)(sA, {
        text: e,
        fontFamily: n || b.fontFamily || "Archivo Black",
        fillColor: t,
        paperColor: b.tornPaperColor || nA,
        shadowColor: b.tornShadowColor || oA,
        textCase: "none",
        layer: A,
        castShadow: "all" === A
      }),
      B = t => {
        const n = $y(e);
        if (b.shineColors) {
          const e = !(null === D || void 0 === D || !D.shineColors);
          return e && 0 === t ? {
            color: s,
            WebkitTextFillColor: s
          } : F(F({}, (e => ({
            backgroundImage: "linear-gradient(105deg, ".concat(e.base, " 0%, ").concat(e.base, " 32%, ").concat(e.shine, " 42%, ").concat(e.base, " 52%, ").concat(e.base, " 82%, ").concat(e.shine, " 92%, ").concat(e.base, " 100%)"),
            backgroundColor: "transparent",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            textShadow: "0 0 8px ".concat(e.glow, ", 0 0 20px ").concat(e.glow)
          }))(e ? D.shineColors : b.shineColors)), n);
        }
        if (b.fusionColors) {
          const e = !(null === D || void 0 === D || !D.fusionColors);
          return e && 0 === t ? {
            color: s,
            WebkitTextFillColor: s
          } : F(F({}, y0(e ? D.fusionColors : b.fusionColors)), n);
        }
        if (Array.isArray(b.gradientColors) && b.gradientColors.length >= 2 && !D) return F(F({}, (e => {
          const t = e.gradientColors || [],
            n = "vertical" === e.gradientDirection ? "180deg" : "90deg",
            o = e.glowEffect ? e.glowColor || t[0] : null;
          return F({
            backgroundImage: "linear-gradient(".concat(n, ", ").concat(t.join(", "), ")"),
            backgroundColor: "transparent",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent"
          }, o ? {
            textShadow: "0 0 8px ".concat(o, ", 0 0 18px ").concat(o)
          } : {});
        })(b)), n);
        if (D && t > 0) {
          const e = D.color || s;
          let t = {
            color: e,
            WebkitTextFillColor: e,
            textTransform: D.textCase || D.textTransform || void 0
          };
          if (D.textShadow) if (On.current) {
            const e = yJ(D.textShadow);
            e && (t = F(F({}, t), {}, {
              filter: e,
              display: "inline-block"
            }));
          } else t = F(F({}, t), {}, {
            textShadow: D.textShadow
          });
          return t;
        }
        return {
          color: s,
          WebkitTextFillColor: s
        };
      };
    let S = 0,
      j = 0;
    const M = (e, t, n, o) => {
        if (n && "char" === n.type) {
          const t = n.delayBase || .04;
          return (0, nC.jsx)("span", {
            className: n.cssClass,
            style: {
              display: "inline-block"
            },
            children: ay(e).map((e, n) => {
              const r = j++ * t;
              return (0, nC.jsx)("span", {
                className: "char-span",
                style: F(F({}, o), {}, {
                  animationDelay: "".concat(r, "s")
                }, y(r)),
                children: e
              }, n);
            })
          });
        }
        return n ? (0, nC.jsx)("span", {
          className: n.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, nC.jsx)("span", {
            className: "word-span",
            style: F(F({}, o), {}, {
              display: "inline-block",
              animationDelay: "".concat(t, "s")
            }, y(t)),
            children: e
          })
        }) : (0, nC.jsx)("span", {
          style: F(F({}, o), {}, {
            display: "inline-block"
          }),
          children: e
        });
      },
      T = (e, t, n, o, r) => {
        const i = w(e);
        if (n && "char" === n.type) {
          const e = n.delayBase || .04,
            t = C ? "0.2em" : "0em";
          return (0, nC.jsx)("span", {
            className: n.cssClass,
            style: {
              display: "inline-block"
            },
            children: ay(i).map((n, i) => {
              const a = j++ * e;
              return " " === n ? (0, nC.jsx)("span", {
                className: "char-span",
                style: F({
                  display: "inline-block",
                  width: C ? "0.25em" : "0.32em",
                  animationDelay: "".concat(a, "s")
                }, y(a))
              }, i) : (0, nC.jsx)("span", {
                className: "char-span",
                style: F({
                  display: "inline-block",
                  verticalAlign: "baseline",
                  marginLeft: t,
                  marginRight: t,
                  animationDelay: "".concat(a, "s")
                }, y(a)),
                children: k(n, o, r)
              }, i);
            })
          });
        }
        return n ? (0, nC.jsx)("span", {
          className: n.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, nC.jsx)("span", {
            className: "word-span",
            style: F({
              display: "inline-block",
              animationDelay: "".concat(t, "s")
            }, y(t)),
            children: k(i, o, r)
          })
        }) : k(i, o, r);
      },
      I = function (e, o) {
        const c = "paper" === (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "all"),
          d = String(e).split(/\s+/).filter(Boolean),
          x = p && p[o] || [],
          C = [];
        return d.forEach((e, n) => {
          var r;
          let i = n;
          for (let t = 0; t < o; t += 1) i += String(u[t]).split(/\s+/).filter(Boolean).length;
          const a = "".concat(t, ":").concat(i),
            s = null === (r = Hr[a]) || void 0 === r ? void 0 : r.groupId,
            l = C[C.length - 1];
          s && l && l.gid === s ? (l.words.push(e), l.keys.push(a), l.timings.push(x[n] || null)) : C.push({
            gid: s,
            words: [e],
            keys: [a],
            timings: [x[n] || null],
            first: n
          });
        }), C.map((e, u) => {
          var d;
          const p = e.keys[0],
            x = e.words.join(" "),
            E = Number(String(p).slice(String(p).lastIndexOf(":") + 1)),
            w = Hr[p] || null,
            A = r && e.keys.some(e => e === ti || ri.includes(e)),
            k = r && e.keys.includes(ti),
            j = e.timings[0],
            I = e.timings[e.timings.length - 1];
          let _;
          _ = h && j ? Math.max(0, j.start - n) : S * ((null === f || void 0 === f ? void 0 : f.delayBase) || .06), S += e.words.length;
          let z = f;
          if (w && void 0 !== w.transition) if (w.transition && "none" !== w.transition && "default" !== w.transition) {
            const e = ty(w.transition);
            z = e && e.cssClass ? e : null;
          } else z = null;
          const L = w && "number" === typeof w.scale ? w.scale : 1,
            P = w && "number" === typeof w.rotation ? w.rotation : 0,
            N = w && "number" === typeof w.dx ? w.dx : 0,
            W = w && "number" === typeof w.dy ? w.dy : 0,
            R = "translate(".concat(N / 100 * i, "px, ").concat(W / 100 * a, "px) scale(").concat(L, ") rotate(").concat(P, "deg)"),
            O = m && m[o] || (D && o > 0 ? D.fontFamily : void 0) || void 0,
            U = w && w.fontFamily || O || void 0;
          let H = w && w.color ? {
            color: w.color,
            WebkitTextFillColor: w.color
          } : B(o);
          H = F(F({}, H), {}, {
            fontFamily: cg(U, x, b.fontFamily)
          });
          const G = QJ(b, o);
          let V;
          G && (H = F(F({}, H), {}, {
            fontSize: G
          }));
          const q = w && w.themeId && w.themeId !== b.id ? ow(w.themeId) : null,
            Z = q ? a0(s0(F(F({}, q), w.themeOverrides || {}), null !== (d = null === w || void 0 === w ? void 0 : w.mainWordRange) && void 0 !== d ? d : null === w || void 0 === w ? void 0 : w.mainWordIdx), null === w || void 0 === w ? void 0 : w.textCase) : null;
          if (w && w.alive) {
            const e = In || On.current ? Math.floor(Math.max(0, Ln - n) / b0) % C0.length : Zi % C0.length;
            V = (0, nC.jsxs)("span", {
              style: {
                position: "relative",
                display: "inline-block"
              },
              children: [(0, nC.jsx)("span", {
                "aria-hidden": "true",
                style: {
                  visibility: "hidden",
                  display: "inline-block",
                  whiteSpace: "nowrap"
                },
                children: x
              }), (0, nC.jsx)("span", {
                style: F(F({
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  whiteSpace: "nowrap",
                  transform: R,
                  transformOrigin: "center center"
                }, H), {}, {
                  fontFamily: cg("'".concat(C0[e], "'"), x)
                }),
                children: x
              })]
            });
          } else if (Z) {
            var Y, Q, K, X, $, J;
            const o = null !== (Y = j && j.start) && void 0 !== Y ? Y : n,
              r = null !== (Q = I && I.end) && void 0 !== Q ? Q : null !== (K = null === l || void 0 === l ? void 0 : l.end) && void 0 !== K ? K : n,
              i = e.words.map((t, n) => {
                var i, a;
                return {
                  word: t,
                  start: null !== (i = e.timings[n] && e.timings[n].start) && void 0 !== i ? i : o,
                  end: null !== (a = e.timings[n] && e.timings[n].end) && void 0 !== a ? a : r
                };
              }),
              a = Number(null === l || void 0 === l ? void 0 : l.start),
              s = Number(null === l || void 0 === l ? void 0 : l.end),
              u = p0(Z) ? Number(null === (X = i[0]) || void 0 === X ? void 0 : X.start) : NaN,
              c = !(Number.isFinite(u) && Number.isFinite(a) && u > a + .001) || Ln + .001 >= u,
              d = {
                block: {
                  blockId: "".concat(t, "_pw").concat(E),
                  start: Number.isFinite(a) ? a : o,
                  end: Number.isFinite(s) ? s : r,
                  lineWords: f0(Z, i, null !== ($ = null === w || void 0 === w ? void 0 : w.mainWordRange) && void 0 !== $ ? $ : null === w || void 0 === w ? void 0 : w.mainWordIdx),
                  captionPos: {
                    x: 50,
                    y: 50
                  },
                  captionScale: 1
                },
                settings: Z,
                transition: ty(z ? z.id : "pop-in"),
                wordByWord: !0,
                captionScale: 1,
                focused: !1,
                transitionAssignments: {},
                isOverlay: !1
              };
            V = (0, nC.jsx)("span", {
              className: "pw-crisp",
              style: {
                fontFamily: cg(Z.fontFamily, x, b.fontFamily),
                color: Z.color || void 0,
                WebkitTextFillColor: "currentcolor",
                textShadow: "none",
                WebkitTextStroke: "0"
              },
              children: (0, nC.jsx)("span", {
                style: c ? void 0 : {
                  visibility: "hidden"
                },
                children: Rc.current ? Rc.current(h0(Z, i, null !== (J = null === w || void 0 === w ? void 0 : w.mainWordRange) && void 0 !== J ? J : null === w || void 0 === w ? void 0 : w.mainWordIdx), d) : x
              }, c ? "pw-in" : "pw-pre")
            });
          } else if (v) V = T(x, _, z, w && w.color || s, U);else if (b.handwritten) {
            const e = pB(b, w, g && g.has(E), "".concat(t, ":").concat(E), g);
            e.hwBold && (H = F(F({}, H), {}, {
              WebkitTextStroke: "0.05em currentColor",
              paintOrder: "stroke fill",
              textShadow: "none"
            })), e.hwHighlight && (H = F(F({}, H), {}, {
              textShadow: "none"
            })), V = (0, nC.jsx)(DB, {
              ov: e,
              markColor: w && w.hwMarkColor || b.handwrittenMarkColor || "#2f6bff",
              animate: !0,
              drawDelay: _,
              seek: y(_),
              children: M(x, _, z, H)
            }), z || (V = (0, nC.jsx)("span", {
              className: "hw-pop",
              style: F({
                display: "inline-block",
                animationDelay: "".concat(_, "s")
              }, y(_)),
              children: V
            }));
          } else V = M(x, _, z, H);
          return (0, nC.jsxs)("span", F(F({}, c ? {
            "aria-hidden": "true"
          } : {
            "data-solo-key": p,
            "data-bp-main": D && o > 0 ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: r ? t => Cd(t, p, e.keys) : void 0,
            onTouchStart: r ? t => Cd(t, p, e.keys) : void 0
          }), {}, {
            style: F(F(F({}, w && w.textCase ? {
              textTransform: "none" === w.textCase ? "none" : w.textCase
            } : null), {}, {
              display: "inline-block",
              position: "relative"
            }, e.keys.length > 1 ? {
              whiteSpace: "pre"
            } : null), {}, {
              touchAction: "none",
              fontFamily: cg(U, x, b.fontFamily),
              marginInlineEnd: u < C.length - 1 ? "".concat(Jy(e.words[e.words.length - 1]), "em") : 0,
              transform: w && w.alive ? "none" : R,
              transformOrigin: "center center",
              cursor: r ? "move" : "default",
              touchAction: "none",
              outline: A && !c ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              zIndex: w ? 2 : 1,
              pointerEvents: r && !c ? "auto" : "none"
            }),
            children: [V, k && !c && (0, nC.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => vd(e, p),
              onTouchStart: e => vd(e, p),
              style: {
                position: "absolute",
                right: "-9px",
                bottom: "-9px",
                width: "18px",
                height: "18px",
                borderRadius: "50%",
                background: "#FFFFFF",
                border: "1px solid rgba(17,24,39,0.22)",
                boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
                cursor: "se-resize",
                zIndex: 30,
                touchAction: "none"
              },
              title: "Resize"
            })]
          }), c ? "p_".concat(p) : p);
        });
      },
      _ = (e, t) => {
        const n = S,
          o = j;
        A = "paper";
        const r = I(e, t, "paper");
        A = "fill", S = n, j = o;
        const i = I(e, t, "fill");
        return A = "all", (0, nC.jsxs)("span", {
          style: {
            position: "relative",
            display: "inline-block",
            whiteSpace: "nowrap"
          },
          children: [(0, nC.jsx)("span", {
            "aria-hidden": "true",
            style: {
              position: "absolute",
              left: 0,
              top: 0,
              whiteSpace: "nowrap",
              pointerEvents: "none",
              filter: "drop-shadow(0 0.07em 0.05em ".concat(b.tornShadowColor || oA, ")")
            },
            children: r
          }), i]
        });
      };
    return (0, nC.jsx)("span", {
      style: {
        display: "inline-block",
        textAlign: "center",
        lineHeight: 1.3
      },
      children: u.map((e, t) => (0, nC.jsxs)(o.Fragment, {
        children: [C ? _(e, t) : I(e, t), t < u.length - 1 && (0, nC.jsx)("br", {})]
      }, "ewl_".concat(t)))
    }, "ew_".concat(t));
  }();
  if (b.cursive) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = String(e).split("\n"),
      o = [];
    n.forEach((e, t) => {
      String(e).split(/\s+/).filter(Boolean).forEach((e, n) => o.push({
        w: e,
        li: t,
        i: n
      }));
    });
    const r = new Set(o.map((e, t) => t).filter(e => {
      var n;
      return !(null === (n = Hr["".concat(t, ":").concat(e)]) || void 0 === n || !n.cursive);
    }));
    if (!r.size && void 0 !== b.cursivePick && null !== b.cursivePick) {
      const e = u0(b.cursivePick, o.length);
      if (e) for (let t = e[0]; t <= e[1]; t += 1) r.add(t);
    }
    r.size || r.add(iB(o.map(e => e.w), t));
    const i = rB(b),
      a = oB(b),
      s = e => {
        if (On.current && e.textShadow && "none" !== e.textShadow) {
          const t = yJ(e.textShadow);
          if (t) return F(F({}, e), {}, {
            filter: t,
            textShadow: "none"
          });
        }
        return e;
      },
      u = !In && !On.current && !m,
      d = c && "default" !== c.id && c.cssClass ? c : null,
      p = (null === l || void 0 === l ? void 0 : l.start) || 0,
      h = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      f = Kn.width || 360,
      D = Kn.height || 640;
    let g = 0,
      C = 0;
    const v = (e, n, o) => {
      var c, m, v;
      const E = "".concat(t, ":").concat(n),
        A = Hr[E] || null,
        k = r.has(n),
        B = u && ti === E;
      let S = d;
      if (A && void 0 !== A.transition) if (A.transition && "none" !== A.transition && "default" !== A.transition) {
        const e = ty(A.transition);
        S = e && e.cssClass ? e : null;
      } else S = null;
      const j = h && h[e.li] ? h[e.li][e.i] : null,
        M = w(e.w, E, A, null !== (c = j && j.start) && void 0 !== c ? c : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (m = j && j.end) && void 0 !== m ? m : null !== (v = null === l || void 0 === l ? void 0 : l.end) && void 0 !== v ? v : (null === l || void 0 === l ? void 0 : l.start) || 0, A && A.transition),
        T = j ? Math.max(0, (Number(j.start) || p) - p) : 0,
        I = b.cursiveGlow ? 0 : j ? T : C * ((null === d || void 0 === d ? void 0 : d.delayBase) || .06);
      C += 1;
      const _ = A && "number" === typeof A.dx ? A.dx : 0,
        z = A && "number" === typeof A.dy ? A.dy : 0,
        L = A && "number" === typeof A.scale && A.scale > 0 ? A.scale : 1,
        P = A && "number" === typeof A.rotation ? A.rotation : 0,
        N = _ || z || 1 !== L || P ? "translate(".concat(_ / 100 * f, "px, ").concat(z / 100 * D, "px) scale(").concat(L, ") rotate(").concat(P, "deg)") : void 0;
      let W,
        R = F({}, k ? a : i);
      if (k && b.cursiveGlow && (R = F(F({}, R), {}, {
        fontSize: "1.3em",
        fontWeight: 500
      })), A && A.color && (R = F(F({}, R), {}, {
        color: A.color,
        WebkitTextFillColor: A.color
      })), R.fontFamily = cg(k ? R.fontFamily : (null === A || void 0 === A ? void 0 : A.fontFamily) || b.fontFamily, e.w, b.fontFamily), R = s(R), S && "char" === S.type) {
        const t = S.delayBase || .04;
        W = (0, nC.jsx)("span", {
          className: S.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, nC.jsx)("span", {
            style: R,
            children: ay(e.w).map((e, n) => {
              const o = g++ * t;
              return (0, nC.jsx)("span", {
                className: "char-span",
                style: F({
                  display: "inline",
                  animationDelay: "".concat(o, "s")
                }, y(o)),
                children: e
              }, n);
            })
          })
        });
      } else W = S ? (0, nC.jsx)("span", {
        className: S.cssClass,
        style: {
          display: "inline-block"
        },
        children: (0, nC.jsx)("span", {
          className: "word-span",
          style: F(F({}, R), {}, {
            animationDelay: "".concat(I, "s")
          }, y(I)),
          children: e.w
        })
      }) : (0, nC.jsx)("span", {
        style: R,
        children: e.w
      });
      return (0, nC.jsx)("span", {
        "data-solo-key": E,
        onMouseDown: u ? e => Cd(e, E) : void 0,
        onTouchStart: u ? e => Cd(e, E) : void 0,
        style: F(F({}, A && A.textCase ? {
          textTransform: "none" === A.textCase ? "none" : A.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          marginRight: o ? 0 : "0.3em",
          transform: N,
          transformOrigin: "center",
          outline: B ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          touchAction: u ? "none" : void 0,
          cursor: u ? "pointer" : "default",
          pointerEvents: u ? "auto" : "none"
        }),
        children: M || (k && b.cursiveGlow ? (() => {
          const t = ((e, t) => {
              const n = String(e || "#ffffff").replace("#", ""),
                o = 3 === n.length ? n.split("").map(e => e + e).join("") : n.padEnd(6, "f"),
                r = e => parseInt(o.slice(e, e + 2), 16) || 255;
              return "rgba(".concat(r(0), ",").concat(r(2), ",").concat(r(4), ",").concat(t, ")");
            })(A && A.color || b.cursiveColor || "#FFFFFF", .95),
            n = On.current,
            o = n ? Math.max(0, Math.min(1, (x - T) / .35)) : null,
            r = (r, i) => (0, nC.jsx)("span", {
              "aria-hidden": "true",
              "data-export-keep": "1",
              className: n ? void 0 : "cursive-glow-layer",
              style: F(F({}, R), {}, {
                position: "absolute",
                left: 0,
                top: 0,
                pointerEvents: "none",
                color: t,
                WebkitTextFillColor: t,
                textShadow: "none",
                filter: "blur(".concat(r, "em)")
              }, n ? {
                opacity: o,
                animation: "none"
              } : {
                animationDelay: "".concat(T, "s")
              }),
              children: e.w
            }, i);
          return (0, nC.jsxs)("span", {
            style: {
              position: "relative",
              display: "inline-block"
            },
            children: [r(.06, "g1"), r(.18, "g2"), r(.42, "g3"), (0, nC.jsx)("span", {
              style: {
                position: "relative"
              },
              children: W
            })]
          });
        })() : W)
      }, E);
    };
    let E = 0;
    return (0, nC.jsx)("span", {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1.15,
        gap: "0.05em"
      },
      children: n.map((e, t) => {
        const n = String(e).split(/\s+/).filter(Boolean);
        if (!n.length) return null;
        const r = n.map((e, t) => {
          const r = o[E],
            i = v(r, E, t === n.length - 1);
          return E += 1, i;
        });
        return (0, nC.jsx)("span", {
          style: {
            display: "flex",
            flexWrap: "nowrap",
            whiteSpace: "nowrap",
            alignItems: "baseline",
            justifyContent: "center"
          },
          children: r
        }, "cline_".concat(t));
      })
    }, "cursive_".concat(t));
  }
  if (b.smoothFusion) {
    const t = (e, t, n) => {
        const o = parseInt(e.slice(1), 16),
          r = parseInt(t.slice(1), 16),
          i = o >> 16 & 255,
          a = o >> 8 & 255,
          s = 255 & o,
          l = r >> 16 & 255,
          u = r >> 8 & 255,
          c = 255 & r;
        return "#" + [Math.round(i + (l - i) * n), Math.round(a + (u - a) * n), Math.round(s + (c - s) * n)].map(e => e.toString(16).padStart(2, "0")).join("");
      },
      n = n => {
        const o = n.peak,
          r = n.mid,
          i = n.dark,
          a = t(r, o, .7),
          s = t(r, i, .5);
        return F({
          backgroundImage: "linear-gradient(90deg, ".concat(a, " 0%, ").concat(r, " 22%, ").concat(o, " 45%, ").concat(o, " 58%, ").concat(s, " 82%, ").concat(i, " 100%)"),
          backgroundColor: "transparent",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: "none",
          display: "inline-block",
          letterSpacing: "-0.02em"
        }, $y(e));
      },
      o = b.fusionColors || {
        peak: "#fdf955",
        mid: "#9cd843",
        dark: "#387320"
      },
      r = "#FFFFFF",
      i = "#FFFFFF",
      a = String(e).split("\n").filter(e => void 0 !== e);
    let s = "",
      u = "",
      h = "";
    if (a.length >= 3) {
      var q = [a[0], a[1], a[2]];
      s = q[0], u = q[1], h = q[2];
    } else if (2 === a.length) {
      var Z = p(a, 2);
      s = Z[0], u = Z[1];
    } else 1 === a.length && (u = a[0]);
    const f = (e, t) => {
        const n = String(e),
          o = P$(b, t, "capitalize");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()).replace(/\B\w/g, e => e.toLowerCase()) : n;
      },
      D = e => {
        if (On.current && e.textShadow && "none" !== e.textShadow) {
          const t = yJ(e.textShadow);
          if (t) return F(F({}, e), {}, {
            filter: t,
            textShadow: "none"
          });
        }
        return e;
      },
      g = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      x = t => cg(g[t], e, b.fontFamily),
      C = (t, n) => D({
        display: "inline-block",
        color: t,
        WebkitTextFillColor: t,
        fontSize: "56%",
        fontWeight: 600,
        letterSpacing: "0.05em",
        lineHeight: 1,
        whiteSpace: "nowrap",
        fontFamily: cg(n, e),
        padding: "0 0.25em",
        textShadow: "0 1px 6px rgba(0,0,0,0.55)"
      }),
      v = e => ({
        color: e,
        WebkitTextFillColor: e
      }),
      E = {
        display: "inline-block",
        fontSize: "1.32em",
        fontWeight: 900,
        lineHeight: 1.04,
        whiteSpace: "nowrap",
        letterSpacing: "-0.02em",
        fontFamily: x(1),
        padding: "0 0.1em"
      },
      A = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      k = !In && !On.current && !m,
      B = c && "default" !== c.id && c.cssClass ? c : null;
    let S = 0,
      j = 0,
      M = 0;
    const T = (Array.isArray(null === l || void 0 === l ? void 0 : l.lineWords) ? l.lineWords : []).flat(),
      I = Number(null === l || void 0 === l ? void 0 : l.start) || 0,
      _ = e => (0, nC.jsx)("span", {
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "stretch",
          lineHeight: 1,
          gap: 0
        },
        children: e
      }, "smoothfusion_".concat(A)),
      z = (e, t, n) => (0, nC.jsx)("span", {
        style: F(F({}, C(e)), {}, {
          alignSelf: t,
          [n]: "-0.05em",
          visibility: "hidden"
        }),
        children: "\xa0"
      }),
      L = (e, t, r, i, a, s) => {
        var u;
        const c = Hr[t] || null,
          p = T[s] || null,
          h = p ? Number(p.start) : NaN,
          f = !(!d || !Number.isFinite(h)),
          D = k && ti === t,
          m = w(e, t, c, Number.isFinite(h) ? h : (null === l || void 0 === l ? void 0 : l.start) || 0, p && Number.isFinite(Number(p.end)) ? Number(p.end) : null !== (u = null === l || void 0 === l ? void 0 : l.end) && void 0 !== u ? u : (null === l || void 0 === l ? void 0 : l.start) || 0, c && c.transition);
        let g = B;
        if (c && void 0 !== c.transition) if (c.transition && "none" !== c.transition && "default" !== c.transition) {
          const e = ty(c.transition);
          g = e && e.cssClass && "char" !== e.type ? e : null;
        } else g = null;
        const x = c && "number" === typeof c.dx ? c.dx : 0,
          C = c && "number" === typeof c.dy ? c.dy : 0,
          b = c && "number" === typeof c.scale && c.scale > 0 ? c.scale : 1,
          E = c && c.color ? c.color : null,
          A = c && "number" === typeof c.rotation ? c.rotation : 0,
          M = Kn.width || 360,
          _ = Kn.height || 640,
          z = x || C || 1 !== b || A ? "translate(".concat(x / 100 * M, "px, ").concat(C / 100 * _, "px) scale(").concat(b, ") rotate(").concat(A, "deg)") : void 0;
        i = E || i;
        const L = j * ((null === B || void 0 === B ? void 0 : B.delayBase) || .06);
        j += 1;
        const P = f ? Math.max(0, h - I) : L;
        let N;
        if (g && "char" === g.type) {
          const t = g.delayBase || .04;
          let a = 0;
          const s = () => {
            const e = S++ * t;
            return f ? P + a++ * t : e;
          };
          N = r ? (0, nC.jsx)("span", {
            className: g.cssClass,
            style: {
              display: "inline-block"
            },
            children: (0, nC.jsx)("span", {
              className: E ? void 0 : "clip-text-gradient",
              style: E ? {
                color: E,
                WebkitTextFillColor: E,
                display: "inline-block"
              } : F(F({}, n(o)), {}, {
                display: "inline-block"
              }),
              children: ay(e).map((e, t) => {
                const n = s();
                return (0, nC.jsx)("span", {
                  className: "char-span",
                  style: F({
                    display: "inline",
                    animationDelay: "".concat(n, "s")
                  }, y(n)),
                  children: e
                }, t);
              })
            })
          }) : (0, nC.jsx)("span", {
            className: g.cssClass,
            style: {
              display: "inline-block"
            },
            children: ay(e).map((e, t) => {
              const n = s();
              return (0, nC.jsx)("span", {
                className: "char-span",
                style: F(F({}, v(i)), {}, {
                  animationDelay: "".concat(n, "s")
                }, y(n)),
                children: e
              }, t);
            })
          });
        } else if (g) {
          const t = E ? {
            color: E,
            WebkitTextFillColor: E
          } : r ? y0(o) : v(i);
          N = (0, nC.jsx)("span", {
            className: g.cssClass,
            style: {
              display: "inline-block"
            },
            children: (0, nC.jsx)("span", {
              className: "word-span",
              style: F(F({}, t), {}, {
                display: "inline-block",
                animationDelay: "".concat(P, "s")
              }, y(P)),
              children: e
            })
          });
        } else {
          const t = E ? {
            color: E,
            WebkitTextFillColor: E,
            display: "inline-block"
          } : r ? n(o) : F(F({}, v(i)), {}, {
            display: "inline-block"
          });
          N = (0, nC.jsx)("span", {
            style: t,
            children: e
          });
        }
        return (0, nC.jsxs)("span", {
          "data-solo-key": t,
          "data-bp-main": r ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: k ? e => bd(e, t) : void 0,
          onTouchStart: k ? e => Cd(e, t) : void 0,
          style: F(F({}, c && c.textCase ? {
            textTransform: "none" === c.textCase ? "none" : c.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            marginRight: a ? "0.28em" : 0,
            transform: z,
            transformOrigin: "center",
            outline: D ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            cursor: k ? "move" : "default",
            touchAction: "none",
            pointerEvents: k ? "auto" : "none"
          }),
          children: [m || N, D && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, t),
            onTouchStart: e => vd(e, t),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, t);
      },
      P = (e, t, n, o) => {
        const r = String(e).split(/\s+/).filter(Boolean);
        return r.map((e, i) => {
          const a = M++;
          return L(f(e, o), "".concat(A, ":").concat(a), t, n, i < r.length - 1, a);
        });
      },
      N = s ? P(s, !1, r, 0) : null,
      W = u ? P(u, !0, "#FFFFFF", 1) : null,
      R = h ? P(h, !1, i, 2) : null;
    return _((0, nC.jsxs)(nC.Fragment, {
      children: [N ? (0, nC.jsx)("span", {
        style: F(F({}, C(r, x(0))), {}, {
          alignSelf: "flex-start",
          textAlign: "left",
          marginBottom: "-0.05em"
        }),
        children: N
      }, "sfl0") : z(r, "flex-start", "marginBottom"), W ? (0, nC.jsx)("span", {
        style: F(F({}, E), {}, {
          alignSelf: "center",
          textAlign: "center"
        }),
        children: W
      }, "sfl1") : (0, nC.jsx)("span", {
        style: F(F({}, E), {}, {
          alignSelf: "center",
          textAlign: "center",
          visibility: "hidden"
        }),
        children: "\xa0"
      }, "sfl1"), R ? (0, nC.jsx)("span", {
        style: F(F({}, C(i, x(2))), {}, {
          alignSelf: "flex-end",
          textAlign: "right",
          marginTop: "-0.05em"
        }),
        children: R
      }, "sfl2") : z(i, "flex-end", "marginTop")]
    }));
  }
  if (b.shineColors) {
    var Y;
    const t = t => F({
        backgroundImage: "linear-gradient(105deg, ".concat(t.base, " 0%, ").concat(t.base, " 32%, ").concat(t.shine, " 42%, ").concat(t.base, " 52%, ").concat(t.base, " 82%, ").concat(t.shine, " 92%, ").concat(t.base, " 100%)"),
        backgroundColor: "transparent",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        textShadow: "0 0 8px ".concat(t.glow, ", 0 0 20px ").concat(t.glow),
        letterSpacing: "1px",
        display: "inline-block",
        padding: "0 4px",
        filter: "none"
      }, $y(e)),
      n = b.shineColors,
      r = {
        color: b.color || "#FFFFFF",
        WebkitTextFillColor: b.color || "#FFFFFF"
      };
    if (null !== (Y = b.line2Style) && void 0 !== Y && Y.shineColors) {
      const n = String(e).split("\n"),
        i = b.line2Style.shineColors,
        a = b.line2Style.textCase || b.line2Style.textTransform || "lowercase";
      return G ? U((0, nC.jsx)(nC.Fragment, {
        children: n.map((e, s) => (0, nC.jsxs)(o.Fragment, {
          children: [0 === s ? (0, nC.jsx)("span", {
            style: r,
            children: O(e, s, "sh1_".concat(s), r)
          }) : (0, nC.jsx)("span", {
            style: {
              textTransform: a
            },
            children: O(e, s, "sh2_".concat(s), V(t(i)))
          }), s < n.length - 1 && (0, nC.jsx)("br", {})]
        }, s))
      })) : (0, nC.jsx)(nC.Fragment, {
        children: n.map((e, s) => (0, nC.jsxs)(o.Fragment, {
          children: [0 === s ? H(e, F({
            display: "inline-block",
            letterSpacing: "-1px"
          }, r), "sh1_".concat(s), s) : H(e, F(F({}, t(i)), {}, {
            textTransform: a
          }), "sh2_".concat(s), s), s < n.length - 1 && (0, nC.jsx)("br", {})]
        }, s))
      });
    }
    return G ? U(O(e, 0, "sh", V(t(n)))) : H(e, t(n), "sh");
  }
  if (Array.isArray(b.gradientColors) && b.gradientColors.length >= 2 && !b.line2Style) {
    const t = "vertical" === b.gradientDirection ? "180deg" : "90deg",
      n = b.gradientColors,
      r = b.glowEffect ? b.glowColor || n[0] : null,
      i = F(F({
        backgroundImage: "linear-gradient(".concat(t, ", ").concat(n.join(", "), ")"),
        backgroundColor: "transparent",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent",
        display: "inline-block",
        filter: "none"
      }, r ? {
        textShadow: "0 0 8px ".concat(r, ", 0 0 18px ").concat(r)
      } : {}), $y(e)),
      a = String(e).split("\n");
    return G ? U((0, nC.jsx)(nC.Fragment, {
      children: a.map((e, t) => (0, nC.jsxs)(o.Fragment, {
        children: [O(e, t, "grad_".concat(t), V(i)), t < a.length - 1 && (0, nC.jsx)("br", {})]
      }, t))
    })) : (0, nC.jsx)(nC.Fragment, {
      children: a.map((e, t) => (0, nC.jsxs)(o.Fragment, {
        children: [H(e, i, "grad_".concat(t), t), t < a.length - 1 && (0, nC.jsx)("br", {})]
      }, t))
    });
  }
  if (b.fusionColors) {
    var Q;
    const t = (e, t, n) => {
        const o = parseInt(e.slice(1), 16),
          r = parseInt(t.slice(1), 16),
          i = o >> 16 & 255,
          a = o >> 8 & 255,
          s = 255 & o,
          l = r >> 16 & 255,
          u = r >> 8 & 255,
          c = 255 & r;
        return "#" + [Math.round(i + (l - i) * n), Math.round(a + (u - a) * n), Math.round(s + (c - s) * n)].map(e => e.toString(16).padStart(2, "0")).join("");
      },
      n = n => {
        const o = n.peak,
          r = n.mid,
          i = n.dark,
          a = t(r, o, .7),
          s = t(r, i, .5);
        return F({
          backgroundImage: "linear-gradient(90deg, ".concat(a, " 0%, ").concat(r, " 22%, ").concat(o, " 45%, ").concat(o, " 58%, ").concat(s, " 82%, ").concat(i, " 100%)"),
          backgroundColor: "transparent",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: "none",
          letterSpacing: "-1px",
          display: "inline-block",
          padding: "0 6px"
        }, $y(e));
      },
      r = b.fusionColors,
      i = {
        color: b.color || "#FFFFFF",
        WebkitTextFillColor: b.color || "#FFFFFF"
      };
    if (null !== (Q = b.line2Style) && void 0 !== Q && Q.fusionColors) {
      const t = String(e).split("\n"),
        r = b.line2Style.fusionColors,
        a = b.line2Style.textCase || b.line2Style.textTransform || "lowercase";
      return G ? U((0, nC.jsx)(nC.Fragment, {
        children: t.map((e, s) => (0, nC.jsxs)(o.Fragment, {
          children: [0 === s ? (0, nC.jsx)("span", {
            style: i,
            children: O(e, s, "fu1_".concat(s), i)
          }) : (0, nC.jsx)("span", {
            style: {
              textTransform: a
            },
            children: O(e, s, "fu2_".concat(s), V(n(r)))
          }), s < t.length - 1 && (0, nC.jsx)("br", {})]
        }, s))
      })) : (0, nC.jsx)(nC.Fragment, {
        children: t.map((e, s) => (0, nC.jsxs)(o.Fragment, {
          children: [0 === s ? H(e, F({
            display: "inline-block",
            letterSpacing: "-1px"
          }, i), "fu1_".concat(s), s) : H(e, F(F({}, n(r)), {}, {
            textTransform: a
          }), "fu2_".concat(s), s), s < t.length - 1 && (0, nC.jsx)("br", {})]
        }, s))
      });
    }
    return G ? U(O(e, 0, "fu", V(n(r)))) : H(e, n(r), "fu");
  }
  if (b.smooth) {
    const t = b.smoothColors || {
        main: b.color || "#ef4444",
        glow: b.color || "#ef4444"
      },
      n = t.main || b.color || "#ef4444",
      o = t.glow || n,
      r = t.line1 || "#FFFFFF",
      i = t.line3 || "#FFFFFF",
      a = String(e).split("\n").filter(e => void 0 !== e);
    let s = "",
      u = "",
      c = "";
    if (a.length >= 3) {
      var K = [a[0], a[1], a[2]];
      s = K[0], u = K[1], c = K[2];
    } else if (2 === a.length) {
      var X = p(a, 2);
      s = X[0], u = X[1];
    } else 1 === a.length && (u = a[0]);
    const h = a.length >= 3 ? [0, 1, 2] : 2 === a.length ? [0, 1, -1] : [-1, 0, -1],
      f = Array.isArray(null === l || void 0 === l ? void 0 : l.lineWords) ? l.lineWords : null,
      D = Number(null === l || void 0 === l ? void 0 : l.start),
      g = (e, t) => {
        const n = h[e];
        if (!d && !b.hookStack || !f || n < 0 || !Number.isFinite(D)) return t;
        const o = f[n],
          r = o && o[0] ? Number(o[0].start) : NaN;
        return Number.isFinite(r) ? Math.max(0, r - D) : t;
      },
      x = g(0, 0),
      C = g(1, .2),
      v = g(2, .4),
      E = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      A = t => cg(E[t], e, b.fontFamily),
      k = e => P$(b, e, "capitalize"),
      B = (e, t) => {
        const n = String(e),
          o = k(t);
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()).replace(/\B\w/g, e => e.toLowerCase()) : n;
      },
      S = e => {
        if (On.current && e.textShadow && "none" !== e.textShadow) {
          const t = yJ(e.textShadow);
          if (t) return F(F({}, e), {}, {
            filter: t,
            textShadow: "none"
          });
        }
        return e;
      },
      j = e => S({
        display: "inline-block",
        color: e,
        WebkitTextFillColor: e,
        fontSize: "46%",
        fontWeight: 600,
        letterSpacing: "0.05em",
        lineHeight: 1,
        whiteSpace: "nowrap",
        textShadow: "0 1px 6px rgba(0,0,0,0.55)"
      }),
      M = S({
        display: "inline-block",
        color: n,
        WebkitTextFillColor: n,
        fontSize: "1.32em",
        fontWeight: 900,
        letterSpacing: "-0.02em",
        lineHeight: 1.02,
        whiteSpace: "nowrap",
        fontFamily: A(1),
        textShadow: "0 0 5px ".concat(o, "99, 0 0 11px ").concat(o, "55")
      }),
      T = (null === l || void 0 === l ? void 0 : l.blockId) || "none";
    if (b.hookStack) {
      const e = !m && !In && !On.current,
        t = b.hookBoxColor || "#FF0000",
        o = Kn.width || 360,
        a = Kn.height || 640,
        d = Number.isFinite(D) ? D : 0,
        p = (e, t, n) => {
          const o = h[e],
            r = f && o >= 0 && f[o] ? f[o][t] : null,
            i = r ? Number(r.start) : NaN;
          return Number.isFinite(i) ? Math.max(0, i - d) : n + .12 * t;
        },
        g = [s, u, c].map(e => String(e || "").split(/\s+/).filter(Boolean)),
        E = [0, g[0].length, g[0].length + g[1].length],
        k = g.flat(),
        S = kJ(0, k),
        j = (e, t) => {
          const n = h[e];
          return f && n >= 0 && f[n] ? f[n][t] : null;
        },
        M = (e, t) => "".concat(T, ":").concat(E[e] + t),
        I = (e, t) => BJ(Hr[M(e, t)], g[e][t], S === E[e] + t),
        _ = (t, n, r, i, s, u, c) => {
          var d;
          const p = M(n, r),
            h = Hr[p] || null,
            f = SJ(h, u),
            D = e && (ti === p || ri.includes(p)),
            m = h && "number" === typeof h.dx ? h.dx : 0,
            g = h && "number" === typeof h.dy ? h.dy : 0,
            x = h && "number" === typeof h.scale && h.scale > 0 ? h.scale : 1,
            C = h && "number" === typeof h.rotation ? h.rotation : 0,
            b = h && "number" === typeof h.sizeMul && h.sizeMul > 0 ? h.sizeMul : 1,
            v = j(n, r),
            E = Number.isFinite(Number(null === v || void 0 === v ? void 0 : v.start)) ? Number(v.start) : (null === l || void 0 === l ? void 0 : l.start) || 0,
            A = Number.isFinite(Number(null === v || void 0 === v ? void 0 : v.end)) ? Number(v.end) : null !== (d = null === l || void 0 === l ? void 0 : l.end) && void 0 !== d ? d : E,
            k = w(t, p, h, E, A, h && h.transition);
          return (0, nC.jsxs)("span", {
            "data-solo-key": p,
            "data-bp-unit": "1",
            "data-bp-main": 1 === n ? "1" : void 0,
            onMouseDown: e ? e => Cd(e, p) : void 0,
            onTouchStart: e ? e => Cd(e, p) : void 0,
            style: F(F({
              display: "inline-block",
              position: "relative",
              transform: zJ(m, g, x, C, o, a),
              transformOrigin: "center center"
            }, 1 !== b ? {
              fontSize: "".concat(b, "em")
            } : null), {}, {
              cursor: e ? "move" : "default",
              touchAction: "none",
              outline: D ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              pointerEvents: e ? "auto" : "none"
            }),
            children: [k || (0, nC.jsx)("span", {
              className: "hook-line",
              style: F(F(F(F(F(F(F({
                display: "inline-block"
              }, s), f ? {
                fontStyle: "italic",
                fontWeight: 1 === n ? 900 : 500
              } : null), c ? {
                color: "#FFFFFF",
                WebkitTextFillColor: "#FFFFFF",
                filter: "none"
              } : null), h && h.color ? {
                color: h.color,
                WebkitTextFillColor: h.color
              } : null), h && h.fontFamily ? {
                fontFamily: cg("'".concat(h.fontFamily, "', sans-serif"), t)
              } : null), h && h.textCase ? {
                textTransform: "none" === h.textCase ? "none" : h.textCase
              } : null), {}, {
                animationDelay: "".concat(i, "s")
              }, y(i)),
              children: t
            }), D && ti === p && (0, nC.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => vd(e, p),
              onTouchStart: e => vd(e, p),
              style: {
                position: "absolute",
                right: "-9px",
                bottom: "-9px",
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "#FFFFFF",
                border: "1px solid rgba(17,24,39,0.22)",
                boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
                cursor: "se-resize",
                zIndex: 30,
                touchAction: "none"
              },
              title: "Resize"
            })]
          }, p);
        },
        z = (e, n, o, r, i) => {
          const a = [];
          for (let s = 0; s < n.length;) if (a.length && a.push(" "), I(e, s)) {
            let l = s;
            for (; l + 1 < n.length && I(e, l + 1);) l += 1;
            const u = p(e, s, o),
              c = [];
            for (let t = s; t <= l; t += 1) t > s && c.push(" "), c.push(_(n[t], e, t, p(e, t, o), r, i(t), !0));
            const d = u + .08;
            a.push((0, nC.jsxs)("span", {
              style: {
                position: "relative",
                display: "inline-block",
                isolation: "isolate",
                padding: 1 === e ? "0.02em 0.2em 0.06em" : "0.04em 0.26em 0.1em"
              },
              children: [(0, nC.jsx)("span", {
                "aria-hidden": "true",
                className: "hook-wipe",
                style: F({
                  position: "absolute",
                  inset: 0,
                  zIndex: -1,
                  background: t,
                  borderRadius: "0.16em",
                  animationDelay: "".concat(d, "s")
                }, y(d))
              }), c]
            }, "run".concat(s))), s = l + 1;
          } else a.push(_(n[s], e, s, p(e, s, o), r, i(s), !1)), s += 1;
          return a;
        },
        L = (e, t) => B(e, t),
        P = (e, t, n, o, r, i) => {
          const a = L(g[e].join(" "), t).split(/\s+/).filter(Boolean);
          return (0, nC.jsx)("span", {
            style: {
              display: "block",
              alignSelf: "center",
              whiteSpace: "nowrap",
              textAlign: "center",
              fontFamily: A(t),
              fontWeight: 400,
              fontSize: "0.5em",
              letterSpacing: "-0.03em",
              lineHeight: 1,
              marginTop: r,
              marginBottom: i
            },
            children: z(e, a, n, {
              color: o,
              WebkitTextFillColor: o,
              filter: "drop-shadow(0 0.08em 0.18em rgba(0,0,0,0.6))"
            }, e => a.length > 1 && e === a.length - 1)
          });
        },
        N = L(g[1].join(" "), 1).split(/\s+/).filter(Boolean).map((e, t) => wJ(g[1][t]) ? "YouTube" : e),
        W = N.some((e, t) => I(1, t)),
        R = {
          color: n,
          WebkitTextFillColor: n,
          filter: "drop-shadow(0 0.06em 0.14em rgba(0,0,0,0.75))"
        };
      return (0, nC.jsxs)("span", {
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          lineHeight: 1,
          gap: 0
        },
        children: [s ? P(0, 0, x, r, 0, "-0.32em") : null, (0, nC.jsx)("span", {
          style: {
            display: "block",
            alignSelf: "center",
            whiteSpace: "nowrap",
            textAlign: "center",
            fontFamily: A(1),
            fontWeight: 900,
            fontSize: "1.25em",
            letterSpacing: "-0.05em",
            lineHeight: .92,
            margin: W ? "0.06em 0" : 0
          },
          children: z(1, N, C, R, () => !1)
        }), c ? P(2, 2, v, i, "-0.12em", 0) : null]
      }, "hook_".concat(T));
    }
    return (0, nC.jsxs)("span", {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "stretch",
        lineHeight: 1,
        gap: 0
      },
      children: [s ? (0, nC.jsx)("span", {
        "data-bp-unit": "1",
        className: "smooth-line-1",
        style: F(F({}, j(r)), {}, {
          alignSelf: "flex-start",
          textAlign: "left",
          marginBottom: "-0.1em",
          fontFamily: A(0),
          animationDelay: "".concat(x, "s")
        }, y(x)),
        children: B(s, 0)
      }) : (0, nC.jsx)("span", {
        style: F(F({}, j(r)), {}, {
          alignSelf: "flex-start",
          marginBottom: "-0.1em",
          visibility: "hidden"
        }),
        children: "\xa0"
      }), (0, nC.jsx)("span", {
        "data-bp-unit": "1",
        "data-bp-main": "1",
        className: "smooth-line-2",
        style: F(F({}, M), {}, {
          alignSelf: "center",
          textAlign: "center",
          animationDelay: "".concat(C, "s")
        }, y(C)),
        children: u ? B(u, 1) : " "
      }), c ? (0, nC.jsx)("span", {
        "data-bp-unit": "1",
        className: "smooth-line-3",
        style: F(F({}, j(i)), {}, {
          alignSelf: "flex-end",
          textAlign: "right",
          marginTop: "-0.1em",
          fontFamily: A(2),
          animationDelay: "".concat(v, "s")
        }, y(v)),
        children: B(c, 2)
      }) : (0, nC.jsx)("span", {
        style: F(F({}, j(i)), {}, {
          alignSelf: "flex-end",
          marginTop: "-0.1em",
          visibility: "hidden"
        }),
        children: "\xa0"
      })]
    }, "smooth_".concat(T));
  }
  if (b.tripleColors) {
    const t = b.tripleColors,
      n = String(e).split("\n").filter(e => void 0 !== e);
    let o = "",
      r = "",
      i = "";
    if (n.length >= 3) {
      var $ = [n[0], n[1], n[2]];
      o = $[0], r = $[1], i = $[2];
    } else if (2 === n.length) {
      var J = p(n, 2);
      o = J[0], r = J[1];
    } else 1 === n.length && (r = n[0]);
    const a = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      s = t => cg(a[t], e, b.fontFamily),
      l = Xy(e),
      u = {
        display: "inline-block",
        color: "#FFFFFF",
        WebkitTextFillColor: "#FFFFFF",
        fontSize: "50%",
        fontWeight: 700,
        letterSpacing: "0.04em",
        lineHeight: l ? 1.2 : 1
      };
    return U((0, nC.jsxs)("div", {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1,
        gap: l ? "0.1em" : "0.08em"
      },
      children: [o ? (0, nC.jsx)("span", {
        style: F(F({}, u), {}, {
          fontFamily: s(0)
        }, N$(b, 0)),
        children: O(o, 0, "tr")
      }) : (0, nC.jsx)("span", {
        style: F(F({}, u), {}, {
          visibility: "hidden"
        }),
        children: "\xa0"
      }), (0, nC.jsx)("span", {
        style: F({
          display: "inline-block",
          background: t.bg,
          color: t.text,
          WebkitTextFillColor: t.text,
          padding: l ? "0.14em 0.45em" : "0.1em 0.45em",
          fontSize: "1em",
          fontWeight: 900,
          letterSpacing: "-0.02em",
          lineHeight: l ? 1.25 : 1.1,
          fontFamily: s(1)
        }, N$(b, 1)),
        children: r ? O(r, 1, "tr") : "\xa0"
      }), i ? (0, nC.jsx)("span", {
        style: F(F({}, u), {}, {
          fontFamily: s(2)
        }, N$(b, 2)),
        children: O(i, 2, "tr")
      }) : (0, nC.jsx)("span", {
        style: F(F({}, u), {}, {
          visibility: "hidden"
        }),
        children: "\xa0"
      })]
    }));
  }
  if (b.pillBg) {
    const t = b.pillBg,
      n = b.customCSS || {};
    return U((0, nC.jsx)("span", {
      style: {
        display: "inline-block",
        padding: n.padding || "2px 28px",
        borderRadius: "9999px",
        backgroundColor: t,
        boxShadow: n.boxShadow || "0 8px 20px rgba(0,0,0,0.5)",
        border: n.border || "1px solid rgba(255,255,255,0.08)",
        textShadow: n.textShadow,
        lineHeight: 1.2
      },
      children: O(e, 0, "pill")
    }));
  }
  if (b.slidingHighlight) {
    const t = b.slidingHighlightColor || "#63c69f",
      n = b.slidingHighlightBg || "rgba(144, 219, 187, 0.35)",
      o = b.slidingHighlightText || b.color || "#8b928f",
      r = (null === l || void 0 === l ? void 0 : l.blockId) || "none";
    return (0, nC.jsxs)("span", {
      className: "sliding-highlight-wrapper",
      style: {
        color: o,
        WebkitTextFillColor: o
      },
      children: [(0, nC.jsx)("div", {
        className: "sliding-highlight-box",
        style: {
          "--sh-color": t,
          "--sh-bg": n
        }
      }), e]
    }, r);
  }
  if (b.karaoke) {
    const t = b.karaokeColors || {
        active: "#000000",
        bg: "rgba(235,235,235,0.85)"
      },
      n = (e => {
        const t = String(e || "#000000").replace("#", ""),
          n = 3 === t.length ? t.split("").map(e => e + e).join("") : t.padEnd(6, "0"),
          o = parseInt(n.slice(0, 2), 16),
          r = parseInt(n.slice(2, 4), 16),
          i = parseInt(n.slice(4, 6), 16);
        return "rgba(".concat(o, ", ").concat(r, ", ").concat(i, ", 0.15)");
      })(t.active),
      r = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      i = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      a = (e, o) => {
        const r = String(e).split(/\s+/).filter(Boolean),
          a = i && i[o] || [];
        return r.map((e, i) => {
          const s = a[i],
            l = !!s && Ln >= s.start;
          return (0, nC.jsx)("span", {
            style: {
              color: l ? t.active : n,
              transition: "color 0.15s ease-out",
              marginInlineEnd: i < r.length - 1 ? "0.35em" : 0
            },
            children: e
          }, "".concat(o, "_").concat(i));
        });
      },
      s = String(e).split("\n");
    return (0, nC.jsx)("span", {
      style: {
        background: t.bg,
        padding: "0.25em 0.55em",
        borderRadius: "0.45em",
        backdropFilter: On.current ? "none" : "blur(8px)",
        WebkitBackdropFilter: On.current ? "none" : "blur(8px)",
        display: "inline-block",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        lineHeight: 1.25
      },
      children: s.map((e, t) => (0, nC.jsxs)(o.Fragment, {
        children: [a(e, t), t < s.length - 1 && (0, nC.jsx)("br", {})]
      }, "kl_".concat(t)))
    }, r);
  }
  if (b.popular) {
    const t = b.popularColors || {
        palette: ["#22D3EE", "#FACC15", "#22C55E", "#EF4444"],
        solidColor: null,
        scale: 1.18
      },
      n = Array.isArray(t.palette) && t.palette.length > 0 ? t.palette : ["#FFFFFF"],
      r = "number" === typeof t.scale ? t.scale : 1.18;
    let i;
    if (t.solidColor) i = t.solidColor;else {
      const e = (null === l || void 0 === l ? void 0 : l.blockId) || "",
        t = /_(\d+)$/.exec(e),
        o = t ? parseInt(t[1], 10) : 0;
      i = n[o % n.length];
    }
    const a = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      s = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      u = (e, t) => {
        const n = String(e).split(/\s+/).filter(Boolean),
          o = s && s[t] || [];
        return n.map((e, a) => {
          const s = o[a],
            l = !!s && Ln >= s.start && Ln < s.end;
          return (0, nC.jsx)("span", {
            style: {
              color: l ? i : "#FFFFFF",
              display: "inline-block",
              transform: l ? "scale(1)" : "scale(".concat(1 / r, ")"),
              transformOrigin: "center",
              transition: On.current ? "none" : "color 0.12s ease-out, transform 0.12s ease-out",
              marginInlineEnd: a < n.length - 1 ? "".concat((.15 / r).toFixed(3), "em") : 0
            },
            children: e
          }, "".concat(t, "_").concat(a));
        });
      },
      c = String(e).split("\n");
    return (0, nC.jsx)("span", {
      style: {
        display: "inline-block",
        fontSize: "".concat(r, "em"),
        lineHeight: 1.25 / r,
        letterSpacing: "0.04em"
      },
      children: c.map((e, t) => (0, nC.jsxs)(o.Fragment, {
        children: [u(e, t), t < c.length - 1 && (0, nC.jsx)("br", {})]
      }, "pop_".concat(t)))
    }, a);
  }
  if (b.open) {
    const t = b.openColor || b.color || "#FFFFFF",
      n = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      r = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      i = void 0 !== (null === l || void 0 === l ? void 0 : l.captionScale) ? l.captionScale : h,
      a = Math.max(.04, .05 * i),
      s = (e, n) => {
        const o = String(e).split(/\s+/).filter(Boolean),
          i = r && r[n] || [];
        return o.map((e, r) => {
          const s = i[r],
            l = !!s && Ln >= s.start;
          return (0, nC.jsx)("span", {
            style: {
              display: "inline-block",
              color: l ? t : "transparent",
              WebkitTextStroke: "".concat(a, "px ").concat(t),
              WebkitTextFillColor: l ? t : "transparent",
              paintOrder: "stroke fill",
              textShadow: l ? "0 1px 3px rgba(0,0,0,0.45)" : "none",
              transition: "color 0.06s ease-in, -webkit-text-fill-color 0.06s ease-in",
              marginInlineEnd: r < o.length - 1 ? "".concat(Jy(e), "em") : 0,
              letterSpacing: "0.1em"
            },
            children: e
          }, "".concat(n, "_").concat(r));
        });
      },
      u = String(e).split("\n");
    return (0, nC.jsx)("span", {
      style: {
        display: "inline-block",
        lineHeight: 1.1
      },
      children: u.map((e, t) => (0, nC.jsxs)(o.Fragment, {
        children: [s(e, t), t < u.length - 1 && (0, nC.jsx)("br", {})]
      }, "op_".concat(t)))
    }, n);
  }
  if (b.hind) {
    const t = b.hindColors || {
        accents: lA,
        highlightFont: uA
      },
      n = (Array.isArray(b.lineFonts) ? b.lineFonts : [])[1] || t.highlightFont || uA,
      r = b.textCase,
      i = e => W$(r) ? L$(e, r) : e,
      a = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      s = /_(\d+)$/.exec(a),
      u = s ? parseInt(s[1], 10) : 0,
      c = String(e).split("\n").map(e => e.split(/\s+/).filter(Boolean)),
      d = DA(a, Hr).length ? null : l0(b, c.reduce((e, t) => e + t.length, 0)),
      p = d && d.size ? d : ((e, t, n, o) => {
        const r = Array.isArray(e) ? e : [],
          i = DA(n, o).filter(e => !!fA(r, e));
        if (i.length) return new Set(i);
        const a = pA(r[0] || [], r[1] || [], t);
        return new Set(a ? [hA(r, a.lineIndex, a.wordIndex)] : []);
      })(c, u, a, Hr),
      h = FA(b, u),
      f = "0 0 8px rgba(255,255,255,0.9), 0 0 20px rgba(255,255,255,0.7), 0 0 40px rgba(255,255,255,0.35)",
      D = e => "0 0 10px ".concat(e, ", 0 0 25px ").concat(e, ", 0 0 50px ").concat(e),
      m = (null === l || void 0 === l ? void 0 : l.start) || 0,
      g = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      x = (e, t) => e.map((o, r) => {
        const a = p.has(hA(c, t, r)),
          s = g && g[t] && g[t][r] || null,
          l = s ? Math.max(0, s.start - m) : 0,
          u = F({
            display: "inline-block",
            marginRight: r < e.length - 1 ? "0.18em" : 0,
            animationDelay: "".concat(l, "s")
          }, y(l));
        return (0, nC.jsx)("span", {
          className: "hind-word",
          style: F(F({}, u), {}, a ? {
            fontFamily: "'".concat(n, "', serif"),
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "1.6em",
            color: h,
            WebkitTextFillColor: h,
            textShadow: D(h),
            lineHeight: 1
          } : {
            color: "#FFFFFF",
            WebkitTextFillColor: "#FFFFFF",
            textShadow: f
          }),
          children: i(o)
        }, "".concat(t, "_").concat(r));
      });
    return (0, nC.jsx)("span", {
      style: {
        display: "inline-block",
        lineHeight: 1.15,
        textAlign: "center"
      },
      children: c.map((e, t) => (0, nC.jsx)(o.Fragment, {
        children: (0, nC.jsx)("span", {
          style: {
            display: "block"
          },
          children: x(e, t)
        })
      }, "hd_".concat(t)))
    }, a);
  }
  if (b.gamer) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = Qk(b, t, n),
      r = (b.textCase || "none").toLowerCase(),
      i = e => {
        const t = String(e).replace(/\n/g, " ");
        return "uppercase" === r ? t.toUpperCase() : "lowercase" === r ? t.toLowerCase() : "capitalize" === r ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
      };
    return (0, nC.jsx)("span", {
      className: "anim-gamer-door",
      style: F({
        display: "inline-block",
        transformOrigin: "center center",
        animationDelay: "0s"
      }, y(0) || {}),
      children: (0, nC.jsx)(Xk, {
        text: i(e),
        palette: o
      })
    }, t);
  }
  if (b.spark) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = b.sparkColor || Ok,
      i = b.sparkSubColor || Uk,
      a = Gk(r),
      s = "drop-shadow(0 0 6px rgba(255, 255, 255, 0.65)) drop-shadow(0 1px 3px rgba(0, 0, 0, 0.85))",
      u = Array.isArray(b.lineFonts) ? b.lineFonts : ["Inter", "Playfair Display", "Inter"],
      d = !m && !In && !On.current,
      p = Kn.width || 360,
      h = Kn.height || 640,
      f = (e, t) => {
        const n = String(e),
          o = P$(b, t, "lowercase");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      D = String(e).split("\n"),
      x = c && c.id && "default" !== c.id && c.cssClass ? c : null,
      y = x ? x.cssClass : null,
      C = e => 0 === e ? "anim-slide-down-fade" : 1 === e ? "anim-slide-left" : "anim-slide-up";
    let A = 0;
    const k = (e, c, D) => {
        var m, b, k;
        const B = "".concat(t, ":").concat(A);
        A += 1;
        const S = Hr[B] || null,
          j = o && o[c] && o[c][D] || null,
          M = j ? Math.max(0, j.start - n) : 0,
          T = d && ti === B,
          I = w(e, B, S, null !== (m = j && j.start) && void 0 !== m ? m : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (b = j && j.end) && void 0 !== b ? b : null !== (k = null === l || void 0 === l ? void 0 : l.end) && void 0 !== k ? k : (null === l || void 0 === l ? void 0 : l.start) || 0, S && S.transition),
          _ = 1 === c;
        let z,
          L = null;
        if (S && void 0 !== S.transition) {
          if ("none" !== S.transition && "default" !== S.transition && S.transition) {
            const e = ty(S.transition);
            z = e && e.cssClass ? e.cssClass : "", L = z ? e : null;
          } else z = "";
        } else z = y || C(c), L = y ? x : null;
        const P = !!z,
          N = !(!L || "char" !== L.type),
          W = L && L.delayBase || .04,
          R = S && "number" === typeof S.scale ? S.scale : 1,
          O = S && "number" === typeof S.rotation ? S.rotation : 0,
          U = S && "number" === typeof S.dx ? S.dx : 0,
          H = S && "number" === typeof S.dy ? S.dy : 0,
          G = S && "number" === typeof S.sizeMul ? S.sizeMul : 1,
          V = S && S.fontFamily || void 0,
          q = S && S.color,
          Z = j && Number.isFinite(Number(j.start)) ? Number(j.start) : n,
          Y = g ? {
            "--cap-delay": "".concat(Z - Ln, "s")
          } : null,
          Q = u[c] || (_ ? "Playfair Display" : "Inter"),
          K = cg("'".concat(V || Q, "', ").concat(_ ? "'Georgia', serif" : "'Helvetica Neue', sans-serif"), e);
        let X,
          $ = null;
        if (_) {
          const t = F({
            display: "inline-block",
            fontFamily: K,
            fontWeight: 900,
            fontSize: "".concat(1.55 * G, "em"),
            lineHeight: .92,
            letterSpacing: "-0.02em",
            backgroundImage: Hk(q || r),
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            filter: q ? Gk(q) : a,
            padding: "0 0.1em",
            paddingBottom: "0.22em",
            marginBottom: "-0.22em"
          }, $y(e));
          X = (0, nC.jsx)("span", {
            style: t,
            children: N ? v(f(e, c), M, W, Z, E(t)) : f(e, c)
          });
        } else {
          const e = q || i;
          $ = {
            fontFamily: K,
            fontWeight: 600,
            fontSize: "".concat(1 * G, "em"),
            lineHeight: 1,
            letterSpacing: "-0.03em",
            color: e,
            WebkitTextFillColor: e,
            backgroundImage: "none",
            filter: s
          };
        }
        const J = (0, nC.jsx)("span", {
            className: P && !N ? "word-span" : void 0,
            style: xJ(F(F({
              display: "inline-block",
              animationDelay: "".concat(M, "s")
            }, _ ? null : $), Y)),
            children: _ ? X : N ? v(f(e, c), M, W, Z, E($)) : f(e, c)
          }),
          ee = P ? (0, nC.jsx)("span", {
            className: z,
            style: {
              display: "inline-flex"
            },
            children: J
          }) : J;
        return (0, nC.jsxs)("span", {
          "data-solo-key": B,
          "data-bp-main": _ ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: d ? e => bd(e, B) : void 0,
          style: F(F({}, S && S.textCase ? {
            textTransform: "none" === S.textCase ? "none" : S.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            marginRight: "0.22em",
            transform: "translate(".concat(U / 100 * p, "px, ").concat(H / 100 * h, "px) scale(").concat(R, ") rotate(").concat(O, "deg)"),
            transformOrigin: "center center",
            cursor: d ? "move" : "default",
            outline: T ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: S ? 2 : 1,
            pointerEvents: d ? "auto" : "none"
          }),
          children: [I, !I && (0, nC.jsx)(nC.Fragment, {
            children: ee
          }), T && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, B),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30
            },
            title: "Resize word"
          })]
        }, B);
      },
      B = e => {
        const t = D[e];
        if (!t) return null;
        const n = String(t).split(/\s+/).filter(Boolean),
          o = 1 === e,
          r = 0 === e ? {
            marginBottom: "-0.22em"
          } : 2 === e ? {
            marginTop: "-0.18em"
          } : {
            margin: "-0.20em 0"
          };
        return (0, nC.jsx)("span", {
          style: F({
            display: "flex",
            flexWrap: "nowrap",
            whiteSpace: "nowrap",
            justifyContent: "center",
            position: "relative",
            zIndex: o ? 3 : 1
          }, r),
          children: n.map((t, n) => k(t, e, n))
        }, "sl_".concat(e));
      };
    return (0, nC.jsxs)("span", {
      className: "spark-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        lineHeight: .72,
        textAlign: "center"
      },
      children: [B(0), B(1), B(2)]
    });
  }
  if (b.crazy2) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = b.crazy2Color || Tk,
      i = b.crazy2SubColor || Ik,
      a = !b.crazy2WordByWord,
      s = !m && !In && !On.current,
      u = Kn.width || 360,
      c = Kn.height || 640,
      d = (e, t) => {
        const n = String(e),
          o = P$(b, t, "lowercase");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      p = String(e).split("\n"),
      h = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      f = (e, t, n) => n > 1 ? 0 === t ? "anim-crazy2-left" : "anim-crazy2-right" : 1 === e ? "anim-crazy2-left" : "anim-crazy2-right";
    let D = 0;
    const x = (e, p, m, x, y) => {
        var C, v, E;
        const A = "".concat(t, ":").concat(D);
        D += 1;
        const k = Hr[A] || null,
          B = o && o[p] && o[p][m] || null,
          S = B ? Math.max(0, B.start - n) : 0,
          j = s && ti === A,
          M = w(e, A, k, null !== (C = B && B.start) && void 0 !== C ? C : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (v = B && B.end) && void 0 !== v ? v : null !== (E = null === l || void 0 === l ? void 0 : l.end) && void 0 !== E ? E : (null === l || void 0 === l ? void 0 : l.start) || 0, k && k.transition),
          T = 1 === p,
          I = k && "number" === typeof k.scale ? k.scale : 1,
          _ = k && "number" === typeof k.rotation ? k.rotation : 0,
          z = k && "number" === typeof k.dx ? k.dx : 0,
          L = k && "number" === typeof k.dy ? k.dy : 0,
          P = k && "number" === typeof k.sizeMul ? k.sizeMul : 1,
          N = k && k.fontFamily || void 0,
          W = k && k.color || (T ? r : i),
          R = B && Number.isFinite(Number(B.start)) ? Number(B.start) : n,
          O = g ? R - Ln : 0,
          U = F(F({
            fontFamily: cg("'".concat(N || h[p] || b.fontFamily || "Montserrat", "', 'Arial Black', sans-serif"), e),
            fontWeight: 800,
            fontSize: "".concat(1 * P, "em"),
            lineHeight: .68,
            letterSpacing: "-0.03em",
            color: W,
            WebkitTextFillColor: W,
            backgroundImage: "none"
          }, On.current ? {
            filter: Pk(W, T)
          } : {
            textShadow: Lk(W, T)
          }), $y(e));
        let H = null;
        if (k && k.transition && "none" !== k.transition && "default" !== k.transition) {
          const e = ty(k.transition);
          e && e.cssClass && (H = e);
        }
        const G = (e, t, n) => H ? H.cssClass : f(e, t, n),
          V = (H ? "char" === H.type : a) ? (0, nC.jsx)("span", {
            className: G(p, m, y),
            style: F({
              display: "inline-flex"
            }, U),
            children: ay(d(e, p)).map((e, t) => (0, nC.jsx)("span", {
              className: "char-span",
              style: F({
                display: "inline-block",
                animationDelay: "".concat(S + t * _k, "s")
              }, g ? {
                "--cap-delay": "".concat(O + t * _k, "s")
              } : null),
              children: e
            }, t))
          }) : (0, nC.jsx)("span", {
            className: G(p, m, y),
            style: {
              display: "inline-flex"
            },
            children: (0, nC.jsx)("span", {
              className: "word-span",
              style: F(F({
                display: "inline-block",
                animationDelay: "".concat(S, "s")
              }, U), g ? {
                "--cap-delay": "".concat(O, "s")
              } : null),
              children: d(e, p)
            })
          });
        return (0, nC.jsxs)("span", {
          "data-solo-key": A,
          "data-bp-main": T ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: s ? e => bd(e, A) : void 0,
          style: F(F(F({}, k && k.textCase ? {
            textTransform: "none" === k.textCase ? "none" : k.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            marginRight: x ? 0 : "0.25em"
          }, z || L || 1 !== I || _ ? {
            transform: "translate(".concat(z / 100 * u, "px, ").concat(L / 100 * c, "px) scale(").concat(I, ") rotate(").concat(_, "deg)")
          } : null), {}, {
            transformOrigin: "center center",
            cursor: s ? "move" : "default",
            outline: j ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: k ? 2 : 1,
            pointerEvents: s ? "auto" : "none"
          }),
          children: [M, !M && (0, nC.jsx)(nC.Fragment, {
            children: V
          }), j && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, A),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30
            },
            title: "Resize word"
          })]
        }, A);
      },
      y = e => {
        const t = String(p[e] || "").trim().split(/\s+/).filter(Boolean);
        return t.length ? (0, nC.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap",
            position: "relative",
            lineHeight: .68,
            marginBottom: e < 2 ? "0.06em" : 0
          },
          children: t.map((n, o) => x(n, e, o, o === t.length - 1, t.length))
        }, e) : null;
      };
    return (0, nC.jsxs)("span", {
      className: "crazy2-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        lineHeight: .72,
        textAlign: "center"
      },
      children: [y(0), y(1), y(2)]
    });
  }
  if (b.crazy) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = b.crazyColor || vk,
      i = b.crazyShineColor || null,
      a = b.crazySubColor || Ek,
      s = Mk(r),
      u = !m && !In && !On.current,
      d = Kn.width || 360,
      p = Kn.height || 640,
      h = (e, t) => {
        const n = String(e),
          o = P$(b, t, "capitalize");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      f = String(e).split("\n"),
      D = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      x = c && c.id && "default" !== c.id && c.cssClass ? c : null,
      y = x ? x.cssClass : null,
      C = e => 1 === e ? "anim-slide-right" : "anim-slide-left";
    let A = 0;
    const k = (e, c) => {
      var f, m, k;
      if (!e) return null;
      const B = "".concat(t, ":").concat(A);
      A += 1;
      const S = Hr[B] || null,
        j = o && o[c] && o[c][0] || null,
        M = j ? Math.max(0, j.start - n) : 0,
        T = u && ti === B,
        I = w(e, B, S, null !== (f = j && j.start) && void 0 !== f ? f : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (m = j && j.end) && void 0 !== m ? m : null !== (k = null === l || void 0 === l ? void 0 : l.end) && void 0 !== k ? k : (null === l || void 0 === l ? void 0 : l.start) || 0, S && S.transition),
        _ = 1 === c;
      let z,
        L = null;
      if (S && void 0 !== S.transition) {
        if ("none" !== S.transition && "default" !== S.transition && S.transition) {
          const e = ty(S.transition);
          z = e && e.cssClass ? e.cssClass : "", L = z ? e : null;
        } else z = "";
      } else z = y || C(c), L = y ? x : null;
      const P = !!z,
        N = !(!L || "char" !== L.type),
        W = L && L.delayBase || .04,
        R = S && "number" === typeof S.scale ? S.scale : 1,
        O = S && "number" === typeof S.rotation ? S.rotation : 0,
        U = S && "number" === typeof S.dx ? S.dx : 0,
        H = S && "number" === typeof S.dy ? S.dy : 0,
        G = S && "number" === typeof S.sizeMul ? S.sizeMul : 1,
        V = S && S.fontFamily || void 0,
        q = S && S.color,
        Z = j && Number.isFinite(Number(j.start)) ? Number(j.start) : n,
        Y = g ? {
          "--cap-delay": "".concat(Z - Ln, "s")
        } : null,
        Q = cg("'".concat(V || D[c] || b.fontFamily || "Montserrat", "', 'Arial Black', sans-serif"), e);
      let K;
      if (_) {
        const t = jk(e, r, i);
        K = F(q ? {
          fontFamily: Q,
          fontWeight: 800,
          fontSize: "".concat(1.95 * G, "em"),
          lineHeight: .92,
          letterSpacing: "-0.055em",
          color: q,
          WebkitTextFillColor: q,
          filter: s,
          padding: "0 0.12em",
          paddingBottom: "0.16em",
          marginBottom: "-0.16em"
        } : {
          fontFamily: Q,
          fontWeight: 800,
          fontSize: "".concat(1.95 * G, "em"),
          lineHeight: .92,
          letterSpacing: "-0.055em",
          backgroundImage: t,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: s,
          padding: "0 0.12em",
          paddingBottom: "0.16em",
          marginBottom: "-0.16em"
        }, $y(e));
      } else {
        const e = q || a;
        K = F({
          fontFamily: Q,
          fontWeight: 700,
          fontStyle: "italic",
          fontSize: "".concat(.94 * G, "em"),
          lineHeight: 1,
          letterSpacing: "-0.015em",
          color: e,
          WebkitTextFillColor: e,
          backgroundImage: "none"
        }, On.current ? {
          filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.95))"
        } : {
          textShadow: "0 2px 4px rgba(0,0,0,0.95)"
        });
      }
      const X = (0, nC.jsx)("span", {
          className: P && !N ? "word-span" : void 0,
          style: xJ(F(F({
            display: "inline-block",
            animationDelay: "".concat(M, "s"),
            animationDuration: "0.24s"
          }, K), Y)),
          children: N ? v(h(e, c), M, W, Z, E(F(F({}, K), G$(S)))) : h(e, c)
        }),
        $ = P ? (0, nC.jsx)("span", {
          className: z,
          style: {
            display: "inline-flex"
          },
          children: X
        }) : X;
      return (0, nC.jsxs)("span", {
        "data-solo-key": B,
        "data-bp-main": _ ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: u ? e => bd(e, B) : void 0,
        style: F(F({}, S && S.textCase ? {
          textTransform: "none" === S.textCase ? "none" : S.textCase
        } : null), {}, {
          display: "inline-block",
          position: "relative",
          transform: "translate(".concat(U / 100 * d, "px, ").concat(H / 100 * p, "px) scale(").concat(R, ") rotate(").concat(O, "deg)"),
          transformOrigin: "center center",
          cursor: u ? "move" : "default",
          outline: T ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          zIndex: S ? 2 : 1,
          pointerEvents: u ? "auto" : "none"
        }),
        children: [I, !I && (0, nC.jsx)(nC.Fragment, {
          children: $
        }), T && (0, nC.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => vd(e, B),
          style: {
            position: "absolute",
            right: "-9px",
            bottom: "-9px",
            width: "14px",
            height: "14px",
            borderRadius: "50%",
            background: "#FFFFFF",
            border: "1px solid rgba(17,24,39,0.22)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
            cursor: "se-resize",
            zIndex: 30
          },
          title: "Resize word"
        })]
      }, B);
    };
    return (0, nC.jsxs)("span", {
      className: "crazy-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        lineHeight: .66,
        textAlign: "center"
      },
      children: [f[0] ? (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 1,
          marginBottom: "-0.32em"
        },
        children: k(f[0], 0)
      }) : null, f[1] ? (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 3
        },
        children: k(f[1], 1)
      }) : null, f[2] ? (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 1,
          marginTop: "-0.32em"
        },
        children: k(f[2], 2)
      }) : null]
    });
  }
  if (b.punch) {
    var ee;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || (null === (ee = f.current) || void 0 === ee ? void 0 : ee.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = String(e).split("\n"),
      i = b.punchAccent || xS,
      a = b.punchColor || yS,
      s = b.punchSeed || 0,
      u = !m && !In && !On.current,
      c = On.current,
      d = Kn.width || 360,
      p = Kn.height || 640,
      h = Array.from({
        length: 3
      }, (e, t) => (r[t] || "").split(" ").filter(Boolean)),
      D = Math.max(.4, (Number(null === l || void 0 === l ? void 0 : l.end) || n + 2) - n),
      x = !!b.punchExit,
      y = h.filter(e => e.length).length,
      C = NS(t, y, h.map(e => e.length), s),
      v = [];
    h.forEach((e, t) => {
      e.length && v.push(t);
    });
    const E = (() => {
        const e = $r[t];
        if (!e) return null;
        const n = LS(((null === l || void 0 === l ? void 0 : l.words) || []).map(e => e.word));
        return void 0 === e.sig || e.sig === n ? e : null;
      })(),
      A = v.length ? v[Math.min(C.loud, v.length - 1)] : 0,
      k = E && Number.isInteger(E.loud) ? E.loud : null,
      B = null != k && (h[k] || []).length ? k : A,
      S = e => e === B ? vS : ES,
      j = h.map((e, t) => HS(e.join(" ").length, S(t))),
      M = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      T = e => e === B ? M[0] : M[1],
      I = [];
    h.reduce((e, t) => (I.push(e), e + t.length), 0);
    const _ = l0(b, h.reduce((e, t) => e + t.length, 0)),
      z = (e, n, o) => {
        var r;
        const s = S(e),
          h = "".concat(t, ":").concat(I[e] + n),
          f = Hr[h] || null,
          D = u && ti === h,
          m = w(o, h, f, (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (r = null === l || void 0 === l ? void 0 : l.end) && void 0 !== r ? r : (null === l || void 0 === l ? void 0 : l.start) || 0, f && f.transition),
          g = f && "number" === typeof f.sizeMul ? f.sizeMul : 1,
          x = f && "number" === typeof f.scale ? f.scale : 1,
          y = f && "number" === typeof f.rotation ? f.rotation : 0,
          v = f && "number" === typeof f.dx ? f.dx : 0,
          E = f && "number" === typeof f.dy ? f.dy : 0,
          A = f && f.fontFamily || null,
          k = _ ? _.has(I[e] + n) : C.highlights[e] === n,
          M = f && "boolean" === typeof f.punchHighlight ? f.punchHighlight : k,
          z = s.rem * CS * j[e] * g,
          L = f && f.textCase || P$(b, e),
          P = W$(L) ? L$(o, L) : GS(o, s),
          N = f && f.color || (e === B || M ? i : a),
          W = F(F({
            fontFamily: cg("'".concat(A || T(e) || s.font, "', ").concat(s.italic ? "serif" : "sans-serif"), P),
            fontWeight: s.weight,
            fontStyle: s.italic ? "italic" : "normal",
            fontSize: "".concat(z.toFixed(4), "em"),
            lineHeight: s.lh,
            whiteSpace: "nowrap",
            display: "inline-block"
          }, s.ls ? {
            letterSpacing: bS(s.ls, z)
          } : null), c ? {
            filter: OS(s, z)
          } : null),
          R = c ? null : US(s, z);
        let O = null;
        if (f && f.transition && "none" !== f.transition && "default" !== f.transition) {
          const e = ty(f.transition);
          e && e.cssClass && (O = e);
        }
        const U = O && "char" !== O.type ? O.cssClass : "";
        return (0, nC.jsxs)("span", {
          "data-solo-key": h,
          onMouseDown: u ? e => bd(e, h) : void 0,
          onTouchStart: u ? e => Cd(e, h) : void 0,
          style: F(F({}, f && f.textCase ? {
            textTransform: "none" === f.textCase ? "none" : f.textCase
          } : null), {}, {
            display: "flex",
            position: "relative",
            transform: "translate(".concat(v / 100 * d, "px, ").concat(E / 100 * p, "px) scale(").concat(x, ") rotate(").concat(y, "deg)"),
            transformOrigin: "center center",
            cursor: u ? "move" : "default",
            touchAction: "none",
            outline: D ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: u ? "auto" : "none"
          }),
          children: [m, !m && (U ? (0, nC.jsx)("span", {
            className: U,
            style: {
              display: "inline-flex"
            },
            children: (0, nC.jsx)("span", {
              className: "word-span",
              style: W,
              children: (0, nC.jsx)(RS, {
                text: P,
                color: N,
                line: s,
                emSize: z,
                previewShadow: R
              })
            })
          }) : (0, nC.jsx)("span", {
            style: W,
            children: (0, nC.jsx)(RS, {
              text: P,
              color: N,
              line: s,
              emSize: z,
              previewShadow: R
            })
          })), D && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, h),
            onTouchStart: e => vd(e, h),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, h);
      };
    return (0, nC.jsx)("span", {
      className: "punch-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        lineHeight: 1,
        textShadow: "none"
      },
      children: h.map((e, r) => {
        if (!e.length) return null;
        const i = o && o[r] && o[r][0] || null,
          a = i ? Math.max(0, Number(i.start) - n) : 0,
          s = i && Number.isFinite(Number(i.start)) ? Number(i.start) : n,
          l = g ? {
            "--cap-delay": "".concat(s - Ln, "s")
          } : null,
          u = (0, nC.jsx)("span", {
            className: C.anims[r],
            style: F({
              display: "block",
              animationDelay: "".concat(a, "s")
            }, l),
            children: (0, nC.jsx)("span", {
              style: F({
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                whiteSpace: "nowrap",
                gap: "".concat(wS.toFixed(4), "em")
              }, r === B ? null : {
                margin: "".concat(AS.toFixed(4), "em 0")
              }),
              children: e.map((e, t) => z(r, t, e))
            })
          }, "pl_".concat(t, "_").concat(r));
        if (!x) return u;
        const c = SS(D, a),
          d = g ? {
            "--cap-delay": "".concat(n + c - Ln, "s")
          } : null;
        return (0, nC.jsx)("span", {
          className: BS[C.anims[r]],
          style: F({
            display: "block",
            animationDelay: "".concat(c, "s")
          }, d),
          children: u
        }, "px_".concat(t, "_").concat(r));
      })
    });
  }
  if (b.redWipe) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      r = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      i = String(e).split("\n"),
      s = b.redWipeAccent || Ej,
      u = b.redWipeColor || wj,
      d = !m && !In && !On.current,
      p = Kn.width || 360,
      h = Kn.height || 640,
      f = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      D = c && c.id && "default" !== c.id ? c : null,
      x = Tj(e),
      y = Sj.map((e, t) => (i[t] || "").split(" ").filter(Boolean)),
      C = Gj(t, y[1].length, b.redWipeSeed || 0),
      v = [];
    y.reduce((e, t) => (v.push(e), e + t.length), 0);
    const E = l0(b, y.reduce((e, t) => e + t.length, 0)) || new Set(Vj(y, C)),
      A = e => {
        const n = Hr["".concat(t, ":").concat(e)];
        return n && "boolean" === typeof n.redWipeMark ? n.redWipeMark : E.has(e);
      },
      k = y.map((e, t) => e.map((e, n) => A(v[t] + n))),
      B = y.map((e, t) => Zj(e, k[t])),
      S = (Number(null === l || void 0 === l ? void 0 : l.end) || 0) - (Number(null === l || void 0 === l ? void 0 : l.start) || 0),
      j = (e, o, i, s) => {
        var c, m, x;
        const y = r && r[o] && r[o][i] || null,
          C = y ? Math.max(0, Number(y.start) - n) : 0,
          E = y && Number.isFinite(Number(y.start)) ? Number(y.start) : n,
          A = g ? {
            "--cap-delay": "".concat(E - Ln, "s")
          } : null,
          k = "".concat(t, ":").concat(v[o] + i),
          S = Hr[k] || null,
          j = d && ti === k,
          M = w(s, k, S, null !== (c = y && y.start) && void 0 !== c ? c : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (m = y && y.end) && void 0 !== m ? m : null !== (x = null === l || void 0 === l ? void 0 : l.end) && void 0 !== x ? x : (null === l || void 0 === l ? void 0 : l.start) || 0, S && S.transition),
          T = S && "number" === typeof S.sizeMul ? S.sizeMul : 1,
          I = S && "number" === typeof S.scale ? S.scale : 1,
          _ = S && "number" === typeof S.rotation ? S.rotation : 0,
          z = S && "number" === typeof S.dx ? S.dx : 0,
          L = S && "number" === typeof S.dy ? S.dy : 0,
          P = S && S.fontFamily || null;
        let N = D;
        S && S.transition && "none" !== S.transition && "default" !== S.transition && (N = ty(S.transition));
        const W = N && N.cssClass ? N.cssClass : "",
          R = !!W && "char" === N.type,
          O = e.rem * Aj * B[o] * T,
          U = S && S.textCase || P$(b, o),
          H = W$(U) ? L$(s, U) : String(s),
          G = F(F(F(F({
            fontFamily: cg("'".concat(P || f[e.slot] || e.font, "', ").concat(e.italic ? "serif" : "sans-serif"), H),
            fontWeight: e.weight
          }, e.italic ? {
            fontStyle: "italic"
          } : null), {}, {
            fontSize: "".concat(O.toFixed(4), "em"),
            lineHeight: e.lh,
            whiteSpace: "nowrap",
            display: "inline-block",
            color: S && S.color || u,
            WebkitTextFillColor: S && S.color || u
          }, e.ls ? {
            letterSpacing: Bj(e.ls, O)
          } : null), {}, {
            filter: Qj
          }, Xy(H) ? {
            paddingTop: "0.34em",
            paddingBottom: "0.20em",
            marginTop: "-0.34em",
            marginBottom: "-0.20em",
            paddingRight: e.italic ? "0.26em" : "0.12em",
            marginRight: e.italic ? "-0.26em" : "-0.12em",
            paddingLeft: "0.08em",
            marginLeft: "-0.08em"
          } : null), {}, {
            animationDelay: "".concat(C, "s")
          }, A);
        return (0, nC.jsxs)("span", {
          "data-solo-key": k,
          onMouseDown: d ? e => bd(e, k) : void 0,
          onTouchStart: d ? e => Cd(e, k) : void 0,
          style: F(F({}, S && S.textCase ? {
            textTransform: "none" === S.textCase ? "none" : S.textCase
          } : null), {}, {
            display: "flex",
            position: "relative",
            transform: "translate(".concat(z / 100 * p, "px, ").concat(L / 100 * h, "px) scale(").concat(I, ") rotate(").concat(_, "deg)"),
            transformOrigin: "center center",
            cursor: d ? "move" : "default",
            touchAction: "none",
            outline: j ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: d ? "auto" : "none"
          }),
          children: [M, !M && (0, nC.jsx)(nC.Fragment, {
            children: (() => {
              const e = N && N.delayBase || .04;
              if (R) {
                G.animationDelay;
                const n = a(G, s$);
                return (0, nC.jsx)("span", {
                  className: W,
                  style: n,
                  children: (t = H, ay(String(t)).map((t, n) => (0, nC.jsx)("span", {
                    className: "char-span",
                    style: F({
                      animationDelay: "".concat(C + n * e, "s")
                    }, g ? {
                      "--cap-delay": "".concat(E + n * e - Ln, "s")
                    } : null),
                    children: t
                  }, n)))
                });
              }
              var t;
              if (W) {
                const e = G.filter,
                  t = G.fontSize,
                  n = a(G, l$);
                return (0, nC.jsx)("span", {
                  className: W,
                  style: {
                    display: "inline-flex",
                    fontSize: t,
                    filter: e
                  },
                  children: (0, nC.jsx)("span", {
                    className: "word-span",
                    style: n,
                    children: H
                  })
                });
              }
              return (0, nC.jsx)("span", {
                className: "redwipe-rise",
                style: G,
                children: H
              });
            })()
          }), j && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, k),
            onTouchStart: e => vd(e, k),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, k);
      },
      M = {
        gap: "".concat(jj.toFixed(4), "em")
      },
      T = e => {
        const i = y[e];
        return i.length ? (0, nC.jsx)("span", {
          style: F(F(F({
            display: "flex",
            alignItems: "baseline",
            justifyContent: "center",
            whiteSpace: "nowrap"
          }, M), e > 0 ? {
            marginTop: "".concat(x.lineGapEm.toFixed(4), "em")
          } : null), C.offset ? 0 === e ? {
            marginRight: "".concat(Ij.toFixed(4), "em")
          } : {
            marginLeft: "".concat(Ij.toFixed(4), "em")
          } : null),
          children: qj(k[e]).map((a, l) => {
            const u = [];
            for (let t = a.from; t <= a.to; t += 1) u.push(j(Sj[a.marked ? 1 : 0], e, t, i[t]));
            if (!a.marked) return (0, nC.jsx)(o.Fragment, {
              children: u
            }, "rwseg_".concat(t, "_").concat(e, "_").concat(l));
            const c = r && r[e] && r[e][a.to] || null,
              d = c && Number.isFinite(Number(c.start)) ? Math.max(0, Number(c.start) - n) : 0,
              p = Lj(S, d);
            return (0, nC.jsx)("span", {
              className: "redwipe-run",
              style: F(F(F({
                display: "flex",
                alignItems: "baseline",
                whiteSpace: "nowrap"
              }, M), {}, {
                paddingLeft: "".concat(Mj.toFixed(4), "em"),
                paddingRight: "".concat(Mj.toFixed(4), "em")
              }, Kj(s, Sj[1].rem * Aj * B[e], p.boxDelay, p.boxDur, x.indic)), g ? {
                "--cap-delay": "".concat(n + p.boxDelay - Ln, "s")
              } : null),
              children: u
            }, "rwrun_".concat(t, "_").concat(e, "_").concat(l));
          })
        }, "rwl".concat(e, "_").concat(t)) : null;
      };
    return (0, nC.jsxs)("span", {
      className: "redwipe-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        lineHeight: 1,
        textShadow: "none"
      },
      children: [T(0), T(1)]
    }, "rwcap_".concat(t));
  }
  if (b.slam) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      i = Array.isArray(o) ? o.flat() : [],
      s = b.color || b.slamColor || kM,
      u = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      d = e => u[e] || b.fontFamily || "Anton",
      p = !m && !In && !On.current,
      h = Kn.width || 360,
      f = Kn.height || 640,
      D = c && c.id && "default" !== c.id ? c : null,
      x = (e, o) => {
        var r, u, c;
        const m = i[o] || null,
          x = m && Number.isFinite(Number(m.start)) ? Math.max(0, Number(m.start) - n) : 0,
          y = m && Number.isFinite(Number(m.start)) ? Number(m.start) : n,
          C = g ? {
            "--cap-delay": "".concat(y - Ln, "s")
          } : null,
          v = "".concat(t, ":").concat(o),
          E = Hr[v] || null,
          A = p && ti === v,
          k = w(e, v, E, null !== (r = m && m.start) && void 0 !== r ? r : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (u = m && m.end) && void 0 !== u ? u : null !== (c = null === l || void 0 === l ? void 0 : l.end) && void 0 !== c ? c : (null === l || void 0 === l ? void 0 : l.start) || 0, E && E.transition),
          B = E && "number" === typeof E.sizeMul ? E.sizeMul : 1,
          S = E && "number" === typeof E.scale ? E.scale : 1,
          j = E && "number" === typeof E.rotation ? E.rotation : 0,
          M = E && "number" === typeof E.dx ? E.dx : 0,
          T = E && "number" === typeof E.dy ? E.dy : 0,
          I = E && E.fontFamily || null;
        let _ = D;
        E && E.transition && "none" !== E.transition && "default" !== E.transition && (_ = ty(E.transition));
        const z = _ && _.cssClass ? _.cssClass : "",
          L = !!z && "char" === _.type,
          P = E && E.textCase || b.textCase,
          N = W$(P) ? L$(e, P) : IM(e),
          W = jM(N.length) * B,
          R = E && E.color || s;
        return (0, nC.jsxs)("span", {
          "data-solo-key": v,
          "data-bp-main": "1",
          "data-bp-unit": "1",
          onMouseDown: p ? e => bd(e, v) : void 0,
          onTouchStart: p ? e => Cd(e, v) : void 0,
          style: F(F(F({}, E && E.textCase ? {
            textTransform: "none" === E.textCase ? "none" : E.textCase
          } : null), {}, {
            display: "flex",
            justifyContent: "center",
            position: "relative"
          }, o > 0 ? {
            marginTop: "".concat(BM.toFixed(4), "em")
          } : null), {}, {
            filter: _M(W),
            transform: "translate(".concat(M / 100 * h, "px, ").concat(T / 100 * f, "px) scale(").concat(S, ") rotate(").concat(j, "deg)"),
            transformOrigin: "center center",
            cursor: p ? "move" : "default",
            touchAction: "none",
            outline: A ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: p ? "auto" : "none"
          }),
          children: [k, !k && (() => {
            const e = F({
              fontFamily: cg("'".concat(I || d(o), "', sans-serif"), N),
              fontWeight: b.fontWeight || 400,
              fontSize: "".concat(W.toFixed(4), "em"),
              lineHeight: .9,
              color: R,
              WebkitTextFillColor: R,
              whiteSpace: "nowrap",
              display: "inline-block",
              animationDelay: "".concat(x, "s")
            }, C);
            if (L) {
              const t = _ && _.delayBase || .04,
                n = (e.animationDelay, a(e, u$));
              return (0, nC.jsx)("span", {
                className: z,
                style: n,
                children: ay(N).map((e, n) => (0, nC.jsx)("span", {
                  className: "char-span",
                  style: F({
                    animationDelay: "".concat(x + n * t, "s")
                  }, g ? {
                    "--cap-delay": "".concat(y + n * t - Ln, "s")
                  } : null),
                  children: e
                }, n))
              });
            }
            return z ? (0, nC.jsx)("span", {
              className: z,
              style: {
                display: "inline-flex"
              },
              children: (0, nC.jsx)("span", {
                className: "word-span",
                style: xJ(e),
                children: N
              })
            }) : (0, nC.jsx)("span", {
              className: "slam-word",
              style: e,
              children: N
            });
          })(), A && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, v),
            onTouchStart: e => vd(e, v),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, v);
      };
    return (0, nC.jsx)("span", {
      className: "slam-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "stretch",
        justifyContent: "center",
        textAlign: "center",
        lineHeight: 1,
        textShadow: "none"
      },
      children: r.map((e, t) => x(e, t))
    });
  }
  if (b.impactGlow) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = String(e).split("\n"),
      i = tj(b),
      s = nj(b),
      u = b.impactAccent || (ej(b) ? JS : VS),
      d = b.impactColor || qS,
      h = {
        accent: u,
        text: d
      },
      f = !m && !In && !On.current,
      D = Kn.width || 360,
      x = Kn.height || 640,
      y = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      C = c && c.id && "default" !== c.id ? c : null,
      v = i.map((e, t) => (r[t] || "").split(" ").filter(Boolean)),
      E = i.map((e, t) => yj(v[t].join(" ").length, e)),
      A = [];
    v.reduce((e, t) => (A.push(e), e + t.length), 0);
    const k = function (e, r, i, u) {
      var c, p, m;
      let v = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const k = v && null != v.role ? v.role : r,
        B = o && o[r] && o[r][i] || null,
        S = B ? Math.max(0, Number(B.start) - n) : 0,
        j = B && Number.isFinite(Number(B.start)) ? Number(B.start) : n,
        M = g ? {
          "--cap-delay": "".concat(j - Ln, "s")
        } : null,
        T = "".concat(t, ":").concat(A[r] + i),
        I = Hr[T] || null,
        _ = f && ti === T,
        z = w(u, T, I, null !== (c = B && B.start) && void 0 !== c ? c : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (p = B && B.end) && void 0 !== p ? p : null !== (m = null === l || void 0 === l ? void 0 : l.end) && void 0 !== m ? m : (null === l || void 0 === l ? void 0 : l.start) || 0, I && I.transition),
        L = I && "number" === typeof I.sizeMul ? I.sizeMul : 1,
        P = I && "number" === typeof I.scale ? I.scale : 1,
        N = I && "number" === typeof I.rotation ? I.rotation : 0,
        W = I && "number" === typeof I.dx ? I.dx : 0,
        R = I && "number" === typeof I.dy ? I.dy : 0,
        O = I && I.fontFamily || null;
      let U = C;
      I && I.transition && "none" !== I.transition && "default" !== I.transition && (U = ty(I.transition));
      const H = U && U.cssClass ? U.cssClass : "",
        G = !!H && "char" === U.type,
        V = e.rem * ZS * (v && null != v.fit ? v.fit : E[r]) * L,
        q = I && I.textCase || P$(b, k),
        Z = W$(q) ? L$(u, q) : Cj(u, e),
        Y = I && I.color || h[e.paint] || d,
        Q = F(F(F({
          fontFamily: cg("'".concat(O || y[k] || e.font, "', sans-serif"), Z),
          fontWeight: e.weight,
          fontSize: "".concat(V.toFixed(4), "em"),
          lineHeight: e.lh,
          whiteSpace: "nowrap",
          display: "inline-block"
        }, e.ls ? {
          letterSpacing: QS(e.ls, V)
        } : null), e.bevel ? null : {
          color: Y,
          WebkitTextFillColor: Y
        }), {}, {
          filter: b.impactNoGlow ? "none" : xj(e, Y, V),
          animationDelay: "".concat(S, "s")
        }, M);
      return (0, nC.jsxs)("span", {
        "data-solo-key": T,
        "data-bp-main": 0 === k ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: f ? e => bd(e, T) : void 0,
        onTouchStart: f ? e => Cd(e, T) : void 0,
        style: F(F({}, I && I.textCase ? {
          textTransform: "none" === I.textCase ? "none" : I.textCase
        } : null), {}, {
          display: "flex",
          position: "relative",
          transform: "translate(".concat(W / 100 * D, "px, ").concat(R / 100 * x, "px) scale(").concat(P, ") rotate(").concat(N, "deg)"),
          transformOrigin: "center center",
          cursor: f ? "move" : "default",
          touchAction: "none",
          outline: _ ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: f ? "auto" : "none"
        }),
        children: [z, !z && (0, nC.jsx)(nC.Fragment, {
          children: (() => {
            const t = U && U.delayBase || .04,
              n = e => ay(String(e)).map((e, n) => (0, nC.jsx)("span", {
                className: "char-span",
                style: F({
                  animationDelay: "".concat(S + n * t, "s")
                }, g ? {
                  "--cap-delay": "".concat(j + n * t - Ln, "s")
                } : null),
                children: e
              }, n)),
              o = t => e.bevel ? (0, nC.jsx)(gj, {
                text: Z,
                color: Y,
                emSize: V,
                renderContent: t
              }) : t ? t(Z) : Z;
            if (G) {
              Q.animationDelay;
              const e = a(Q, c$);
              return (0, nC.jsx)("span", {
                className: H,
                style: e,
                children: o(n)
              });
            }
            return H ? (0, nC.jsx)("span", {
              className: H,
              style: {
                display: "inline-flex"
              },
              children: (0, nC.jsx)("span", {
                className: "word-span",
                style: xJ(Q),
                children: o(null)
              })
            }) : (0, nC.jsx)("span", {
              className: s.pop,
              style: Q,
              children: o(null)
            });
          })()
        }), _ && (0, nC.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => vd(e, T),
          onTouchStart: e => vd(e, T),
          style: {
            position: "absolute",
            right: "-9px",
            bottom: "-9px",
            width: "18px",
            height: "18px",
            borderRadius: "50%",
            background: "#FFFFFF",
            border: "1px solid rgba(17,24,39,0.22)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
            cursor: "se-resize",
            zIndex: 30,
            touchAction: "none"
          },
          title: "Resize word"
        })]
      }, T);
    };
    if (ej(b)) {
      const e = v.flat(),
        n = [];
      v.forEach((e, t) => e.forEach((e, o) => n.push([t, o])));
      const o = e.map((e, t) => t).filter(e => {
          var n;
          return !(null === (n = Hr["".concat(t, ":").concat(e)]) || void 0 === n || !n.cleanHero);
        }),
        r = hj(e, t, o);
      return (0, nC.jsx)("span", {
        className: "impact-caption",
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          lineHeight: 1,
          textShadow: "none"
        },
        children: r.map((o, r) => {
          const a = fj(o, e);
          return (0, nC.jsx)("span", {
            style: F(F({
              display: "flex",
              alignItems: "baseline",
              whiteSpace: "nowrap",
              alignSelf: "center" === o.align ? "center" : o.align,
              gap: "".concat(s.word.toFixed(4), "em")
            }, r > 0 ? {
              marginTop: "".concat(s.line.toFixed(4), "em")
            } : null), o.indent ? {
              marginLeft: "".concat(o.indent.toFixed(3), "em")
            } : null),
            children: o.items.map(t => {
              const o = p(n[t.idx], 2),
                r = o[0],
                s = o[1],
                l = t.big ? 0 : 1;
              return k(i[l], r, s, e[t.idx], {
                role: l,
                fit: a
              });
            })
          }, "crow_".concat(t, "_").concat(r));
        })
      }, "clean_".concat(t));
    }
    return (0, nC.jsx)("span", {
      className: "impact-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: s.align,
        justifyContent: "center",
        textAlign: "center",
        lineHeight: 1,
        textShadow: "none"
      },
      children: i.map((e, t) => v[t].length ? (0, nC.jsx)("span", {
        style: F({
          display: "flex",
          alignItems: "baseline",
          justifyContent: "center",
          whiteSpace: "nowrap",
          gap: "".concat(s.word.toFixed(4), "em")
        }, t > 0 ? {
          marginTop: "".concat(s.line.toFixed(4), "em")
        } : null),
        children: v[t].map((n, o) => k(e, t, o, n))
      }, "iline_".concat(t)) : null)
    });
  }
  if (b.kinetic) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = String(e).split("\n"),
      i = b.kineticColor || Xj,
      s = b.kineticAccent || $j,
      u = b.kineticMetal || Jj,
      c = {
        text: i,
        accent: s,
        metal: u
      },
      d = !m && !In && !On.current,
      p = Kn.width || 360,
      h = Kn.height || 640,
      f = rM.map((e, t) => (r[t] || "").split(" ").filter(Boolean)),
      D = EM(f),
      x = b.textCase,
      y = (Array.isArray(b.lineFonts) ? b.lineFonts : [])[0] || b.fontFamily || "Montserrat",
      C = bM(f, D, x),
      v = [];
    f.reduce((e, t) => (v.push(e), e + t.length), 0);
    const E = (e, r, s, f) => {
      const m = o && o[r] && o[r][s] || null,
        C = m ? Math.max(0, Number(m.start) - n) : 0,
        b = m && Number.isFinite(Number(m.start)) ? Number(m.start) : n,
        E = g ? {
          "--cap-delay": "".concat(b - Ln, "s")
        } : null,
        A = "".concat(t, ":").concat(v[r] + s),
        k = Hr[A] || null,
        B = d && ti === A,
        S = k && "number" === typeof k.sizeMul ? k.sizeMul : 1,
        j = k && "number" === typeof k.scale ? k.scale : 1,
        M = k && "number" === typeof k.rotation ? k.rotation : 0,
        T = k && "number" === typeof k.dx ? k.dx : 0,
        I = k && "number" === typeof k.dy ? k.dy : 0,
        _ = e.rem * eM * D[r] * S,
        z = mM(f, e, k && k.textCase || x),
        L = k && k.color || c[e.paint] || i,
        P = k && k.fontFamily || null;
      let N = null;
      k && k.transition && "none" !== k.transition && "default" !== k.transition && (N = ty(k.transition));
      const W = N && N.cssClass ? N.cssClass : "",
        R = !!W && "char" === N.type,
        O = F(F({
          fontFamily: cg("'".concat(P || y, "', sans-serif"), z),
          fontWeight: e.weight,
          fontSize: "".concat(_.toFixed(4), "em"),
          lineHeight: e.lh,
          letterSpacing: oM(e.ls, _),
          whiteSpace: "nowrap",
          display: "inline-block",
          margin: "0 0.06em"
        }, "metal" !== e.paint || k && k.color ? {
          color: L,
          WebkitTextFillColor: L
        } : null), {}, {
          filter: AM(e, _),
          animationDelay: "".concat(C, "s")
        }, E);
      return (0, nC.jsxs)("span", {
        "data-solo-key": A,
        onMouseDown: d ? e => bd(e, A) : void 0,
        onTouchStart: d ? e => Cd(e, A) : void 0,
        style: F(F({}, k && k.textCase ? {
          textTransform: "none" === k.textCase ? "none" : k.textCase
        } : null), {}, {
          display: "flex",
          position: "relative",
          transform: "translate(".concat(T / 100 * p, "px, ").concat(I / 100 * h, "px) scale(").concat(j, ") rotate(").concat(M, "deg)"),
          transformOrigin: "center center",
          cursor: d ? "move" : "default",
          touchAction: "none",
          outline: B ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: d ? "auto" : "none"
        }),
        children: [(t => {
          const n = w(z, A, k, m && Number.isFinite(Number(m.start)) ? Number(m.start) : (null === l || void 0 === l ? void 0 : l.start) || 0, m && Number.isFinite(Number(m.end)) ? Number(m.end) : null !== (t = null === l || void 0 === l ? void 0 : l.end) && void 0 !== t ? t : (null === l || void 0 === l ? void 0 : l.start) || 0, k && k.transition);
          if (n) return n;
          const o = (0, nC.jsx)(nC.Fragment, {
            children: "metal" === e.paint ? (0, nC.jsx)(cM, {
              text: z,
              color: k && k.color || u,
              emSize: _
            }) : z
          });
          if (R) {
            const t = N && N.delayBase || .04,
              n = (O.animationDelay, a(O, d$));
            return (0, nC.jsx)("span", {
              className: W,
              style: n,
              children: "metal" === e.paint ? (0, nC.jsx)(cM, {
                text: z,
                color: k && k.color || u,
                emSize: _
              }) : ay(String(z)).map((e, n) => (0, nC.jsx)("span", {
                className: "char-span",
                style: F({
                  animationDelay: "".concat(C + n * t, "s")
                }, g ? {
                  "--cap-delay": "".concat(b + n * t - Ln, "s")
                } : null),
                children: e
              }, n))
            });
          }
          return W ? (0, nC.jsx)("span", {
            className: W,
            style: {
              display: "inline-flex"
            },
            children: (0, nC.jsx)("span", {
              className: "word-span",
              style: xJ(O),
              children: o
            })
          }) : (0, nC.jsx)("span", {
            className: aM(e),
            style: O,
            children: o
          });
        })(), B && (0, nC.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => vd(e, A),
          onTouchStart: e => vd(e, A),
          style: {
            position: "absolute",
            right: "-9px",
            bottom: "-9px",
            width: "18px",
            height: "18px",
            borderRadius: "50%",
            background: "#FFFFFF",
            border: "1px solid rgba(17,24,39,0.22)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
            cursor: "se-resize",
            zIndex: 30,
            touchAction: "none"
          },
          title: "Resize word"
        })]
      }, A);
    };
    return (0, nC.jsx)("span", {
      className: "kinetic-caption",
      style: {
        position: "relative",
        display: "inline-block",
        lineHeight: 1,
        textAlign: "left",
        width: "".concat(tM.toFixed(4), "em"),
        height: "".concat(nM.toFixed(4), "em")
      },
      children: rM.map((e, t) => {
        if (void 0 !== e.pairedInto) return null;
        const n = e.pairWith,
          o = void 0 !== n ? rM[n] : null,
          r = o ? f[n] : [];
        return f[t].length || r.length ? (0, nC.jsxs)("span", {
          style: F(F({
            position: "absolute",
            whiteSpace: "nowrap",
            zIndex: o ? Math.max(e.z, o.z) : e.z,
            top: "".concat(C[t].toFixed(3), "%")
          }, void 0 !== e.right ? {
            right: "".concat(e.right, "%")
          } : {
            left: "".concat(e.left, "%")
          }), {}, {
            display: "flex",
            alignItems: o ? "flex-start" : "baseline"
          }, e.centre ? {
            transform: "translateX(-50%)"
          } : null),
          children: [f[t].map((n, o) => E(e, t, o, n)), r.length ? (0, nC.jsx)("span", {
            style: {
              display: "flex",
              alignItems: "baseline",
              position: "relative",
              marginLeft: "".concat(vM(f[t].join(" "), D[t]).toFixed(4), "em"),
              marginTop: "".concat(wM(C).toFixed(4), "em")
            },
            children: r.map((e, t) => E(o, n, t, e))
          }) : null]
        }, "kslot_".concat(t)) : null;
      })
    });
  }
  if (b.discipline) {
    const t = 1 / 6.3,
      n = (e, t) => "".concat((e / 100.8 / t).toFixed(4), "em"),
      o = 2.1 * t,
      r = 6.3 * t,
      i = 8.7 * t,
      a = 1.6 * t,
      s = 2.2,
      u = 5.4,
      c = 2.8,
      d = .6,
      p = 1.6,
      h = .5,
      f = -.8,
      D = -.2,
      x = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      y = (null === l || void 0 === l ? void 0 : l.start) || 0,
      C = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      v = String(e).split("\n"),
      E = b.disciplineColor || "#ffffff",
      A = b.disciplineAccent || "#E50012",
      k = Number(null === l || void 0 === l ? void 0 : l.disciplineLayout) || 1,
      B = b.textCase,
      S = W$(B),
      j = e => S ? L$(e, B) : String(e).toLowerCase(),
      M = e => {
        if (S) return L$(e, B);
        const t = String(e);
        return t.charAt(0).toUpperCase() + t.slice(1);
      },
      T = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      I = (v[0] || "").split(" ").filter(Boolean),
      _ = v[1] || "",
      z = v[2] || "",
      L = (v[3] || "").split(" ").filter(Boolean),
      P = (v[4] || "").split(" ").filter(Boolean),
      N = [...I, ...(_ ? [_] : []), ...(z ? [z] : []), ...L, ...P],
      W = Array.isArray(C) ? C.flat() : [],
      R = N.length;
    let O = I.length,
      U = !1;
    for (let e = 0; e < R; e += 1) {
      var te;
      const t = null === (te = Hr["".concat(x, ":").concat(e)]) || void 0 === te ? void 0 : te.disciplineRole;
      if ("big" === t) {
        O = e, U = !0;
        break;
      }
      if ("cursive" === t) {
        O = e - 1, U = !0;
        break;
      }
    }
    if (!U) {
      const e = l0(b, R);
      e && e.size && (O = Math.min(...e));
    }
    O = Math.max(0, Math.min(O, R - 1));
    const H = O + 1 < R ? O + 1 : -1,
      G = (H$[k] || H$[1])[0],
      V = N.slice((H >= 0 ? H : O) + 1),
      q = N.slice(0, O),
      Z = N[O] || "",
      Y = H >= 0 && N[H] || "",
      Q = V.slice(0, G),
      K = V.slice(G),
      X = 1 !== k && !!Y || Q.length > 0,
      $ = !m && !In && !On.current,
      J = Kn.width || 360,
      ee = Kn.height || 640,
      ne = q.length,
      oe = ne + 1,
      re = oe + (Y ? 1 : 0),
      ie = re + Q.length,
      ae = (e, t, n, o, r, i, a) => {
        var s, u, c;
        const d = W[o] || C && C[t] && C[t][n] || null,
          p = d ? Math.max(0, Number(d.start) - y) : 0,
          h = d && Number.isFinite(Number(d.start)) ? Number(d.start) : y,
          f = g ? {
            "--cap-delay": "".concat(h - Ln, "s")
          } : null,
          D = "".concat(x, ":").concat(o),
          m = Hr[D] || null,
          b = $ && ti === D,
          v = w(e, D, m, null !== (s = d && d.start) && void 0 !== s ? s : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (u = d && d.end) && void 0 !== u ? u : null !== (c = null === l || void 0 === l ? void 0 : l.end) && void 0 !== c ? c : (null === l || void 0 === l ? void 0 : l.start) || 0, m && m.transition),
          E = m && "number" === typeof m.sizeMul ? m.sizeMul : 1,
          A = m && "number" === typeof m.scale ? m.scale : 1,
          k = m && "number" === typeof m.rotation ? m.rotation : 0,
          B = m && "number" === typeof m.dx ? m.dx : 0,
          S = m && "number" === typeof m.dy ? m.dy : 0;
        let j = "";
        if (m && void 0 !== m.transition && m.transition && "none" !== m.transition && "default" !== m.transition) {
          const e = ty(m.transition);
          j = e && e.cssClass && "char" !== e.type ? e.cssClass : "";
        }
        const M = !!j,
          T = parseFloat(i.fontSize),
          I = m && m.fontFamily || null,
          _ = m && m.textCase,
          z = W$(_) ? L$(e, _) : e,
          L = F(F(F(F(F(F({}, i), G$(m)), W$(_) ? {
            textTransform: "none"
          } : null), I ? {
            fontFamily: cg("'".concat(I, "', sans-serif"), z)
          } : null), Number.isFinite(T) ? {
            fontSize: "".concat(T * E, "em")
          } : null), {}, {
            animationDelay: "".concat(p, "s")
          }, f),
          P = (0, nC.jsx)("span", {
            className: M ? "word-span" : r,
            style: xJ(L),
            children: z
          });
        return (0, nC.jsxs)("span", {
          "data-solo-key": D,
          "data-bp-main": 1 === t ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: $ ? e => bd(e, D) : void 0,
          onTouchStart: $ ? e => Cd(e, D) : void 0,
          style: F(F({}, m && m.textCase ? {
            textTransform: "none" === m.textCase ? "none" : m.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            transform: "translate(".concat(B / 100 * J, "px, ").concat(S / 100 * ee, "px) scale(").concat(A, ") rotate(").concat(k, "deg)"),
            transformOrigin: "center center",
            cursor: $ ? "move" : "default",
            touchAction: "none",
            outline: b ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: void 0 !== a ? a : m ? 2 : 1,
            pointerEvents: $ ? "auto" : "none"
          }),
          children: [v, !v && (0, nC.jsx)(nC.Fragment, {
            children: M ? (0, nC.jsx)("span", {
              className: j,
              style: {
                display: "inline-flex"
              },
              children: P
            }) : P
          }), b && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, D),
            onTouchStart: e => vd(e, D),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, D);
      },
      se = {
        fontFamily: "'".concat(T[0] || "Montserrat", "', sans-serif"),
        color: E,
        WebkitTextFillColor: E,
        textTransform: S ? "none" : "lowercase",
        display: "inline-block"
      },
      le = (e, t, o, r) => On.current ? {
        filter: "drop-shadow(0 ".concat(n(e, r), " ").concat(n(t, r), " rgba(0,0,0,").concat(o, "))")
      } : {
        textShadow: "0 ".concat(n(e, r), " ").concat(n(t, r), " rgba(0,0,0,").concat(o, ")")
      },
      ue = F(F({}, se), {}, {
        fontWeight: 700,
        fontSize: "".concat(o, "em"),
        letterSpacing: "-0.03em"
      }, le(3, 10, .95, o)),
      ce = F(F({}, se), {}, {
        fontWeight: 800,
        fontSize: "".concat(r, "em"),
        letterSpacing: "-0.05em",
        lineHeight: .85,
        whiteSpace: "nowrap"
      }, le(4, 14, .95, r)),
      de = F(F({}, se), {}, {
        fontWeight: 700,
        fontSize: "".concat(o, "em"),
        letterSpacing: "-0.03em"
      }, le(3, 8, .9, o)),
      pe = F(F({}, se), {}, {
        fontWeight: 800,
        fontSize: "".concat(a, "em"),
        letterSpacing: "-0.02em",
        lineHeight: .9,
        whiteSpace: "nowrap"
      }, le(3, 8, .9, a)),
      he = {
        fontFamily: cg("'".concat(T[1] || "Alex Brush", "', cursive"), Y),
        color: A,
        WebkitTextFillColor: A,
        fontSize: "".concat(i, "em"),
        fontWeight: 500,
        lineHeight: .8,
        whiteSpace: "nowrap",
        display: "inline-block",
        WebkitTextStroke: "".concat(n(.3, i), " ").concat(A),
        padding: "0 ".concat(n(6, i)),
        filter: "drop-shadow(0 ".concat(n(4, i), " ").concat(n(8, i), " rgba(0,0,0,0.8))")
      },
      fe = (0, nC.jsx)("div", {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          whiteSpace: "nowrap",
          zIndex: 10,
          height: n(16 * s, 1),
          marginBottom: n(16 * h, 1)
        },
        children: q.map((e, t) => ae(j(e), 0, t, t, "discipline-word", F(F({}, ue), {}, {
          margin: "0 0.1em"
        })))
      }),
      De = (0, nC.jsx)("div", {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          width: "100%",
          whiteSpace: "nowrap",
          height: n(16 * p, 1),
          marginTop: n(16 * D, 1)
        },
        children: K.map((e, t) => ae(j(e), 4, t, ie + t, "discipline-word", F(F({}, pe), {}, {
          margin: "0 0.1em"
        })))
      }, "d_tail"),
      me = ((u / 6.3 - .8 * i) / 2 - .1) / i,
      Fe = Y && (1 === k ? ae(M(Y), 2, 0, oe, "discipline-script discipline-script-overlay", F(F({}, he), {}, {
        position: "absolute",
        top: "".concat(me.toFixed(4), "em"),
        left: "50%",
        zIndex: 30
      }), 40) : ae(M(Y), 2, 0, oe, "discipline-script", he, 40));
    return (0, nC.jsxs)("span", {
      className: "discipline-caption",
      style: {
        position: "relative",
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        lineHeight: 1
      },
      children: [fe, (0, nC.jsxs)("span", {
        style: {
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          whiteSpace: "nowrap",
          lineHeight: 1,
          height: n(16 * u, 1),
          marginBottom: n(1.6, 1)
        },
        children: [ae(j(Z), 1, 0, ne, "discipline-word", ce, 3), 1 === k && Fe]
      }), (() => {
        const e = (0, nC.jsxs)("span", {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: n(12.8, 1),
            whiteSpace: "nowrap",
            zIndex: 25,
            width: X ? "auto" : "100%",
            height: n(16 * (X ? c : d), 1),
            marginTop: n(16 * f, 1)
          },
          children: [1 !== k && Fe, Q.map((e, t) => ae(j(e), 3, t, re + t, "discipline-word", de))]
        }, "d_row3");
        return X ? (0, nC.jsxs)("span", {
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch"
          },
          children: [e, De]
        }, "d_row3tail") : [e, De];
      })()]
    });
  }
  if (b.creator4) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      o = n[0] || yC,
      r = n[1] || CC,
      i = OC(b.creator4GradFrom, b.creator4GradTo, b.creator4Color || b.color || mC),
      a = i.from,
      u = i.to,
      d = b.creator4SubColor || FC,
      p = YC(a, u),
      h = qC(a, u),
      f = QC(a, u),
      x = KC(a, u),
      C = $C(d, p),
      v = Array.isArray(null === l || void 0 === l ? void 0 : l.lineWords) ? l.lineWords : null,
      E = String(e).split("\n"),
      A = v && v[0] ? v[0].map(e => String(e.word)) : (E[0] || "").split(/\s+/).filter(Boolean),
      k = v && v[1] ? v[1].map(e => String(e.word)) : (E[1] || "").split(/\s+/).filter(Boolean);
    if (!A.length && !k.length) return null;
    const B = e => (0 === e ? P$(b, 0, "none") || "none" : String(Array.isArray(b.lineCases) && b.lineCases[e] || "none")).toLowerCase(),
      S = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const n = String(e),
          o = B(t);
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      j = null !== l && void 0 !== l && l.blockId ? D[l.blockId] : null,
      M = ((s || j && "default" !== j) && c && "default" !== c.id && c.cssClass ? c : null) || ty(DC) || null,
      T = M && M.cssClass ? M.cssClass : null,
      I = Number(null === l || void 0 === l ? void 0 : l.start) || 0,
      _ = M && M.delayBase || .06,
      z = (e, t) => {
        const n = v && v[e] && v[e][t],
          o = n ? Number(n.start) : NaN;
        return Number.isFinite(o) ? o : null;
      },
      L = (e, t) => 0 === e ? t : A.length + t,
      P = (e, t) => {
        const n = z(e, t);
        return null === n ? L(e, t) * _ : Math.max(0, n - I);
      },
      N = (e, t) => {
        if (!g) return null;
        const n = z(e, t),
          o = null === n ? I + L(e, t) * _ : n;
        return {
          "--cap-delay": "".concat(o - Ln, "s")
        };
      };
    let W = 0;
    const R = !(!M || "char" !== M.type),
      O = M && M.delayBase || .04,
      U = function (e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : T;
        return n ? (0, nC.jsx)("span", {
          className: n,
          style: {
            display: "inline-block"
          },
          children: e
        }, t) : e;
      },
      H = function (e, t) {
        return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : T) && !(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : R) ? F({
          animationDelay: "".concat(P(e, t), "s")
        }, N(e, t)) : null;
      },
      G = e => {
        if (e && void 0 !== e.transition) {
          if (!e.transition || "none" === e.transition || "default" === e.transition) return {
            cls: null,
            isChar: !1
          };
          const t = ty(e.transition);
          return {
            cls: t && t.cssClass || null,
            isChar: !(!t || "char" !== t.type)
          };
        }
        return {
          cls: T,
          isChar: R
        };
      },
      V = function (e, t, n) {
        if (!(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : R)) return n;
        const o = P(e, t),
          r = z(e, t);
        return ay(String(n)).map((n, i) => {
          const a = W++,
            s = null === r ? I + a * O : r + i * O;
          return (0, nC.jsx)("span", {
            className: "char-span",
            style: F({
              animationDelay: "".concat(o + i * O, "s")
            }, g ? {
              "--cap-delay": "".concat(s - Ln, "s")
            } : null),
            children: n
          }, "c4ch_".concat(e, "_").concat(t, "_").concat(i));
        });
      },
      q = JC(B(0)),
      Z = q ? {
        textTransform: "capitalize"
      } : null,
      Y = JC(B(1)) ? {
        textTransform: "capitalize"
      } : null,
      Q = !m && !In && !On.current,
      K = Kn.width || 360,
      X = Kn.height || 640,
      $ = (e, n) => Hr["".concat(t, ":").concat(L(e, n))] || null,
      J = (e, t) => e ? F(F(F(F({}, "number" === typeof e.sizeMul && e.sizeMul > 0 && 1 !== e.sizeMul ? {
        fontSize: "".concat(e.sizeMul, "em")
      } : null), e.fontFamily ? {
        fontFamily: "'".concat(e.fontFamily, "', sans-serif")
      } : null), e.textCase ? {
        textTransform: "none" === e.textCase ? "none" : e.textCase
      } : null), e.color ? F(F({}, t ? {
        backgroundImage: "none",
        WebkitBackgroundClip: "border-box",
        backgroundClip: "border-box"
      } : null), {}, {
        color: e.color,
        WebkitTextFillColor: e.color
      }) : null) : null,
      ee = (e, n, o) => {
        var r;
        const i = "".concat(t, ":").concat(L(e, n)),
          a = Hr[i] || null;
        if (!a || !a.themeId) return null;
        const s = v && v[e] && v[e][n],
          u = Number.isFinite(Number(null === s || void 0 === s ? void 0 : s.start)) ? Number(s.start) : (null === l || void 0 === l ? void 0 : l.start) || 0,
          c = Number.isFinite(Number(null === s || void 0 === s ? void 0 : s.end)) ? Number(s.end) : null !== (r = null === l || void 0 === l ? void 0 : l.end) && void 0 !== r ? r : (null === l || void 0 === l ? void 0 : l.start) || 0;
        return w(o, i, a, u, c, a.transition);
      },
      te = (e, n, o, r) => {
        const i = "".concat(t, ":").concat(L(n, o)),
          a = Hr[i] || null,
          s = Q && ti === i,
          l = a && "number" === typeof a.scale ? a.scale : 1,
          u = a && "number" === typeof a.dx ? a.dx : 0,
          c = a && "number" === typeof a.dy ? a.dy : 0;
        return (0, nC.jsxs)("span", {
          "data-solo-key": i,
          "data-bp-unit": "1",
          "data-bp-main": 0 === n ? "1" : void 0,
          onMouseDown: Q ? e => Cd(e, i) : void 0,
          onTouchStart: Q ? e => Cd(e, i) : void 0,
          style: {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            transform: "translate(".concat(u / 100 * K, "px, ").concat(c / 100 * X, "px) scale(").concat(l, ") rotate(").concat(a && "number" === typeof a.rotation ? a.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: Q ? "move" : "default",
            touchAction: "none",
            outline: s ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: Q ? "auto" : "none"
          },
          children: [e, s && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, i),
            onTouchStart: e => vd(e, i),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, r);
      },
      ne = (e, t) => (0, nC.jsx)("span", {
        className: "word-span",
        style: F(F(F(F(F({
          display: "inline-block",
          backgroundImage: h,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent"
        }, On.current ? {
          filter: x
        } : {
          textShadow: f
        }), SC(jC)), T ? null : y(0)), H(0, t, G($(0, t)).cls, G($(0, t)).isChar)), J($(0, t), !0)),
        children: V(0, t, S(e), G($(0, t)).isChar)
      }, "c4a_".concat(t));
    return (0, nC.jsxs)("span", {
      className: "creator4-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: 1
      },
      children: [A.length > 0 && (0, nC.jsx)("span", {
        style: F(F({
          display: "block",
          fontFamily: cg("'".concat(o, "', sans-serif"), A.join(" ")),
          fontWeight: b.fontWeight || bC,
          fontSize: "".concat(wC(A.map(e => S(e)), q), "em")
        }, Z), {}, {
          letterSpacing: EC,
          lineHeight: 1,
          whiteSpace: "nowrap",
          marginBottom: "".concat(BC(A.map(e => S(e)).map(e => q ? e.replace(/\b\w/g, e => e.toUpperCase()) : e).join(" ")), "em"),
          position: "relative",
          zIndex: 2
        }),
        children: A.map((e, t) => {
          const n = ee(0, t, S(e)) || U(ne(e, t), "c4a1_".concat(t), G($(0, t)).cls),
            o = te(n, 0, t, "c4w1_".concat(t));
          return 0 === t ? o : [" ", o];
        })
      }), k.length > 0 && (0, nC.jsx)("span", {
        style: F(F({
          display: "block",
          fontFamily: cg("'".concat(r, "', cursive"), k.join(" ")),
          fontWeight: vC,
          fontSize: "".concat(2.3, "em"),
          lineHeight: 1,
          color: d,
          WebkitTextFillColor: d,
          whiteSpace: "nowrap",
          marginTop: "".concat(AC, "em"),
          position: "relative",
          zIndex: 1
        }, On.current ? {
          filter: C
        } : {
          textShadow: XC(d, p)
        }), Y),
        children: k.map((e, t) => {
          const n = $(1, t),
            o = G(n),
            r = ee(1, t, S(e, 1)) || U((0, nC.jsx)("span", {
              className: "word-span",
              style: F(F(F({
                display: "inline-block"
              }, o.cls ? null : y(0)), H(1, t, o.cls, o.isChar)), J(n, !1)),
              children: V(1, t, S(e, 1), o.isChar)
            }, "c4b_".concat(t)), "c4a2_".concat(t), o.cls),
            i = te(r, 1, t, "c4w2_".concat(t));
          return 0 === t ? i : [" ", i];
        })
      })]
    }, "".concat(t, "_").concat(T || "c4"));
  }
  if (b.creator3) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = String(e).split("\n"),
      i = b.creator3Color || "#76ff03",
      a = b.creator3SubColor || mk,
      s = Ck(i),
      u = bk(i),
      d = (e, t) => {
        const n = String(e),
          o = P$(b, t, "lowercase");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      p = c && c.id && "default" !== c.id ? c : ty(b.notifDefaultTransition || "slide-up"),
      h = p && p.cssClass ? p.cssClass : "",
      f = !(!p || "char" !== p.type),
      D = p && p.delayBase || .04,
      m = e => {
        const t = Hr[e];
        if (t && void 0 !== t.transition) {
          if ("none" === t.transition || "default" === t.transition || !t.transition) return {
            cls: "",
            anim: !1
          };
          const e = ty(t.transition),
            n = e && e.cssClass;
          return {
            cls: n ? e.cssClass : "",
            anim: !!n,
            char: !!n && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        return {
          cls: h,
          anim: !!h,
          char: f,
          step: D
        };
      },
      x = (e, r) => {
        if (!e) return null;
        const i = "".concat(t, ":").concat(r),
          l = Hr[i] || null,
          c = o && o[r] && o[r][0] || null,
          p = c ? Math.max(0, c.start - n) : 0,
          h = m(i),
          f = h.cls,
          D = h.anim,
          x = h.char,
          y = h.step,
          C = l && l.fontFamily || void 0,
          w = 0 === r,
          A = c && Number.isFinite(Number(c.start)) ? Number(c.start) : n,
          k = g ? {
            "--cap-delay": "".concat(A - Ln, "s")
          } : null,
          B = Array.isArray(b.lineFonts) ? b.lineFonts : [],
          S = w ? F({
            fontFamily: cg("'".concat(C || B[0] || b.fontFamily || "Playfair Display", "', 'Times New Roman', serif"), e),
            fontWeight: 900,
            fontSize: "1em",
            lineHeight: 1.05,
            backgroundImage: s,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            filter: u,
            padding: "0 0.12em",
            paddingBottom: "0.18em",
            marginBottom: "-0.18em"
          }, $y(e)) : F({
            fontFamily: cg("'".concat(C || B[1] || "Allura", "', cursive"), e),
            fontWeight: 400,
            fontSize: "0.72em",
            lineHeight: 1,
            color: a,
            WebkitTextFillColor: a,
            backgroundImage: "none"
          }, On.current ? {
            filter: "drop-shadow(0 0 3px rgba(255,255,255,0.35)) drop-shadow(2px 2px 4px rgba(0,0,0,0.8))"
          } : {
            textShadow: "0 0 4px rgba(255,255,255,0.35), 2px 2px 4px rgba(0,0,0,0.8)"
          }),
          j = (0, nC.jsx)("span", {
            className: D && !x ? "word-span" : void 0,
            style: xJ(F(F(F({
              display: "inline-block",
              animationDelay: "".concat(p, "s")
            }, S), G$(l)), k)),
            children: x ? v(d(e, r), p, y, n + p, E(F(F({}, S), G$(l)))) : d(e, r)
          });
        return (0, nC.jsx)("span", {
          "data-bp-main": w ? "1" : void 0,
          "data-bp-unit": "1",
          style: {
            display: "inline-block",
            position: "relative",
            pointerEvents: "none"
          },
          children: D ? (0, nC.jsx)("span", {
            className: f,
            style: {
              display: "inline-flex"
            },
            children: j
          }) : j
        }, i);
      };
    return (0, nC.jsxs)("span", {
      className: "creator3-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: .8
      },
      children: [(0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: x(r[0] || "", 0)
      }), void 0 !== r[1] && "" !== r[1] && (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "-0.74em"
        },
        children: x(r[1], 1)
      })]
    });
  }
  if (b.editor) {
    const t = pk(b),
      n = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      o = (null === l || void 0 === l ? void 0 : l.start) || 0,
      r = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      i = !m && !In && !On.current,
      a = String(e).split("\n").filter((e, t) => 0 === t || "" !== e),
      s = e => a.length > 1 && 0 === e ? "sub" : "title",
      u = (e, t) => {
        const n = String(e),
          o = P$(b, t, "none");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/(^|[\t-\r "\(\xA0\u1680\u2000-\u200A\u2018\u201C\u2028\u2029\u202F\u205F\u3000\uFEFF])((?:[A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2\uDFF3]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]))/g, (e, t, n) => t + n.toUpperCase()) : n;
      },
      d = c && "default" !== c.id && c.cssClass ? c : null,
      p = d ? d.cssClass : "",
      h = !(!d || "char" !== d.type),
      f = d && d.delayBase || .04,
      D = (e, t) => {
        for (const n of [Hr[e], Hr[t]]) if (n && void 0 !== n.transition) {
          if ("none" === n.transition || "default" === n.transition || !n.transition) return {
            cls: "",
            anim: !1,
            picked: !0
          };
          const e = ty(n.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04,
            picked: !0
          };
        }
        return {
          cls: p,
          anim: !!p,
          char: h,
          step: f,
          picked: !!d
        };
      },
      g = (e, t) => {
        let n = t;
        for (let o = 0; o < e; o += 1) n += String(a[o]).split(/\s+/).filter(Boolean).length;
        return n;
      },
      x = e => String(a[e] || "").split(/\s+/).filter(Boolean).some((t, o) => {
        const r = "".concat(n, ":").concat(g(e, o)),
          i = Hr[r] || null,
          a = D(r, "".concat(n, ":line").concat(e));
        return a.anim || !a.picked || !(!i || !(i.dx || i.dy || "number" === typeof i.scale && 1 !== i.scale));
      }),
      C = (e, a, c) => {
        const d = String(e).split(/\s+/).filter(Boolean),
          p = r && r[a] || [],
          h = "title" === s(a),
          f = h ? t.l2Fill : t.l1Fill;
        return d.map((e, r) => {
          var s, m, x;
          const C = "".concat(n, ":").concat(g(a, r)),
            b = "".concat(n, ":line").concat(a),
            A = Hr[C] || null,
            k = p[r],
            B = k ? Math.max(0, k.start - o) : 0,
            S = i && ti === C,
            j = w(e, C, A, null !== (s = k && k.start) && void 0 !== s ? s : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (m = k && k.end) && void 0 !== m ? m : null !== (x = null === l || void 0 === l ? void 0 : l.end) && void 0 !== x ? x : (null === l || void 0 === l ? void 0 : l.start) || 0, A && A.transition),
            M = D(C, b),
            T = M.cls,
            I = M.anim,
            _ = M.char,
            z = M.step,
            L = !M.picked,
            P = A && "number" === typeof A.scale ? A.scale : 1,
            N = A && "number" === typeof A.dx ? A.dx : 0,
            W = A && "number" === typeof A.dy ? A.dy : 0,
            R = Kn.width || 360,
            O = Kn.height || 640,
            U = A && A.fontFamily || void 0,
            H = F(F({}, A && A.textCase ? {
              textTransform: "none" === A.textCase ? "none" : A.textCase
            } : null), {}, {
              cursor: i ? "move" : "default",
              touchAction: "none",
              pointerEvents: i ? "auto" : "none"
            });
          if (!c) return (0, nC.jsxs)("span", {
            "data-solo-key": C,
            "data-bp-main": h ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: i ? e => bd(e, C) : void 0,
            onTouchStart: i ? e => Cd(e, C) : void 0,
            style: F(F(F({}, H), {}, {
              display: "inline"
            }, U ? {
              fontFamily: cg(U, e, HA)
            } : null), {}, {
              textDecoration: S ? "underline dashed rgba(124,58,237,0.95)" : "none",
              textUnderlineOffset: "4px"
            }),
            children: [j, !j && (0, nC.jsxs)(nC.Fragment, {
              children: [u(e, a), r < d.length - 1 ? " " : ""]
            })]
          }, C);
          const G = nk(f),
            V = h ? t.l2Filter : t.l1Filter,
            q = (0, nC.jsx)("span", {
              className: I && !_ ? "word-span" : void 0,
              style: F(F(F({
                display: "inline-block"
              }, U ? {
                fontFamily: cg(U, e, HA)
              } : null), L ? {
                animation: fk(h, B)
              } : {
                animationDelay: "".concat(B, "s")
              }), y(B)),
              children: _ ? (0, nC.jsx)("span", {
                style: {
                  display: "inline-block",
                  filter: V
                },
                children: v(u(e, a), B, z, o + B, E(F(F({}, G), G$(A))))
              }) : (0, nC.jsx)("span", {
                style: F(F(F({
                  display: "inline-block",
                  filter: V
                }, G), $y(e)), G$(A)),
                children: u(e, a)
              })
            });
          return (0, nC.jsxs)("span", {
            "data-solo-key": C,
            "data-bp-main": h ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: i ? e => bd(e, C) : void 0,
            onTouchStart: i ? e => Cd(e, C) : void 0,
            style: F(F({}, H), {}, {
              display: "inline-block",
              position: "relative",
              marginInlineEnd: r < d.length - 1 ? "0.25em" : 0,
              transform: "translate(".concat(N / 100 * R, "px, ").concat(W / 100 * O, "px) scale(").concat(P, ") rotate(").concat(A && "number" === typeof A.rotation ? A.rotation : 0, "deg)"),
              transformOrigin: "center center",
              outline: S ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px"
            }),
            children: [j, !j && (0, nC.jsx)(nC.Fragment, {
              children: I ? (0, nC.jsx)("span", {
                className: T,
                style: {
                  display: "inline-flex"
                },
                children: q
              }) : q
            }), S && (0, nC.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => vd(e, C),
              onTouchStart: e => vd(e, C),
              style: {
                position: "absolute",
                right: "-9px",
                bottom: "-9px",
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "#FFFFFF",
                border: "1px solid rgba(17,24,39,0.22)",
                boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
                cursor: "se-resize",
                zIndex: 30,
                touchAction: "none"
              },
              title: "Resize word"
            })]
          }, C);
        });
      },
      A = o => {
        const r = "title" === s(o),
          i = x(o),
          l = Array.isArray(b.lineFonts) && b.lineFonts[o] || b.fontFamily;
        return (0, nC.jsx)("span", {
          style: F(F({
            display: "block",
            whiteSpace: "nowrap"
          }, l && l !== HA ? {
            fontFamily: cg("'".concat(l, "', ").concat(GA), a[o] || "")
          } : null), {}, {
            fontSize: r ? "1em" : "".concat(qA, "em"),
            fontWeight: r ? $A : ZA,
            letterSpacing: r ? JA : YA,
            marginBottom: r ? 0 : "".concat(QA, "em")
          }, i ? null : {
            filter: r ? t.l2Filter : t.l1Filter
          }),
          children: (0, nC.jsx)("span", {
            style: i ? {
              display: "inline"
            } : F(F({}, nk(r ? t.l2Fill : t.l1Fill)), $y(e)),
            children: C(a[o] || "", o, i)
          })
        }, "".concat(n, "-ed").concat(o));
      };
    return (0, nC.jsx)("span", {
      className: "editor-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        fontFamily: cg(GA, e),
        lineHeight: Xy(e) ? 1.28 : VA,
        fontOpticalSizing: "auto",
        fontKerning: "normal",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
        isolation: "isolate"
      },
      children: a.map((e, t) => A(t))
    });
  }
  if (b.cyber) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = !m && !In && !On.current,
      i = String(e).split("\n"),
      a = b.cyberL1Color || zA,
      s = b.cyberL2Color || LA,
      u = b.cyberL1Font || PA,
      d = b.cyberL2Font || NA,
      p = RA(a),
      h = OA(a),
      f = UA(s),
      D = (e, t) => {
        const n = String(e),
          o = P$(b, t, "uppercase");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      g = c && "default" !== c.id && c.cssClass ? c : null,
      x = g ? g.cssClass : "",
      C = !(!g || "char" !== g.type),
      A = g && g.delayBase || .04,
      k = (e, t) => {
        const n = Hr[e];
        if (n && void 0 !== n.transition) {
          if ("none" === n.transition || "default" === n.transition || !n.transition) return {
            cls: "",
            anim: !1
          };
          const e = ty(n.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        const o = Hr[t];
        if (o && void 0 !== o.transition) {
          if ("none" === o.transition || "default" === o.transition || !o.transition) return {
            cls: "",
            anim: !1
          };
          const e = ty(o.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        return {
          cls: x,
          anim: !!x,
          char: C,
          step: A
        };
      },
      B = String(i[0] || "").split(/\s+/).filter(Boolean).some((e, n) => {
        const o = "".concat(t, ":").concat(n),
          r = Hr[o] || null;
        return k(o, "".concat(t, ":line0")).anim || !(!r || !(r.dx || r.dy || "number" === typeof r.scale && 1 !== r.scale));
      }),
      S = (e, a) => {
        const c = String(e).split(/\s+/).filter(Boolean),
          m = o && o[a] || [],
          g = 0 === a;
        return c.map((e, o) => {
          var x, C, b;
          let A = o;
          for (let t = 0; t < a; t += 1) A += String(i[t]).split(/\s+/).filter(Boolean).length;
          const S = "".concat(t, ":").concat(A),
            j = "".concat(t, ":line").concat(a),
            M = Hr[S] || null,
            T = m[o],
            I = T ? Math.max(0, T.start - n) : 0,
            _ = r && ti === S,
            z = w(e, S, M, null !== (x = T && T.start) && void 0 !== x ? x : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (C = T && T.end) && void 0 !== C ? C : null !== (b = null === l || void 0 === l ? void 0 : l.end) && void 0 !== b ? b : (null === l || void 0 === l ? void 0 : l.start) || 0, M && M.transition),
            L = k(S, j),
            P = L.cls,
            N = L.anim,
            W = L.char,
            R = L.step,
            O = M && "number" === typeof M.scale ? M.scale : 1,
            U = M && "number" === typeof M.dx ? M.dx : 0,
            H = M && "number" === typeof M.dy ? M.dy : 0,
            G = Kn.width || 360,
            V = Kn.height || 640,
            q = M && M.fontFamily || void 0;
          if (g && !B) return (0, nC.jsxs)("span", {
            "data-solo-key": S,
            "data-bp-main": g ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: r ? e => bd(e, S) : void 0,
            onTouchStart: r ? e => Cd(e, S) : void 0,
            style: F(F({}, M && M.textCase ? {
              textTransform: "none" === M.textCase ? "none" : M.textCase
            } : null), {}, {
              display: "inline",
              fontFamily: cg(q, e, u),
              cursor: r ? "move" : "default",
              touchAction: "none",
              textDecoration: _ ? "underline dashed rgba(124,58,237,0.95)" : "none",
              textUnderlineOffset: "4px",
              pointerEvents: r ? "auto" : "none"
            }),
            children: [z, !z && (0, nC.jsxs)(nC.Fragment, {
              children: [D(e, a), o < c.length - 1 ? " " : ""]
            })]
          }, S);
          const Z = g ? {
              backgroundImage: p,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent"
            } : {
              color: s,
              WebkitTextFillColor: s,
              fontSize: "0.6em",
              fontWeight: 500,
              letterSpacing: "0.02em",
              fontFamily: cg("'".concat(q || d, "', 'Montserrat', sans-serif"), e)
            },
            Y = (0, nC.jsx)("span", {
              className: N && !W ? "word-span" : void 0,
              style: F(F(F({
                display: "inline-block",
                fontFamily: cg(q, e, g ? u : d),
                animationDelay: "".concat(I, "s")
              }, Z), G$(M)), y(I)),
              children: W ? v(D(e, a), I, R, n + I, E(F(F({}, Z), G$(M)))) : D(e, a)
            });
          return (0, nC.jsxs)("span", {
            "data-solo-key": S,
            "data-bp-main": g ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: r ? e => bd(e, S) : void 0,
            onTouchStart: r ? e => Cd(e, S) : void 0,
            style: F(F({}, M && M.textCase ? {
              textTransform: "none" === M.textCase ? "none" : M.textCase
            } : null), {}, {
              display: "inline-block",
              position: "relative",
              marginInlineEnd: o < c.length - 1 ? g ? "0.18em" : "0.12em" : 0,
              transform: "translate(".concat(U / 100 * G, "px, ").concat(H / 100 * V, "px) scale(").concat(O, ") rotate(").concat(M && "number" === typeof M.rotation ? M.rotation : 0, "deg)"),
              transformOrigin: "center center",
              filter: g ? h : f,
              cursor: r ? "move" : "default",
              touchAction: "none",
              outline: _ ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              pointerEvents: r ? "auto" : "none"
            }),
            children: [z, !z && (0, nC.jsx)(nC.Fragment, {
              children: N ? (0, nC.jsx)("span", {
                className: P,
                style: {
                  display: "inline-flex"
                },
                children: Y
              }) : Y
            }), _ && (0, nC.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => vd(e, S),
              onTouchStart: e => vd(e, S),
              style: {
                position: "absolute",
                right: "-9px",
                bottom: "-9px",
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "#FFFFFF",
                border: "1px solid rgba(17,24,39,0.22)",
                boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
                cursor: "se-resize",
                zIndex: 30,
                touchAction: "none"
              },
              title: "Resize word"
            })]
          }, S);
        });
      };
    return (0, nC.jsxs)("span", {
      className: "cyber-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: Xy(e) ? 1.28 : .92,
        fontWeight: 700,
        textTransform: Array.isArray(b.lineCases) || "uppercase" !== P$(b, null, "uppercase") ? "none" : "uppercase"
      },
      children: [(0, nC.jsx)("span", {
        style: F({
          display: "block",
          whiteSpace: "nowrap",
          fontFamily: cg("'".concat(u, "', sans-serif"), e),
          fontWeight: 700,
          fontSize: "1.14em",
          letterSpacing: "1px",
          padding: "0 0.1em"
        }, B ? null : F({
          backgroundImage: p,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: h
        }, $y(e))),
        children: S(i[0] || "", 0)
      }), void 0 !== i[1] && "" !== i[1] && (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: Xy(e) ? "-0.06em" : "-0.24em"
        },
        children: S(i[1], 1)
      })]
    });
  }
  if (b.scriptMix) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !In && !On.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const a = Iv[Number(null === l || void 0 === l ? void 0 : l.smLayout)] ? Number(l.smLayout) : Gv(qv(t), b),
      s = Iv[a],
      u = Hv(b),
      d = Yv(a, i, {
        heroSet: u ? $v(t, Hr, i.length, "mainWord") : null,
        hero: u ? null : TJ(t, Hr, i.length),
        big: Qv(t, Hr, i.length, "smBig")
      }),
      p = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      h = p[0] || b.fontFamily || Sv,
      f = p[1] || jv,
      D = ("shadow3d" === b.scriptMixVariant ? p[1] : p[2]) || Rv,
      g = Ov(b, b.scriptMixAccent || Mv),
      x = !b.disableTransitions && c && c.id && "default" !== c.id && c.cssClass || null,
      C = b.color || Tv,
      v = b.scriptMixAccent || Mv,
      E = Kn.width || 360,
      A = Kn.height || 640,
      k = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      B = "drop-shadow(0 5px 8px rgba(0,0,0,0.5))",
      S = "scribble" === b.scriptMixVariant,
      j = E / 1080,
      M = new Set(d.filter(e => e.hero).flatMap(e => e.words)),
      T = function (e, i, a, s) {
        var l;
        let u = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "smix-in",
          c = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const d = k(e),
          p = "".concat(t, ":").concat(d),
          m = Hr[p] || null,
          S = m && "number" === typeof m.sizeMul && m.sizeMul > 0 ? m.sizeMul : 1,
          T = w(String(e.word), p, m, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, m && m.transition),
          I = r && (ti === p || ri.includes(p)),
          _ = m && "number" === typeof m.scale ? m.scale : 1,
          z = m && "number" === typeof m.dx ? m.dx : 0,
          L = m && "number" === typeof m.dy ? m.dy : 0,
          P = "script" === i.face,
          N = c ? s : Math.max(s, Number(null !== (l = null === e || void 0 === e ? void 0 : e.start) && void 0 !== l ? l : n) - n),
          W = m && m.color || ("accent" === i.ink ? v : C),
          R = "shadow3d" === b.scriptMixVariant && !x && !(m && void 0 !== m.transition),
          O = e => R ? Array.from(String(e)).map((e, t) => {
            const n = N + .035 * t;
            return (0, nC.jsx)("span", {
              className: "smix-letter",
              style: F({
                display: "inline-block",
                whiteSpace: "pre",
                animationDelay: "".concat(n, "s")
              }, y(n)),
              children: e
            }, t);
          }) : e;
        let U = R ? "" : x || u;
        if (m && void 0 !== m.transition) {
          const e = "none" !== m.transition && "default" !== m.transition && m.transition ? ty(m.transition) : null;
          U = e && e.cssClass ? e.cssClass : "";
        }
        const H = (0, nC.jsxs)("span", {
          className: "word-span",
          style: F(F(F(F(F(F(F({
            display: "inline-block",
            whiteSpace: "nowrap",
            fontFamily: cg("'".concat(m && m.fontFamily || ("hand" === i.face ? D : P ? f : h), "', ").concat(P || "hand" === i.face ? "cursive" : "sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
            fontWeight: P || "hand" === i.face ? 400 : b.fontWeight || 900,
            position: "relative",
            fontSize: "".concat(S, "em"),
            lineHeight: "inherit",
            color: W,
            WebkitTextFillColor: W
          }, P ? {
            filter: B
          } : null), i.soft ? {
            filter: "drop-shadow(0 0.04em 0.18em rgba(0,0,0,0.35))"
          } : null), i.stroke ? {
            WebkitTextStroke: "".concat(i.stroke, "em ").concat(W)
          } : null), i.brush ? {
            filter: "url(#".concat(Nv(j), ")")
          } : null), i.extrude ? {
            filter: "drop-shadow(0.06em 0.06em 0.1em rgba(0,0,0,0.8))"
          } : null), i.hard ? {
            filter: "drop-shadow(0 0 0.15em rgba(0,0,0,0.6))"
          } : null), {}, {
            animationDelay: "".concat(N, "s")
          }, y(N)),
          children: [(i.extrude || i.hard) && Array.from({
            length: i.extrude ? 7 : 4
          }, (t, n) => {
            const o = "".concat(((n + 1) * (i.extrude ? .011 : .022)).toFixed(3), "em"),
              r = i.extrude ? g : "#111111";
            return (0, nC.jsx)("span", {
              "aria-hidden": "true",
              style: {
                position: "absolute",
                left: 0,
                top: 0,
                transform: "translate(".concat(o, ", ").concat(o, ")"),
                color: r,
                WebkitTextFillColor: r,
                zIndex: -1,
                pointerEvents: "none"
              },
              children: O(e.word)
            }, "ex".concat(n));
          }).reverse(), (0, nC.jsx)("span", {
            style: {
              position: "relative"
            },
            children: O(e.word)
          })]
        });
        return (0, nC.jsxs)("span", {
          "data-solo-key": p,
          "data-bp-unit": "1",
          "data-bp-main": M.has(e) ? "1" : void 0,
          onMouseDown: r ? e => Cd(e, p) : void 0,
          onTouchStart: r ? e => Cd(e, p) : void 0,
          style: {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            marginLeft: a > 0 ? P ? "0.18em" : "0.24em" : 0,
            transform: "translate(".concat(z / 100 * E, "px, ").concat(L / 100 * A, "px) scale(").concat(_, ") rotate(").concat(m && "number" === typeof m.rotation ? m.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: I ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          },
          children: [T || (U ? (0, nC.jsx)("span", {
            className: U,
            style: {
              display: "inline-flex"
            },
            children: H
          }) : H), I && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, p),
            onTouchStart: e => vd(e, p),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, p);
      };
    return (0, nC.jsxs)("span", {
      className: "scriptmix-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: s.align,
        position: "relative",
        textAlign: "left"
      },
      children: [S && (0, nC.jsx)(Wv, {
        k: j
      }), d.map((e, t) => {
        var r, i;
        const s = e.spec,
          l = Math.max(0, Number(null !== (r = null === (i = e.words[0]) || void 0 === i ? void 0 : i.start) && void 0 !== r ? r : n) - n);
        let u = !x && s.enter || "smix-in",
          c = null;
        const p = !!s.slot && !x;
        p && (u = "smix-slide-lr"), 4 === a && (x || (u = 0 === e.lineIdx ? "smix-slide-lr smix-fast" : "smix-slide-rl smix-fast"), c = 0 === e.lineIdx ? "smix-out-left" : "smix-out-right"), 2 === a && (x || (u = "smix-slide-lr smix-fast"), c = "smix-out-right smix-out-quick");
        const h = d.flatMap(e => e.words),
          f = Math.max(0, ...h.map(e => {
            var t;
            return Number(null !== (t = null === e || void 0 === e ? void 0 : e.start) && void 0 !== t ? t : n) - n;
          })),
          D = Math.max(f + .1, o - n - .8);
        In || On.current || (c = null);
        const m = Xv(s, e.words) * YJ(b, t),
          g = [s.center ? "translate(-50%, -50%)" : "", s.tf || "", s.rotate ? "rotate(".concat(s.rotate, "deg)") : ""].filter(Boolean).join(" "),
          C = F(F(F(F(F(F({
            display: "block",
            whiteSpace: "nowrap",
            position: "relative",
            zIndex: s.z || t + 1,
            fontSize: "".concat(m, "em"),
            lineHeight: s.lh,
            letterSpacing: s.ls || "normal",
            marginTop: s.mt ? "".concat(s.mt, "em") : 0,
            marginBottom: s.mb ? "".concat(s.mb, "em") : 0,
            marginLeft: s.ml ? "".concat(s.ml, "em") : 0,
            marginRight: s.mr ? "".concat(s.mr, "em") : 0,
            alignSelf: s.self || "auto"
          }, s.overlay ? {
            alignSelf: "flex-end",
            marginTop: s.hard ? "-0.65em" : "-0.4em",
            marginRight: s.hard ? "-0.1em" : "-0.15em"
          } : null), s.center ? {
            position: "absolute",
            left: "50%",
            top: "60%"
          } : null), g ? {
            transform: g
          } : null), s.tfo ? {
            transformOrigin: s.tfo
          } : null), s.extrude ? {
            isolation: "isolate"
          } : null), c && o > n ? F({
            animationDelay: "".concat(D, "s")
          }, y(D)) : null);
        return (0, nC.jsx)("span", {
          className: c && o > n ? c : void 0,
          style: C,
          children: p ? (0, nC.jsx)("span", {
            style: {
              display: "inline-grid"
            },
            children: e.words.map((t, o) => {
              var r, i;
              const a = e.words[o + 1],
                c = a ? Math.max(0, Number(null !== (r = a.start) && void 0 !== r ? r : n) - n) : null;
              return (0, nC.jsx)("span", {
                className: null != c ? "smix-out-right-fast" : void 0,
                style: F({
                  gridArea: "1 / 1",
                  justifySelf: s.slotAlign || "end"
                }, null != c ? F({
                  animationDelay: "".concat(c, "s")
                }, y(c)) : null),
                children: T(t, s, 0, o > 0 ? Math.max(0, Number(null !== (i = t.start) && void 0 !== i ? i : n) - n) + .16 : l, u)
              }, "s".concat(o));
            })
          }) : e.words.map((e, t) => T(e, s, t, l, u))
        }, "l".concat(t));
      })]
    }, "smix_".concat(t));
  }
  if (b.gilded) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !In && !On.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const a = b.color || tE,
      s = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      u = s[0] || b.fontFamily || eE,
      c = s[1] || Jv,
      d = Kn.width || 360,
      p = Kn.height || 640,
      h = TJ(t, Hr, i.length),
      f = rE(i, h, e => e.word),
      D = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      g = "drop-shadow(0 3px 10px rgba(0,0,0,0.35))",
      x = (e, i, s) => {
        var l;
        const h = D(e),
          f = "".concat(t, ":").concat(h),
          m = Hr[f] || null,
          x = m && "number" === typeof m.sizeMul && m.sizeMul > 0 ? m.sizeMul : 1,
          C = i ? String(e.word).toUpperCase() : iE(e.word),
          v = w(C, f, m, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, m && m.transition),
          E = r && (ti === f || ri.includes(f)),
          A = m && "number" === typeof m.scale ? m.scale : 1,
          k = m && "number" === typeof m.dx ? m.dx : 0,
          B = m && "number" === typeof m.dy ? m.dy : 0,
          S = m && m.color || a,
          j = Math.max(0, Number(null !== (l = null === e || void 0 === e ? void 0 : e.start) && void 0 !== l ? l : n) - n);
        let M = i ? "luxe-up-far" : "gilded-in";
        if (m && void 0 !== m.transition) {
          const e = "none" !== m.transition && "default" !== m.transition && m.transition ? ty(m.transition) : null;
          M = e && e.cssClass ? e.cssClass : "";
        }
        const T = (0, nC.jsx)("span", {
          className: "word-span",
          style: F({
            display: "inline-block",
            whiteSpace: "nowrap",
            fontFamily: cg("'".concat(m && m.fontFamily || (i ? u : c), "', serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
            fontWeight: b.fontWeight || 900,
            fontSize: "".concat((i ? 2.6 : .95) * x, "em"),
            letterSpacing: i ? "-0.02em" : "0.01em",
            lineHeight: .95,
            color: S,
            WebkitTextFillColor: S,
            filter: g,
            WebkitTextStroke: "".concat(.018, "em ").concat(S),
            animationDelay: "".concat(j, "s")
          }, y(j)),
          children: C
        });
        return (0, nC.jsxs)("span", {
          "data-solo-key": f,
          "data-bp-unit": "1",
          "data-bp-main": i ? "1" : void 0,
          onMouseDown: r ? e => Cd(e, f) : void 0,
          onTouchStart: r ? e => Cd(e, f) : void 0,
          style: {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            marginLeft: s > 0 ? i ? "0.2em" : "0.28em" : 0,
            transform: "translate(".concat(k / 100 * d, "px, ").concat(B / 100 * p, "px) scale(").concat(A, ") rotate(").concat(m && "number" === typeof m.rotation ? m.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: E ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          },
          children: [v || (M ? (0, nC.jsx)("span", {
            className: M,
            style: {
              display: "inline-flex"
            },
            children: T
          }) : T), E && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, f),
            onTouchStart: e => vd(e, f),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, f);
      };
    return (0, nC.jsxs)("span", {
      className: "gilded-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center"
      },
      children: [f.main.length > 0 && (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: f.main.map((e, t) => x(e, !0, t))
      }), f.line.length > 0 && (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: f.main.length ? "".concat(Math.round(.42 * p), "px") : 0
        },
        children: f.line.map((e, t) => x(e, !1, t))
      })]
    });
  }
  if (b.dynLuxe) {
    var ne;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      r = (null === l || void 0 === l ? void 0 : l.end) || 0,
      i = !m && !In && !On.current,
      a = On.current,
      s = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: r
      }));
    if (!s.length) return null;
    const u = xv(b).includes(Number(null === l || void 0 === l ? void 0 : l.dynLayout)) ? Number(l.dynLayout) : yv(0, b),
      c = TJ(t, Hr, s.length),
      d = EJ(c, wv(u, s)) ? c : null,
      p = Ev(u, s, d, e => e.word, Av(t, Hr, s.length)).slots,
      h = Qb(t, b.luxePalette || Vb),
      f = "custom" === b.luxePalette && b.luxeLight && b.luxeDark ? [b.luxeLight, b.luxeDark] : 1 === u && (b.luxePalette || Vb) === Vb ? qb : h.hero.blend,
      D = b.color || Ub,
      g = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      x = g[0] || b.fontFamily || Rb,
      C = Kn.width || 360,
      v = Kn.height || 640,
      E = e => {
        const t = String(e),
          n = (b.textCase || "none").toLowerCase();
        return "uppercase" === n ? t.toUpperCase() : "lowercase" === n ? t.toLowerCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
      },
      A = Number.isFinite(Number(Ln)) ? Number(Ln) : Number(null === jn || void 0 === jn || null === (ne = jn.current) || void 0 === ne ? void 0 : ne.currentTime) || 0,
      k = e => s.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      B = "drop-shadow(0 3px 8px rgba(0,0,0,0.45))",
      S = function (e) {
        var o, s;
        let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!e) return null;
        const u = k(e),
          c = "".concat(t, ":").concat(u),
          d = Hr[c] || null,
          p = d && "number" === typeof d.sizeMul && d.sizeMul > 0 ? d.sizeMul : 1,
          f = w(E(null !== (o = null === e || void 0 === e ? void 0 : e.word) && void 0 !== o ? o : e), c, d, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, d && d.transition),
          m = i && (ti === c || ri.includes(c)),
          g = l.role || "plain",
          A = d && "number" === typeof d.scale ? d.scale : 1,
          S = d && "number" === typeof d.dx ? d.dx : 0,
          j = d && "number" === typeof d.dy ? d.dy : 0,
          M = d && d.fontFamily || l.font || x,
          T = Math.max(0, Number(null !== (s = null === e || void 0 === e ? void 0 : e.start) && void 0 !== s ? s : n) - n),
          I = Number.isFinite(Number(l.delay)) ? Number(l.delay) : T,
          _ = Number.isFinite(Number(l.seek)) ? Number(l.seek) : T;
        let z = void 0 !== l.anim ? l.anim : "hero" === g ? "luxe-hero-in" : "luxe-in";
        if (d && void 0 !== d.transition) {
          const e = "none" !== d.transition && "default" !== d.transition && d.transition ? ty(d.transition) : null;
          z = e && e.cssClass ? e.cssClass : "";
        }
        const L = "hero" !== g || d && d.color ? (() => {
            const e = d && d.color || ("accent" === g ? h.accent.solid : D);
            return {
              color: e,
              WebkitTextFillColor: e
            };
          })() : {
            backgroundImage: Zb(h.hero),
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            padding: "0.04em 0.06em"
          },
          P = (0, nC.jsx)("span", {
            className: "word-span",
            style: F(F({
              display: "inline-block",
              fontFamily: cg("'".concat(M, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
              fontWeight: l.weight || b.fontWeight || 900,
              fontStyle: l.italic ? "italic" : "normal",
              fontSize: "".concat((l.sizeEm || 1) * p, "em"),
              letterSpacing: Hb,
              lineHeight: .9,
              whiteSpace: "nowrap",
              animationDelay: "".concat(a ? _ : I, "s"),
              filter: B
            }, L), y(_)),
            children: E(null === e || void 0 === e ? void 0 : e.word)
          });
        return (0, nC.jsxs)("span", {
          "data-solo-key": c,
          "data-bp-unit": "1",
          "data-bp-main": "hero" === g ? "1" : void 0,
          onMouseDown: i ? e => Cd(e, c) : void 0,
          onTouchStart: i ? e => Cd(e, c) : void 0,
          style: F({
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            transform: "translate(".concat(S / 100 * C, "px, ").concat(j / 100 * v, "px) scale(").concat(A, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: m ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i ? "auto" : "none"
          }, l.style || null),
          children: [f || (z ? (0, nC.jsx)("span", {
            className: z,
            style: {
              display: "inline-flex"
            },
            children: P
          }) : P), m && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, c),
            onTouchStart: e => vd(e, c),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, c);
      },
      j = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return (e || []).map((n, o) => S(n, F(F(F({}, t), {}, {
          role: "function" === typeof t.roleAt ? t.roleAt(o, e.length) : t.role,
          anim: "function" === typeof t.animAt ? t.animAt(o, e.length) : t.anim,
          sizeEm: (t.sizeEm || 1) * ("function" === typeof t.sizeAt ? t.sizeAt(o) : 1)
        }, "function" === typeof t.delayAt ? {
          delay: t.delayAt(n),
          seek: t.delayAt(n)
        } : null), {}, {
          style: F(F({}, o > 0 ? {
            marginLeft: "0.22em"
          } : null), "function" === typeof t.styleAt ? t.styleAt(o) : null)
        })));
      },
      M = (e, t) => (0, nC.jsx)("span", {
        style: F({
          display: "block",
          whiteSpace: "nowrap"
        }, t || null),
        children: e
      }),
      T = {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: .9
      };
    if (2 === u) {
      let e = 0;
      for (let o = 0; o < (p.rotate || []).length && kv(A, p.rotate[o], n); o += 1) e = o;
      const t = (p.rotate || [])[e];
      return (0, nC.jsx)("span", {
        className: "dyn-luxe-caption",
        style: T,
        children: M(t ? S(t, {
          italic: !0,
          weight: 800,
          sizeEm: .95,
          delay: 0
        }) : null)
      });
    }
    const I = function (e) {
      let o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
        s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const l = s.group || p.hero || [];
      if (!l.length) return null;
      const u = l[0],
        c = "".concat(t, ":").concat(k(u)),
        d = Hr[c] || null,
        h = i && (ti === c || ri.includes(c)),
        m = d && "number" === typeof d.scale ? d.scale : 1,
        g = d && "number" === typeof d.dx ? d.dx : 0,
        A = d && "number" === typeof d.dy ? d.dy : 0,
        B = Number.isFinite(Number(null === u || void 0 === u ? void 0 : u.start)) ? Number(u.start) : n,
        S = w(l.map(e => E(e.word)).join(" "), c, d, B, Number.isFinite(Number(null === u || void 0 === u ? void 0 : u.end)) ? Number(u.end) : r, d && d.transition) || (0, nC.jsx)(gS, {
          videoRef: jn,
          mainWord: l.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" "),
          subWords: s.sub ? s.sub.map(e => E(e.word)) : [],
          subTimings: s.sub || [],
          subFontFamily: x,
          blockStart: n,
          blockEnd: r,
          mainStart: Number.isFinite(Number(s.mainStart)) ? Number(s.mainStart) : B,
          blockId: "".concat(t, ":luxehero:").concat(s.slot || "hero"),
          lightHex: d && d.color || s.light || f[0],
          darkHex: s.dark || f[1],
          subColor: D,
          fontFamily: d && d.fontFamily || x,
          mainScale: (s.scale || 1.7) * (d && d.sizeMul > 0 ? d.sizeMul : 1),
          overlay: !!s.sub,
          subPlacement: s.sub ? "bottomRight" : "center",
          textCase: (b.textCase || "none").toLowerCase(),
          isCapturing: a,
          currentTime: Ln,
          bpMain: !1 !== s.bpMain
        }),
        j = Math.max(0, B - n),
        M = o.reduceRight((e, t, n) => {
          var o, r, i, s;
          return (0, nC.jsx)("span", {
            className: t.cls,
            style: F({
              display: "block",
              animationDelay: "".concat(a ? null !== (o = t.at) && void 0 !== o ? o : j : null !== (r = null !== (i = t.live) && void 0 !== i ? i : t.at) && void 0 !== r ? r : j, "s")
            }, y(null !== (s = t.at) && void 0 !== s ? s : j)),
            children: e
          }, "m".concat(n));
        }, S);
      return (0, nC.jsxs)("span", {
        "data-solo-key": c,
        "data-bp-unit": "1",
        "data-bp-main": !1 === s.bpMain || s.sub ? void 0 : "1",
        onMouseDown: i ? e => Cd(e, c) : void 0,
        onTouchStart: i ? e => Cd(e, c) : void 0,
        style: F({
          display: "block",
          position: "relative",
          transform: "translate(".concat(g / 100 * C, "px, ").concat(A / 100 * v, "px) scale(").concat(m, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: h ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        }, e || null),
        children: [M, h && (0, nC.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => vd(e, c),
          onTouchStart: e => vd(e, c),
          style: {
            position: "absolute",
            right: "-9px",
            bottom: "-9px",
            width: "14px",
            height: "14px",
            borderRadius: "50%",
            background: "#FFFFFF",
            border: "1px solid rgba(17,24,39,0.22)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
            cursor: "se-resize",
            zIndex: 30,
            touchAction: "none"
          },
          title: "Resize word"
        })]
      }, "".concat(c, ":").concat(s.slot || "hero"));
    };
    if (gv(b)) {
      const e = p,
        o = Math.max(0, r - n),
        i = e => {
          var t;
          return Math.max(0, Number(null !== (t = null === e || void 0 === e ? void 0 : e.start) && void 0 !== t ? t : n) - n);
        },
        s = function (e) {
          return F({
            sizeEm: e,
            weight: 300
          }, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {});
        },
        l = function (e) {
          return F({
            sizeEm: e,
            weight: 700
          }, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {});
        },
        c = e => .225 * e,
        d = e => .37 * e;
      if (13 === u) return (0, nC.jsx)("span", {
        className: "dyn-luxe-caption",
        style: T,
        children: (0, nC.jsx)(f_, {
          videoRef: jn,
          words: (e.carousel || []).map(e => E(e.word)),
          timings: e.carousel || [],
          blockEnd: r,
          isCapturing: a,
          currentTime: Ln,
          fontFamily: g[1] || Nx,
          fontWeight: 400,
          fontSizeEm: .92,
          letterSpacing: Lx,
          color: D,
          align: "center",
          inline: !1,
          lineHeight: 1.25,
          outDir: "right",
          clip: !1
        })
      });
      if (11 === u) {
        const l = rv,
          u = e.swap || [],
          p = u.length ? i(u[u.length - 1]) : 0,
          h = .35,
          f = Math.max(0, Math.min(Math.max(o - .45, p + .2), o - h)),
          m = Math.max(.05, Math.min(.45, o - f)),
          g = Math.max(0, f - .45),
          C = e => Math.min(g, i(e));
        return (0, nC.jsx)("span", {
          className: "dyn-luxe-caption".concat(In || a ? " villa-funnel-self" : ""),
          "data-estate-exit": "funnel",
          "data-estate-exit-start": (n + f).toFixed(3),
          "data-estate-exit-dur": m.toFixed(3),
          "data-estate-exit-dy-em": "2.8",
          style: F({
            display: "inline-flex",
            animationDelay: "".concat(f, "s"),
            animationDuration: "".concat(m.toFixed(3), "s")
          }, y(f)),
          children: (0, nC.jsxs)("span", {
            style: F(F({}, T), {}, {
              alignItems: "stretch"
            }),
            children: [e.lead.length > 0 && M(j(e.lead, s(ov, {
              anim: "villa-rise",
              delayAt: C
            })), {
              textAlign: "left",
              paddingLeft: "0.15em",
              position: "relative",
              zIndex: 2
            }), I({
              alignSelf: "center",
              marginTop: e.lead.length ? "-".concat((c(l) + .3).toFixed(2), "em") : 0
            }, [{
              cls: "villa-rise-self",
              at: C(e.hero[0])
            }], {
              scale: l,
              mainStart: n
            }), u.length > 0 && (0, nC.jsx)("span", {
              style: {
                display: "block",
                alignSelf: "flex-end",
                paddingRight: "0.2em",
                position: "relative",
                zIndex: 2,
                marginTop: "-".concat((d(l) + .25).toFixed(2), "em"),
                filter: "drop-shadow(0 3px 8px rgba(0,0,0,0.45))"
              },
              children: (0, nC.jsx)(f_, {
                videoRef: jn,
                words: u.map(e => E(e.word)),
                timings: u,
                blockEnd: r,
                isCapturing: a,
                currentTime: Ln,
                fontFamily: x,
                fontWeight: 700,
                fontSizeEm: iv,
                letterSpacing: "0",
                color: D,
                align: "right",
                inline: !1,
                lineHeight: 1.1,
                outDir: "right",
                clip: !1
              })
            })]
          })
        }, "".concat(t, ":villa-rise"));
      }
      const h = Math.max(0, o - (14 === u ? .4 + .45 : .55)),
        f = e => Math.min(h, i(e)),
        m = e => F({
          anim: "luxe-left-far",
          delayAt: f
        }, e);
      if (12 === u) {
        const t = uv,
          o = f(e.hero[0]),
          r = !!b.villaGlideSplit,
          i = e => F({
            anim: "luxe-up-far",
            delayAt: f
          }, e),
          a = function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .62;
            return e.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" ").length * n * t;
          },
          u = Math.min(1, dv / Math.max(1e-6, a(e.r2, sv))),
          p = sv * u,
          h = e.r1.length ? .9 : 0,
          D = Math.max(a(e.r1, av), h + a(e.r2, p), a(e.r3, lv), a(e.hero, t, .72)),
          g = e.r2.length > 0 && e.r3.length > 0 && h + a(e.r2, p) + .5 + a(e.r3, lv) <= D && !r ? "".concat((.81 * p + .3 - .81 * lv - .9 * p).toFixed(2), "em") : r ? 0 : "-0.38em",
          x = (0, nC.jsxs)(nC.Fragment, {
            children: [e.r1.length > 0 && M(j(e.r1, s(av, i())), {
              position: "relative",
              zIndex: 2
            }), e.r2.length > 0 && M(j(e.r2, l(p, m({
              weight: 800
            }))), {
              marginLeft: "".concat(h, "em"),
              marginTop: e.r1.length ? "-0.42em" : 0,
              position: "relative",
              zIndex: 2
            })]
          });
        return (0, nC.jsxs)("span", {
          className: "dyn-luxe-caption",
          style: F(F({}, T), {}, {
            alignItems: "flex-start"
          }),
          children: [r ? (0, nC.jsx)("span", {
            style: {
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "flex-start",
              marginBottom: "".concat(pv, "em")
            },
            children: x
          }) : x, e.r3.length > 0 && M(j(e.r3, l(lv, i())), {
            alignSelf: "flex-end",
            marginTop: g,
            position: "relative",
            zIndex: 2
          }), I({
            alignSelf: "center",
            marginTop: e.r1.length || e.r2.length || e.r3.length ? "-".concat((c(t) + .2).toFixed(2), "em") : 0
          }, [{
            cls: "luxe-left-far-self",
            at: o
          }], {
            scale: t,
            mainStart: n
          }), e.tail.length > 0 && M(j(e.tail, l(cv, m())), {
            alignSelf: "flex-end",
            marginTop: "-".concat((d(t) + .1).toFixed(2), "em"),
            position: "relative",
            zIndex: 2
          })]
        });
      }
      const C = Dv,
        v = Math.max(0, o - .4),
        w = e => e.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" ").length,
        A = .6 * w(e.r2) * fv + .72 * w(e.hero) * C + (e.r2.length ? .15 : 0),
        k = Math.min(1, Fv / Math.max(1e-6, A)),
        B = Math.max(0, .955 * C - .81 * fv);
      return (0, nC.jsxs)("span", {
        className: "dyn-luxe-caption".concat(In || a ? " villa-exit-right-self" : ""),
        style: F(F({}, T), {}, {
          alignItems: "flex-start",
          animationDelay: "".concat(v, "s")
        }, y(v)),
        children: [e.r1.length > 0 && M(j(e.r1, s(hv, m())), {
          marginLeft: "0.35em",
          position: "relative",
          zIndex: 2
        }), (0, nC.jsxs)("span", {
          style: {
            display: "inline-flex",
            alignItems: "flex-start",
            whiteSpace: "nowrap",
            fontSize: "".concat(k.toFixed(3), "em"),
            marginTop: e.r1.length ? "-".concat(((c(C) + .3) * k).toFixed(2), "em") : 0
          },
          children: [e.r2.length > 0 && (0, nC.jsx)("span", {
            style: {
              display: "inline-block",
              marginTop: "".concat(B.toFixed(2), "em"),
              marginRight: "0.12em",
              position: "relative",
              zIndex: 2
            },
            children: j(e.r2, {
              sizeEm: fv,
              weight: 600,
              anim: "luxe-left-far",
              delayAt: f
            })
          }), I(void 0, [{
            cls: "luxe-left-far-self",
            at: f(e.hero[0])
          }], {
            scale: C,
            mainStart: n
          })]
        }), e.tail.length > 0 && M(j(e.tail, l(mv, m())), {
          alignSelf: "flex-end",
          marginTop: "-".concat((d(C) + .1).toFixed(2), "em"),
          position: "relative",
          zIndex: 2
        })]
      }, "".concat(t, ":villa-flash"));
    }
    if (4 === u) {
      var oe;
      const e = {
          sizeEm: .7,
          italic: !0,
          weight: 300,
          font: g[1] || Ob,
          anim: "luxe-left",
          styleAt: () => ({
            letterSpacing: "0.02em"
          })
        },
        t = p.highlight || [];
      let r = 0;
      for (let o = 1; o < t.length && kv(A, t[o], n); o += 1) r = o;
      const i = t[r],
        s = Math.max(0, Number(null !== (oe = null === i || void 0 === i ? void 0 : i.start) && void 0 !== oe ? oe : n) - n);
      return (0, nC.jsxs)("span", {
        className: "dyn-luxe-caption",
        style: F(F({}, T), {}, {
          alignItems: "stretch"
        }),
        children: [p.l1.length > 0 && M(j(p.l1, e), {
          textAlign: "left",
          marginBottom: "-0.55em",
          position: "relative",
          zIndex: 2
        }), i && (0, nC.jsx)(o.Fragment, {
          children: I(void 0, [0 === r ? {
            cls: "luxe-up-self"
          } : {
            cls: "luxe-up-self",
            at: s,
            live: 0
          }], F({
            group: [i],
            slot: "hl".concat(r)
          }, r > 0 && !a ? {
            mainStart: n
          } : null))
        }, "hl".concat(r)), p.l3.length > 0 && M(j(p.l3, e), {
          textAlign: "right",
          marginTop: p.l1.length ? "-1.25em" : "-0.35em",
          position: "relative",
          zIndex: 2
        })]
      });
    }
    if (3 === u) {
      const e = Math.max(0, r - n - .35),
        o = Math.max(0, e - .6),
        i = e => {
          var t;
          return Math.min(o, Math.max(0, Number(null !== (t = null === e || void 0 === e ? void 0 : e.start) && void 0 !== t ? t : n) - n));
        };
      return (0, nC.jsx)("span", {
        className: "dyn-luxe-caption".concat(In || a ? " luxe-exit-right-self" : ""),
        style: F({
          display: "inline-flex",
          animationDelay: "".concat(e, "s")
        }, y(e)),
        children: (0, nC.jsxs)("span", {
          style: F(F({}, T), {}, {
            alignItems: "flex-start"
          }),
          children: [(0, nC.jsxs)("span", {
            style: {
              display: "inline-flex",
              position: "relative"
            },
            children: [p.top.length > 0 && I(void 0, [{
              cls: "luxe-left-far-self",
              at: i(p.top[0])
            }], {
              group: p.top,
              slot: "top",
              mainStart: n,
              light: Yb(f[0], .35),
              dark: Yb(f[1], .45)
            }), p.mid.length > 0 && M(j(p.mid, {
              sizeEm: .78,
              anim: "luxe-left-far",
              delayAt: i,
              styleAt: () => ({
                letterSpacing: "0.06em"
              })
            }), p.top.length ? {
              position: "absolute",
              right: "-0.4em",
              bottom: "0.6em",
              zIndex: 2
            } : {
              position: "relative",
              zIndex: 2
            })]
          }), (0, nC.jsxs)("span", {
            style: {
              display: "inline-flex",
              position: "relative",
              marginTop: p.top.length || p.mid.length ? "-0.95em" : 0,
              marginLeft: p.top.length ? "0.7em" : 0
            },
            children: [I(void 0, [{
              cls: "luxe-left-far-self",
              at: i(p.hero[0])
            }], {
              bpMain: !p.top.length,
              mainStart: n
            }), p.tail.length > 0 && M(j(p.tail, {
              sizeEm: .78,
              anim: "luxe-left-far",
              delayAt: i,
              styleAt: () => ({
                letterSpacing: "0.06em"
              })
            }), {
              position: "absolute",
              right: "-0.4em",
              bottom: "0.6em",
              zIndex: 2
            })]
          })]
        })
      }, "".concat(t, ":luxe-headline"));
    }
    return (0, nC.jsx)("span", {
      className: "dyn-luxe-caption",
      style: T,
      children: I(void 0, [{
        cls: "luxe-up-far-self",
        at: 0
      }], {
        group: p.main,
        slot: "main",
        mainStart: n,
        sub: p.sub
      })
    });
  }
  if (b.dynDoctor) {
    var re;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !In && !On.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const a = jb.includes(Number(null === l || void 0 === l ? void 0 : l.dynLayout)) ? Number(l.dynLayout) : Tb(0),
      s = TJ(t, Hr, i.length),
      u = Pb(a, i, "main"),
      c = EJ(s, u) ? s : null,
      d = Wb(t, Hr, i.length),
      p = Lb(a, i, c, d, e => e.word).slots,
      h = b.doctorInk || b.color || bb,
      f = b.doctorBox || vb,
      D = (Array.isArray(b.lineFonts) ? b.lineFonts : [])[0] || Eb,
      g = Kn.width || 360,
      x = Kn.height || 640,
      C = e => {
        const t = String(e),
          n = (b.textCase || "uppercase").toLowerCase();
        return "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : "none" === n ? t : t.toUpperCase();
      },
      v = Number.isFinite(Number(Ln)) ? Number(Ln) : Number(null === jn || void 0 === jn || null === (re = jn.current) || void 0 === re ? void 0 : re.currentTime) || 0,
      E = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      A = function (e) {
        var i, a;
        let s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!e) return null;
        const l = E(e),
          u = "".concat(t, ":").concat(l),
          c = Hr[u] || null,
          d = c && "number" === typeof c.sizeMul && c.sizeMul > 0 ? c.sizeMul : 1,
          p = w(C(null !== (i = null === e || void 0 === e ? void 0 : e.word) && void 0 !== i ? i : e), u, c, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, c && c.transition),
          m = r && (ti === u || ri.includes(u)),
          v = s.role || "normal",
          A = !!s.reversed,
          k = c && "number" === typeof c.scale ? c.scale : 1,
          B = c && "number" === typeof c.dx ? c.dx : 0,
          S = c && "number" === typeof c.dy ? c.dy : 0,
          j = c && c.fontFamily || D,
          M = c && c.color || (A ? f : h),
          T = A ? h : f,
          I = s.sizeEm || kb,
          _ = Math.max(0, Number(null !== (a = null === e || void 0 === e ? void 0 : e.start) && void 0 !== a ? a : n) - n),
          z = Number.isFinite(Number(s.delay)) ? Number(s.delay) : _,
          L = Number.isFinite(Number(s.seek)) ? Number(s.seek) : _;
        let P = s.anim || "anim-slide-up";
        if (c && void 0 !== c.transition) {
          const e = "none" !== c.transition && "default" !== c.transition && c.transition ? ty(c.transition) : null;
          P = e && e.cssClass ? e.cssClass : "";
        }
        const N = (0, nC.jsx)("span", {
            style: {
              display: "inline-block",
              transform: "scaleY(".concat(Ab, ")"),
              transformOrigin: "center center",
              color: M,
              WebkitTextFillColor: M
            },
            children: C(null === e || void 0 === e ? void 0 : e.word)
          }),
          W = (0, nC.jsx)("span", {
            className: P ? "word-span" : void 0,
            style: F(F({
              display: "inline-block",
              fontFamily: cg("'".concat(j, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
              fontWeight: b.fontWeight || 400,
              fontSize: "".concat(I * d, "em"),
              letterSpacing: wb,
              lineHeight: .96,
              whiteSpace: "nowrap",
              animationDelay: "".concat(On.current ? L : z, "s")
            }, "main" === v ? F({}, On.current ? {
              filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
            } : {
              textShadow: "0 3px 10px rgba(0,0,0,0.55)"
            }) : {
              background: T,
              borderRadius: s.radius || Bb,
              padding: "".concat(.13, "em ").concat(.22, "em")
            }), y(L)),
            children: N
          });
        return (0, nC.jsxs)("span", {
          "data-solo-key": u,
          "data-bp-unit": "1",
          "data-bp-main": "main" === v ? "1" : void 0,
          onMouseDown: r ? e => Cd(e, u) : void 0,
          onTouchStart: r ? e => Cd(e, u) : void 0,
          style: F({
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            transform: "translate(".concat(B / 100 * g, "px, ").concat(S / 100 * x, "px) scale(").concat(k, ") rotate(").concat(c && "number" === typeof c.rotation ? c.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: m ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }, s.style || null),
          children: [p || (P ? (0, nC.jsx)("span", {
            className: P,
            style: {
              display: "inline-flex"
            },
            children: W
          }) : W), m && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, u),
            onTouchStart: e => vd(e, u),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, u);
      },
      k = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const n = (e || []).length;
        return (e || []).map((e, o) => A(e, F(F({}, t), {}, {
          radius: Sb(o, n),
          style: F(F({}, t.style || null), o > 0 ? {
            marginLeft: "".concat(-.02, "em")
          } : null)
        })));
      },
      B = {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: .96
      };
    if (2 === a) {
      var ie, ae;
      const e = "second" === function (e, t) {
          let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const o = t && t.second || [];
          return o.length && Nb(e, o[0], n) ? "second" : "first";
        }(v, p, n),
        t = e ? p.second : p.first,
        o = e ? Math.max(0, Number(null !== (ie = null === (ae = p.second[0]) || void 0 === ae ? void 0 : ae.start) && void 0 !== ie ? ie : n) - n) : 0,
        r = e => {
          var t;
          return Math.max(0, Number(null !== (t = null === e || void 0 === e ? void 0 : e.start) && void 0 !== t ? t : n) - n - o);
        };
      return (0, nC.jsx)("span", {
        className: "dyn-doctor-caption",
        style: B,
        children: (0, nC.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: (t || []).map((e, t, n) => A(e, {
            reversed: !0,
            sizeEm: kb,
            delay: r(e),
            radius: Sb(t, n.length),
            style: t > 0 ? {
              marginLeft: "".concat(-.02, "em")
            } : void 0
          }))
        }, e ? "second" : "first")
      });
    }
    if (4 === a) return (0, nC.jsxs)("span", {
      className: "dyn-doctor-caption",
      style: B,
      children: [(0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: k(p.l1, {
          sizeEm: kb
        })
      }), (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "".concat(.1, "em")
        },
        children: k(p.l2, {
          sizeEm: kb
        })
      })]
    });
    if (3 === a) {
      let e = 0;
      for (let o = 0; o < (p.rotate || []).length && Nb(v, p.rotate[o], n); o += 1) e = o;
      const t = (p.rotate || [])[e];
      return (0, nC.jsxs)("span", {
        className: "dyn-doctor-caption",
        style: B,
        children: [(0, nC.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: k(p.line1, {
            sizeEm: kb
          })
        }), (0, nC.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap",
            marginTop: "".concat(.1, "em")
          },
          children: p.main.map((e, t) => A(e, {
            role: "main",
            sizeEm: 1.95,
            style: t > 0 ? {
              marginLeft: "0.25em"
            } : void 0
          }))
        }), (0, nC.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap",
            marginTop: "".concat(-.14, "em")
          },
          children: t ? A(t, {
            reversed: !0,
            sizeEm: kb,
            delay: 0
          }) : null
        })]
      });
    }
    return (0, nC.jsxs)("span", {
      className: "dyn-doctor-caption",
      style: B,
      children: [(0, nC.jsxs)("span", {
        style: {
          display: "block",
          position: "relative",
          whiteSpace: "nowrap",
          transform: "translateY(".concat(-2.45, "em)")
        },
        children: [p.main.map((e, t) => A(e, {
          role: "main",
          sizeEm: 1.85,
          anim: "anim-slide-up",
          style: t > 0 ? {
            marginLeft: "0.25em"
          } : void 0
        })), p.inside.length > 0 && (0, nC.jsx)("span", {
          style: {
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: "translateY(".concat((se = 1.85, -.05 * Ab * (Number(se) || 0)).toFixed(4), "em)"),
            pointerEvents: "none"
          },
          children: p.inside.map(e => A(e, {
            role: "inside",
            sizeEm: .62,
            anim: "anim-slide-right",
            style: {
              pointerEvents: r ? "auto" : "none"
            }
          }))
        })]
      }), (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "".concat(.85, "em")
        },
        children: k(p.normal, {
          sizeEm: kb
        })
      })]
    });
  }
  var se, le, ue;
  if (b.dynCreator) {
    var ce;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !In && !On.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const a = fE.includes(Number(null === l || void 0 === l ? void 0 : l.dynLayout)) ? Number(l.dynLayout) : mE(0),
      s = gE(a, i).slots,
      u = OC(b.dynCreatorGradFrom, b.dynCreatorGradTo, b.dynCreatorColor || aE),
      c = u.from,
      d = u.to,
      p = b.dynCreatorSubColor || sE,
      h = YC(c, d),
      f = qC(c, d),
      D = QC(c, d),
      g = KC(c, d),
      x = XC(p, h),
      C = $C(p, h),
      v = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      E = v[0] || yC,
      A = v[1] || CC,
      k = v[2] || uE,
      B = Kn.width || 360,
      S = Kn.height || 640,
      j = e => "head" === e ? 0 : "script" === e || "scriptMain" === e ? 1 : 2,
      M = e => 0 === e ? P$(b, 0, "none") || "none" : String(Array.isArray(b.lineCases) && b.lineCases[e] || "none").toLowerCase(),
      T = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const n = String(e),
          o = M(t);
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      I = e => JC(M(e)),
      _ = I(0),
      z = Number.isFinite(Number(Ln)) ? Number(Ln) : Number(null === jn || void 0 === jn || null === (ce = jn.current) || void 0 === ce ? void 0 : ce.currentTime) || 0,
      L = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      P = function (e, i) {
        var a;
        let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        if (!e) return null;
        const l = L(e),
          u = "".concat(t, ":").concat(l),
          c = Hr[u] || null,
          d = c && "number" === typeof c.sizeMul && c.sizeMul > 0 ? c.sizeMul : 1,
          m = j(i),
          v = c && c.textCase ? null : {
            textTransform: I(m) ? "capitalize" : "none"
          },
          M = w(T(null !== (a = null === e || void 0 === e ? void 0 : e.word) && void 0 !== a ? a : e, m), u, c, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, c && c.transition),
          _ = r && (ti === u || ri.includes(u)),
          z = c && "number" === typeof c.scale ? c.scale : 1,
          P = c && "number" === typeof c.dx ? c.dx : 0,
          N = c && "number" === typeof c.dy ? c.dy : 0,
          W = Number(s.delay) || 0,
          R = "head" === i || "scriptMain" === i,
          O = "head" === i ? {
            fontFamily: cg("'".concat(c && c.fontFamily || E, "', sans-serif"), e.word),
            fontWeight: b.fontWeight || bC,
            letterSpacing: EC
          } : "scriptMain" === i || "script" === i ? {
            fontFamily: cg("'".concat(c && c.fontFamily || A, "', cursive"), e.word),
            fontWeight: vC
          } : {
            fontFamily: cg("'".concat(c && c.fontFamily || k, "', sans-serif"), e.word),
            fontWeight: 400,
            letterSpacing: dE
          },
          U = R ? F(F({
            backgroundImage: f,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent"
          }, On.current ? {
            filter: g
          } : {
            textShadow: D
          }), SC("scriptMain" === i ? hE : lE)) : (() => {
            const e = c && c.color || ("script" === i ? p : pE),
              t = "script" === i && c && c.color;
            return F({
              color: e,
              WebkitTextFillColor: e
            }, "script" === i ? On.current ? {
              filter: t ? $C(e, h) : C
            } : {
              textShadow: t ? XC(e, h) : x
            } : null);
          })(),
          H = (0, nC.jsx)("span", {
            className: "word-span",
            style: F(F(F(F({
              display: "inline-block",
              fontSize: "".concat((s.sizeEm || 1) * d, "em"),
              lineHeight: 1.08,
              animationDelay: "".concat(W, "s")
            }, O), U), v), y(W)),
            children: T(e.word, m)
          });
        return (0, nC.jsxs)("span", {
          "data-solo-key": u,
          "data-bp-unit": "1",
          "data-bp-main": "head" === i || "scriptMain" === i ? "1" : void 0,
          onMouseDown: r ? e => Cd(e, u) : void 0,
          onTouchStart: r ? e => Cd(e, u) : void 0,
          style: F(F({
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline"
          }, c && c.textCase ? {
            textTransform: "none" === c.textCase ? "none" : c.textCase
          } : null), {}, {
            transform: "translate(".concat(P / 100 * B, "px, ").concat(N / 100 * S, "px) scale(").concat(z, ") rotate(").concat(c && "number" === typeof c.rotation ? c.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: _ ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }),
          children: [M || H, _ && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, u),
            onTouchStart: e => vd(e, u),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, u);
      },
      N = e => {
        const t = Number(null === e || void 0 === e ? void 0 : e.start);
        return Number.isFinite(t) ? Math.max(0, t - n) : 0;
      },
      W = function (e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        return (e || []).map((e, r) => {
          const i = o ? F(F({}, n), o(e, r)) : n;
          return 0 === r ? P(e, t, i) : [" ", P(e, t, i)];
        });
      },
      R = (e, t) => (0, nC.jsx)("span", {
        className: "creator-dyn-caption",
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          lineHeight: 1.08
        },
        children: e
      }, t);
    if (3 === a) {
      const e = s.carousel || [],
        o = xE(z, e, n),
        r = o >= 0 ? e[o] : null;
      return R((0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: P(r, "thin", {
          sizeEm: .92
        })
      }), "".concat(t, "_l3_").concat(o));
    }
    if (2 === a) {
      const e = N,
        n = s.line1 || [],
        o = s.main || [],
        r = s.line3 || [];
      return R((0, nC.jsxs)(nC.Fragment, {
        children: [n.length > 0 && (0, nC.jsx)("span", {
          className: "anim-slide-down-fade",
          style: {
            display: "block",
            whiteSpace: "nowrap",
            lineHeight: 0
          },
          children: W(n, "thin", {
            sizeEm: cE
          }, t => ({
            delay: e(t)
          }))
        }), o.length > 0 && (0, nC.jsx)("span", {
          className: "anim-slide-left",
          style: {
            display: "block",
            whiteSpace: "nowrap",
            lineHeight: 0,
            marginTop: "".concat(-.12, "em"),
            wordSpacing: "".concat(.16, "em")
          },
          children: W(o, "scriptMain", {
            sizeEm: 2.85
          }, t => ({
            delay: e(t)
          }))
        }), r.length > 0 && (0, nC.jsx)("span", {
          className: "anim-slide-up",
          style: {
            display: "block",
            whiteSpace: "nowrap",
            lineHeight: 0,
            marginTop: "".concat(-.16, "em"),
            wordSpacing: "".concat(1.8, "em")
          },
          children: W(r, "thin", {
            sizeEm: cE
          }, t => ({
            delay: e(t)
          }))
        })]
      }), "".concat(t, "_l2"));
    }
    const O = s.line1 || [],
      U = s.line2 || [],
      H = wC(O.map(e => T(e.word)), _),
      G = O.map(e => T(e.word)).map(e => _ ? e.replace(/\b\w/g, e => e.toUpperCase()) : e).join(" ");
    return R((0, nC.jsxs)(nC.Fragment, {
      children: [O.length > 0 && (0, nC.jsx)("span", {
        className: "anim-slide-up",
        style: {
          display: "block",
          whiteSpace: "nowrap",
          lineHeight: 1,
          marginBottom: "".concat(BC(G), "em"),
          position: "relative",
          zIndex: 2
        },
        children: W(O, "head", {
          sizeEm: H
        }, e => ({
          delay: N(e)
        }))
      }), U.length > 0 && (0, nC.jsx)("span", {
        className: "anim-slide-up",
        style: {
          display: "block",
          whiteSpace: "nowrap",
          lineHeight: 1,
          marginTop: "".concat(AC, "em"),
          position: "relative",
          zIndex: 1
        },
        children: W(U, "script", {
          sizeEm: 2.3
        }, e => ({
          delay: N(e)
        }))
      })]
    }), "".concat(t, "_l").concat(a));
  }
  if (b.dynPoster) {
    var de;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !In && !On.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const a = IE.includes(Number(null === l || void 0 === l ? void 0 : l.dynLayout)) ? Number(l.dynLayout) : LE(0),
      s = OE(a, i, RE(t, Hr, i.length)).slots,
      u = b.posterHeroColor || wE,
      c = b.posterSubColor || AE,
      d = b.posterBoxColor || kE,
      p = b.posterBoxTextColor || jE(d),
      h = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      f = h[0] || yE,
      D = h[1] || CE,
      g = Kn.width || 360,
      x = Kn.height || 640,
      C = "drop-shadow(0 0.06em 0.16em rgba(0,0,0,0.65))",
      v = e => {
        const t = String(e),
          n = (b.textCase || "none").toLowerCase();
        return "uppercase" === n ? t.toUpperCase() : "lowercase" === n ? t.toLowerCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
      },
      E = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      A = e => Math.max(0, Number(null === e || void 0 === e ? void 0 : e.start) - n) || 0,
      k = Number.isFinite(Number(Ln)) ? Number(Ln) : Number(null === jn || void 0 === jn || null === (de = jn.current) || void 0 === de ? void 0 : de.currentTime) || 0,
      B = function (e, i) {
        var a, s;
        let l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        if (!e) return null;
        const d = E(e),
          h = "".concat(t, ":").concat(d),
          m = Hr[h] || null,
          b = m && "number" === typeof m.sizeMul && m.sizeMul > 0 ? m.sizeMul : 1,
          A = "hero" === i ? String(null !== (a = e.word) && void 0 !== a ? a : "").toUpperCase() : v(null !== (s = e.word) && void 0 !== s ? s : ""),
          k = w(A, h, m, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, m && m.transition),
          B = r && (ti === h || ri.includes(h)),
          S = m && "number" === typeof m.scale ? m.scale : 1,
          j = m && "number" === typeof m.dx ? m.dx : 0,
          M = m && "number" === typeof m.dy ? m.dy : 0,
          T = Number(l.delay) || 0,
          I = Number.isFinite(Number(l.seek)) ? Number(l.seek) : T,
          _ = m && m.color || ("hero" === i ? u : "boxed" === i ? p : c),
          z = m && m.fontFamily || ("hero" === i ? f : "boxed" === i ? bE : D),
          L = l.anim || ("hero" === i ? "poster-hero-up" : "boxed" === i ? "poster-pop" : TE);
        return (0, nC.jsxs)("span", {
          "data-solo-key": h,
          "data-bp-unit": "1",
          "data-bp-main": "hero" === i ? "1" : void 0,
          onMouseDown: r ? e => Cd(e, h) : void 0,
          onTouchStart: r ? e => Cd(e, h) : void 0,
          style: F(F({
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline"
          }, m && m.textCase ? {
            textTransform: "none" === m.textCase ? "none" : m.textCase
          } : null), {}, {
            transform: "translate(".concat(j / 100 * g, "px, ").concat(M / 100 * x, "px) scale(").concat(S, ") rotate(").concat(m && "number" === typeof m.rotation ? m.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: B ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }),
          children: [k, !k && (0, nC.jsx)("span", {
            className: "word-span ".concat(L),
            style: F(F({
              display: "inline-block",
              fontFamily: cg("'".concat(z, "', sans-serif"), e.word),
              fontWeight: "hero" === i ? 400 : "boxed" === i ? 600 : 700,
              fontSize: "".concat(b, "em"),
              letterSpacing: "hero" === i ? "0.005em" : "-0.02em",
              lineHeight: "hero" === i ? .9 : 1.1,
              color: _,
              WebkitTextFillColor: _,
              whiteSpace: "nowrap"
            }, "boxed" === i ? null : {
              filter: C
            }), {}, {
              animationDelay: "".concat(On.current ? I : T, "s")
            }, y(I)),
            children: A
          }), B && ti === h && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, h),
            onTouchStart: e => vd(e, h),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, h);
      },
      S = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (!e.length) return null;
        const n = ME(e);
        return (0, nC.jsx)("span", {
          style: {
            display: "block",
            textAlign: "center",
            whiteSpace: "nowrap",
            fontSize: "".concat(n, "em"),
            lineHeight: .9,
            padding: "".concat(.149, "em 0")
          },
          children: (0, nC.jsx)("span", {
            style: {
              display: "inline-block",
              transform: "scaleY(".concat(vE, ")"),
              transformOrigin: "50% 50%"
            },
            children: e.map((e, n) => 0 === n ? B(e, "hero", t || {
              delay: A(e)
            }) : [" ", B(e, "hero", t || {
              delay: A(e)
            })])
          })
        });
      },
      j = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TE;
        return e.length ? (0, nC.jsx)("span", {
          style: {
            display: "flex",
            justifyContent: e.length > 1 ? "space-between" : "center",
            gap: "0.6em",
            width: "100%",
            fontSize: "".concat(1.05, "em"),
            lineHeight: 1.1,
            marginTop: "".concat(t, "em"),
            marginBottom: "".concat(n, "em"),
            whiteSpace: "nowrap"
          },
          children: e.map(e => B(e, "sub", {
            delay: A(e),
            anim: o
          }))
        }) : null;
      },
      M = (e, t) => {
        if (!e.length) return null;
        const n = A(e[0]);
        return (0, nC.jsx)("span", {
          style: {
            display: "block",
            textAlign: "center"
          },
          children: (0, nC.jsxs)("span", {
            style: {
              display: "inline-block",
              position: "relative",
              fontSize: "".concat(t, "em"),
              padding: "".concat(.12, "em ").concat(.32, "em"),
              lineHeight: 1.1,
              whiteSpace: "nowrap"
            },
            children: [(0, nC.jsx)("span", {
              "aria-hidden": "true",
              className: "poster-box-fill",
              style: F({
                position: "absolute",
                inset: 0,
                background: d,
                animationDelay: "".concat(n, "s")
              }, y(n))
            }), (0, nC.jsx)("span", {
              style: {
                position: "relative",
                display: "inline-block"
              },
              children: e.map((e, t) => {
                const o = Math.max(n + .08, A(e));
                return 0 === t ? B(e, "boxed", {
                  delay: o
                }) : [" ", B(e, "boxed", {
                  delay: o
                })];
              })
            })]
          })
        });
      };
    return (0, nC.jsxs)("span", {
      className: "poster-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "stretch",
        textAlign: "center",
        lineHeight: 1
      },
      children: [2 === a && M(s.box || [], 1.3), (1 === a || 3 === a) && j(s.top || [], 0, .1, TE), (1 === a || 4 === a) && S(s.hero || []), 3 === a && (() => {
        const e = s.hero || [],
          t = ((e, t) => {
            var n;
            const o = t || [];
            if (!o.length) return -1;
            const r = Number(e),
              i = Number(null === (n = o[0]) || void 0 === n ? void 0 : n.start);
            if (!Number.isFinite(r) || !Number.isFinite(i)) return 0;
            let a = -1;
            for (let l = 0; l < o.length; l += 1) {
              var s;
              const e = Number(null === (s = o[l]) || void 0 === s ? void 0 : s.start);
              if (Number.isFinite(e) && !(r + .001 >= e)) break;
              a = l;
            }
            return a;
          })(k, e),
          n = t >= 0 ? e[t] : null;
        return n ? (0, nC.jsx)("span", {
          style: {
            display: "block"
          },
          children: S([n], F({
            delay: 0,
            seek: A(n)
          }, t > 0 ? {
            anim: "poster-still"
          } : null))
        }, "pdrot_".concat(t)) : null;
      })(), 1 === a && j(s.bottom || [], .1, 0, "poster-from-left"), 4 === a && (0, nC.jsx)("span", {
        style: {
          display: "block",
          marginTop: "0.15em"
        },
        children: M(s.box || [], 1.45)
      })]
    }, "".concat(t, "_pd").concat(a));
  }
  if (b.dynSimple) {
    var pe;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !In && !On.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const a = qg.includes(Number(null === l || void 0 === l ? void 0 : l.dynLayout)) ? Number(l.dynLayout) : Yg(0),
      s = Kg(a, i, Xg(t, Hr, i.length)).slots,
      u = b.simpleBoxColor || Ng,
      c = b.simpleBoxTextColor || Rg(u),
      d = b.simpleTextColor || Pg,
      p = Og(u),
      h = b.simpleBoldWeight || 800,
      f = (Array.isArray(b.lineFonts) ? b.lineFonts : [])[0] || b.fontFamily || _g,
      D = Kn.width || 360,
      g = Kn.height || 640,
      x = e => {
        const t = String(e),
          n = (b.textCase || "none").toLowerCase();
        return "uppercase" === n ? t.toUpperCase() : "lowercase" === n ? t.toLowerCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
      },
      C = Number.isFinite(Number(Ln)) ? Number(Ln) : Number(null === jn || void 0 === jn || null === (pe = jn.current) || void 0 === pe ? void 0 : pe.currentTime) || 0,
      v = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      E = e => Math.max(0, Number(null === e || void 0 === e ? void 0 : e.start) - n) || 0,
      A = function (e, i) {
        var a;
        let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        if (!e) return null;
        const l = v(e),
          u = "".concat(t, ":").concat(l),
          m = Hr[u] || null,
          C = m && "number" === typeof m.sizeMul && m.sizeMul > 0 ? m.sizeMul : 1,
          b = w(x(null !== (a = null === e || void 0 === e ? void 0 : e.word) && void 0 !== a ? a : e), u, m, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, m && m.transition),
          E = r && (ti === u || ri.includes(u)),
          A = m && "number" === typeof m.scale ? m.scale : 1,
          k = m && "number" === typeof m.dx ? m.dx : 0,
          B = m && "number" === typeof m.dy ? m.dy : 0,
          S = Number(s.delay) || 0,
          j = Number.isFinite(Number(s.seek)) ? Number(s.seek) : S,
          M = "thin" === i,
          T = m && m.color || ("boxed" === i ? c : "highlight" === i ? p : d);
        return (0, nC.jsxs)("span", {
          "data-solo-key": u,
          "data-bp-unit": "1",
          "data-bp-main": "boxed" === i || "highlight" === i ? "1" : void 0,
          onMouseDown: r ? e => Cd(e, u) : void 0,
          onTouchStart: r ? e => Cd(e, u) : void 0,
          style: F(F({
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline"
          }, m && m.textCase ? {
            textTransform: "none" === m.textCase ? "none" : m.textCase
          } : null), {}, {
            transform: "translate(".concat(k / 100 * D, "px, ").concat(B / 100 * g, "px) scale(").concat(A, ") rotate(").concat(m && "number" === typeof m.rotation ? m.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: E ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }),
          children: [b, !b && (0, nC.jsx)("span", {
            className: "word-span".concat(s.anim ? " ".concat(s.anim) : ""),
            style: F({
              display: "inline-block",
              fontFamily: cg("'".concat(m && m.fontFamily || f, "', sans-serif"), e.word),
              fontWeight: M ? 400 : h,
              fontSize: "".concat((s.sizeEm || 1) * C, "em"),
              letterSpacing: M ? zg : Lg,
              lineHeight: 1,
              color: T,
              WebkitTextFillColor: T,
              whiteSpace: "nowrap",
              animationDelay: "".concat(On.current ? j : S, "s")
            }, y(j)),
            children: x(e.word)
          }), E && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, u),
            onTouchStart: e => vd(e, u),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, u);
      },
      k = function (e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        return (e || []).map((e, r) => {
          const i = o ? F(F({}, n), o(e, r)) : n;
          return 0 === r ? A(e, t, i) : [" ", A(e, t, i)];
        });
      },
      B = function (e, t, n) {
        let o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : n;
        return (0, nC.jsxs)("span", {
          style: {
            display: "inline-block",
            position: "relative",
            fontSize: "".concat(t, "em"),
            padding: "".concat(Gg, "em ").concat(Hg, "em"),
            lineHeight: 1,
            whiteSpace: "nowrap"
          },
          children: [(0, nC.jsx)("span", {
            className: "simple-box-fill",
            "aria-hidden": "true",
            "data-bp-unit": "1",
            "data-bp-main": "1",
            style: F({
              position: "absolute",
              inset: 0,
              background: u,
              borderRadius: "".concat(.04, "em"),
              animationDelay: "".concat(On.current ? o : n, "s")
            }, y(o))
          }), (0, nC.jsx)("span", {
            style: {
              position: "relative",
              display: "inline-block"
            },
            children: e
          })]
        });
      },
      S = function (e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return (0, nC.jsx)("span", {
          className: "simple-caption",
          style: F({
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            lineHeight: 1
          }, n),
          children: e
        }, t);
      };
    if (3 === a) {
      const e = s.line1 || [],
        o = s.line2 || [],
        r = s.box || [],
        i = $g(C, r, n),
        a = i >= 0 ? r[i] : null;
      return S((0, nC.jsxs)(nC.Fragment, {
        children: [e.length > 0 && (0, nC.jsx)("span", {
          className: "anim-slide-down-fade",
          style: {
            gridRow: 1,
            gridColumn: 2,
            justifySelf: "center",
            whiteSpace: "nowrap",
            marginBottom: "".concat(Vg, "em"),
            transform: "translateX(".concat(1.6, "em)")
          },
          children: k(e, "thin", {
            sizeEm: 1
          }, e => ({
            delay: E(e)
          }))
        }), o.length > 0 && (0, nC.jsx)("span", {
          className: "anim-slide-left",
          style: {
            gridRow: 2,
            gridColumn: "1 / 3",
            justifySelf: "end",
            whiteSpace: "nowrap",
            marginBottom: "".concat(Vg, "em")
          },
          children: k(o, "big", {
            sizeEm: 2
          }, e => ({
            delay: E(e)
          }))
        }), r.length > 0 && (0, nC.jsxs)("span", {
          style: {
            gridRow: 2,
            gridColumn: 3,
            justifySelf: "start",
            alignSelf: "end",
            display: "inline-grid",
            whiteSpace: "nowrap",
            paddingLeft: "".concat(.1, "em")
          },
          children: [r.map((e, t) => (0, nC.jsx)("span", {
            "aria-hidden": "true",
            style: {
              gridArea: "1 / 1",
              visibility: "hidden",
              pointerEvents: "none",
              display: "inline-block",
              fontSize: "".concat(1.5, "em"),
              padding: "".concat(Gg, "em ").concat(Hg, "em"),
              lineHeight: 1,
              whiteSpace: "nowrap",
              fontFamily: cg("'".concat(f, "', sans-serif"), e.word),
              fontWeight: h,
              letterSpacing: Lg
            },
            children: x(e.word)
          }, "sdsz_".concat(t))), a && (0, nC.jsx)("span", {
            style: {
              gridArea: "1 / 1",
              justifySelf: "start",
              alignSelf: "end"
            },
            children: B(A(a, "boxed", {
              sizeEm: 1,
              anim: "simple-box-rise",
              delay: 0,
              seek: E(a)
            }), 1.5, 0, E(a))
          }, "sdbox_".concat(i))]
        })]
      }), "".concat(t, "_l3"), {
        display: "inline-grid",
        gridTemplateColumns: "auto auto auto",
        alignItems: "center"
      });
    }
    if (2 === a) {
      var he;
      const e = s.line1 || [],
        o = s.rest || [],
        r = $g(C, o, n),
        i = Number(null === (he = o[0]) || void 0 === he ? void 0 : he.start),
        a = (!Number.isFinite(i) || C + .001 >= i) && r >= 0 ? o[r] : null;
      return S((0, nC.jsxs)(nC.Fragment, {
        children: [e.length > 0 && (0, nC.jsx)("span", {
          className: "anim-slide-down-fade",
          style: {
            display: "block",
            whiteSpace: "nowrap",
            marginBottom: "".concat(-.3, "em")
          },
          children: k(e, "thin", {
            sizeEm: 1
          }, e => ({
            delay: E(e)
          }))
        }), a && (0, nC.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: A(a, "highlight", {
            sizeEm: 2.25,
            anim: "simple-rotate-in",
            delay: 0,
            seek: E(a)
          })
        }, "sdslot_".concat(r))]
      }), "".concat(t, "_l2"));
    }
    const j = s.line1 || [],
      M = s.rest || [],
      T = M.length ? E(M[0]) : 0;
    return S((0, nC.jsxs)(nC.Fragment, {
      children: [j.length > 0 && (0, nC.jsx)("span", {
        className: "anim-slide-left",
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginBottom: "".concat(.1, "em")
        },
        children: k(j, "thin", {
          sizeEm: 1.3
        }, e => ({
          delay: E(e)
        }))
      }), M.length > 0 && (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: B(k(M, "boxed", {
          sizeEm: 1
        }, e => {
          const t = Math.max(T, E(e));
          return {
            delay: t,
            anim: t < T + .42 ? "simple-box-word" : "simple-box-word-late"
          };
        }), 1.75, T)
      })]
    }), "".concat(t, "_l1"));
  }
  if (b.dynClassic) {
    var fe;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !In && !On.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const a = hb.includes(Number(null === l || void 0 === l ? void 0 : l.dynLayout)) ? Number(l.dynLayout) : Db(0),
      s = TJ(t, Hr, i.length),
      u = yb(a, i),
      c = EJ(s, u) ? s : null,
      d = xb(a, i, c, e => e.word),
      p = d.slots,
      h = b.color || ob,
      f = (Array.isArray(b.lineFonts) ? b.lineFonts : [])[0] || rb,
      D = Kn.width || 360,
      g = Kn.height || 640,
      x = e => {
        const t = String(e),
          n = (b.textCase || "none").toLowerCase();
        return "uppercase" === n ? t.toUpperCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
      },
      y = Number.isFinite(Number(Ln)) ? Number(Ln) : Number(null === jn || void 0 === jn || null === (fe = jn.current) || void 0 === fe ? void 0 : fe.currentTime) || 0,
      C = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      v = function (e) {
        var i;
        let a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!e) return null;
        const s = C(e),
          l = "".concat(t, ":").concat(s),
          u = Hr[l] || null,
          c = u && "number" === typeof u.sizeMul && u.sizeMul > 0 ? u.sizeMul : 1,
          d = w(x(null !== (i = null === e || void 0 === e ? void 0 : e.word) && void 0 !== i ? i : e), l, u, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, u && u.transition),
          p = r && (ti === l || ri.includes(l)),
          m = u && "number" === typeof u.scale ? u.scale : 1,
          b = u && "number" === typeof u.dx ? u.dx : 0,
          v = u && "number" === typeof u.dy ? u.dy : 0,
          E = u && u.color || h,
          A = u && u.fontFamily || f,
          k = a.sizeEm || lb,
          B = Cb(y, e, n);
        return (0, nC.jsxs)("span", {
          "data-solo-key": l,
          "data-bp-unit": "1",
          "data-bp-main": k >= sb ? "1" : void 0,
          onMouseDown: r ? e => Cd(e, l) : void 0,
          onTouchStart: r ? e => Cd(e, l) : void 0,
          style: F(F(F({}, u && u.textCase ? {
            textTransform: "none" === u.textCase ? "none" : u.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            fontFamily: cg("'".concat(A, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
            fontWeight: ib,
            fontSize: "".concat(k * c, "em"),
            letterSpacing: ab,
            lineHeight: cb,
            color: E,
            WebkitTextFillColor: E,
            whiteSpace: "nowrap",
            opacity: B ? 1 : 0,
            transform: "translate(".concat(b / 100 * D, "px, ").concat(v / 100 * g, "px) scale(").concat(m, ") rotate(").concat(u && "number" === typeof u.rotation ? u.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: p ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }, On.current ? {
            filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
          } : {
            textShadow: "0 3px 10px rgba(0,0,0,0.55)"
          }), a.style || null),
          children: [d || x(null === e || void 0 === e ? void 0 : e.word), p && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, l),
            onTouchStart: e => vd(e, l),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, l);
      },
      E = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return e && e.length ? (0, nC.jsx)(f_, {
          videoRef: jn,
          words: e.map(e => x(e.word)),
          timings: e,
          blockEnd: o,
          isCapturing: On.current,
          currentTime: Ln,
          fontFamily: f,
          fontWeight: ib,
          fontSizeEm: t.sizeEm || ub,
          letterSpacing: ab,
          color: h,
          align: t.align || "center",
          inline: !!t.inline,
          lineHeight: t.lineHeight || cb
        }) : null;
      },
      A = e => {
        if (!e || !e.length) return null;
        let t = 0;
        for (let o = 0; o < e.length && Cb(y, e[o], n); o += 1) t = o;
        return e[t];
      },
      k = {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: cb
      },
      B = e => F({
        width: 0,
        minWidth: "100%",
        boxSizing: "border-box",
        whiteSpace: "nowrap"
      }, e);
    return 2 === a ? (0, nC.jsx)("span", {
      className: "dyn-classic-caption",
      style: k,
      children: v(A(p.carousel), {
        sizeEm: lb
      })
    }) : 3 === a ? (0, nC.jsxs)("span", {
      className: "dyn-classic-caption",
      style: k,
      children: [(0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          transform: "translateY(".concat(db(lb).toFixed(3), "em)")
        },
        children: p.pair.map((e, t) => v(e, {
          sizeEm: lb,
          style: t > 0 ? {
            marginLeft: "".concat(1.6, "em")
          } : null
        }))
      }), (0, nC.jsx)("span", {
        style: {
          display: "block",
          marginTop: "".concat((.62 + .3).toFixed(3), "em")
        },
        children: p.stack.map((e, t) => (0, nC.jsx)("span", {
          style: F({
            display: "block",
            whiteSpace: "nowrap"
          }, t > 0 ? {
            marginTop: "".concat(pb, "em")
          } : null),
          children: v(e, {
            sizeEm: lb
          })
        }, "cl3_".concat(t)))
      })]
    }) : 4 === a ? (0, nC.jsxs)("span", {
      className: "dyn-classic-caption",
      style: F(F({}, k), {}, {
        display: "inline-grid",
        gridTemplateColumns: "max-content",
        justifyItems: "stretch"
      }),
      children: [(0, nC.jsx)("span", {
        style: {
          display: "block",
          textAlign: "center",
          whiteSpace: "nowrap"
        },
        children: p.l1.map(e => v(e, {
          sizeEm: lb
        }))
      }), (0, nC.jsx)("span", {
        style: {
          display: "block",
          textAlign: "center",
          whiteSpace: "nowrap",
          marginTop: "".concat(pb, "em")
        },
        children: p.l2.map(e => v(e, {
          sizeEm: sb
        }))
      }), (0, nC.jsxs)("span", {
        style: B({
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginTop: "".concat(-.52, "em")
        }),
        children: [(0, nC.jsx)("span", {
          style: {
            whiteSpace: "nowrap"
          },
          children: p.l3Left.map(e => v(e, {
            sizeEm: ub
          }))
        }), (0, nC.jsx)("span", {
          style: {
            whiteSpace: "nowrap"
          },
          children: p.l3Right.length > 1 ? E(p.l3Right, {
            align: "right",
            inline: !0,
            sizeEm: ub
          }) : p.l3Right.map(e => v(e, {
            sizeEm: ub
          }))
        })]
      })]
    }) : (0, nC.jsxs)("span", {
      className: "dyn-classic-caption",
      style: k,
      children: [(0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          transform: "translateY(".concat(db(1.8).toFixed(3), "em)")
        },
        children: d.main.map((e, t) => v(e, {
          sizeEm: 1.8,
          style: t > 0 ? {
            marginLeft: "0.25em"
          } : void 0
        }))
      }), (0, nC.jsxs)("span", {
        style: {
          display: "inline-grid",
          gridTemplateColumns: "max-content",
          justifyItems: "stretch",
          marginTop: "".concat(.62, "em")
        },
        children: [(0, nC.jsx)("span", {
          style: {
            display: "block",
            textAlign: "center",
            whiteSpace: "nowrap"
          },
          children: p.line1.map(e => v(e, {
            sizeEm: ub
          }))
        }), (0, nC.jsx)("span", {
          style: {
            display: "block",
            textAlign: "center",
            whiteSpace: "nowrap",
            marginTop: "".concat(pb, "em")
          },
          children: p.line2.map(e => v(e, {
            sizeEm: lb
          }))
        }), (0, nC.jsxs)("span", {
          style: B({
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginTop: "".concat(-.52, "em")
          }),
          children: [(0, nC.jsx)("span", {
            style: {
              whiteSpace: "nowrap"
            },
            children: p.line3Left.map(e => v(e, {
              sizeEm: ub
            }))
          }), (0, nC.jsx)("span", {
            style: {
              whiteSpace: "nowrap"
            },
            children: p.line3Right.length > 1 ? E(p.line3Right, {
              align: "right",
              inline: !0,
              sizeEm: ub
            }) : p.line3Right.map(e => v(e, {
              sizeEm: ub
            }))
          })]
        })]
      })]
    });
  }
  if (b.dynEstate) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !In && !On.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const s = jx.includes(Number(null === l || void 0 === l ? void 0 : l.dynLayout)) ? Number(l.dynLayout) : _x(0),
      u = TJ(t, Hr, i.length),
      c = Qx(s, i),
      d = EJ(u, c) ? u : null,
      p = 1 === s ? Yx(t, Hr, i.length) : null,
      h = Zx(s, i, d, e => e.word, p),
      f = b.estateSubColor || Sx,
      D = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      g = D[0] || Nx,
      x = D[2] || b.fontFamily || "Montserrat",
      C = Kn.width || 360,
      v = Kn.height || 640,
      E = e => {
        const t = String(e),
          n = (b.textCase || "none").toLowerCase();
        return "uppercase" === n ? t.toUpperCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t.toLowerCase();
      },
      A = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      k = function (e) {
        var i, s;
        let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const u = A(e),
          c = "".concat(t, ":").concat(u),
          d = Hr[c] || null,
          p = d && "number" === typeof d.sizeMul && d.sizeMul > 0 ? d.sizeMul : 1,
          h = w(E(null !== (i = null === e || void 0 === e ? void 0 : e.word) && void 0 !== i ? i : e), c, d, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, d && d.transition),
          D = r && (ti === c || ri.includes(c)),
          m = l.style || {},
          x = m.transform,
          b = a(m, p$),
          k = !!l.bold,
          B = Math.max(0, Number(null !== (s = null === e || void 0 === e ? void 0 : e.start) && void 0 !== s ? s : n) - n),
          S = d && "number" === typeof d.scale ? d.scale : 1,
          j = d && "number" === typeof d.dx ? d.dx : 0,
          M = d && "number" === typeof d.dy ? d.dy : 0,
          T = d && d.color || f,
          I = d && d.fontFamily || g,
          _ = Hr[c];
        let z = l.anim || (l.lastLine ? "anim-slide-up" : "anim-slide-left");
        if (_ && void 0 !== _.transition) {
          const e = "none" !== _.transition && "default" !== _.transition && _.transition ? ty(_.transition) : null;
          z = e && e.cssClass ? e.cssClass : "";
        }
        const L = (0, nC.jsx)("span", {
          className: z ? "word-span" : void 0,
          style: F(F(F({
            display: "inline-block",
            fontFamily: cg("'".concat(I, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
            fontWeight: k ? 700 : 400,
            fontSize: "".concat((k ? 1 : zx) * p, "em"),
            letterSpacing: k ? Px : Lx
          }, l.lineHeight ? {
            lineHeight: l.lineHeight
          } : null), {}, {
            color: T,
            WebkitTextFillColor: T,
            whiteSpace: "nowrap",
            animationDelay: "".concat(B, "s")
          }, On.current ? {
            filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
          } : {
            textShadow: "0 3px 10px rgba(0,0,0,0.55)"
          }), y(B)),
          children: E(null === e || void 0 === e ? void 0 : e.word)
        });
        return (0, nC.jsxs)("span", {
          "data-solo-key": c,
          "data-bp-unit": "1",
          "data-bp-main": k ? "1" : void 0,
          onMouseDown: r ? e => Cd(e, c) : void 0,
          onTouchStart: r ? e => Cd(e, c) : void 0,
          style: F(F({}, d && d.textCase ? {
            textTransform: "none" === d.textCase ? "none" : d.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            transform: "".concat(x ? "".concat(x, " ") : "", "translate(").concat(j / 100 * C, "px, ").concat(M / 100 * v, "px) scale(").concat(S, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: D ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }, b),
          children: [h || (z ? (0, nC.jsx)("span", {
            className: z,
            style: {
              display: "inline-flex"
            },
            children: L
          }) : L), D && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, c),
            onTouchStart: e => vd(e, c),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, c);
      },
      B = function (e) {
        var i;
        let s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!e || !e.length) return null;
        const l = e[0],
          u = A(l),
          c = "".concat(t, ":").concat(u),
          d = Hr[c] || null,
          p = r && (ti === c || ri.includes(c)),
          h = d && "number" === typeof d.scale ? d.scale : 1,
          D = d && "number" === typeof d.dx ? d.dx : 0,
          m = d && "number" === typeof d.dy ? d.dy : 0,
          g = d && d.color || b.estateLightColor || kx,
          y = e.slice(1),
          E = w(String((null === l || void 0 === l ? void 0 : l.word) || ""), c, d, Number.isFinite(Number(null === l || void 0 === l ? void 0 : l.start)) ? Number(l.start) : n, Number.isFinite(Number(null === l || void 0 === l ? void 0 : l.end)) ? Number(l.end) : o, d && d.transition),
          k = (() => {
            if (!d || void 0 === d.transition) return null;
            if (!d.transition || "none" === d.transition || "default" === d.transition) return null;
            const e = ty(d.transition);
            return e && e.cssClass || null;
          })(),
          B = s.style || {},
          S = B.transform,
          j = a(B, h$),
          M = (0, nC.jsx)(gS, {
            videoRef: jn,
            mainWord: s.carousel ? String((null === l || void 0 === l ? void 0 : l.word) || "") : e.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" "),
            subWords: s.carousel ? y.map(e => String(e.word || "")) : [],
            subTimings: s.carousel ? y : [],
            blockStart: n,
            blockEnd: o,
            mainStart: s.stableKey ? n : Number(null !== (i = null === l || void 0 === l ? void 0 : l.start) && void 0 !== i ? i : n),
            blockId: s.stableKey || "".concat(t, ":dynmain"),
            lightHex: g,
            darkHex: b.estateDarkColor || Bx,
            subColor: f,
            fontFamily: x,
            mainScale: s.mainScale || 1.55,
            overlay: !!s.carousel,
            textCase: (b.textCase || "none").toLowerCase(),
            isCapturing: On.current,
            currentTime: Ln
          });
        return (0, nC.jsxs)("span", {
          "data-solo-key": c,
          "data-bp-unit": "1",
          "data-bp-main": "1",
          onMouseDown: r ? e => Cd(e, c) : void 0,
          onTouchStart: r ? e => Cd(e, c) : void 0,
          style: F({
            display: "block",
            position: "relative",
            marginTop: "".concat(-.34, "em"),
            transform: "".concat(S ? "".concat(S, " ") : "", "translate(").concat(D / 100 * C, "px, ").concat(m / 100 * v, "px) scale(").concat(h, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
            transformOrigin: s.origin || "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: p ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }, j),
          children: [E || (k ? (0, nC.jsx)("span", {
            className: k,
            style: {
              display: "block"
            },
            children: M
          }) : M), p && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, c),
            onTouchStart: e => vd(e, c),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, s.stableKey || "".concat(c, ":main"));
      },
      S = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return e && e.length ? (0, nC.jsx)(f_, {
          videoRef: jn,
          words: e.map(e => E(e.word)),
          timings: e,
          blockEnd: o,
          isCapturing: On.current,
          currentTime: Ln,
          fontFamily: g,
          fontWeight: t.bold ? 700 : 400,
          fontSizeEm: t.sizeEm || (t.bold ? 1 : zx),
          letterSpacing: t.bold ? Px : Lx,
          color: f,
          align: t.align || "center",
          inline: !!t.inline,
          lineHeight: t.lineHeight || (t.inline ? 1 : 1.25),
          outDir: t.outDir || "left",
          clip: !1 !== t.clip
        }) : null;
      },
      j = {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: .9
      },
      M = h.slots;
    if (3 === s) return (0, nC.jsx)("span", {
      className: "dyn-estate-caption",
      style: j,
      children: S(M.carousel, {
        align: "center",
        sizeEm: .92,
        outDir: "right",
        clip: !1
      })
    });
    if (1 === s) return (0, nC.jsxs)("span", {
      className: "dyn-estate-caption",
      style: j,
      children: [(0, nC.jsxs)("span", {
        style: {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          fontSize: "".concat(1.14, "em"),
          transform: "translateY(".concat(-1.55, "em)")
        },
        children: [(0, nC.jsxs)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: [M.line1Thin.map(e => k(e, {
            style: {
              marginRight: "".concat(Wx, "em")
            }
          })), [...M.line1Bold, ...M.line1Extra].map((e, t) => k(e, {
            bold: !0,
            anim: "anim-slide-right",
            style: {
              marginLeft: "".concat(0 === t ? .55 : Wx, "em"),
              transform: "translateY(".concat(.16, "em)")
            }
          }))]
        }), B(h.main)]
      }), M.bottomHero.length > 0 && ((e, i, a, s, l) => {
        const u = A(M.bottomHero[0]),
          c = "".concat(t, ":").concat(u),
          d = Hr[c] || null,
          p = r && ti === c,
          h = d && "number" === typeof d.scale ? d.scale : 1,
          D = d && "number" === typeof d.dx ? d.dx : 0,
          m = d && "number" === typeof d.dy ? d.dy : 0,
          F = w(String((null === (e = M.bottomHero[0]) || void 0 === e ? void 0 : e.word) || ""), c, d, Number.isFinite(Number(null === (i = M.bottomHero[0]) || void 0 === i ? void 0 : i.start)) ? Number(M.bottomHero[0].start) : n, Number.isFinite(Number(null === (a = M.bottomHero[0]) || void 0 === a ? void 0 : a.end)) ? Number(M.bottomHero[0].end) : o, d && d.transition),
          g = (() => {
            if (!d || void 0 === d.transition) return null;
            if (!d.transition || "none" === d.transition || "default" === d.transition) return null;
            const e = ty(d.transition);
            return e && e.cssClass || null;
          })(),
          y = (0, nC.jsx)(gS, {
            videoRef: jn,
            mainWord: M.bottomHero.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" "),
            subWords: M.bottomSlide.map(e => String(e.word || "")),
            subTimings: M.bottomSlide,
            blockStart: n,
            blockEnd: o,
            mainStart: Number(null !== (s = null === (l = M.bottomHero[0]) || void 0 === l ? void 0 : l.start) && void 0 !== s ? s : n),
            blockId: "".concat(t, ":dynbottom"),
            bpMain: !1,
            lightHex: b.estateLightColor || kx,
            darkHex: b.estateDarkColor || Bx,
            subColor: f,
            fontFamily: x,
            overlay: !0,
            textCase: (b.textCase || "none").toLowerCase(),
            isCapturing: On.current,
            currentTime: Ln
          });
        return (0, nC.jsxs)("span", {
          "data-solo-key": c,
          "data-bp-unit": "1",
          onMouseDown: r ? e => Cd(e, c) : void 0,
          onTouchStart: r ? e => Cd(e, c) : void 0,
          style: {
            display: "block",
            position: "relative",
            marginTop: "".concat(1.25, "em"),
            transform: "translate(".concat(D / 100 * C, "px, ").concat(m / 100 * v, "px) scale(").concat(h, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: p ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          },
          children: [F || (g ? (0, nC.jsx)("span", {
            className: g,
            style: {
              display: "block"
            },
            children: y
          }) : y), p && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, c),
            onTouchStart: e => vd(e, c),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize group"
          })]
        });
      })()]
    });
    if (2 === s) {
      var De;
      const e = h.main,
        n = e.length > 1 ? Hx(On.current ? Ln : (null === jn || void 0 === jn || null === (De = jn.current) || void 0 === De ? void 0 : De.currentTime) || 0, e, o) : null,
        r = e[n ? n.idx : 0] || e[0];
      return (0, nC.jsxs)("span", {
        className: "dyn-estate-caption",
        style: F(F({}, j), {}, {
          alignItems: "flex-start",
          textAlign: "left"
        }),
        children: [M.bold.length > 0 && (0, nC.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: M.bold.map(e => k(e, {
            bold: !0
          }))
        }), (0, nC.jsxs)("span", {
          "data-estate-line": "1",
          style: {
            display: "block",
            whiteSpace: "nowrap",
            marginTop: "".concat(-.14, "em")
          },
          children: [(0, nC.jsx)("span", {
            "data-estate-lineprobe": "1",
            "data-export-exclude": "1",
            style: {
              display: "inline-block",
              width: 0,
              height: 0
            }
          }), M.thin.map(e => k(e, {
            lineHeight: Ux
          })), r && (0, nC.jsx)("span", {
            style: {
              display: "inline-block",
              width: "".concat(Ox(e.map(e => E(e.word)), Rx, e.some(e => Xy(String(e.word || "")))).toFixed(3), "em"),
              textAlign: "left",
              verticalAlign: "".concat((le = Rx, -.3712121212121212 * (Number(le) > 0 ? Number(le) : 1)).toFixed(4), "em"),
              marginLeft: "".concat(.2, "em")
            },
            children: (0, nC.jsx)(D_, {
              videoRef: jn,
              timings: e,
              blockEnd: o,
              isCapturing: On.current,
              currentTime: Ln,
              children: B([r], {
                stableKey: "".concat(t, ":dynmain2"),
                mainScale: Rx,
                style: {
                  marginTop: 0
                }
              })
            })
          })]
        })]
      });
    }
    const T = e => F({
      width: 0,
      minWidth: "100%",
      boxSizing: "border-box",
      paddingLeft: "".concat(.25, "em"),
      paddingRight: "".concat(.25, "em"),
      whiteSpace: "nowrap"
    }, e);
    return (0, nC.jsxs)("span", {
      className: "dyn-estate-caption",
      style: F(F({}, j), {}, {
        display: "inline-grid",
        gridTemplateColumns: "max-content",
        justifyItems: "stretch"
      }),
      children: [(0, nC.jsxs)("span", {
        style: T({
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "".concat(Wx, "em")
        }),
        children: [(0, nC.jsx)("span", {
          style: {
            display: "block"
          },
          children: M.l1Left.map(e => k(e, {
            lineHeight: Ux
          }))
        }), (0, nC.jsx)("span", {
          style: {
            display: "block",
            minWidth: 0
          },
          children: M.l1Right.length > 1 ? S(M.l1Right, {
            align: "right",
            inline: !0,
            lineHeight: Ux
          }) : M.l1Right.map(e => k(e, {
            lineHeight: Ux
          }))
        })]
      }), B(h.main), M.l3.length > 0 && (0, nC.jsx)("span", {
        style: T({
          display: "flex",
          justifyContent: "flex-end",
          marginTop: "".concat(-.72, "em")
        }),
        children: M.l3.map(e => k(e, {
          bold: !0,
          lastLine: !0
        }))
      })]
    });
  }
  if (b.estateTri) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = !m && !In && !On.current,
      i = String(e).split("\n").map(e => e.split(/\s+/).filter(Boolean)).filter(e => e.length);
    if (!i.length) return null;
    const a = i.length - 1,
      u = a >= 1 ? i[0] : [],
      d = a >= 2 ? i[1] : [],
      p = i[a],
      h = b.estateSubColor || fg,
      f = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      D = f[0] || "Inter",
      g = f[1] || D,
      x = f[2] || b.fontFamily || "Montserrat",
      C = (e, t) => {
        const n = String(e),
          o = P$(b, t, b.estateFlash ? "none" : "lowercase");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      E = ((s ? s.transitionAssignments : Fi) || {})[t],
      A = !E || "default" === E,
      k = e => A && e <= 1 ? "anim-slide-left" : null,
      B = c && "default" !== c.id && c.cssClass ? c : null,
      S = B ? B.cssClass : "",
      j = !(!B || "char" !== B.type),
      M = B && B.delayBase || .04,
      T = (e, t, n) => {
        const o = e => {
            if ("none" === e.transition || "default" === e.transition || !e.transition) return {
              cls: "",
              anim: !1
            };
            const t = ty(e.transition),
              n = t && t.cssClass;
            return {
              cls: n ? t.cssClass : "",
              anim: !!n,
              char: !!n && "char" === t.type,
              step: t && t.delayBase || .04
            };
          },
          r = Hr[e];
        if (r && void 0 !== r.transition) return o(r);
        const i = Hr[t];
        return i && void 0 !== i.transition ? o(i) : null !== n ? {
          cls: n,
          anim: !!n,
          role: !0
        } : {
          cls: S,
          anim: !!S,
          char: j,
          step: M
        };
      },
      I = Array.isArray(null === l || void 0 === l ? void 0 : l.words) ? l.words : null,
      _ = (e, t) => {
        const n = o && o[e] && o[e][t];
        if (n && I) {
          const e = I.findIndex(e => Number(e.start) === Number(n.start));
          if (e >= 0) return e;
        }
        let r = t;
        for (let o = 0; o < e; o += 1) r += i[o].length;
        return r;
      },
      z = Kn.width || 360,
      L = Kn.height || 640,
      P = (e, i, a, s) => {
        var u, c, d;
        const p = _(a, i),
          f = "".concat(t, ":").concat(p),
          m = "".concat(t, ":line").concat(a),
          x = Hr[f] || null,
          E = o && o[a] && o[a][i] || null,
          A = r && ti === f,
          B = !!b.estateFlash,
          S = B || 0 === a || 0 === i,
          j = w(e, f, x, null !== (u = E && E.start) && void 0 !== u ? u : n, null !== (c = E && E.end) && void 0 !== c ? c : null !== (d = null === l || void 0 === l ? void 0 : l.end) && void 0 !== d ? d : n, x && x.transition),
          M = T(f, m, k(a)),
          I = M.cls,
          P = M.anim,
          N = M.char,
          W = M.step,
          R = E ? Math.max(0, Number(E.start) - n) : 0,
          O = x && "number" === typeof x.scale ? x.scale : 1,
          U = x && "number" === typeof x.dx ? x.dx : 0,
          H = x && "number" === typeof x.dy ? x.dy : 0,
          G = x && x.fontFamily || (0 === a ? D : g),
          V = x && x.color || h,
          q = (0, nC.jsx)("span", {
            className: P && !N ? "word-span" : void 0,
            style: F(F({
              display: "inline-block",
              fontFamily: cg("'".concat(G, "', sans-serif"), e),
              fontWeight: B ? b.fontWeight || 500 : S ? b.fontWeight || 700 : 400,
              fontSize: B ? "".concat(.62, "em") : QJ(b, a, "".concat(S ? 1 : Fg, "em")) || "".concat(S ? 1 : Fg, "em"),
              letterSpacing: B ? "-0.01em" : S ? "-0.035em" : "-0.06em",
              color: V,
              WebkitTextFillColor: V,
              animationDelay: "".concat(R, "s")
            }, On.current ? {
              filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
            } : {
              textShadow: "0 3px 10px rgba(0,0,0,0.55)"
            }), y(R)),
            children: N ? v(C(e, a), R, W, n + R, null) : C(e, a)
          });
        return (0, nC.jsxs)("span", {
          "data-solo-key": f,
          "data-bp-unit": "1",
          onMouseDown: r ? e => bd(e, f) : void 0,
          onTouchStart: r ? e => Cd(e, f) : void 0,
          style: F(F({}, x && x.textCase ? {
            textTransform: "none" === x.textCase ? "none" : x.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            marginRight: i < s.length - 1 ? "".concat(Cg, "em") : 0,
            transform: "translate(".concat(U / 100 * z, "px, ").concat(H / 100 * L, "px) scale(").concat(O, ") rotate(").concat(x && "number" === typeof x.rotation ? x.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: A ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }),
          children: [j, !j && (P ? (0, nC.jsx)("span", {
            className: I,
            style: {
              display: "inline-flex"
            },
            children: q
          }) : q), A && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, f),
            onTouchStart: e => vd(e, f),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, f);
      };
    if (b.estateFlash) {
      const e = "b" === ((null === l || void 0 === l ? void 0 : l.flashGroups) || null) && 1 === i.length,
        a = e ? [[], i[0]] : i.slice(0, 2),
        s = t => e ? 0 : t,
        u = (e, t) => o && o[s(e)] && o[s(e)][t] || null,
        c = (e, t, n, o, r) => {
          const i = a[e].slice(t, n);
          return i.length ? (0, nC.jsx)("span", {
            style: F({
              display: "block",
              whiteSpace: "nowrap",
              textAlign: o,
              lineHeight: 1
            }, r),
            children: i.map((o, r) => P(o, t + r, s(e), a[e].slice(0, n)))
          }) : null;
        },
        d = (e, t) => {
          const o = u(e, t);
          return o ? Number(o.start) : n;
        },
        p = (a[0] || []).length,
        f = aS(a[0] || [], e => e, !1, XB(t, Hr, 0, p)),
        D = "".concat(t, ":").concat(_(0, Math.max(0, f.heroIdx))),
        m = Hr[D] || null,
        g = d(0, f.heroIdx),
        y = m && m.color || b.estateLightColor || pg,
        C = a[1] || [],
        v = C.length ? aS(C, e => e, !0, XB(t, Hr, p, C.length)) : null,
        E = v && null != v.hero && /[gjpqy,;]/i.test(String(v.hero)),
        w = null != f.hero && /[gjpqy,;]/i.test(String(f.hero)),
        A = e ? 0 : b.estateFlashTight ? -.45 - (w ? 0 : .85) : 2.6,
        k = v ? d(1, v.heroIdx) : n,
        B = v ? "".concat(t, ":").concat(_(s(1), v.heroIdx)) : null,
        S = B && Hr[B] || null,
        j = e => e ? "translate(".concat((e.dx || 0) / 100 * z, "px, ").concat((e.dy || 0) / 100 * L, "px) scale(").concat("number" === typeof e.scale ? e.scale : 1, ")") : void 0,
        M = (e, t, n, o) => (0, nC.jsx)("span", {
          "data-solo-key": e,
          "data-bp-unit": "1",
          onMouseDown: r ? t => bd(t, e) : void 0,
          onTouchStart: r ? t => Cd(t, e) : void 0,
          style: F({
            display: "block",
            position: "relative",
            transform: j(t),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: r && ti === e ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }, o),
          children: n
        });
      return (0, nC.jsxs)("span", {
        className: "estate-tri-caption estate-flash-caption",
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          lineHeight: 1
        },
        children: [(0, nC.jsxs)("span", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "flex-start"
          },
          children: [c(0, 0, f.heroIdx, "left", {
            paddingLeft: "0.5em",
            position: "relative",
            zIndex: 1
          }), null != f.hero && M(D, m, (0, nC.jsx)(gS, {
            videoRef: jn,
            mainWord: f.hero,
            subWords: [],
            subTimings: [],
            blockStart: n,
            blockEnd: (null === l || void 0 === l ? void 0 : l.end) || 0,
            mainStart: g,
            blockId: "".concat(t, ":flashA"),
            lightHex: y,
            darkHex: b.estateDarkColor || hg,
            subColor: h,
            fontFamily: x,
            mainScale: 2.4,
            overlay: !1,
            flash: !0,
            textCase: "lowercase",
            isCapturing: On.current,
            currentTime: Ln
          }), {
            marginTop: f.heroIdx > 0 ? "-0.95em" : 0,
            "--entrance-scale": vg(g, null === l || void 0 === l ? void 0 : l.end, wg)
          }), null != f.hero && f.heroIdx < p - 1 && c(0, f.heroIdx + 1, p, "right", {
            alignSelf: "flex-end",
            paddingRight: "0.5em",
            marginTop: "-0.45em",
            position: "relative",
            zIndex: 1
          })]
        }), v && null != v.hero && (0, nC.jsxs)("span", {
          style: {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: "".concat(A, "em")
          },
          children: [(0, nC.jsxs)("span", {
            style: {
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "flex-end"
            },
            children: [c(1, 0, v.heroIdx, "right", {
              paddingRight: "0.4em",
              position: "relative",
              zIndex: 1
            }), M(B, S, (0, nC.jsx)(hS, {
              text: String(v.hero).toLowerCase(),
              fontFamily: x,
              delaySec: Math.max(0, k - n),
              entranceScale: vg(k, null === l || void 0 === l ? void 0 : l.end, wg),
              outline: S && S.color || b.estateLightColor || void 0,
              startSec: k,
              timeSec: Ln,
              videoRef: jn,
              isCapturing: On.current
            }, "".concat(t, ":flashB:").concat(v.hero)), {
              marginTop: v.heroIdx > 0 ? /(?:[0-9\xB2\xB3\xB9\xBC-\xBE\u0660-\u0669\u06F0-\u06F9\u07C0-\u07C9\u0966-\u096F\u09E6-\u09EF\u09F4-\u09F9\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0B72-\u0B77\u0BE6-\u0BF2\u0C66-\u0C6F\u0C78-\u0C7E\u0CE6-\u0CEF\u0D58-\u0D5E\u0D66-\u0D78\u0DE6-\u0DEF\u0E50-\u0E59\u0ED0-\u0ED9\u0F20-\u0F33\u1040-\u1049\u1090-\u1099\u1369-\u137C\u16EE-\u16F0\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1946-\u194F\u19D0-\u19DA\u1A80-\u1A89\u1A90-\u1A99\u1B50-\u1B59\u1BB0-\u1BB9\u1C40-\u1C49\u1C50-\u1C59\u2070\u2074-\u2079\u2080-\u2089\u2150-\u2182\u2185-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2CFD\u3007\u3021-\u3029\u3038-\u303A\u3192-\u3195\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\uA620-\uA629\uA6E6-\uA6EF\uA830-\uA835\uA8D0-\uA8D9\uA900-\uA909\uA9D0-\uA9D9\uA9F0-\uA9F9\uAA50-\uAA59\uABF0-\uABF9\uFF10-\uFF19]|\uD800[\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDEE1-\uDEFB\uDF20-\uDF23\uDF41\uDF4A\uDFD1-\uDFD5]|\uD801[\uDCA0-\uDCA9]|\uD802[\uDC58-\uDC5F\uDC79-\uDC7F\uDCA7-\uDCAF\uDCFB-\uDCFF\uDD16-\uDD1B\uDDBC\uDDBD\uDDC0-\uDDCF\uDDD2-\uDDFF\uDE40-\uDE48\uDE7D\uDE7E\uDE9D-\uDE9F\uDEEB-\uDEEF\uDF58-\uDF5F\uDF78-\uDF7F\uDFA9-\uDFAF]|\uD803[\uDCFA-\uDCFF\uDD30-\uDD39\uDD40-\uDD49\uDE60-\uDE7E\uDF1D-\uDF26\uDF51-\uDF54\uDFC5-\uDFCB]|\uD804[\uDC52-\uDC6F\uDCF0-\uDCF9\uDD36-\uDD3F\uDDD0-\uDDD9\uDDE1-\uDDF4\uDEF0-\uDEF9]|\uD805[\uDC50-\uDC59\uDCD0-\uDCD9\uDE50-\uDE59\uDEC0-\uDEC9\uDED0-\uDEE3\uDF30-\uDF3B]|\uD806[\uDCE0-\uDCF2\uDD50-\uDD59\uDFF0-\uDFF9]|\uD807[\uDC50-\uDC6C\uDD50-\uDD59\uDDA0-\uDDA9\uDDE0-\uDDE9\uDF50-\uDF59\uDFC0-\uDFD4]|\uD809[\uDC00-\uDC6E]|\uD818[\uDD30-\uDD39]|\uD81A[\uDE60-\uDE69\uDEC0-\uDEC9\uDF50-\uDF59\uDF5B-\uDF61]|\uD81B[\uDD70-\uDD79\uDE80-\uDE96\uDFF4-\uDFF6]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDFCE-\uDFFF]|\uD838[\uDD40-\uDD49\uDEF0-\uDEF9]|\uD839[\uDCF0-\uDCF9\uDDF1-\uDDFA]|\uD83A[\uDCC7-\uDCCF\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9])/.test(String(v.hero)) ? "-0.2em" : "-0.62em" : 0,
              alignSelf: "center"
            })]
          }), c(1, v.heroIdx + 1, C.length, "center", {
            marginTop: E ? "-0.22em" : "-0.48em",
            position: "relative",
            zIndex: 1
          })]
        })]
      });
    }
    const N = "".concat(t, ":").concat(_(a, 0)),
      W = Hr[N] || null,
      R = o && o[a] || [],
      O = R.length ? Number(R[0].start) : NaN,
      U = r && ti === N,
      H = W && "number" === typeof W.scale ? W.scale : 1,
      G = W && "number" === typeof W.dx ? W.dx : 0,
      V = W && "number" === typeof W.dy ? W.dy : 0,
      q = W && W.color || b.estateLightColor || pg;
    return (0, nC.jsxs)("span", {
      className: "estate-tri-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: .88
      },
      children: [u.length > 0 && (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: u.map((e, t) => P(e, t, 0, u))
      }), d.length > 0 && (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "".concat(xg, "em")
        },
        children: d.map((e, t) => P(e, t, 1, d))
      }), (0, nC.jsxs)("span", {
        "data-solo-key": N,
        "data-bp-unit": "1",
        onMouseDown: r ? e => bd(e, N) : void 0,
        onTouchStart: r ? e => Cd(e, N) : void 0,
        style: {
          display: "block",
          position: "relative",
          marginTop: "".concat(yg, "em"),
          "--entrance-scale": vg(Number.isFinite(O) ? O : n, null === l || void 0 === l ? void 0 : l.end, b.estateFlash ? wg : bg),
          transform: "translate(".concat(G / 100 * z, "px, ").concat(V / 100 * L, "px) scale(").concat(H, ") rotate(").concat(W && "number" === typeof W.rotation ? W.rotation : 0, "deg)"),
          transformOrigin: "left center",
          cursor: r ? "move" : "default",
          touchAction: "none",
          outline: U ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: r ? "auto" : "none"
        },
        children: [(0, nC.jsx)(gS, {
          videoRef: jn,
          mainWord: p.join(" "),
          subWords: [],
          subTimings: [],
          blockStart: n,
          blockEnd: (null === l || void 0 === l ? void 0 : l.end) || 0,
          mainStart: Number.isFinite(O) ? O : n,
          blockId: "".concat(t, ":tri"),
          lightHex: q,
          darkHex: b.estateDarkColor || hg,
          subColor: h,
          fontFamily: x,
          mainScale: gg,
          overlay: !1,
          flash: !!b.estateFlash,
          textCase: (b.textCase || "none").toLowerCase(),
          isCapturing: On.current,
          currentTime: Ln
        }), U && (0, nC.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => vd(e, N),
          onTouchStart: e => vd(e, N),
          style: {
            position: "absolute",
            right: "-9px",
            bottom: "-9px",
            width: "14px",
            height: "14px",
            borderRadius: "50%",
            background: "#FFFFFF",
            border: "1px solid rgba(17,24,39,0.22)",
            boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
            cursor: "se-resize",
            zIndex: 30,
            touchAction: "none"
          },
          title: "Resize word"
        })]
      })]
    });
  }
  if (b.estate) {
    const t = String(e).split("\n"),
      n = t[0] || "",
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = o && o[1] || [],
      i = r.length ? r.map(e => String(e.word || "")) : String(t[1] || "").split(/\s+/).filter(Boolean),
      a = o && o[0] || [],
      s = a.length ? Number(a[0].start) : NaN;
    return (0, nC.jsx)(gS, {
      videoRef: jn,
      mainWord: n,
      subWords: i,
      subTimings: r,
      blockStart: (null === l || void 0 === l ? void 0 : l.start) || 0,
      blockEnd: (null === l || void 0 === l ? void 0 : l.end) || 0,
      mainStart: Number.isFinite(s) ? s : (null === l || void 0 === l ? void 0 : l.start) || 0,
      blockId: (null === l || void 0 === l ? void 0 : l.blockId) || "estate",
      lightHex: b.estateLightColor || Jg,
      darkHex: b.estateDarkColor || ex,
      subColor: b.estateSubColor || tx,
      fontFamily: b.fontFamily || "Montserrat",
      subFontFamily: Array.isArray(b.lineFonts) && b.lineFonts[1] || "Inter",
      overlay: !!b.estateOverlay,
      textCase: (b.textCase || "none").toLowerCase(),
      isCapturing: On.current,
      currentTime: Ln
    });
  }
  if (b.story) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = !m && !In && !On.current,
      i = String(e).split("\n"),
      a = b.storyColor || mB,
      u = b.storyAccentColor || FB,
      d = (e, t) => {
        const n = String(e),
          o = P$(b, t, "none");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      p = "0.24em",
      h = c && "default" !== c.id && c.cssClass ? c : null,
      f = h ? h.cssClass : "",
      D = !(!h || "char" !== h.type),
      g = h && h.delayBase || .04,
      x = ((s ? s.transitionAssignments : Fi) || {})[t],
      C = !x || "default" === x,
      E = (e, t) => C ? t ? "anim-slide-up" : 0 === e ? "anim-slide-left" : "anim-slide-right" : null,
      A = (e, t, n) => {
        const o = e => {
            if ("none" === e.transition || "default" === e.transition || !e.transition) return {
              cls: "",
              anim: !1
            };
            const t = ty(e.transition),
              n = t && t.cssClass;
            return {
              cls: n ? t.cssClass : "",
              anim: !!n,
              char: !!n && "char" === t.type,
              step: t && t.delayBase || .04
            };
          },
          r = Hr[e];
        if (r && void 0 !== r.transition) return o(r);
        const i = Hr[t];
        return i && void 0 !== i.transition ? o(i) : n ? {
          cls: n,
          anim: !0,
          role: !0
        } : {
          cls: f,
          anim: !!f,
          char: D,
          step: g
        };
      },
      k = String(i[0] || "").split(/\s+/).filter(Boolean),
      B = String(i[1] || "").split(/\s+/).filter(Boolean),
      S = NJ(t, Hr, k.length + B.length) || l0(b, k.length + B.length),
      j = t => ({
        fontFamily: cg("'".concat(b.fontFamily || "Playfair Display", "', serif"), e),
        fontWeight: b.fontWeight || 400,
        fontStyle: t ? "italic" : "normal",
        letterSpacing: "normal"
      }),
      M = (e, s, c, h) => {
        var f, D, m;
        let g = s;
        for (let t = 0; t < c; t += 1) g += String(i[t]).split(/\s+/).filter(Boolean).length;
        const x = S ? S.has(g) : 0 === c && s === h.length - 1,
          C = "".concat(t, ":").concat(g),
          k = "".concat(t, ":line").concat(c),
          B = Hr[C] || null,
          M = o && o[c] && o[c][s] || null,
          T = r && ti === C,
          I = w(e, C, B, null !== (f = M && M.start) && void 0 !== f ? f : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (D = M && M.end) && void 0 !== D ? D : null !== (m = null === l || void 0 === l ? void 0 : l.end) && void 0 !== m ? m : (null === l || void 0 === l ? void 0 : l.start) || 0, B && B.transition),
          _ = A(C, k, E(c, x)),
          z = _.cls,
          L = _.anim,
          P = _.char,
          N = _.step,
          W = M ? Math.max(0, Number(M.start) - n) : 0,
          R = B && "number" === typeof B.scale ? B.scale : 1,
          O = B && "number" === typeof B.dx ? B.dx : 0,
          U = B && "number" === typeof B.dy ? B.dy : 0,
          H = Kn.width || 360,
          G = Kn.height || 640,
          V = B && B.fontFamily || void 0,
          q = B && B.color || (x ? u : a),
          Z = (0, nC.jsx)("span", {
            className: L && !P ? "word-span" : void 0,
            style: F(F(F(F(F({
              display: "inline-block"
            }, j(x)), V ? {
              fontFamily: cg("'".concat(V, "', sans-serif"), e)
            } : null), QJ(b, c) ? {
              fontSize: QJ(b, c)
            } : null), {}, {
              color: q,
              WebkitTextFillColor: q,
              animationDelay: "".concat(W, "s")
            }, On.current ? {
              filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.35))"
            } : {
              textShadow: "0 2px 6px rgba(0,0,0,0.35)"
            }), y(W)),
            children: P ? v(d(e, c), W, N, n + W, null) : d(e, c)
          });
        return (0, nC.jsxs)("span", {
          "data-solo-key": C,
          "data-bp-main": x ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: r ? e => bd(e, C) : void 0,
          onTouchStart: r ? e => Cd(e, C) : void 0,
          style: F(F({}, B && B.textCase ? {
            textTransform: "none" === B.textCase ? "none" : B.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            marginRight: s < h.length - 1 ? p : 0,
            transform: "translate(".concat(O / 100 * H, "px, ").concat(U / 100 * G, "px) scale(").concat(R, ") rotate(").concat(B && "number" === typeof B.rotation ? B.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: T ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }),
          children: [I, !I && (0, nC.jsx)(nC.Fragment, {
            children: L ? (0, nC.jsx)("span", {
              className: z,
              style: {
                display: "inline-flex"
              },
              children: Z
            }) : Z
          }), T && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, C),
            onTouchStart: e => vd(e, C),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, C);
      },
      T = S ? S.has(0) : 1 === k.length;
    return (0, nC.jsxs)("span", {
      className: "story-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "flex-start",
        textAlign: "left",
        lineHeight: 1.1
      },
      children: [(0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: k.map((e, t) => M(e, t, 0, k))
      }), B.length > 0 && (0, nC.jsxs)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: [(0, nC.jsx)("span", {
          "aria-hidden": "true",
          style: F(F({
            display: "inline-block",
            visibility: "hidden",
            marginRight: p
          }, j(T)), QJ(b, 0) ? {
            fontSize: QJ(b, 0)
          } : null),
          children: d(k[0] || "", 0)
        }), B.map((e, t) => M(e, t, 1, B))]
      })]
    });
  }
  if (b.vogue) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = Array.isArray(null === l || void 0 === l ? void 0 : l.lineWords) ? l.lineWords.flat() : null,
      r = !m && !In && !On.current,
      i = String(e).split(/\s+/).filter(Boolean),
      a = i.map((e, n) => {
        var o;
        return (null === (o = Hr["".concat(t, ":").concat(n)]) || void 0 === o ? void 0 : o.vogueTier) || null;
      }),
      u = C_(i, a.some(Boolean) ? a : null),
      d = [];
    for (let e = u.hero; e >= 0 && e <= u.heroEnd; e += 1) d.push(e);
    const p = b.vogueColor || m_,
      h = b.vogueHeroColor || F_,
      f = b.vogueAccentColor || g_,
      D = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      g = D[0] || "Inter",
      x = D[1] || b.fontFamily || "Anton",
      C = D[2] || "Instrument Serif",
      E = u.kicker.map(e => i[e]),
      A = u.tail.map(e => i[e]),
      k = .5 * (e => {
        const t = e.join(" ").length;
        return Math.min(1, 20 / Math.max(1, t));
      })(E),
      B = 3.1 * (ue = d.map(e => i[e]).join(""), Math.min(1, 6.5 / Math.max(1, y_(ue)))),
      S = 1.7 * (e => {
        const t = e.join(" ").length;
        return Math.min(1, 12 / Math.max(1, t));
      })(A),
      j = c && "default" !== c.id && c.cssClass ? c : null,
      M = j ? j.cssClass : "",
      T = !(!j || "char" !== j.type),
      I = j && j.delayBase || .04,
      _ = ((s ? s.transitionAssignments : Fi) || {})[t],
      z = !_ || "default" === _,
      L = (e, t) => {
        const n = Hr[e];
        if (n && void 0 !== n.transition) {
          if ("none" === n.transition || "default" === n.transition || !n.transition) return {
            cls: "",
            anim: !1
          };
          const e = ty(n.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        return z ? {
          cls: t,
          anim: !0
        } : {
          cls: M,
          anim: !!M,
          char: T,
          step: I
        };
      },
      P = t => "kicker" === t ? {
        fontFamily: cg("'".concat(g, "', sans-serif"), e),
        fontWeight: 600,
        fontStyle: "normal",
        fontSize: "".concat(k, "em"),
        letterSpacing: "0.32em",
        textTransform: "uppercase",
        lineHeight: 1,
        color: p
      } : "hero" === t ? {
        fontFamily: cg("'".concat(x, "', sans-serif"), e),
        fontWeight: 400,
        fontStyle: "normal",
        fontSize: "".concat(B, "em"),
        letterSpacing: "-0.01em",
        textTransform: "uppercase",
        lineHeight: .86,
        color: h
      } : {
        fontFamily: cg("'".concat(C, "', serif"), e),
        fontWeight: 400,
        fontStyle: "italic",
        fontSize: "".concat(S, "em"),
        letterSpacing: "normal",
        textTransform: "none",
        lineHeight: 1,
        color: f
      },
      N = (e, a, s) => {
        var c, d, p;
        const h = i[e],
          f = "".concat(t, ":").concat(e),
          D = Hr[f] || null,
          m = o && o[e] || null,
          g = r && ti === f,
          x = w(h, f, D, null !== (c = m && m.start) && void 0 !== c ? c : n, null !== (d = m && m.end) && void 0 !== d ? d : null !== (p = null === l || void 0 === l ? void 0 : l.end) && void 0 !== p ? p : n, D && D.transition),
          C = L(f, "hero" === a ? "vogue-from-right" : "vogue-from-left"),
          b = C.cls,
          E = C.anim,
          A = C.char,
          k = C.step,
          B = "kicker" === a ? u.kicker[0] : "hero" === a ? u.hero : u.tail[0],
          S = o && o[B] || m,
          j = S ? Math.max(0, Number(S.start) - n) : 0,
          M = D && "number" === typeof D.scale ? D.scale : 1,
          T = D && "number" === typeof D.dx ? D.dx : 0,
          I = D && "number" === typeof D.dy ? D.dy : 0,
          _ = Kn.width || 360,
          z = Kn.height || 640,
          N = P(a),
          W = D && D.color || N.color,
          R = "tail" === a ? h : String(h).toUpperCase(),
          O = (0, nC.jsx)("span", {
            className: E && !A ? "word-span" : void 0,
            style: F(F({
              display: "inline-block",
              fontFamily: D && D.fontFamily ? cg("'".concat(D.fontFamily, "', sans-serif"), h) : N.fontFamily,
              fontWeight: N.fontWeight,
              fontStyle: N.fontStyle,
              letterSpacing: N.letterSpacing,
              lineHeight: N.lineHeight,
              color: W,
              WebkitTextFillColor: W,
              animationDelay: "".concat(j, "s")
            }, On.current ? {
              filter: "drop-shadow(0 3px 8px rgba(0,0,0,0.45))"
            } : {
              textShadow: "0 3px 10px rgba(0,0,0,0.45)"
            }), y(j)),
            children: A ? v(R, j, k, n + j, null) : R
          });
        return (0, nC.jsxs)("span", {
          "data-solo-key": f,
          "data-bp-main": "hero" === a ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: r ? e => bd(e, f) : void 0,
          onTouchStart: r ? e => Cd(e, f) : void 0,
          style: F(F({}, D && D.textCase ? {
            textTransform: "none" === D.textCase ? "none" : D.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            fontSize: N.fontSize,
            lineHeight: N.lineHeight,
            marginRight: s ? "kicker" === a ? "0.3em" : "0.22em" : 0,
            transform: "translate(".concat(T / 100 * _, "px, ").concat(I / 100 * z, "px) scale(").concat(M, ") rotate(").concat(D && "number" === typeof D.rotation ? D.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: g ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }),
          children: [x, !x && (E ? (0, nC.jsx)("span", {
            className: b,
            style: {
              display: "inline-flex"
            },
            children: O
          }) : O), g && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, f),
            onTouchStart: e => vd(e, f),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, f);
      };
    return (0, nC.jsxs)("span", {
      className: "vogue-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: 1
      },
      children: [u.kicker.length > 0 && (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginBottom: "0.06em",
          paddingLeft: "".concat((.32 * k).toFixed(3), "em")
        },
        children: u.kicker.map((e, t) => N(e, "kicker", t < u.kicker.length - 1))
      }), d.length > 0 && (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: d.map((e, t) => N(e, "hero", t < d.length - 1))
      }), u.tail.length > 0 && (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          alignSelf: "flex-end",
          marginTop: "-1.05em",
          marginRight: "-0.4em",
          position: "relative",
          zIndex: 1,
          transform: "rotate(-4deg)",
          transformOrigin: "right center"
        },
        children: u.tail.map((e, t) => N(e, "tail", t < u.tail.length - 1))
      })]
    });
  }
  if (b.creator2) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = !m && !In && !On.current,
      i = String(e).split("\n"),
      a = b.creator2Color || "#1cd0ff",
      s = b.creator2SubColor || BA,
      u = IA(a),
      d = _A(a),
      p = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      h = p[0] || b.fontFamily || "Kanit",
      f = p[1] || "Montserrat",
      D = (e, t, n) => {
        const o = String(e),
          r = P$(b, n, "none");
        return "uppercase" === r ? o.toUpperCase() : "lowercase" === r ? o.toLowerCase() : "capitalize" === r ? o.replace(/\b\w/g, e => e.toUpperCase()) : t ? o.replace(/\S+/g, e => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()) : o;
      },
      g = c && "default" !== c.id && c.cssClass ? c : null,
      x = g ? g.cssClass : "",
      C = !(!g || "char" !== g.type),
      A = g && g.delayBase || .04,
      k = (e, t) => {
        const n = Hr[e];
        if (n && void 0 !== n.transition) {
          if ("none" === n.transition || "default" === n.transition || !n.transition) return {
            cls: "",
            anim: !1
          };
          const e = ty(n.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        const o = Hr[t];
        if (o && void 0 !== o.transition) {
          if ("none" === o.transition || "default" === o.transition || !o.transition) return {
            cls: "",
            anim: !1
          };
          const e = ty(o.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        return {
          cls: x,
          anim: !!x,
          char: C,
          step: A
        };
      },
      B = String(i[0] || "").split(/\s+/).filter(Boolean).some((e, n) => {
        const o = "".concat(t, ":").concat(n),
          r = Hr[o] || null;
        return k(o, "".concat(t, ":line0")).anim || !(!r || !(r.dx || r.dy || "number" === typeof r.scale && 1 !== r.scale));
      }),
      S = (e, a) => {
        const c = String(e).split(/\s+/).filter(Boolean),
          p = o && o[a] || [],
          m = 0 === a;
        return c.map((e, o) => {
          var g, x, C;
          let A = o;
          for (let t = 0; t < a; t += 1) A += String(i[t]).split(/\s+/).filter(Boolean).length;
          const S = "".concat(t, ":").concat(A),
            j = "".concat(t, ":line").concat(a),
            M = Hr[S] || null,
            T = p[o],
            I = T ? Math.max(0, T.start - n) : 0,
            _ = r && ti === S,
            z = w(e, S, M, null !== (g = T && T.start) && void 0 !== g ? g : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (x = T && T.end) && void 0 !== x ? x : null !== (C = null === l || void 0 === l ? void 0 : l.end) && void 0 !== C ? C : (null === l || void 0 === l ? void 0 : l.start) || 0, M && M.transition),
            L = k(S, j),
            P = L.cls,
            N = L.anim,
            W = L.char,
            R = L.step,
            O = M && "number" === typeof M.scale ? M.scale : 1,
            U = M && "number" === typeof M.dx ? M.dx : 0,
            H = M && "number" === typeof M.dy ? M.dy : 0,
            G = Kn.width || 360,
            V = Kn.height || 640,
            q = M && M.fontFamily || void 0;
          if (m && !B) return (0, nC.jsxs)("span", {
            "data-solo-key": S,
            "data-bp-main": m ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: r ? e => bd(e, S) : void 0,
            onTouchStart: r ? e => Cd(e, S) : void 0,
            style: F(F({}, M && M.textCase ? {
              textTransform: "none" === M.textCase ? "none" : M.textCase
            } : null), {}, {
              display: "inline",
              fontFamily: cg(q, e, h),
              cursor: r ? "move" : "default",
              touchAction: "none",
              textDecoration: _ ? "underline dashed rgba(124,58,237,0.95)" : "none",
              textUnderlineOffset: "4px",
              pointerEvents: r ? "auto" : "none"
            }),
            children: [z, !z && (0, nC.jsxs)(nC.Fragment, {
              children: [D(e, !0, a), o < c.length - 1 ? " " : ""]
            })]
          }, S);
          const Z = m ? {
              backgroundImage: u,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              filter: d
            } : F({
              color: s,
              WebkitTextFillColor: s,
              fontSize: QJ(b, 1, "0.52em") || "0.52em",
              fontWeight: 300,
              letterSpacing: "0.02em",
              fontFamily: cg("'".concat(q || f, "', 'Montserrat', sans-serif"), e)
            }, On.current ? {
              filter: "drop-shadow(1px 2px 3px rgba(0,0,0,0.8))"
            } : {
              textShadow: "1px 2px 3px rgba(0,0,0,0.8)"
            }),
            Y = (0, nC.jsx)("span", {
              className: N && !W ? "word-span" : void 0,
              style: F(F(F(F({
                display: "inline-block",
                fontFamily: cg(q, e, m ? h : f)
              }, m ? {
                fontSize: QJ(b, 0)
              } : {}), {}, {
                animationDelay: "".concat(I, "s")
              }, Z), G$(M)), y(I)),
              children: W ? v(D(e, m, a), I, R, n + I, E(F(F({}, Z), G$(M)))) : D(e, m, a)
            });
          return (0, nC.jsxs)("span", {
            "data-solo-key": S,
            "data-bp-main": m ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: r ? e => bd(e, S) : void 0,
            onTouchStart: r ? e => Cd(e, S) : void 0,
            style: F(F({}, M && M.textCase ? {
              textTransform: "none" === M.textCase ? "none" : M.textCase
            } : null), {}, {
              display: "inline-flex",
              alignItems: "baseline",
              position: "relative",
              marginInlineEnd: o < c.length - 1 ? m ? "0.24em" : "0.12em" : 0,
              transform: "translate(".concat(U / 100 * G, "px, ").concat(H / 100 * V, "px) scale(").concat(O, ") rotate(").concat(M && "number" === typeof M.rotation ? M.rotation : 0, "deg)"),
              transformOrigin: "center center",
              cursor: r ? "move" : "default",
              touchAction: "none",
              outline: _ ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              pointerEvents: r ? "auto" : "none"
            }),
            children: [z, !z && (0, nC.jsx)(nC.Fragment, {
              children: N ? (0, nC.jsx)("span", {
                className: P,
                style: {
                  display: "inline-flex"
                },
                children: Y
              }) : Y
            }), _ && (0, nC.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => vd(e, S),
              onTouchStart: e => vd(e, S),
              style: {
                position: "absolute",
                right: "-9px",
                bottom: "-9px",
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "#FFFFFF",
                border: "1px solid rgba(17,24,39,0.22)",
                boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
                cursor: "se-resize",
                zIndex: 30,
                touchAction: "none"
              },
              title: "Resize word"
            })]
          }, S);
        });
      };
    return (0, nC.jsxs)("span", {
      className: "creator2-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: Xy(e) ? 1.12 : .98,
        fontWeight: 600,
        textTransform: Array.isArray(b.lineCases) || "uppercase" !== P$(b, null, "none") ? "none" : "uppercase"
      },
      children: [(0, nC.jsx)("span", {
        style: F({
          display: "block",
          whiteSpace: "nowrap",
          fontFamily: cg("'".concat(h, "', sans-serif"), e),
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: "1.14em",
          letterSpacing: "2px",
          padding: "0 0.28em 0 0.14em"
        }, B ? null : F({
          backgroundImage: u,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: d
        }, $y(e))),
        children: S(i[0] || "", 0)
      }), void 0 !== i[1] && "" !== i[1] && (0, nC.jsx)("span", {
        style: {
          display: "flex",
          justifyContent: "center",
          whiteSpace: "nowrap",
          marginTop: Xy(e) ? "0.06em" : "0"
        },
        children: S(i[1], 1)
      })]
    });
  }
  if (b.creator) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = !m && !In && !On.current,
      i = String(e).split("\n"),
      a = b.creatorColor || "#2baeff",
      s = b.creatorLine1Color || vA,
      u = AA(a),
      d = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      h = e => d[e] || b.fontFamily || "Montserrat",
      f = (b.textCase || "uppercase").toLowerCase(),
      D = e => {
        const t = String(e);
        return "uppercase" === f ? t.toUpperCase() : "lowercase" === f ? t.toLowerCase() : t;
      },
      g = c && "default" !== c.id && c.cssClass ? c : null,
      x = g ? g.cssClass : "",
      C = !(!g || "char" !== g.type),
      A = g && g.delayBase || .04,
      k = (e, t) => {
        const n = Hr[e];
        if (n && void 0 !== n.transition) {
          if ("none" === n.transition || "default" === n.transition || !n.transition) return {
            cls: "",
            anim: !1
          };
          const e = ty(n.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        const o = Hr[t];
        if (o && void 0 !== o.transition) {
          if ("none" === o.transition || "default" === o.transition || !o.transition) return {
            cls: "",
            anim: !1
          };
          const e = ty(o.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        return {
          cls: x,
          anim: !!x,
          char: C,
          step: A
        };
      },
      B = String(i[1] || "").split(/\s+/).filter(Boolean),
      S = String(i[0] || "").split(/\s+/).filter(Boolean).length,
      j = B.some((e, n) => {
        const o = "".concat(t, ":").concat(S + n),
          r = Hr[o] || null,
          i = "".concat(t, ":line1");
        return k(o, i).anim || !(!r || !(r.color || r.dx || r.dy || "number" === typeof r.scale && 1 !== r.scale));
      }),
      M = function (e, c) {
        let d = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const p = String(e).split(/\s+/).filter(Boolean),
          f = o && o[c] || [],
          m = 1 === c,
          g = !!d,
          x = h(c);
        return p.map((e, o) => {
          var h, C, b;
          let A = o;
          for (let t = 0; t < c; t += 1) A += String(i[t]).split(/\s+/).filter(Boolean).length;
          const B = "".concat(t, ":").concat(A),
            S = "".concat(t, ":line").concat(c),
            M = Hr[B] || null,
            T = f[o],
            I = T ? Math.max(0, T.start - n) : 0,
            _ = r && ti === B,
            z = w(e, B, M, null !== (h = T && T.start) && void 0 !== h ? h : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (C = T && T.end) && void 0 !== C ? C : null !== (b = null === l || void 0 === l ? void 0 : l.end) && void 0 !== b ? b : (null === l || void 0 === l ? void 0 : l.start) || 0, M && M.transition),
            L = k(B, S),
            P = L.cls,
            N = L.anim,
            W = L.char,
            R = L.step,
            O = M && "number" === typeof M.scale ? M.scale : 1,
            U = M && "number" === typeof M.dx ? M.dx : 0,
            H = M && "number" === typeof M.dy ? M.dy : 0,
            G = Kn.width || 360,
            V = Kn.height || 640,
            q = M && M.fontFamily || void 0,
            Z = !!m && j;
          if (g && z) {
            const e = m && !Z;
            return (0, nC.jsxs)("span", {
              "aria-hidden": "true",
              style: F({
                visibility: "hidden",
                pointerEvents: "none",
                display: e ? "inline" : "inline-block"
              }, e ? null : {
                marginInlineEnd: o < p.length - 1 ? "0.24em" : 0
              }),
              children: [z, e && o < p.length - 1 ? " " : ""]
            }, B);
          }
          const Y = M && M.color || a,
            Q = {
              filter: "drop-shadow(0 0 3px ".concat(Y, "88)")
            },
            K = m && g ? {
              color: d,
              WebkitTextFillColor: d,
              fontSize: "1.28em",
              letterSpacing: "-0.03em"
            } : m ? F(F({}, Z ? F(F({
              backgroundImage: u,
              WebkitBackgroundClip: "text",
              backgroundClip: "text"
            }, Q), $y(e)) : null), {}, {
              WebkitTextFillColor: "transparent",
              color: "transparent",
              fontSize: "1.28em",
              letterSpacing: "-0.03em"
            }) : {
              color: s,
              WebkitTextFillColor: s,
              letterSpacing: "0.04em",
              filter: "drop-shadow(0 0 6px ".concat(s, "66)")
            };
          if (m && !Z) return g ? (0, nC.jsxs)("span", {
            "aria-hidden": "true",
            "data-bp-main": "1",
            "data-bp-unit": "1",
            style: {
              display: "inline",
              fontSize: "1.28em",
              letterSpacing: "-0.03em",
              fontFamily: cg(q || x, e, x),
              color: d,
              WebkitTextFillColor: d,
              pointerEvents: "none"
            },
            children: [D(e, c), o < p.length - 1 ? " " : ""]
          }, B) : (0, nC.jsxs)("span", {
            "data-solo-key": B,
            "data-bp-main": m ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: r ? e => bd(e, B) : void 0,
            onTouchStart: r ? e => Cd(e, B) : void 0,
            style: F(F({}, M && M.textCase ? {
              textTransform: "none" === M.textCase ? "none" : M.textCase
            } : null), {}, {
              display: "inline",
              fontSize: "1.28em",
              letterSpacing: "-0.03em",
              fontFamily: cg(q || x, e, x),
              cursor: r ? "move" : "default",
              touchAction: "none",
              textDecoration: _ ? "underline dashed rgba(124,58,237,0.95)" : "none",
              textUnderlineOffset: "4px",
              pointerEvents: r ? "auto" : "none"
            }),
            children: [z, !z && (0, nC.jsxs)(nC.Fragment, {
              children: [D(e, c), o < p.length - 1 ? " " : ""]
            })]
          }, B);
          const X = (0, nC.jsx)("span", {
            className: N && !W ? "word-span" : void 0,
            style: F(F(F({
              display: "inline-block",
              fontFamily: cg(q || x, e, x),
              animationDelay: "".concat(I, "s")
            }, K), G$(M)), y(I)),
            children: W ? v(D(e, c), I, R, n + I, E(F(F({}, K), G$(M)))) : D(e, c)
          });
          return (0, nC.jsxs)("span", {
            "aria-hidden": g ? "true" : void 0,
            "data-solo-key": g ? void 0 : B,
            "data-bp-main": m ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: r && !g ? e => bd(e, B) : void 0,
            onTouchStart: r && !g ? e => Cd(e, B) : void 0,
            style: F(F({}, M && M.textCase ? {
              textTransform: "none" === M.textCase ? "none" : M.textCase
            } : null), {}, {
              display: "inline-block",
              position: "relative",
              marginInlineEnd: o < p.length - 1 ? "0.24em" : 0,
              transform: "translate(".concat(U / 100 * G, "px, ").concat(H / 100 * V, "px) scale(").concat(O, ") rotate(").concat(M && "number" === typeof M.rotation ? M.rotation : 0, "deg)"),
              transformOrigin: "center center",
              cursor: r ? "move" : "default",
              touchAction: "none",
              outline: _ && !g ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              pointerEvents: r && !g ? "auto" : "none"
            }),
            children: [z, !z && (0, nC.jsx)(nC.Fragment, {
              children: N ? (0, nC.jsx)("span", {
                className: P,
                style: {
                  display: "inline-flex"
                },
                children: X
              }) : X
            }), _ && !g && (0, nC.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => vd(e, B),
              onTouchStart: e => vd(e, B),
              style: {
                position: "absolute",
                right: "-9px",
                bottom: "-9px",
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "#FFFFFF",
                border: "1px solid rgba(17,24,39,0.22)",
                boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
                cursor: "se-resize",
                zIndex: 30,
                touchAction: "none"
              },
              title: "Resize word"
            })]
          }, B);
        });
      };
    return (0, nC.jsxs)("span", {
      className: "creator-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1.02,
        fontFamily: cg(b.fontFamily || "Montserrat", e),
        fontWeight: 900,
        textTransform: "uppercase" === f ? "uppercase" : "none",
        maxWidth: "92%",
        marginLeft: "auto",
        marginRight: "auto"
      },
      children: ["" !== String(i[0] || "").trim() && (0, nC.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          fontSize: "1.12em",
          padding: "0 0.08em"
        },
        children: M(i[0] || "", 0)
      }), void 0 !== i[1] && "" !== i[1] && (() => {
        const e = F(F({
            display: "block",
            whiteSpace: "nowrap"
          }, j ? null : {
            backgroundImage: u,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            filter: "drop-shadow(0 0 3px ".concat(a, "88)")
          }), {}, {
            WebkitTextFillColor: "transparent",
            color: "transparent",
            transform: "skewX(-7deg)",
            padding: "0 0.22em"
          }, j ? null : $y(i[1])),
          t = e => "".concat((1.28 * e / 176).toFixed(4), "em"),
          n = F({}, e);
        return delete n.backgroundImage, delete n.WebkitBackgroundClip, delete n.backgroundClip, delete n.textShadow, delete n.filter, (0, nC.jsxs)("span", {
          style: {
            display: "block",
            position: "relative",
            marginTop: "-0.06em"
          },
          children: [uM(a).map((e, o) => {
            let r = p(e, 3),
              a = r[0],
              s = r[1],
              l = r[2];
            return (0, nC.jsx)("span", {
              "aria-hidden": "true",
              style: F(F({}, n), {}, {
                position: "absolute",
                left: t(a),
                top: t(s),
                color: l,
                WebkitTextFillColor: l,
                pointerEvents: "none"
              }),
              children: M(i[1], 1, l)
            }, "crbv".concat(o));
          }), (0, nC.jsx)("span", {
            style: F(F({}, e), {}, {
              position: "relative"
            }),
            children: M(i[1], 1)
          })]
        });
      })()]
    });
  }
  if (b.cook) {
    var me;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || (null === (me = f.current) || void 0 === me ? void 0 : me.blockId) || "none",
      n = !m && !In && !On.current,
      o = Kn.width || 360,
      r = Kn.height || 640,
      i = (b.fontSize || 120) * (o / 360),
      a = (null === l || void 0 === l ? void 0 : l.start) || 0,
      u = ((null === l || void 0 === l ? void 0 : l.lineWords) && l.lineWords[0] || (null === l || void 0 === l ? void 0 : l.words) || []).map(e => {
        var t;
        return e ? Math.max(0, (null !== (t = e.start) && void 0 !== t ? t : 0) - a) : 0;
      }),
      d = c && c.id && "default" !== c.id && ZB[c.id] || qB,
      p = e => {
        const n = Hr["".concat(t, ":").concat(e)];
        return n && void 0 !== n.transition ? "none" !== n.transition && "default" !== n.transition && n.transition ? ZB[n.transition] || qB : "cook-in-fade" : d;
      },
      h = On.current && !(null !== s && void 0 !== s && s.isOverlay),
      D = h ? Math.max(0, Ln - a) : 0,
      F = h ? e => ({
        "--cap-delay": "".concat(e - D, "s")
      }) : null;
    return (0, nC.jsx)(QB, {
      text: e,
      layout: b.cookLayout || "word",
      frameW: o,
      frameH: r,
      fontFamily: b.fontFamily || "Archivo Black",
      fontSize: i,
      textCase: b.textCase || "uppercase",
      blockId: t,
      wordOverrides: Hr,
      editable: n,
      selectedKey: ti,
      onWordDown: bd,
      onWordTouchDown: Cd,
      onWordResize: vd,
      maskId: "cook-mask-".concat(t),
      wordDelays: u,
      wordAnimClass: p,
      capSeekFor: F
    });
  }
  if (b.podcast) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = l && "number" === typeof l.podcastShape ? l.podcastShape : -1,
      i = r >= 0 && k$[r] || B$,
      a = b.color || "#FFFFFF",
      s = b.podcastGhostColor || "rgba(255,255,255,0.32)",
      u = e => {
        const t = b.textCase;
        return "lowercase" === t ? String(e).toLowerCase() : "none" === t ? String(e) : String(e).toUpperCase();
      },
      d = !m && !In && !On.current,
      p = Kn.width || 360,
      h = Kn.height || 640,
      f = o && o.length ? o : String(e).split("\n").map(e => e.split(/\s+/).filter(Boolean).map(e => ({
        word: e
      }))),
      D = Ln,
      g = c && "default" !== c.id && c.cssClass && "char" !== c.type ? c.cssClass : "";
    let x = 0;
    const C = f.map((e, o) => {
      const r = void 0 !== i[o] ? i[o] : 1,
        c = e.map(e => {
          var o;
          const i = x;
          x += 1;
          const c = "".concat(t, ":").concat(i),
            f = Hr[c] || null,
            m = d && ti === c,
            C = w(e && (e.word || e.text) || "", c, f, (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (o = null === l || void 0 === l ? void 0 : l.end) && void 0 !== o ? o : (null === l || void 0 === l ? void 0 : l.start) || 0, f && f.transition),
            v = e && "number" === typeof e.start ? e.start : null,
            E = null === v || D >= v ? a : s,
            A = f && f.color || E,
            k = f && "number" === typeof f.scale ? f.scale : 1,
            B = f && "number" === typeof f.rotation ? f.rotation : 0,
            S = f && "number" === typeof f.dx ? f.dx : 0,
            j = f && "number" === typeof f.dy ? f.dy : 0,
            M = f && f.fontFamily || void 0,
            T = f && "number" === typeof f.sizeMul ? f.sizeMul : 1;
          let I = g;
          if (f && void 0 !== f.transition) if ("none" !== f.transition && "default" !== f.transition && f.transition) {
            const e = ty(f.transition);
            I = e && e.cssClass && "char" !== e.type ? e.cssClass : "";
          } else I = "";
          const _ = null !== v ? Math.max(0, v - n) : 0,
            z = (0, nC.jsx)("span", {
              className: I ? "word-span" : void 0,
              style: F({
                display: "inline-block",
                color: A,
                WebkitTextFillColor: A,
                fontFamily: cg(M, e.word, b.fontFamily),
                fontSize: "".concat(r * T, "em"),
                lineHeight: 1,
                transition: On.current ? "none" : "color 0.12s linear"
              }, I ? F({
                animationDelay: "".concat(_, "s")
              }, y(_)) : null),
              children: u(e.word)
            }),
            L = I ? (0, nC.jsx)("span", {
              className: I,
              style: {
                display: "inline-flex"
              },
              children: z
            }) : z;
          return (0, nC.jsxs)("span", {
            "data-solo-key": c,
            onMouseDown: d ? e => bd(e, c) : void 0,
            onTouchStart: d ? e => Cd(e, c) : void 0,
            style: F(F({}, f && f.textCase ? {
              textTransform: "none" === f.textCase ? "none" : f.textCase
            } : null), {}, {
              display: "flex",
              lineHeight: 1,
              position: "relative",
              marginRight: "0.26em",
              transform: "translate(".concat(S / 100 * p, "px, ").concat(j / 100 * h, "px) scale(").concat(k, ") rotate(").concat(B, "deg)"),
              transformOrigin: "center center",
              cursor: d ? "move" : "default",
              touchAction: "none",
              outline: m ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              zIndex: f ? 2 : 1,
              pointerEvents: d ? "auto" : "none"
            }),
            children: [C, !C && (0, nC.jsx)(nC.Fragment, {
              children: L
            }), m && (0, nC.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => vd(e, c),
              onTouchStart: e => vd(e, c),
              style: {
                position: "absolute",
                right: "-9px",
                bottom: "-9px",
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "#FFFFFF",
                border: "1px solid rgba(17,24,39,0.22)",
                boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
                cursor: "se-resize",
                zIndex: 30,
                touchAction: "none"
              },
              title: "Resize word"
            })]
          }, c);
        });
      return (0, nC.jsx)("span", {
        style: {
          display: "flex",
          flexWrap: "nowrap",
          whiteSpace: "nowrap",
          justifyContent: "flex-start",
          alignItems: "flex-end",
          lineHeight: 1
        },
        children: c
      }, "pl_".concat(o));
    });
    return (0, nC.jsx)("span", {
      className: "podcast-block",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "flex-start",
        textAlign: "left",
        lineHeight: 1,
        rowGap: "0.02em",
        maxWidth: "92%"
      },
      children: C
    }, t);
  }
  if (b.typographyDynamic) {
    const t = b.accentColor || "#ff3344",
      n = b.color || "#000000",
      o = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      r = (null === l || void 0 === l ? void 0 : l.start) || 0,
      i = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      a = !m && !In && !On.current,
      s = Kn.width || 360,
      u = Kn.height || 640,
      d = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      h = (i ? i.flat() : []) || [],
      f = WJ(o, r, d.length),
      D = PM[f] || {
        big: 1,
        base: 1,
        small: 1
      },
      g = NM[f] || "typo-pop-up",
      x = LJ(o, Hr, d.length) || l0(b, d.length),
      C = ((e, t) => t && e && Array.isArray(e.lines) ? F(F({}, e), {}, {
        lines: e.lines.map(e => e.map(e => {
          const n = t.has(e.idx);
          return F(F({}, e), {}, {
            accent: n,
            size: n ? "big" : "big" === e.size ? "base" : e.size
          });
        }))
      }) : e)(LM(f, d), x),
      v = 5 === f && !x && Math.round(10 * r) % 2 === 1,
      E = c && "default" !== c.id && c.cssClass && "char" !== c.type ? c.cssClass : "",
      A = e => {
        var i;
        const c = "".concat(o, ":").concat(e.idx),
          d = Hr[c] || null,
          p = h[e.idx],
          m = p ? Math.max(0, p.start - r) : .12 * e.idx,
          x = a && ti === c,
          C = w(e.word, c, d, (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (i = null === l || void 0 === l ? void 0 : l.end) && void 0 !== i ? i : (null === l || void 0 === l ? void 0 : l.start) || 0, d && d.transition);
        let A = E;
        if (d && void 0 !== d.transition) if ("none" !== d.transition && "default" !== d.transition && d.transition) {
          const e = ty(d.transition);
          A = e && e.cssClass && "char" !== e.type ? e.cssClass : "";
        } else A = "";
        const k = !!A,
          B = v ? !e.accent : e.accent,
          S = d && d.color || (B ? t : n),
          j = (D[e.size] || 1) * (B && PJ[f] || 1),
          M = d && "number" === typeof d.scale ? d.scale : 1,
          T = d && "number" === typeof d.rotation ? d.rotation : 0,
          I = d && "number" === typeof d.dx ? d.dx : 0,
          _ = d && "number" === typeof d.dy ? d.dy : 0,
          z = d && d.fontFamily || void 0,
          L = (0, nC.jsx)("span", {
            className: k ? "word-span" : g,
            style: F({
              display: "inline-block",
              color: S,
              WebkitTextFillColor: S,
              fontFamily: cg(z, e.word, b.fontFamily),
              fontSize: "".concat(j, "em"),
              lineHeight: 1,
              textShadow: "0 2px 6px rgba(0,0,0,0.12)",
              animationDelay: "".concat(m, "s")
            }, y(m)),
            children: e.word
          }),
          P = k ? (0, nC.jsx)("span", {
            className: A,
            style: {
              display: "inline-flex"
            },
            children: L
          }) : L;
        return (0, nC.jsxs)("span", {
          "data-solo-key": c,
          onMouseDown: a ? e => bd(e, c) : void 0,
          onTouchStart: a ? e => Cd(e, c) : void 0,
          style: F(F({}, d && d.textCase ? {
            textTransform: "none" === d.textCase ? "none" : d.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            transform: "translate(".concat(I / 100 * s, "px, ").concat(_ / 100 * u, "px) scale(").concat(M, ") rotate(").concat(T, "deg)"),
            transformOrigin: "center center",
            cursor: a ? "move" : "default",
            touchAction: "none",
            outline: x ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: d ? 2 : 1,
            pointerEvents: a ? "auto" : "none"
          }),
          children: [C, !C && (0, nC.jsx)(nC.Fragment, {
            children: P
          }), x && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, c),
            onTouchStart: e => vd(e, c),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, c);
      },
      k = e => "start" === e ? "flex-start" : "end" === e ? "flex-end" : "center";
    if ("grid8" === C.layout) {
      const e = p(C.lines, 3),
        t = e[0],
        n = e[1],
        r = e[2],
        i = t.map(e => A(e)),
        a = n.map(e => A(e)),
        s = r.map(e => A(e));
      return (0, nC.jsxs)("span", {
        className: "typo-block",
        style: {
          display: "grid",
          gridTemplateColumns: "max-content max-content",
          columnGap: "0.3em",
          rowGap: "0.15em",
          justifyContent: "center",
          alignItems: "center",
          lineHeight: 1.1,
          maxWidth: "86%",
          margin: "0 auto"
        },
        children: [t.length > 0 && (0, nC.jsx)("span", {
          style: {
            display: "flex",
            gap: "0.3em",
            whiteSpace: "nowrap",
            justifyContent: "flex-end",
            gridColumn: "1 / 2",
            gridRow: "1 / 2"
          },
          children: i
        }), (0, nC.jsx)("span", {
          style: {
            display: "flex",
            whiteSpace: "nowrap",
            gridRow: "1 / 2",
            gridColumn: t.length ? "2 / 3" : "1 / 3",
            justifyContent: t.length ? "flex-start" : "center"
          },
          children: a
        }), r.length > 0 && (0, nC.jsx)("span", {
          style: {
            display: "flex",
            gap: "0.3em",
            whiteSpace: "nowrap",
            gridRow: "2 / 3",
            gridColumn: t.length ? "2 / 3" : "1 / 3",
            justifyContent: t.length ? "flex-start" : "center"
          },
          children: s
        })]
      }, o);
    }
    const B = 6 === f || 7 === f,
      S = C.lines.map((e, t) => {
        const n = e.map(e => A(e));
        return (0, nC.jsx)("span", {
          style: F(F({
            display: "flex",
            flexWrap: "nowrap",
            whiteSpace: "nowrap",
            justifyContent: k(C.align[t] || "center"),
            alignItems: B ? "center" : "baseline",
            gap: B ? "0.18em" : "0.28em",
            alignSelf: "start" === C.align[t] ? "flex-start" : "end" === C.align[t] ? "flex-end" : "center"
          }, 7 === f && 0 === t ? {
            marginBottom: "-0.12em"
          } : null), 7 === f && 2 === t ? {
            marginTop: "0.04em"
          } : null),
          children: n
        }, "tl_".concat(t));
      });
    return (0, nC.jsx)("span", {
      className: "typo-block",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1.05,
        maxWidth: "86%"
      },
      children: S
    }, o);
  }
  if (b.solo) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      r = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      i = b.color || "#FFFFFF",
      a = b.glowColor || "#8A52BC",
      s = !!b.glowEffect,
      u = !m && !In && !On.current,
      d = Kn.width || 360,
      p = Kn.height || 640,
      h = String(e).split("\n"),
      f = c && "default" !== c.id && c.cssClass ? c : null,
      D = f ? f.cssClass : "",
      g = (!f || f.type, f && f.delayBase, (e, o) => {
        const c = String(e).split(/\s+/).filter(Boolean),
          f = r && r[o] || [],
          m = [];
        return c.forEach((e, n) => {
          var r;
          let i = n;
          for (let t = 0; t < o; t += 1) i += String(h[t]).split(/\s+/).filter(Boolean).length;
          const a = "".concat(t, ":").concat(i),
            s = null === (r = Hr[a]) || void 0 === r ? void 0 : r.groupId,
            l = m[m.length - 1];
          s && l && l.gid === s ? (l.words.push(e), l.keys.push(a), l.timings.push(f[n] || null)) : m.push({
            gid: s,
            words: [e],
            keys: [a],
            timings: [f[n] || null],
            first: n
          });
        }), m.map((e, o) => {
          var r;
          const c = e.keys[0],
            h = e.keys.length > 1,
            f = e.words.join(" "),
            g = Hr[c] || null,
            x = e.timings[0],
            C = e.timings[e.timings.length - 1],
            v = x ? Math.max(0, x.start - n) : 0,
            E = u && e.keys.some(e => ti === e || ri.includes(e)),
            w = u && e.keys.includes(ti),
            A = g && g.color || i,
            k = g && void 0 !== g.glow ? !!g.glow : s,
            B = g && g.glowColor || a,
            S = g && "number" === typeof g.scale ? g.scale : 1,
            j = g && "number" === typeof g.rotation ? g.rotation : 0,
            M = g && "number" === typeof g.dx ? g.dx : 0,
            T = g && "number" === typeof g.dy ? g.dy : 0,
            I = g && g.fontFamily || void 0,
            _ = k ? "0 0 6px ".concat(B, ", 0 0 14px ").concat(B, ", 0 0 24px ").concat(B) : "0 2px 6px rgba(0,0,0,0.55)";
          let z = D,
            L = !!D,
            P = null;
          if (g && void 0 !== g.transition) if ("none" !== g.transition && "default" !== g.transition && g.transition) {
            const e = ty(g.transition);
            if (e && e.cssClass && "char" === e.type) P = e, z = e.cssClass, L = !0;else {
              const t = e && e.cssClass;
              z = t ? e.cssClass : "", L = !!t;
            }
          } else z = "", L = !1;
          const N = {
              color: A,
              WebkitTextFillColor: A,
              fontFamily: cg(I, f, b.fontFamily),
              textShadow: _
            },
            W = P ? (0, nC.jsx)("span", {
              style: {
                display: "inline-block"
              },
              children: ay(f).map((e, t) => {
                const n = v + t * (P.delayBase || .04);
                return (0, nC.jsx)("span", {
                  className: "char-span",
                  style: F(F({}, N), {}, {
                    animationDelay: "".concat(n, "s")
                  }, y(n)),
                  children: e
                }, t);
              })
            }) : (0, nC.jsx)("span", {
              className: L ? "word-span" : "solo-word",
              style: F(F({
                display: "inline-block",
                whiteSpace: "pre"
              }, N), {}, {
                animationDelay: "".concat(v, "s")
              }, y(v)),
              children: f
            }),
            R = g && g.themeId && g.themeId !== b.id ? ow(g.themeId) : null,
            O = R && !KJ(R) ? a0(s0(F(F({}, R), g.themeOverrides || {}), null !== (r = null === g || void 0 === g ? void 0 : g.mainWordRange) && void 0 !== r ? r : null === g || void 0 === g ? void 0 : g.mainWordIdx), null === g || void 0 === g ? void 0 : g.textCase) : null;
          let U = L ? (0, nC.jsx)("span", {
            className: z,
            style: {
              display: "inline-flex"
            },
            children: W
          }) : W;
          if (O) {
            var H, G, V, q, Z, Y;
            const o = null !== (H = x && x.start) && void 0 !== H ? H : n,
              r = null !== (G = C && C.end) && void 0 !== G ? G : null !== (V = null === l || void 0 === l ? void 0 : l.end) && void 0 !== V ? V : n,
              i = e.words.map((t, n) => {
                var i, a;
                return {
                  word: t,
                  start: null !== (i = e.timings[n] && e.timings[n].start) && void 0 !== i ? i : o,
                  end: null !== (a = e.timings[n] && e.timings[n].end) && void 0 !== a ? a : r
                };
              }),
              a = Number(null === l || void 0 === l ? void 0 : l.start),
              s = Number(null === l || void 0 === l ? void 0 : l.end),
              u = p0(O) ? Number(null === (q = i[0]) || void 0 === q ? void 0 : q.start) : NaN,
              c = !(Number.isFinite(u) && Number.isFinite(a) && u > a + .001) || Ln + .001 >= u,
              d = {
                block: {
                  blockId: "".concat(t, "_pw").concat(e.keys[0]),
                  start: Number.isFinite(a) ? a : o,
                  end: Number.isFinite(s) ? s : r,
                  lineWords: f0(O, i, null !== (Z = null === g || void 0 === g ? void 0 : g.mainWordRange) && void 0 !== Z ? Z : null === g || void 0 === g ? void 0 : g.mainWordIdx),
                  captionPos: {
                    x: 50,
                    y: 50
                  },
                  captionScale: 1
                },
                settings: O,
                transition: ty(L && null !== g && void 0 !== g && g.transition ? g.transition : "pop-in"),
                wordByWord: !0,
                captionScale: 1,
                focused: !1,
                transitionAssignments: {},
                isOverlay: !1
              };
            U = (0, nC.jsx)("span", {
              className: "pw-crisp",
              style: {
                fontFamily: cg(O.fontFamily, f, b.fontFamily),
                color: O.color || void 0,
                WebkitTextFillColor: "currentcolor",
                textShadow: "none",
                WebkitTextStroke: "0"
              },
              children: (0, nC.jsx)("span", {
                style: c ? void 0 : {
                  visibility: "hidden"
                },
                children: Rc.current ? Rc.current(h0(O, i, null !== (Y = null === g || void 0 === g ? void 0 : g.mainWordRange) && void 0 !== Y ? Y : null === g || void 0 === g ? void 0 : g.mainWordIdx), d) : f
              }, c ? "pw-in" : "pw-pre")
            });
          }
          return (0, nC.jsxs)("span", {
            "data-solo-key": c,
            "data-solo-group": h ? e.gid : void 0,
            onMouseDown: u ? t => bd(t, c, e.keys) : void 0,
            onTouchStart: u ? t => Cd(t, c, e.keys) : void 0,
            style: F(F({}, g && g.textCase ? {
              textTransform: "none" === g.textCase ? "none" : g.textCase
            } : null), {}, {
              display: "inline-block",
              position: "relative",
              marginRight: o < m.length - 1 ? "0.28em" : 0,
              transform: "translate(".concat(M / 100 * d, "px, ").concat(T / 100 * p, "px) scale(").concat(S, ") rotate(").concat(j, "deg)"),
              transformOrigin: "center center",
              cursor: u ? "move" : "default",
              touchAction: "none",
              outline: E ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              zIndex: g ? 2 : 1,
              pointerEvents: u ? "auto" : "none"
            }),
            children: [U, w && (0, nC.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => vd(e, c),
              onTouchStart: e => vd(e, c),
              style: {
                position: "absolute",
                right: "-9px",
                bottom: "-9px",
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "#FFFFFF",
                border: "1px solid rgba(17,24,39,0.22)",
                boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
                cursor: "se-resize",
                zIndex: 30,
                touchAction: "none"
              },
              title: h ? "Resize group" : "Resize word"
            })]
          }, c);
        });
      });
    return (0, nC.jsx)("span", {
      className: "solo-block",
      style: {
        display: "inline-block",
        lineHeight: 1.2,
        textAlign: "center"
      },
      children: h.map((e, t) => (0, nC.jsx)(o.Fragment, {
        children: (0, nC.jsx)("span", {
          style: {
            display: "block"
          },
          children: g(e, t)
        })
      }, "so_".concat(t)))
    }, t);
  }
  if (b.focus) {
    const t = b.focusColors || {
        bg: "#FFE600",
        text: "#000000",
        base: "#FFFFFF"
      },
      n = t.base || b.color || "#FFFFFF",
      r = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      i = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      a = (() => {
        if (!i) return null;
        let e = null;
        return i.forEach((t, n) => (t || []).forEach((t, o) => {
          t && "number" === typeof t.start && Ln >= t.start && (e = {
            li: n,
            i: o
          });
        })), e;
      })(),
      s = (e, o) => {
        const r = String(e).split(/\s+/).filter(Boolean),
          s = i && i[o] || null,
          l = [];
        if (s && s.length) {
          let e = 0,
            t = nX(s[0]);
          for (let n = 0; n < r.length; n += 1) {
            for (; t <= 0 && e < s.length - 1;) e += 1, t = nX(s[e]);
            l.push(e), t -= 1;
          }
        }
        return r.map((e, i) => {
          const s = !!a && a.li === o && (l.length ? l[i] === a.i : i === a.i);
          return (0, nC.jsx)("span", {
            style: {
              display: "inline-block",
              padding: "0.05em 0.25em",
              borderRadius: "0.18em",
              background: s ? t.bg : "transparent",
              color: s ? t.text : n,
              textShadow: s ? "none" : "1px 1px 2px rgba(0,0,0,0.6)",
              transition: "background-color 0.08s ease, color 0.08s ease",
              marginInlineEnd: i < r.length - 1 ? "0.15em" : 0
            },
            children: e
          }, "".concat(o, "_").concat(i));
        });
      },
      u = String(e).split("\n");
    return (0, nC.jsx)("span", {
      style: {
        display: "inline-block",
        lineHeight: 1.4
      },
      children: u.map((e, t) => (0, nC.jsxs)(o.Fragment, {
        children: [s(e, t), t < u.length - 1 && (0, nC.jsx)("br", {})]
      }, "fc_".concat(t)))
    }, r);
  }
  if (b.perfect) {
    var Fe;
    const t = b.perfectColors || {
        hero: "#FFFFFF",
        context: "#FFFFFF",
        scale: 1
      },
      n = t.hero || "#FFFFFF",
      o = t.context || "#FFFFFF",
      r = void 0 !== (null === l || void 0 === l ? void 0 : l.captionScale) ? l.captionScale : h,
      i = X$(Kn.width, Kn.height),
      a = .6 * (b.fontSize || 40) * r * i,
      s = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      u = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean);
    if (0 === u.length) return null;
    const c = new Set(["b", "d", "f", "h", "k", "l", "t", "i"]),
      p = new Set(["g", "j", "p", "q", "y"]),
      f = e => [...e.toLowerCase()].some(e => c.has(e)),
      D = e => [...e.toLowerCase()].some(e => p.has(e));
    let y = 0;
    for (let e = 1; e < u.length; e += 1) u[e].length > u[y].length && (y = e);
    const C = u[y],
      v = C.length,
      E = v - u.reduce((e, t, n) => n === y ? e : Math.max(e, t.length), 0) <= 1 && u.every(e => e.length >= 5);
    let A;
    if (E) {
      const e = Math.ceil(u.length / 2);
      A = [u.slice(0, e), u.slice(e)];
    } else A = [u.slice(0, y), [C], u.slice(y + 1)].filter(e => e.length > 0);
    const k = E ? -1 : A.findIndex(e => 1 === e.length && e[0] === C),
      B = E ? 1.05 : v <= 3 ? 2 : v <= 5 ? 1.75 : v <= 7 ? 1.45 : 1.25,
      S = Math.round(a * B),
      j = Math.round(a * (E ? 1 : .75)),
      M = e => !E && e === C,
      T = e => {
        if (!g) return null;
        const t = eJ(Math.max(0, Math.min(1, (x - e) / .28)));
        return {
          animation: "none",
          opacity: Math.max(0, Math.min(1, t)),
          transform: "translateY(".concat((18 * (1 - t)).toFixed(2), "px) scale(").concat((.92 + .08 * t).toFixed(4), ")")
        };
      },
      I = Array.isArray(b.lineFonts) ? b.lineFonts : [],
      _ = I[0] || b.fontFamily || "Montserrat",
      z = I[1] || _,
      L = !m && !In && !On.current,
      P = Kn.width || 360,
      N = Kn.height || 640,
      W = (null === l || void 0 === l ? void 0 : l.start) || 0,
      R = null !== (Fe = null === l || void 0 === l ? void 0 : l.end) && void 0 !== Fe ? Fe : W,
      O = (Array.isArray(null === l || void 0 === l ? void 0 : l.lineWords) ? l.lineWords : []).flat(),
      U = !(!d || !O.length),
      H = (e, t) => {
        const n = U ? O[e] : null;
        return n && Number.isFinite(Number(n.start)) ? Math.max(0, Number(n.start) - W) : t;
      },
      G = (e, t, r, i) => {
        const a = "".concat(s, ":").concat(i),
          l = Hr[a] || null,
          u = L && ti === a,
          c = l && "number" === typeof l.sizeMul ? l.sizeMul : 1,
          d = l && "number" === typeof l.scale ? l.scale : 1,
          p = l && "number" === typeof l.rotation ? l.rotation : 0,
          h = l && "number" === typeof l.dx ? l.dx : 0,
          f = l && "number" === typeof l.dy ? l.dy : 0,
          D = l && l.color || (M(e) ? n : o),
          m = l && l.fontFamily || null;
        let g = null;
        l && l.transition && "none" !== l.transition && "default" !== l.transition && (g = ty(l.transition));
        const x = g && g.cssClass && "char" !== g.type ? g.cssClass : "",
          y = O[i] || null,
          C = w(e, a, l, y && Number.isFinite(Number(y.start)) ? Number(y.start) : W, y && Number.isFinite(Number(y.end)) ? Number(y.end) : R, l && l.transition),
          b = (0, nC.jsx)("span", {
            className: x ? "word-span" : "perfect-word",
            style: F({
              fontSize: "".concat((M(e) ? S : j) * c, "px"),
              fontWeight: M(e) ? 900 : 700,
              color: D,
              WebkitTextFillColor: D,
              letterSpacing: M(e) ? "-0.05em" : "-0.02em",
              lineHeight: M(e) ? .92 : .98,
              textShadow: "2px 4px 12px rgba(0,0,0,0.55)",
              animationDelay: "".concat(t, "s"),
              whiteSpace: "nowrap",
              fontFamily: cg("'".concat(m || (M(e) ? z : _), "', sans-serif"), e)
            }, T(t)),
            children: e
          });
        return (0, nC.jsxs)("span", {
          "data-solo-key": a,
          onMouseDown: L ? e => Cd(e, a) : void 0,
          onTouchStart: L ? e => Cd(e, a) : void 0,
          style: F(F({}, l && l.textCase ? {
            textTransform: "none" === l.textCase ? "none" : l.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            margin: "0 0.12em",
            transform: "translate(".concat(h / 100 * P, "px, ").concat(f / 100 * N, "px) scale(").concat(d, ") rotate(").concat(p, "deg)"),
            transformOrigin: "center center",
            cursor: L ? "move" : "default",
            touchAction: "none",
            outline: u ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: l ? 2 : 1,
            pointerEvents: L ? "auto" : "none"
          }),
          children: [C, !C && (x ? (0, nC.jsx)("span", {
            className: x,
            style: {
              display: "inline-flex"
            },
            children: b
          }) : b), u && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, a),
            onTouchStart: e => vd(e, a),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, r);
      };
    let V = 0;
    const q = .06;
    let Z = 0;
    const Y = (e, t) => (0, nC.jsx)("div", {
        style: {
          display: "flex",
          flexDirection: "row",
          alignItems: "baseline",
          flexWrap: "nowrap",
          gap: "0.05em",
          width: "100%",
          justifyContent: "center"
        },
        children: e.map((e, n) => {
          const o = G(e, H(Z, V), "pf_".concat(t, "_").concat(n), Z);
          return V += q, Z += 1, o;
        })
      }, t),
      Q = e => {
        if (E) return "-0.05em";
        const t = e - 1 === k,
          n = e === k && f(C) || t && D(C);
        return t ? "".concat(((n ? .12 * B : 0) - (.1 * B + .16)).toFixed(3), "em") : n ? "-0.22em" : "-0.32em";
      },
      K = [];
    return A.forEach((e, t) => {
      t > 0 && K.push((0, nC.jsx)("div", {
        style: {
          width: "100%",
          height: 0,
          marginTop: Q(t)
        }
      }, "pfsp_".concat(t))), K.push(Y(e, "l".concat(t)));
    }), (0, nC.jsx)("span", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        textTransform: W$(b.textCase) ? "none" === b.textCase ? "none" : b.textCase : "lowercase",
        fontFamily: cg(_, e),
        lineHeight: 1
      },
      children: K
    }, s);
  }
  if (b.boxed) {
    const t = b.boxedColors || {
        lineColor: "#c4ff4d",
        boxBg: "rgba(0,0,0,0.65)",
        line1Text: "#f0f0f0",
        line2Top: "#ffffff",
        line2Bottom: "#c4ff4d"
      },
      n = iX(e),
      o = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      r = aX(n, (null === l || void 0 === l ? void 0 : l.blockId) || null, Hr),
      i = sX(n, r),
      a = i.small,
      s = i.large,
      u = Array.isArray(b.lineFonts) ? b.lineFonts : ["Inter", "Playfair Display"],
      c = u[0] || "Inter",
      d = u[1] || "Playfair Display",
      p = (() => {
        const e = String(t.lineColor || "#c4ff4d").replace("#", ""),
          n = 3 === e.length ? e.split("").map(e => e + e).join("") : e.padEnd(6, "0"),
          o = parseInt(n.slice(0, 2), 16) || 0,
          r = parseInt(n.slice(2, 4), 16) || 0,
          i = parseInt(n.slice(4, 6), 16) || 0;
        return "rgba(".concat(o, ", ").concat(r, ", ").concat(i, ", 0.4)");
      })();
    return (0, nC.jsxs)("span", {
      className: "boxed-wrapper",
      style: F({
        position: "relative",
        display: "inline-block",
        padding: "10px 24px",
        boxSizing: "border-box",
        border: "1px solid ".concat(t.lineColor),
        background: t.boxBg,
        backdropFilter: On.current ? "none" : "blur(3px)",
        WebkitBackdropFilter: On.current ? "none" : "blur(3px)",
        boxShadow: "inset 0 0 20px rgba(0,0,0,0.8)",
        overflow: "visible",
        textAlign: "left",
        lineHeight: 1.1
      }, y(0)),
      children: [(0, nC.jsx)("span", {
        "data-fit-ignore": "1",
        style: {
          position: "absolute",
          top: "-1px",
          left: "-2000px",
          right: "-2000px",
          height: "1px",
          background: t.lineColor,
          boxShadow: "0 0 8px ".concat(p),
          opacity: .7,
          zIndex: -1,
          pointerEvents: "none"
        }
      }), (0, nC.jsx)("span", {
        "data-fit-ignore": "1",
        style: {
          position: "absolute",
          bottom: "-1px",
          left: "-2000px",
          right: "-2000px",
          height: "1px",
          background: t.lineColor,
          boxShadow: "0 0 8px ".concat(p),
          opacity: .7,
          zIndex: -1,
          pointerEvents: "none"
        }
      }), (0, nC.jsx)("span", {
        "data-fit-ignore": "1",
        style: {
          position: "absolute",
          left: "-1px",
          top: "-2000px",
          bottom: "-2000px",
          width: "1px",
          background: t.lineColor,
          boxShadow: "0 0 8px ".concat(p),
          opacity: .7,
          zIndex: -1,
          pointerEvents: "none"
        }
      }), (0, nC.jsx)("span", {
        "data-fit-ignore": "1",
        style: {
          position: "absolute",
          right: "-1px",
          top: "-2000px",
          bottom: "-2000px",
          width: "1px",
          background: t.lineColor,
          boxShadow: "0 0 8px ".concat(p),
          opacity: .7,
          zIndex: -1,
          pointerEvents: "none"
        }
      }), (0, nC.jsx)("span", {
        style: {
          position: "absolute",
          top: "-2px",
          left: "-2px",
          width: "4px",
          height: "4px",
          background: t.lineColor,
          borderRadius: "50%"
        }
      }), (0, nC.jsx)("span", {
        style: {
          position: "absolute",
          top: "-2px",
          right: "-2px",
          width: "4px",
          height: "4px",
          background: t.lineColor,
          borderRadius: "50%"
        }
      }), (0, nC.jsx)("span", {
        style: {
          position: "absolute",
          bottom: "-2px",
          left: "-2px",
          width: "4px",
          height: "4px",
          background: t.lineColor,
          borderRadius: "50%"
        }
      }), (0, nC.jsx)("span", {
        style: {
          position: "absolute",
          bottom: "-2px",
          right: "-2px",
          width: "4px",
          height: "4px",
          background: t.lineColor,
          borderRadius: "50%"
        }
      }), (0, nC.jsxs)("span", {
        style: {
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          pointerEvents: "none"
        },
        children: [a.length > 0 && (0, nC.jsx)("span", {
          className: "boxed-line1",
          style: F({
            fontFamily: c,
            fontSize: "0.24em",
            fontWeight: 300,
            color: t.line1Text,
            letterSpacing: "0.5px",
            marginBottom: Xy(e) ? "0.1em" : "-0.25em",
            whiteSpace: "nowrap"
          }, y(.04)),
          children: a.join(" ")
        }, "".concat(o, "_line1")), (0, nC.jsx)("span", {
          className: "boxed-line2",
          style: F(F(F({
            fontFamily: d,
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: "1em",
            lineHeight: Xy(e) ? 1.6 : 1.1,
            backgroundImage: "linear-gradient(180deg, ".concat(t.line2Top, " 20%, ").concat(t.line2Bottom, " 100%)"),
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            filter: "drop-shadow(0 0 10px ".concat(p, ") drop-shadow(0 0 20px ").concat(p, ")"),
            whiteSpace: "nowrap",
            display: "inline-block"
          }, $y(e, .45)), Xy(e) ? {
            paddingLeft: "0.12em",
            paddingRight: "0.22em",
            marginLeft: "-0.12em",
            marginRight: "-0.22em"
          } : null), y(.08)),
          children: s.join(" ")
        }, "".concat(o, "_line2"))]
      }, "".concat(o, "_content"))]
    }, o);
  }
  if (b.master) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none";
    return (0, nC.jsx)(eA, {
      text: e,
      style: {
        color: b.color || "#f3f4f6"
      }
    }, t);
  }
  if (b.scatter) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      r = Number.isFinite(Number(b.scatterLayout)) ? Number(b.scatterLayout) : void 0,
      i = TJ(t, Hr, n.length) || u0(b.miniHighlightPick, n.length),
      a = bJ(t, Hr, n.length),
      s = vJ(t, Hr),
      u = Array.isArray(null === l || void 0 === l ? void 0 : l.words) ? l.words : null,
      d = u && u.length === n.length ? u.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === l || void 0 === l ? void 0 : l.start) || 0))) : null,
      p = {};
    n.forEach((e, n) => {
      var o;
      const r = null === (o = Hr["".concat(t, ":").concat(n)]) || void 0 === o ? void 0 : o.color;
      r && (p[n] = r);
    });
    const h = c && "default" !== c.id && c.cssClass ? c : null,
      f = e => {
        const n = Hr["".concat(t, ":").concat(e)];
        if (n && void 0 !== n.transition) {
          if (!n.transition || "none" === n.transition || "default" === n.transition) return null;
          const e = ty(n.transition);
          return e && e.cssClass ? e : null;
        }
        return h;
      },
      D = e => {
        const t = d ? Number(d[e]) : NaN;
        return Number.isFinite(t) && t >= 0 ? t : e * ((null === h || void 0 === h ? void 0 : h.delayBase) || .06);
      };
    let g = 0;
    const x = (e, t, n) => {
        const r = f(t);
        if (!r) return e;
        const i = D(t);
        if ("char" === r.type) {
          const t = r.delayBase || .04;
          return (0, nC.jsx)("span", {
            className: r.cssClass,
            style: {
              display: "inline-block"
            },
            children: ay(String(n)).map((n, r) => {
              const a = i + g++ * t;
              return (0, nC.jsx)("span", {
                className: "char-span",
                style: F({
                  animationDelay: "".concat(a, "s")
                }, y(a)),
                children: o.cloneElement(e, {}, n)
              }, r);
            })
          });
        }
        return (0, nC.jsx)("span", {
          className: r.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, nC.jsx)("span", {
            className: "word-span",
            style: F({
              display: "inline-block",
              animationDelay: "".concat(i, "s")
            }, y(i)),
            children: e
          })
        });
      },
      C = !m && !In && !On.current,
      v = Kn.width || 360,
      E = Kn.height || 640,
      A = (e, n, o, r, i) => {
        var a;
        const s = "".concat(t, ":").concat(n),
          u = Hr[s] || null,
          c = C && (ti === s || ri.includes(s)),
          d = C && ti === s,
          p = w(o, s, u, (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (a = null === l || void 0 === l ? void 0 : l.end) && void 0 !== a ? a : (null === l || void 0 === l ? void 0 : l.start) || 0, u && u.transition),
          h = u && "number" === typeof u.dx ? u.dx : 0,
          f = u && "number" === typeof u.dy ? u.dy : 0,
          D = u && "number" === typeof u.scale && u.scale > 0 ? u.scale : 1,
          m = u && "number" === typeof u.rotation ? u.rotation : 0,
          g = u && "number" === typeof u.sizeMul && u.sizeMul > 0 ? u.sizeMul : 1;
        return (0, nC.jsxs)("span", {
          "data-solo-key": s,
          "data-bp-main": "huge" === r ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: C ? e => Cd(e, s) : void 0,
          onTouchStart: C ? e => Cd(e, s) : void 0,
          style: F(F(F(F({
            display: "inline-block",
            position: "relative",
            transform: zJ(h, f, D, m, v, E),
            transformOrigin: "center center"
          }, 1 !== g ? {
            fontSize: "".concat(g, "em")
          } : null), u && u.fontFamily ? {
            fontFamily: cg("'".concat(u.fontFamily, "', sans-serif"), o)
          } : null), u && u.textCase ? {
            textTransform: "none" === u.textCase ? "none" : u.textCase
          } : null), {}, {
            cursor: C ? "move" : "default",
            touchAction: "none",
            outline: c ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: C ? "auto" : "none"
          }),
          children: [p || x(e, n, o), d && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, s),
            onTouchStart: e => vd(e, s),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize"
          })]
        }, i);
      };
    return (0, nC.jsx)(Pw, {
      text: e,
      seed: t,
      layoutIndex: r,
      heroRange: i,
      accentSet: a,
      noHero: s,
      animate: e => !f(e),
      fontFamily: b.fontFamily || Sw,
      highlightColor: b.color || Aw,
      secondaryColor: b.scatterSecondaryColor || kw,
      hugeColor: b.scatterHugeColor || Bw,
      wordDelays: d,
      wordColors: p,
      seekStyle: y,
      wrapWord: A
    }, t);
  }
  if (b.spotlight) {
    const t = b.color || RB,
      n = b.spotlightContextColor || OB,
      o = b.spotlightTuckColor || UB,
      r = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      i = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      a = TJ(r, Hr, i.length) || u0(b.miniHighlightPick, i.length) || void 0,
      s = Array.isArray(null === l || void 0 === l ? void 0 : l.words) ? l.words : null,
      u = s && s.length === i.length ? s.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === l || void 0 === l ? void 0 : l.start) || 0))) : null,
      c = !m && !In && !On.current,
      d = Kn.width || 360,
      p = Kn.height || 640,
      h = (e, t, n, o, i) => {
        var a;
        const s = "".concat(r, ":").concat(t),
          u = Hr[s] || null,
          h = c && ti === s,
          f = w(n, s, u, (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (a = null === l || void 0 === l ? void 0 : l.end) && void 0 !== a ? a : (null === l || void 0 === l ? void 0 : l.start) || 0, u && u.transition),
          D = u && "number" === typeof u.dx ? u.dx : 0,
          m = u && "number" === typeof u.dy ? u.dy : 0,
          g = u && "number" === typeof u.scale && u.scale > 0 ? u.scale : 1,
          x = u && "number" === typeof u.rotation ? u.rotation : 0,
          y = u && "number" === typeof u.sizeMul && u.sizeMul > 0 ? u.sizeMul : 1;
        return (0, nC.jsxs)("span", {
          "data-solo-key": s,
          "data-bp-main": o ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: c ? e => Cd(e, s) : void 0,
          onTouchStart: c ? e => Cd(e, s) : void 0,
          style: F(F(F(F(F({
            display: "inline-block",
            position: "relative",
            transform: zJ(D, m, g, x, d, p),
            transformOrigin: "center center"
          }, 1 !== y ? {
            fontSize: "".concat(y, "em")
          } : null), u && u.color ? {
            color: u.color,
            WebkitTextFillColor: u.color
          } : null), u && u.fontFamily ? {
            fontFamily: cg("'".concat(u.fontFamily, "', sans-serif"), n)
          } : null), u && u.textCase ? {
            textTransform: "none" === u.textCase ? "none" : u.textCase
          } : null), {}, {
            cursor: c ? "move" : "default",
            touchAction: "none",
            outline: h ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: c ? "auto" : "none"
          }),
          children: [f || e, h && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, s),
            onTouchStart: e => vd(e, s),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, i);
      };
    return (0, nC.jsx)(VB, {
      text: e,
      heroColor: t,
      contextColor: n,
      tuckColor: o,
      heroPick: a,
      wordDelays: u,
      wrapWord: h
    }, r);
  }
  if (b.sticker) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      o = TJ(t, Hr, n.length) || u0(b.miniHighlightPick, n.length) || void 0,
      r = Array.isArray(null === l || void 0 === l ? void 0 : l.words) ? l.words : null,
      i = r && r.length === n.length ? r.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === l || void 0 === l ? void 0 : l.start) || 0))) : null,
      a = !m && !In && !On.current,
      s = Kn.width || 360,
      u = Kn.height || 640,
      c = n.map((e, n) => {
        var o;
        return (null === (o = Hr["".concat(t, ":").concat(n)]) || void 0 === o ? void 0 : o.color) || null;
      }),
      d = (e, n, o, r, i) => {
        var c;
        const d = "".concat(t, ":").concat(n),
          p = Hr[d] || null,
          h = a && ti === d,
          f = w(o, d, p, (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (c = null === l || void 0 === l ? void 0 : l.end) && void 0 !== c ? c : (null === l || void 0 === l ? void 0 : l.start) || 0, p && p.transition),
          D = p && "number" === typeof p.dx ? p.dx : 0,
          m = p && "number" === typeof p.dy ? p.dy : 0,
          g = p && "number" === typeof p.scale && p.scale > 0 ? p.scale : 1,
          x = p && "number" === typeof p.rotation ? p.rotation : 0,
          y = p && "number" === typeof p.sizeMul && p.sizeMul > 0 ? p.sizeMul : 1;
        return (0, nC.jsxs)("span", {
          "data-solo-key": d,
          "data-bp-main": r ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: a ? e => Cd(e, d) : void 0,
          onTouchStart: a ? e => Cd(e, d) : void 0,
          style: F(F(F({
            display: "inline-block",
            position: "relative",
            transform: zJ(D, m, g, x, s, u),
            transformOrigin: "center center"
          }, 1 !== y ? {
            fontSize: "".concat(y, "em")
          } : null), p && p.fontFamily ? {
            fontFamily: cg("'".concat(p.fontFamily, "', sans-serif"), o)
          } : null), {}, {
            cursor: a ? "move" : "default",
            touchAction: "none",
            outline: h ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: a ? "auto" : "none"
          }),
          children: [f || e, h && (0, nC.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => vd(e, d),
            onTouchStart: e => vd(e, d),
            style: {
              position: "absolute",
              right: "-9px",
              bottom: "-9px",
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              background: "#FFFFFF",
              border: "1px solid rgba(17,24,39,0.22)",
              boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
              cursor: "se-resize",
              zIndex: 30,
              touchAction: "none"
            },
            title: "Resize word"
          })]
        }, i);
      };
    return (0, nC.jsx)(Zw, {
      text: e,
      fontFamily: b.fontFamily || Uw,
      fillColor: b.color || Nw,
      paperColor: b.stickerPaperColor || Ww,
      outlineColor: b.stickerOutlineColor || Rw,
      shadowColor: b.stickerShadowColor || Ow,
      heroPick: o,
      wordDelays: i,
      wordColors: c,
      wrapWord: d
    }, t);
  }
  if (b.ransom) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none";
    return (0, nC.jsx)(fC, {
      text: e,
      animate: !!b.ransomAnimate,
      seed: b.ransomSeed || 0
    }, t);
  }
  if (b.tornPaper) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = b.fontFamily || "Archivo Black",
      o = b.color || tA,
      r = b.tornPaperColor || nA,
      i = b.tornShadowColor || oA,
      a = b.textCase || "none",
      s = e => "uppercase" === a ? e.toUpperCase() : "lowercase" === a ? e.toLowerCase() : "capitalize" === a ? e.replace(/(^|\s+)(\S)/g, (e, t, n) => t + n.toUpperCase()) : e,
      u = (e, t, a, s) => (0, nC.jsx)("span", {
        className: a,
        style: s,
        children: (0, nC.jsx)(sA, {
          text: e,
          fontFamily: n,
          fillColor: o,
          paperColor: r,
          shadowColor: i,
          textCase: "none"
        })
      }, t),
      d = String(e).split("\n");
    if (j && "char" === (null === c || void 0 === c ? void 0 : c.type)) {
      let e = 0;
      const n = c.delayBase || .04,
        o = "0.2em";
      return (0, nC.jsx)("span", {
        className: c.cssClass,
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center"
        },
        children: d.map((t, r) => (0, nC.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: ay(s(t)).map((t, i) => {
            const a = e++ * n;
            return " " === t ? (0, nC.jsx)("span", {
              className: "char-span",
              style: F({
                display: "inline-block",
                width: "0.25em",
                animationDelay: "".concat(a, "s")
              }, y(a))
            }, "".concat(r, "_").concat(i)) : u(t, "".concat(r, "_").concat(i), "char-span", F({
              display: "inline-block",
              verticalAlign: "baseline",
              marginLeft: o,
              marginRight: o,
              animationDelay: "".concat(a, "s")
            }, y(a)));
          })
        }, r))
      }, "".concat(t, "_").concat(c.id));
    }
    return M((0, nC.jsx)(sA, {
      text: e,
      fontFamily: n,
      fillColor: o,
      paperColor: r,
      shadowColor: i,
      textCase: a
    }, t));
  }
  if (b.girly) {
    const t = b.color || xA,
      n = Array.isArray(b.lineFonts) ? b.lineFonts : gA,
      o = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      r = b.textCase || "none",
      i = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      a = TJ(o, Hr, i.length) || u0(b.miniHighlightPick, i.length) || void 0,
      s = Array.isArray(null === l || void 0 === l ? void 0 : l.words) ? l.words : null,
      u = s && s.length === i.length ? s.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === l || void 0 === l ? void 0 : l.start) || 0))) : null;
    return (0, nC.jsx)(bA, {
      className: u ? void 0 : "girly-wrapper",
      text: e,
      color: t,
      fonts: n,
      textCase: r,
      heroPick: a,
      wordDelays: u,
      seekStyle: y,
      style: (u ? null : y(0)) || void 0
    }, o);
  }
  if (b.bubble) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = b.color || "#ffdaec",
      r = qE(b),
      i = b.textCase || "capitalize",
      a = e => "uppercase" === i ? e.toUpperCase() : "lowercase" === i ? e.toLowerCase() : "capitalize" === i ? e.replace(/(^|\s+)(\S)/g, (e, t, n) => t + n.toUpperCase()) : e,
      s = (e, t, o, i) => (0, nC.jsx)("span", {
        className: o,
        style: i,
        children: (0, nC.jsx)(ww, {
          text: e,
          fillColor: n,
          outlineColor: r,
          textCase: "none"
        })
      }, t),
      u = String(e).split("\n");
    if (j && "char" === (null === c || void 0 === c ? void 0 : c.type)) {
      let e = 0;
      const n = c.delayBase || .04;
      return (0, nC.jsx)("span", {
        className: c.cssClass,
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center"
        },
        children: u.map((t, o) => (0, nC.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: ay(a(t)).map((t, r) => {
            const i = e++ * n;
            return " " === t ? (0, nC.jsx)("span", {
              className: "char-span",
              style: F({
                display: "inline-block",
                width: "0.32em",
                animationDelay: "".concat(i, "s")
              }, y(i))
            }, "".concat(o, "_").concat(r)) : s(t, "".concat(o, "_").concat(r), "char-span", F({
              verticalAlign: "baseline",
              animationDelay: "".concat(i, "s")
            }, y(i)));
          })
        }, o))
      }, "".concat(t, "_").concat(c.id));
    }
    if (_) {
      const e = (null === l || void 0 === l ? void 0 : l.start) || 0,
        n = c.delayBase || .06;
      let r = 0;
      return (0, nC.jsx)("span", {
        className: c.cssClass,
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center"
        },
        children: u.map((t, i) => {
          const u = a(t).split(/\s+/).filter(Boolean),
            c = (null === l || void 0 === l ? void 0 : l.lineWords) && l.lineWords[i] || null;
          return (0, nC.jsx)("span", {
            style: {
              display: "block",
              whiteSpace: "nowrap"
            },
            children: u.map((t, a) => {
              const l = c && c[a] ? Math.max(0, c[a].start - e) : r * n;
              return r += 1, (0, nC.jsxs)(o.Fragment, {
                children: [s(t, "wu".concat(i, "_").concat(a), "word-span", F({
                  verticalAlign: "baseline",
                  animationDelay: "".concat(l, "s")
                }, y(l))), a < u.length - 1 ? (0, nC.jsx)("span", {
                  style: {
                    display: "inline-block",
                    width: "0.28em"
                  }
                }) : null]
              }, "w".concat(i, "_").concat(a));
            })
          }, i);
        })
      }, "".concat(t, "_").concat(c.id, "_wbw"));
    }
    return M((0, nC.jsx)(ww, {
      text: e,
      fillColor: n,
      outlineColor: r,
      textCase: i
    }, t));
  }
  if (b.popupChat) {
    const t = b.popupChatColor || "#5EE5AC",
      n = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      o = "left" === b.popupChatDirection ? " popup-chat-flipped" : "";
    return (0, nC.jsx)("span", {
      className: "popup-chat-wrapper".concat(o),
      style: F({
        "--pc-color": t
      }, y(.05)),
      children: e
    }, n);
  }
  if (b.notificationBanner) {
    const t = bw(b.notifAppType || "instagram"),
      n = b.notifSenderName || t.appName,
      o = (null === l || void 0 === l ? void 0 : l.blockId) && D[l.blockId] || b.notifDefaultTransition || "notif-slide-down",
      r = ty(o),
      i = (null === r || void 0 === r ? void 0 : r.cssClass) || "anim-notif-slide-down",
      a = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      s = "".concat(a, "_").concat(o),
      u = t.gradient ? {
        background: t.gradient
      } : {
        background: t.bg
      };
    return (0, nC.jsxs)("div", {
      className: "notif-wrapper ".concat(i),
      style: y(.05) || void 0,
      children: [(0, nC.jsx)("div", {
        className: "notif-icon-tile",
        style: u,
        children: (0, nC.jsx)("svg", {
          viewBox: t.viewBox,
          xmlns: "http://www.w3.org/2000/svg",
          fill: t.fg,
          children: (0, nC.jsx)("path", {
            d: t.path
          })
        })
      }), (0, nC.jsxs)("div", {
        className: "notif-body",
        children: [(0, nC.jsxs)("div", {
          className: "notif-row-top",
          children: [(0, nC.jsx)("span", {
            className: "notif-sender",
            children: n
          }), (0, nC.jsx)("span", {
            className: "notif-time",
            children: "now"
          })]
        }), (0, nC.jsx)("span", {
          className: "notif-text",
          children: e
        })]
      })]
    }, s);
  }
  const ge = (null === l || void 0 === l ? void 0 : l.blockId) || (null === (i = f.current) || void 0 === i ? void 0 : i.blockId) || "none";
  return Nc(e, c, ge, s);
};
return original(text,{block,settings,captionScale:context.scale || 1,transition:context.transition || null,wordByWord:false,transitionAssignments:{},overlayEditable:false});
}

export {splitCaptionText};
export function drawEstateLayer(root,video,backdrop){return originalPaint(root,video,backdrop);}
export function buildCaptionBlocks(input,theme){
 const words=input.map(w=>({word:w.word ?? w.text,start:w.start,end:w.end}));
 if(theme.luxeVariant==='villa')return Cv(words,w=>w.word,theme).filter(g=>g.words.length).map((g,i)=>({blockId:'caption-'+i,theme,themeId:theme.id,dynLayout:g.layout,words:g.words,lineWords:[g.words],start:g.words[0].start,end:g.words[g.words.length-1].end,text:g.words.map(w=>w.word).join(' ')}));
 if(theme.estateFlash){const blocks=[];for(const range of Y$(words))for(const g of sS(range,w=>w.word)){
   const group=[...g.line1,...g.line2,...g.main];if(!group.length)continue;
   const lineWords=Tg(g),blockId='caption-'+blocks.length;
   blocks.push({blockId,theme,themeId:theme.id,words:group,lineWords,flashHeroA:XB(blockId,{},0,(lineWords[0]||[]).length),start:group[0].start,end:group[group.length-1].end,text:lineWords.map(row=>row.map(w=>w.word).join(' ')).join('\n')});
 }return blocks;}
 return originalBlocks(input,theme);
}
