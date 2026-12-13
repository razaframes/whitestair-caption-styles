import * as o from 'react';
import * as Ky from 'react/jsx-runtime';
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

function g(e) {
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

const tF = [{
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

const nF = {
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

const oF = (new Set(Object.values(nF).flat()), (() => {
  const e = new Map();
  for (const n of Object.entries(nF)) {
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

function rF(e, t) {
  if (!e || !t) return !1;
  const n = String(e).split(",")[0].replace(/['"]/g, "").trim().toLowerCase(),
    o = oF.get(n);
  return !(!o || !o.has(t));
}

const uF = tF.map(e => "'".concat(e.family, "'")).join(", ");

function cF(e, t, n) {
  const o = dF(t),
    r = o.filter(t => !rF(e, t.subset)).map(e => "'".concat(e.family, "'")).join(", ");
  if (!e || !String(e).trim()) {
    if (r && o.every(e => rF(n, e.subset))) return;
    return r ? "".concat(r, ", ").concat(uF, ", sans-serif") : void 0;
  }
  let i = String(e).trim();
  if (i.includes("Noto Sans Kannada")) return !r || i.startsWith(r) ? i : "".concat(r, ", ").concat(i);
  const a = /\b(sans-serif|serif|monospace|cursive)\s*$/.test(i) ? i.replace(/,?\s*(sans-serif|serif|monospace|cursive)\s*$/, "") : i;
  return i = "".concat(a, ", ").concat(uF, ", sans-serif"), r ? "".concat(r, ", ").concat(i) : i;
}

function dF(e) {
  const t = String(e || "");
  return t ? tF.filter(e => new RegExp("[".concat(e.range, "]")).test(t)) : [];
}

const pF = "#0DFB42";

const hF = "#04421A";

const fF = "#FFFFFF";

const DF = [1, 2, 3];

const mF = [2, 3];

const gF = .59;

const FF = 1.55;

const xF = -.17;

const yF = -.355;

const bF = .22;

const CF = (e, t) => {
  const n = Number(t) - Number(e);
  if (!Number.isFinite(n) || n <= 0) return .3;
  const o = .55 * n / .5;
  return Math.max(.3, Math.min(1, o));
};

const vF = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const EF = (e, t) => e.reduce((e, n, o) => e + String(t(n) || "").length + (o > 0 ? 1 : 0), 0);

const wF = function (e, t) {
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
  for (const c of DF) {
    if (c > l) continue;
    const e = EF(s.slice(0, c), n);
    if (e >= 7 && e <= 11) {
      u = c;
      break;
    }
  }
  if (!u) {
    const e = 9;
    let t = 1 / 0;
    for (const o of DF) {
      if (o > l) continue;
      const r = EF(s.slice(0, o), n),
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

const AF = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
  const n = Array.isArray(e) ? e : [],
    o = n.length,
    r = [];
  let i = 0;
  const a = (e, o) => EF(n.slice(e, e + o), t),
    s = e => e < o && vF(t(n[e])) >= 4,
    l = [];
  for (const c of DF) for (const e of mF) l.push([c, e]);
  const u = e => {
    const r = o - e;
    if (r <= 0) return null;
    if (r < 4) return g(g({}, wF(n.slice(e, e + r), r - 1, t)), {}, {
      used: r
    });
    const i = t => {
        const n = a(e, t);
        return n >= 7 && n <= 11;
      },
      u = t => a(e, t) <= 14;
    for (const t of [i, u]) for (const o of l) {
      var c = p(o, 2);
      const i = c[0],
        a = c[1];
      if (!(i + a + 1 > r) && t(i) && s(e + i + a)) return {
        line1: n.slice(e, e + i),
        line2: n.slice(e + i, e + i + a),
        main: [n[e + i + a]],
        used: i + a + 1
      };
    }
    let d = null,
      h = -1;
    for (const o of l) {
      var f = p(o, 2);
      const i = f[0],
        a = f[1];
      if (i + a + 1 > r) continue;
      if (!u(i) && d) continue;
      const s = vF(t(n[e + i + a]));
      s > h && (h = s, d = [i, a]);
    }
    const D = p(d || [1, 2], 2),
      m = D[0],
      F = D[1],
      x = Math.min(r, m + F + 1);
    return {
      line1: n.slice(e, e + m),
      line2: n.slice(e + m, e + m + F),
      main: [n[e + m + F]].filter(Boolean),
      used: x
    };
  };
  for (; i < o;) {
    const e = u(i);
    if (!e || !e.used) break;
    i += e.used, r.push({
      line1: e.line1 || [],
      line2: e.line2 || [],
      main: e.main || []
    });
  }
  return r;
};

const kF = e => [e.line1 || [], e.line2 || [], e.main || []].filter(e => e.length > 0);

const BF = function (e, t, n) {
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

const SF = "Plus Jakarta Sans";

const jF = "-0.025em";

const MF = "-0.03em";

const TF = "#FFFFFF";

const _F = "#0061FF";

const IF = "#FFFFFF";

const zF = e => {
  const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  if (!t) return IF;
  const n = p([1, 2, 3].map(e => parseInt(t[e], 16)), 3);
  return (299 * n[0] + 587 * n[1] + 114 * n[2]) / 1e3 > 160 ? "#000000" : "#FFFFFF";
};

const LF = e => e && String(e).toLowerCase() !== _F.toLowerCase() ? e : TF;

const NF = .17;

const WF = .03;

const RF = -.15;

const OF = [1, 2, 3];

const HF = e => OF[((Number(e) || 0) % OF.length + OF.length) % OF.length];

const VF = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
  const n = (e || []).filter(e => String(t(e) || "").trim().length),
    o = [];
  for (let r = 0; r < n.length;) {
    const e = BF(n, r, 5);
    o.push({
      layout: HF(o.length),
      words: n.slice(r, r + e)
    }), r += e;
  }
  return o;
};

const GF = function (e, t) {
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

const qF = (e, t, n) => {
  if (!e || !t || !n) return null;
  const o = [];
  for (let i = 0; i < n; i += 1) {
    var r;
    null !== (r = t["".concat(e, ":").concat(i)]) && void 0 !== r && r.simpleMain && o.push(i);
  }
  return o.length ? o : null;
};

const ZF = function (e, t) {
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

const YF = "#ebebeb";

const QF = "#3a88fe";

const KF = "#FFFFFF";

const $F = .18;

function JF(e, t, n, o) {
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
    g = Math.min(1, Math.max(0, (e - f) / m));
  let F = 0,
    x = 1;
  if (g < .22) {
    const e = g / .22;
    F = 1.6 * (1 - Math.sin(e * Math.PI / 2)), x = e;
  } else if (g > .8200000000000001) {
    const e = (g - .8200000000000001) / $F;
    F = 1.6 * -Math.sin(e * Math.PI / 2), x = 1 - e;
  }
  return x < .001 && (x = 0), {
    idx: d,
    xEm: F,
    op: x
  };
}

function ex(e) {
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

const tx = 175;

const nx = 225;

const ox = 3.9375;

const rx = .625 / 3.9375;

const ix = (e, t) => {
  const n = document.createElement("canvas");
  return n.width = e, n.height = t, n;
};

const ax = (e, t, n, o) => {
  const r = ix(n, o),
    i = r.getContext("2d"),
    a = () => {
      i.globalCompositeOperation = "difference", i.fillStyle = "#ffffff", i.fillRect(0, 0, n, o), i.globalCompositeOperation = "source-over";
    };
  return i.drawImage(e, 0, 0), a(), i.globalCompositeOperation = "lighter", i.drawImage(t, 0, 0), i.globalCompositeOperation = "source-over", a(), r;
};

const sx = (e, t, n, o) => {
  if (1 === t) return e;
  if (t <= 1) {
    const r = ix(n, o),
      i = r.getContext("2d");
    return i.globalAlpha = Math.max(0, t), i.drawImage(e, 0, 0), i.globalAlpha = 1, r;
  }
  const r = ix(n, o),
    i = r.getContext("2d");
  i.drawImage(e, 0, 0);
  let a = t - 1;
  for (i.globalCompositeOperation = "lighter"; a > .001;) i.globalAlpha = Math.min(1, a), i.drawImage(e, 0, 0), a -= 1;
  return i.globalAlpha = 1, i.globalCompositeOperation = "source-over", r;
};

let lx = null;

const ux = .2126 / .3;

const cx = .7152 / .59;

const dx = .0722 / .11;

const px = Math.max(ux, cx, dx);

const hx = "rgb(".concat(Math.round(255 * ux / px), ",") + "".concat(Math.round(255 * cx / px), ",").concat(Math.round(255 * dx / px), ")");

let fx = null;

function Dx() {
  if (fx) return fx;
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
      o.fillStyle = "#ffffff", o.fillRect(0, 0, 4, 4), o.globalCompositeOperation = "multiply", o.filter = "grayscale(100%) brightness(".concat(tx, "%) contrast(").concat(nx, "%) invert(100%)"), o.drawImage(e, 0, 0), o.filter = "none", o.globalCompositeOperation = "source-over";
      const r = o.getImageData(0, 0, 1, 1).data,
        i = 255 * (1 - Math.min(1, Math.max(0, .2121125000000001)));
      return Math.abs(r[0] - r[1]) <= 3 && Math.abs(r[1] - r[2]) <= 3 && Math.abs(r[0] - i) <= 6;
    }();
  } catch (t) {}
  return fx = e, e;
}

let gx = !0;

function Fx() {
  return gx;
}

function xx(e, t, n) {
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
      a = r("brightness(".concat(tx, "%)"), e => e.drawImage(i, 0, 0));
    e.filter = "contrast(".concat(nx, "%)"), e.drawImage(a, 0, 0), e.filter = "none";
  }(l.getContext("2d"), o, r, s);
  const u = document.createElement("canvas");
  u.width = o, u.height = r;
  const c = u.getContext("2d");
  c.filter = "invert(100%)", c.drawImage(l, 0, 0), c.filter = "none", e.fillStyle = i, e.fillRect(0, 0, o, r), e.globalCompositeOperation = "multiply", e.drawImage(u, 0, 0), e.globalCompositeOperation = "source-over", t.fillStyle = a, t.fillRect(0, 0, o, r), t.globalCompositeOperation = "multiply", t.drawImage(l, 0, 0), t.globalCompositeOperation = "source-over";
}

function yx(e, t, n) {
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
    o(i), i.globalCompositeOperation = "multiply", i.fillStyle = hx, i.fillRect(0, 0, t, n), i.globalCompositeOperation = "source-over", e.fillStyle = "#808080", e.fillRect(0, 0, t, n), e.globalCompositeOperation = "luminosity", e.drawImage(r, 0, 0), e.globalCompositeOperation = "source-over";
    const a = () => {
      e.globalCompositeOperation = "difference", e.fillStyle = "#ffffff", e.fillRect(0, 0, t, n), e.globalCompositeOperation = "source-over";
    };
    a(), e.globalCompositeOperation = "lighter";
    const s = Math.round(rx / px * 255);
    e.fillStyle = "rgb(".concat(s, ",").concat(s, ",").concat(s, ")"), e.fillRect(0, 0, t, n), e.globalCompositeOperation = "source-over", a();
    const l = document.createElement("canvas");
    l.width = t, l.height = n, l.getContext("2d").drawImage(e.canvas, 0, 0);
    let u = ox * px - 1;
    for (e.globalCompositeOperation = "lighter"; u > .001;) e.globalAlpha = Math.min(1, u), e.drawImage(l, 0, 0), u -= 1;
    e.globalAlpha = 1, e.globalCompositeOperation = "source-over";
  }(l.getContext("2d"), o, r, s);
  const u = document.createElement("canvas");
  u.width = o, u.height = r;
  const c = u.getContext("2d");
  c.drawImage(l, 0, 0), c.globalCompositeOperation = "difference", c.fillStyle = "#ffffff", c.fillRect(0, 0, o, r), c.globalCompositeOperation = "source-over", e.fillStyle = i, e.fillRect(0, 0, o, r), e.globalCompositeOperation = "multiply", e.drawImage(u, 0, 0), e.globalCompositeOperation = "source-over", t.fillStyle = a, t.fillRect(0, 0, o, r), t.globalCompositeOperation = "multiply", t.drawImage(l, 0, 0), t.globalCompositeOperation = "source-over";
}

function bx(e, t) {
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
  const D = "grayscale(100%) brightness(".concat(tx, "%) contrast(").concat(nx, "%)"),
    m = "rgb(".concat(a.r, ",").concat(a.g, ",").concat(a.b, ")"),
    g = "rgb(".concat(s.r, ",").concat(s.g, ",").concat(s.b, ")"),
    F = Dx(),
    x = F.filter,
    y = function (e, t, n, o) {
      let r = null;
      return i => {
        if (r) return void i.drawImage(r, 0, 0);
        const a = ix(t, n);
        e(a.getContext("2d"));
        const s = o ? o.x : 0,
          l = o ? o.y : 0,
          u = o ? o.w : t,
          c = o ? o.h : n,
          d = Math.max(1, Math.round(1)),
          p = Math.max(1, Math.round(c / Math.max(1, u) * 1));
        let h = ix(Math.max(1, u), Math.max(1, c));
        h.getContext("2d").drawImage(a, s, l, u, c, 0, 0, u, c);
        let f = Math.max(1, u),
          D = Math.max(1, c);
        for (; f > 2 * d || D > 2 * p;) {
          const e = Math.max(d, Math.round(f / 2)),
            t = Math.max(p, Math.round(D / 2)),
            n = ix(e, t),
            o = n.getContext("2d");
          o.imageSmoothingEnabled = !0, o.drawImage(h, 0, 0, f, D, 0, 0, e, t), h = n, f = e, D = t;
        }
        const m = ix(d, p),
          g = m.getContext("2d");
        g.imageSmoothingEnabled = !0, g.drawImage(h, 0, 0, f, D, 0, 0, d, p);
        const F = ix(t, n),
          x = F.getContext("2d");
        x.imageSmoothingEnabled = !0, x.drawImage(m, 0, 0, d, p, 0, 0, t, n);
        const y = sx(ax(a, F, t, n), 1, t, n),
          b = sx(ax(F, a, t, n), 1, t, n),
          C = ix(t, n),
          v = C.getContext("2d"),
          E = Math.round(72.85714285714285);
        v.fillStyle = "rgb(".concat(E, ",").concat(E, ",").concat(E, ")"), v.fillRect(0, 0, t, n), v.globalCompositeOperation = "lighter", v.drawImage(y, 0, 0), v.globalCompositeOperation = "difference", v.fillStyle = "#ffffff", v.fillRect(0, 0, t, n), v.globalCompositeOperation = "lighter", v.drawImage(b, 0, 0), v.globalCompositeOperation = "difference", v.fillStyle = "#ffffff", v.fillRect(0, 0, t, n), v.globalCompositeOperation = "source-over", r = C, i.drawImage(C, 0, 0);
      };
    }(c, l, u, function (e, t, n, o, r, i) {
      try {
        lx || (lx = ix(2, 2).getContext("2d"));
        const a = lx;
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
    b = document.createElement("canvas");
  b.width = l, b.height = u;
  const C = b.getContext("2d"),
    v = document.createElement("canvas");
  v.width = l, v.height = u;
  const E = v.getContext("2d");
  if (F.fastPath) C.fillStyle = m, C.fillRect(0, 0, l, u), C.globalCompositeOperation = "multiply", C.filter = "".concat(D, " invert(100%)"), y(C), C.filter = "none", C.globalCompositeOperation = "source-over", E.fillStyle = g, E.fillRect(0, 0, l, u), E.globalCompositeOperation = "multiply", E.filter = D, y(E), E.filter = "none", E.globalCompositeOperation = "source-over";else if (x && F.blendModes) xx(C, E, {
    width: l,
    height: u,
    lightCss: m,
    darkCss: g,
    drawBackground: y
  });else if (Fx()) {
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
      gx = !1;
    }
    if (n) {
      const e = n.data;
      for (let t = 0; t < e.length; t += 4) {
        let n = ((.2126 * e[t] + .7152 * e[t + 1] + .0722 * e[t + 2]) / 255 - rx) * ox;
        n = n < 0 ? 0 : n > 1 ? 1 : n;
        const o = 1 - n;
        e[t] = a.r * o + s.r * n, e[t + 1] = a.g * o + s.g * n, e[t + 2] = a.b * o + s.b * n, e[t + 3] = 255;
      }
      C.putImageData(n, 0, 0);
    } else yx(C, E, {
      width: l,
      height: u,
      lightCss: m,
      darkCss: g,
      drawBackground: y
    });
  } else yx(C, E, {
    width: l,
    height: u,
    lightCss: m,
    darkCss: g,
    drawBackground: y
  });
  C.globalCompositeOperation = "lighter", C.drawImage(v, 0, 0);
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
    t.strokeText(n, o, r), t.fillText(n, o, r), C.globalCompositeOperation = "destination-in", C.drawImage(e, 0, 0);
  } else C.globalCompositeOperation = "destination-in", C.fillStyle = "#ffffff", C.font = i, C.textAlign = "left", C.textBaseline = "alphabetic", C.fillText(n, w(C), r);
  C.globalCompositeOperation = "source-over", e.save(), p && (e.shadowColor = "rgba(0, 0, 0, 0.5)", e.shadowBlur = Math.max(4, Math.round(.02 * u)), e.shadowOffsetY = Math.max(2, Math.round(.006 * u))), e.drawImage(b, 0, 0), e.restore();
}

const Cx = "#FF6B00";

const vx = "#b51a00";

const Ex = "#FFFFFF";

const wx = [1, 2, 3, 4];

const Ax = {
  1: 7,
  2: 4,
  3: 4,
  4: 5
};

const kx = [2, 3, 4];

const Sx = e => e <= 0 ? 1 : kx[(e - 1) % kx.length];

const jx = .62;

const Mx = "-0.06em";

const Tx = "-0.035em";

const _x = "Plus Jakarta Sans";

const Ix = .24;

const zx = .78;

const Lx = function (e, t) {
  const n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? .95 : .62;
  return (e || []).reduce((e, t) => Math.max(e, String(t || "").length), 0) * (Number(t) > 0 ? Number(t) : 1) * n + .5;
};

const Px = 1.15;

const Nx = function (e, t, n) {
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
    g = Math.min(1, Math.max(0, (e - f) / m));
  let F = 0,
    x = 1;
  if (g < .24) {
    const e = g / .24;
    F = 1.5 * -(1 - Math.sin(e * Math.PI / 2)), x = e;
  } else if (g > .8) {
    const e = (g - .8) / .2,
      t = 1.5 * Math.sin(e * Math.PI / 2);
    F = "right" === c ? t : -t, x = 1 - e;
  }
  return {
    idx: d,
    xEm: F,
    op: x
  };
};

const Wx = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const Rx = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e,
    n = 0;
  return (e || []).forEach((o, r) => {
    Wx(t(o)) > Wx(t(e[n])) && (n = r);
  }), n;
};

const Ox = function (e) {
  const t = Array.isArray(e) ? e : [],
    n = [];
  let o = 0,
    r = 0;
  for (; o < t.length;) {
    const e = Sx(r),
      i = BF(t, o, Ax[e] || 4);
    n.push({
      layout: e,
      words: t.slice(o, o + i)
    }), o += i, r += 1;
  }
  return n;
};

const Ux = function (e, t) {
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
      c = t.length ? Rx(t, o) : -1,
      d = Number.isInteger(n) && n >= 0 && n < t.length ? n : c,
      p = l && d === l[0] ? Math.min(t.length - 1, l[1]) : d,
      h = t.filter((e, t) => t < d || t > p),
      f = s.length ? Rx(s, o) : -1,
      D = Number.isInteger(r) ? r - 4 : -1,
      m = D >= 0 && D < s.length ? D : f,
      g = u && m === D ? Math.min(s.length - 1, u[1] - 4) : m;
    return {
      layout: e,
      mainIdx: d,
      main: d >= 0 ? t.slice(d, p + 1) : [],
      slots: {
        line1Thin: h.slice(0, 2),
        line1Bold: h.slice(2, 3),
        line1Extra: h.slice(3),
        bottomHero: m >= 0 ? s.slice(m, g + 1) : [],
        bottomSlide: s.filter((e, t) => t < m || t > g),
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
  const d = c(a ? Rx(i, o) : -1),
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

const Hx = (e, t, n) => {
  if (!e || !t || !n) return null;
  const o = [];
  for (let i = 0; i < n; i += 1) {
    var r;
    null !== (r = t["".concat(e, ":").concat(i)]) && void 0 !== r && r.dynBottomMain && o.push(i);
  }
  return o.length ? [o[0], o[o.length - 1]] : null;
};

const Vx = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "top";
  const o = (t || []).length;
  if (3 === e) return [];
  if (1 === e) {
    const e = Math.min(4, o);
    return "bottom" === n ? [...Array(o).keys()].slice(e) : [...Array(e).keys()];
  }
  return 2 === e || "bottom" === n ? [] : [...Array(o).keys()];
};

const Gx = {
  type: "word",
  delayBase: .1
};

const qx = e => g(g({}, Gx), e);

const Zx = [qx({
  id: "default",
  name: "Default",
  cssClass: "",
  delayBase: 0
}), qx({
  id: "none",
  name: "None",
  cssClass: "",
  delayBase: 0,
  noAnimation: !0
}), qx({
  id: "pop-in",
  name: "Pop In",
  cssClass: "anim-pop",
  delayBase: .1
}), qx({
  id: "spring",
  name: "Hormozi Spring",
  cssClass: "anim-spring",
  delayBase: .15,
  isDynamic: !0
}), qx({
  id: "slam",
  name: "Slam",
  cssClass: "anim-slam",
  delayBase: .1
}), qx({
  id: "appear-zoom",
  name: "Appear + Zoom",
  cssClass: "anim-appear-zoom",
  delayBase: .12,
  realTimings: !0,
  lineByLine: !0,
  zoomAfterAll: !0
}), qx({
  id: "slide-up",
  name: "Slide Up Fade",
  cssClass: "anim-slide-up",
  delayBase: .1
}), qx({
  id: "slide-down-fade",
  name: "Slide Down Fade",
  cssClass: "anim-slide-down-fade",
  delayBase: .1
}), qx({
  id: "slide-left",
  name: "Slide From Left",
  cssClass: "anim-slide-left",
  delayBase: .1
}), qx({
  id: "slide-right",
  name: "Slide From Right",
  cssClass: "anim-slide-right",
  delayBase: .1
}), qx({
  id: "bounce-drop",
  name: "Bounce Drop",
  cssClass: "anim-bounce-drop",
  delayBase: .12
}), qx({
  id: "rotate-3d",
  name: "Rotate 3D",
  cssClass: "anim-rotate-3d",
  delayBase: .1
}), qx({
  id: "blur-reveal",
  name: "Blur Reveal",
  cssClass: "anim-blur",
  delayBase: .1
}), qx({
  id: "flicker",
  name: "Flicker",
  cssClass: "anim-flicker",
  delayBase: .15
}), qx({
  id: "typewriter",
  name: "Typewriter",
  type: "char",
  cssClass: "anim-typewriter",
  delayBase: .03
}), qx({
  id: "char-snap",
  name: "Character Snap",
  type: "char",
  cssClass: "anim-char-snap",
  delayBase: .04
}), qx({
  id: "drawn-path",
  name: "Draw Path",
  type: "word",
  cssClass: "",
  delayBase: 0,
  drawnPath: !0
}), qx({
  id: "curve-arc",
  name: "Simple Arc",
  type: "word",
  cssClass: "",
  delayBase: 0,
  curvePath: "arc"
}), qx({
  id: "curve-wave",
  name: "Smooth Wave",
  type: "word",
  cssClass: "",
  delayBase: 0,
  curvePath: "wave"
}), qx({
  id: "notif-slide-down",
  name: "Slide Down",
  cssClass: "anim-notif-slide-down",
  delayBase: 0,
  notifOnly: !0
}), qx({
  id: "notif-pop",
  name: "Pop",
  cssClass: "anim-notif-pop",
  delayBase: 0,
  notifOnly: !0
}), qx({
  id: "notif-slide-left",
  name: "Slide From Left",
  cssClass: "anim-notif-slide-left",
  delayBase: 0,
  notifOnly: !0
})];

const Kx = e => Zx.find(t => t.id === e) || Zx[0];

const $x = e => {
  var t;
  return (null === (t = Kx(e)) || void 0 === t ? void 0 : t.curvePath) || null;
};

const Jx = e => {
  const t = Kx(e);
  return !!t && (!0 === t.drawnPath || !!t.curvePath);
};

let ey = null;

const ty = e => {
  const t = String(e);
  try {
    if ("undefined" !== typeof Intl && "function" === typeof Intl.Segmenter) return ey || (ey = new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    })), Array.from(ey.segment(t), e => e.segment);
  } catch (y5) {}
  return Array.from(t);
};

const Vy = /[\u0900-\u097f\u0980-\u09ff\u0a00-\u0a7f\u0a80-\u0aff\u0b00-\u0b7f\u0b80-\u0bff\u0c00-\u0c7f\u0c80-\u0cff\u0d00-\u0d7f]/;

const Gy = e => Vy.test(String(null == e ? "" : e));

const qy = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .32;
  return Gy(e) ? {
    paddingTop: "".concat(t, "em"),
    paddingBottom: "".concat(t, "em"),
    marginTop: "-".concat(t, "em"),
    marginBottom: "-".concat(t, "em")
  } : null;
};

const Zy = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .3;
  return Gy(e) ? .45 : t;
};

const Xy = ["Anton", "Archivo Black", "Bebas Neue", "Alfa Slab One", "Bangers", "Passion One", "Righteous", "Playfair Display", "Luckiest Guy", "Permanent Marker", "Fontdiner Swanky", "Passero One", "Galindo", "Oswald"];

const $y = ["#FFFFFF", "#F4ECD8", "#E8DCC4", "#1A1A1A", "#C21807", "#D32F2F", "#E65100", "#F57C00", "#1565C0", "#512DA8", "#2E7D32", "#FBC02D", "#6D4C41", "#E0E0E0"];

const Jy = new Set(["#FFFFFF", "#F4ECD8", "#E8DCC4", "#E0E0E0", "#FBC02D"]);

const eb = ["#1A1A1A", "#000080", "#800000", "#0B3D0B", "#3E2723"];

const tb = e => {
  let t = 2166136261;
  const n = String(e);
  for (let o = 0; o < n.length; o += 1) t ^= n.charCodeAt(o), t = Math.imul(t, 16777619) >>> 0;
  return t >>> 0;
};

const nb = (e, t) => t[Math.floor(e() * t.length)];

const ob = (e, t, n) => e() * (n - t) + t;

function rb(e) {
  const t = (e => {
      let t = e >>> 0;
      return () => {
        t |= 0, t = t + 1831565813 | 0;
        let e = Math.imul(t ^ t >>> 15, 1 | t);
        return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
      };
    })(tb(e)),
    n = nb(t, $y),
    o = Jy.has(n) ? t() > .78 ? nb(t, eb) : "#1A1A1A" : "#FFFFFF",
    r = nb(t, Xy),
    i = ob(t, -8, 8),
    a = ob(t, .86, 1.16),
    s = ob(t, .04, .13),
    l = () => ob(t, 0, 4).toFixed(2);
  return {
    bg: n,
    color: o,
    font: r,
    rot: i,
    scale: a,
    padX: ob(t, .12, .3),
    padY: s,
    clip: "polygon(".concat(l(), "% ").concat(l(), "%, ").concat((100 - l()).toFixed(2), "% ").concat(l(), "%, ") + "".concat((100 - l()).toFixed(2), "% ").concat((100 - l()).toFixed(2), "%, ").concat(l(), "% ").concat((100 - l()).toFixed(2), "%)")
  };
}

const ib = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: cF("'".concat(e.font, "', Impact, sans-serif")),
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

function ab(e) {
  let t = e.char,
    n = e.seedKey,
    o = e.animate,
    r = e.popDelay;
  const i = Gy(t);
  if (!/(?:[0-9A-Za-z\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDE80-\uDE9C\uDEA0-\uDED0\uDEE1-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE40-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE4\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD23\uDD30-\uDD39\uDD40-\uDD65\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF27\uDF30-\uDF45\uDF51-\uDF54\uDF70-\uDF81\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC52-\uDC6F\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD03-\uDD26\uDD36-\uDD3F\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDD0-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDEF0-\uDEF9\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC50-\uDC59\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE50-\uDE59\uDE80-\uDEAA\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDF50-\uDF59\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D\uDD30-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB\uDEF0-\uDEF9]|\uD839[\uDCD0-\uDCEB\uDCF0-\uDCF9\uDDD0-\uDDED\uDDF0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCCF\uDD00-\uDD43\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79])/.test(String(t || ""))) return (0, Ky.jsx)("span", {
    style: {
      display: "inline-block",
      color: "#FFFFFF",
      padding: "0 0.05em",
      fontWeight: 700
    },
    children: t
  });
  if (o) {
    const e = tb("".concat(n, "~p")) % 5;
    return (0, Ky.jsxs)("span", {
      style: {
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0.07em 0.05em"
      },
      children: [(0, Ky.jsx)("span", {
        "aria-hidden": "true",
        style: g(g({}, ib(rb("".concat(n, "#0")), i)), {}, {
          visibility: "hidden"
        }),
        children: t
      }), Array.from({
        length: 5
      }).map((o, r) => {
        const a = (r + e) % 5;
        return (0, Ky.jsx)("span", {
          className: "ransom-flip-variant",
          style: {
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            animationDelay: "".concat((1 * a / 5).toFixed(3), "s")
          },
          children: (0, Ky.jsx)("span", {
            style: ib(rb("".concat(n, "#").concat(r)), i),
            children: t
          })
        }, r);
      })]
    });
  }
  return (0, Ky.jsx)("span", {
    className: "ransom-pop",
    style: {
      display: "inline-block",
      margin: "0.07em 0.05em",
      animationDelay: "".concat(r.toFixed(3), "s")
    },
    children: (0, Ky.jsx)("span", {
      style: ib(rb(n), i),
      children: t
    })
  });
}

function sb(e) {
  let t = e.line,
    n = e.animate,
    o = e.baseIdx,
    r = e.seed,
    i = e.fullText,
    a = o;
  return (0, Ky.jsx)("span", {
    style: {
      display: "flex",
      flexWrap: "nowrap",
      justifyContent: "center",
      alignItems: "center",
      gap: "0.05em 0.16em",
      whiteSpace: "nowrap"
    },
    children: t.split(/\s+/).filter(Boolean).map((e, t) => (0, Ky.jsx)("span", {
      style: {
        display: "flex",
        flexWrap: "nowrap",
        alignItems: "center"
      },
      children: ty(e).map((e, t) => {
        const o = a;
        return a += 1, (0, Ky.jsx)(ab, {
          char: e,
          seedKey: "".concat(i, "#").concat(o, "#").concat(r),
          animate: n,
          popDelay: Math.min(.6, .035 * o)
        }, t);
      })
    }, t))
  });
}

function lb(e) {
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
    return d += ty(e.replace(/\s+/g, "")).length, (0, Ky.jsx)(sb, {
      line: e,
      animate: o,
      baseIdx: n,
      seed: i,
      fullText: u
    }, t);
  });
  return (0, Ky.jsx)("span", {
    className: a,
    style: g({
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

const ub = "slide-up";

const cb = "#FF9100";

const db = "#FFFFFF";

const pb = "#FFEA00";

const fb = "Poppins";

const Db = "Great Vibes";

const mb = 700;

const gb = 400;

const Fb = "-0.02em";

const xb = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  const n = (e || []).map(e => String(null == e ? "" : e)),
    o = n.join(" ").length + (t ? .11 * n.length : 0),
    r = o > 13 ? 13 / o : 1;
  return 2.05 * Math.max(.7, r);
};

const yb = -.55;

const bb = /[gjpqy]/;

const Cb = e => bb.test(String(e || "")) ? .3 + .16 : .3;

const vb = e => {
  let t = e.top,
    n = e.bottom,
    o = e.x;
  return g({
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

const Eb = {
  top: .16,
  bottom: .16,
  x: .06
};

const wb = e => Math.min(255, Math.max(0, e));

function Ab(e, t) {
  const n = String(e || "").replace(/^#/, "");
  if (n.length < 6) return e;
  let o = parseInt(n.slice(0, 2), 16),
    r = parseInt(n.slice(2, 4), 16),
    i = parseInt(n.slice(4, 6), 16);
  o = wb(o + o * t / 100), r = wb(r + r * t / 100), i = wb(i + i * t / 100);
  const a = e => Math.round(e).toString(16).padStart(2, "0");
  return "#".concat(a(o)).concat(a(r)).concat(a(i));
}

function kb(e) {
  const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  return t ? "".concat(parseInt(t[1], 16), ", ").concat(parseInt(t[2], 16), ", ").concat(parseInt(t[3], 16)) : "255, 145, 0";
}

const Bb = [["#FFFDE7", 0], ["#FFEA00", 6], ["#FFB300", 22], ["#FF9100", 60], ["#FF6D00", 100]];

const Sb = "255, 160, 0";

const jb = e => !e || String(e).toLowerCase() === cb.toLowerCase();

const Mb = [0, 6, 22, 60, 100];

const Tb = [0, .44, .712, 1];

const _b = .712;

function Ib(e, t, n) {
  const o = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || "")),
    r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(t || ""));
  if (!o || !r) return e;
  const i = Math.min(1, Math.max(0, Number(n) || 0)),
    a = e => {
      return t = parseInt(o[e], 16) + (parseInt(r[e], 16) - parseInt(o[e], 16)) * i, Math.round(wb(t)).toString(16).padStart(2, "0");
      var t;
    };
  return "#".concat(a(1)).concat(a(2)).concat(a(3));
}

const zb = (e, t, n) => e && t ? {
  from: e,
  to: t
} : {
  from: n || cb,
  to: null
};

function Wb(e) {
  const t = e || cb;
  return {
    tint: Ab(t, 92),
    light: Ab(t, 62),
    mid: Ab(t, 24),
    base: t,
    deep: Ab(t, -24),
    glow: kb(t),
    glowLight: kb(Ab(t, 62))
  };
}

function Rb(e, t) {
  if (t) {
    const n = e || pb,
      o = ["".concat(Ib(n, "#FFFFFF", .905), " ").concat(Mb[0], "%"), ...Tb.map((e, o) => "".concat(Ib(n, t, e), " ").concat(Mb[o + 1], "%"))].join(", ");
    return "linear-gradient(135deg, ".concat(o, ")");
  }
  if (jb(e)) {
    const e = Bb.map(e => {
      let t = p(e, 2),
        n = t[0],
        o = t[1];
      return "".concat(n, " ").concat(o, "%");
    }).join(", ");
    return "linear-gradient(135deg, ".concat(e, ")");
  }
  const n = Wb(e),
    o = n.tint,
    r = n.light,
    i = n.mid,
    a = n.base,
    s = n.deep,
    l = Bb.map(e => p(e, 2)[1]);
  return "linear-gradient(135deg, ".concat(o, " ").concat(l[0], "%, ").concat(r, " ").concat(l[1], "%, ").concat(i, " ").concat(l[2], "%, ").concat(a, " ").concat(l[3], "%, ").concat(s, " ").concat(l[4], "%)");
}

const Ob = (e, t) => {
  if (t) {
    const n = e || pb;
    return {
      left: kb(n),
      right: kb(Ib(n, t, _b))
    };
  }
  return {
    left: jb(e) ? "255, 234, 0" : kb(Ab(e, 62)),
    right: jb(e) ? "255, 145, 0" : kb(e)
  };
};

const Ub = (e, t) => t ? Ib(e || pb, t, _b) : jb(e) ? null : e;

function Hb(e, t) {
  const n = Ob(e, t),
    o = n.left,
    r = n.right;
  return ["-0.13em 0 0.23em rgba(".concat(o, ", 0.38)"), "-0.22em 0 0.45em rgba(".concat(o, ", 0.24)"), "0.07em 0.03em 0.24em rgba(".concat(r, ", 0.34)"), "0 0 0.60em rgba(".concat(r, ", 0.26)"), "0 0 0.95em rgba(".concat(r, ", 0.15)")].join(", ");
}

function Vb(e, t) {
  const n = Ob(e, t),
    o = n.left,
    r = n.right;
  return ["drop-shadow(-0.12em 0em 0.19em rgba(".concat(o, ", 0.38))"), "drop-shadow(-0.20em 0em 0.40em rgba(".concat(o, ", 0.17))"), "drop-shadow(0.07em 0.03em 0.22em rgba(".concat(r, ", 0.34))"), "drop-shadow(0em 0em 0.52em rgba(".concat(r, ", 0.15))"), "drop-shadow(0em 0.03em 0.13em rgba(0, 0, 0, 0.85))"].join(" ");
}

function Gb(e, t) {
  const n = kb(e || db),
    o = t ? kb(t) : Sb;
  return ["0 0 0.13em rgba(".concat(n, ", 1)"), "0 0 0.30em rgba(".concat(n, ", 0.55)"), "0 0 0.60em rgba(".concat(n, ", 0.34)"), "0 0 1.08em rgba(".concat(n, ", 0.19)"), "0 0 0.60em rgba(".concat(o, ", 0.25)")].join(", ");
}

function qb(e, t) {
  const n = kb(e || db),
    o = t ? kb(t) : Sb;
  return ["drop-shadow(0em 0em 0.11em rgba(".concat(n, ", 1))"), "drop-shadow(0em 0em 0.26em rgba(".concat(n, ", 0.55))"), "drop-shadow(0em 0em 0.53em rgba(".concat(n, ", 0.34))"), "drop-shadow(0em 0em 0.95em rgba(".concat(n, ", 0.19))"), "drop-shadow(0em 0em 0.53em rgba(".concat(o, ", 0.25))")].join(" ");
}

const Zb = e => ["none", "", "capitalize"].includes(String(e || "none").toLowerCase());

const Yb = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const Qb = (e, t, n, o, r, i) => {
  let a = 0,
    s = 0;
  for (let l = t; l < e.length && s < o; l += 1) {
    const t = a + Yb(i(e[l])) + (s > 0 ? 1 : 0);
    if (s >= n && t > r) break;
    if (s > 0 && t > r) break;
    a = t, s += 1;
  }
  return Math.max(1, s);
};

const Kb = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
  const n = (e || []).filter(e => String(t(e) || "").trim().length),
    o = [];
  let r = 0;
  for (; r < n.length;) {
    const e = Qb(n, r, 2, 3, 15, t),
      i = n.slice(r, r + e);
    r += e;
    const a = r < n.length ? Qb(n, r, 2, 3, 13, t) : 0,
      s = n.slice(r, r + a);
    r += a, o.push({
      line1: i,
      line2: s
    });
  }
  return o;
};

const Xb = "#FFFFFF";

const $b = "Plus Jakarta Sans";

const Jb = 800;

const eC = "-0.062em";

const tC = 1.58;

const nC = 1.12;

const oC = .62;

const rC = 1.06;

const iC = e => -1.25 - .9 * (Number(e) || 0) * rC;

const aC = -.22;

const sC = [1, 2, 3, 4];

const uC = e => sC[((Number(e) || 0) % sC.length + sC.length) % sC.length];

const cC = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const dC = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e,
    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    o = -1,
    r = -1;
  for (let i = 0; i < (e || []).length; i += 1) {
    if (n.includes(i)) continue;
    const a = cC(t(e[i]));
    a > r && (r = a, o = i);
  }
  return o;
};

const pC = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
  const n = (e || []).filter(e => String(t(e) || "").trim().length),
    o = [];
  for (let r = 0; r < n.length;) {
    const e = BF(n, r, 5);
    o.push({
      layout: uC(o.length),
      words: n.slice(r, r + e)
    }), r += e;
  }
  return o;
};

const hC = function (e, t) {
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
    s = a ? a[0] : (l = dC(r, o), Number.isInteger(n) && n >= 0 && n < i ? n : l);
  var l;
  const u = a ? a[1] : s,
    c = r.filter((e, t) => !(e => e >= s && e <= u)(t)),
    d = dC(c, o),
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

const fC = (e, t) => 1 === e ? [...Array((t || []).length).keys()] : [];

const DC = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
  const o = Number(null === t || void 0 === t ? void 0 : t.start),
    r = Number(e);
  return !Number.isFinite(r) || (Number.isFinite(o) ? r + .001 >= o : r >= (Number(n) || 0));
};

const mC = "#4EFF58";

const gC = "#000000";

const FC = "Bebas Neue";

const xC = "-0.01em";

const yC = 1.15;

const bC = .72;

const CC = "2px";

const vC = (e, t) => t <= 1 ? CC : 0 === e ? "".concat(CC, " 0 0 ").concat(CC) : e === t - 1 ? "0 ".concat(CC, " ").concat(CC, " 0") : "0";

const EC = [1, 2, 3, 4];

const AC = e => EC[((Number(e) || 0) % EC.length + EC.length) % EC.length];

const kC = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const BC = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e,
    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
    o = -1,
    r = -1;
  for (let i = 0; i < (e || []).length; i += 1) {
    if (n.includes(i)) continue;
    const a = kC(t(e[i]));
    a > r && (r = a, o = i);
  }
  return o;
};

const SC = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
  const n = (e || []).filter(e => String(t(e) || "").trim().length),
    o = [];
  for (let r = 0; r < n.length;) {
    const e = BF(n, r, 5);
    o.push({
      layout: AC(o.length),
      words: n.slice(r, r + e)
    }), r += e;
  }
  return o;
};

const jC = function (e, t) {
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
    const t = s(n) ? n : BC(i, r),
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
  const u = s(n) ? n : BC(i, r),
    c = l ? l[1] : u,
    d = [];
  for (let f = u; f <= c && f >= 0; f += 1) d.push(f);
  let p = s(o) && !d.includes(o) ? o : BC(i, r, d);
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

const MC = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "main";
  const o = (t || []).length;
  return 1 === e || 3 === e && "main" === n ? [...Array(o).keys()] : [];
};

const TC = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
  const o = Number(null === t || void 0 === t ? void 0 : t.start),
    r = Number(e);
  return !Number.isFinite(r) || (Number.isFinite(o) ? r + .001 >= o : r >= (Number(n) || 0));
};

const _C = (e, t, n) => {
  if (!e || !t || !n) return null;
  for (let r = 0; r < n; r += 1) {
    var o;
    if (null !== (o = t["".concat(e, ":").concat(r)]) && void 0 !== o && o.doctorInside) return r;
  }
  return null;
};

const IC = "Montserrat";

const zC = "Josefin Sans";

const LC = "#FFFFFF";

const PC = "-0.035em";

const NC = [{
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

const WC = "auto";

const RC = ["#38BDF8", "#0B3550"];

const OC = e => "linear-gradient(180deg, ".concat(e.stops[0], " 0%, ").concat(e.stops[1], " 55%, ").concat(e.stops[2], " 100%)");

const UC = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
  const n = String(e || "#000000").replace("#", ""),
    o = e => Math.round(parseInt(n.slice(e, e + 2), 16) * (1 - t)).toString(16).padStart(2, "0");
  return "#".concat(o(0)).concat(o(2)).concat(o(4));
};

const HC = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WC;
  const n = NC.length,
    o = NC.findIndex(e => e.id === t),
    r = o >= 0 ? o : ((e => {
      const t = /_(\d+)$/.exec(String(e || ""));
      return t ? Number(t[1]) : 0;
    })(e) % n + n) % n;
  return {
    hero: NC[r],
    accent: NC[(r + 1) % n]
  };
};

const VC = [1, 3, 2, 4];

const qC = e => VC[((Number(e) || 0) % VC.length + VC.length) % VC.length];

const ZC = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const YC = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e,
    n = -1,
    o = -1;
  for (let r = 0; r < (e || []).length; r += 1) {
    const i = ZC(t(e[r]));
    i >= o && (o = i, n = r);
  }
  return n;
};

const QC = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
  const n = (e || []).filter(e => String(t(e) || "").trim().length),
    o = [];
  for (let r = 0; r < n.length;) {
    const e = BF(n, r, 5);
    o.push({
      layout: qC(o.length),
      words: n.slice(r, r + e)
    }), r += e;
  }
  return o;
};

const KC = new Set("a an the and or but so to of in on at by for with from as is are was were be been am it its this that these those i me my we us our you your he him his she her they them their do does did not no yes if then than just very really can could will would should have has had what when who how why where there here up out about into over also too".split(" "));

const XC = e => {
  const t = String(e || "").toLowerCase().replace(/(?:[\0-&\(-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "");
  return ZC(t) >= 4 && !KC.has(t.replace(/'.*$/, ""));
};

const $C = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
    o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : e => e,
    r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
  const i = (t || []).slice(),
    a = i.length,
    s = e => Number.isInteger(e) && e >= 0 && e < a;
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
        let t = i.findIndex((e, t) => t >= 1 && XC(o(e)));
        return t < 0 && (t = YC(i, o)), t < 0 ? [] : [t, ...i.map((e, t) => t).filter(e => e > t && XC(o(i[e])))];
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
      a = t ? t[0] : s(n) ? n : YC(i, o),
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
    let e = i.findIndex(e => XC(o(e)));
    e < 0 && (e = YC(i, o)), l = e >= 0 ? [e] : [];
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

const JC = (e, t) => 3 === e ? [...Array((t || []).length).keys()] : [];

const ev = (e, t, n) => {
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

const tv = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
  const o = Number(null === t || void 0 === t ? void 0 : t.start),
    r = Number(e);
  return !Number.isFinite(r) || (Number.isFinite(o) ? r + .001 >= o : r >= (Number(n) || 0));
};

const nv = "Montserrat";

const ov = "Italianno";

const rv = "#FCE319";

const iv = "#FFFFFF";

const av = {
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

const sv = [1, 2, 3, 4];

const uv = [6, 7, 8];

const cv = "Poppins";

const dv = e => "scrib-brush-dry-".concat(Math.round(1e3 * (e || 1)));

const pv = e => {
  let t = e.k,
    n = void 0 === t ? 1 : t;
  const o = n > 0 ? n : 1,
    r = e => +(e / o).toFixed(5);
  return (0, Ky.jsx)("svg", {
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
    children: (0, Ky.jsx)("defs", {
      children: (0, Ky.jsxs)("filter", {
        id: dv(o),
        x: "-10%",
        y: "-10%",
        width: "120%",
        height: "120%",
        children: [(0, Ky.jsx)("feTurbulence", {
          type: "fractalNoise",
          baseFrequency: r(.05),
          numOctaves: "2",
          seed: "4",
          result: "edge"
        }), (0, Ky.jsx)("feDisplacementMap", {
          in: "SourceGraphic",
          in2: "edge",
          scale: +(6 * o).toFixed(3),
          xChannelSelector: "R",
          yChannelSelector: "G",
          result: "ragged"
        }), (0, Ky.jsx)("feTurbulence", {
          type: "fractalNoise",
          baseFrequency: "".concat(r(.22), " ").concat(r(.012)),
          numOctaves: "2",
          seed: "9",
          result: "streak"
        }), (0, Ky.jsx)("feColorMatrix", {
          in: "streak",
          type: "matrix",
          values: "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -18 0 0 0 13.8",
          result: "mask"
        }), (0, Ky.jsx)("feComposite", {
          in: "ragged",
          in2: "mask",
          operator: "in"
        })]
      })
    })
  });
};

const hv = "Shadows Into Light Two";

const fv = (e, t) => {
  if (null !== e && void 0 !== e && e.scriptMixExtrude) return e.scriptMixExtrude;
  const n = String(t || "#FFFF1A").replace("#", "");
  if (!/^[0-9a-f]{6}$/i.test(n)) return "#9C8A00";
  const o = e => Math.round(.6 * parseInt(n.slice(e, e + 2), 16)).toString(16).padStart(2, "0");
  return "#".concat(o(0)).concat(o(2)).concat(o(4));
};

const Dv = e => "shadow3d" === (null === e || void 0 === e ? void 0 : e.scriptMixVariant) ? [5] : "scribble" === (null === e || void 0 === e ? void 0 : e.scriptMixVariant) ? uv : sv;

const mv = e => "shadow3d" === (null === e || void 0 === e ? void 0 : e.scriptMixVariant) || "scribble" === (null === e || void 0 === e ? void 0 : e.scriptMixVariant);

const gv = function (e) {
  const t = Dv(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null);
  return t[(e % t.length + t.length) % t.length];
};

const Fv = e => av[e].lines.reduce((e, t) => e + t.n, 0);

const xv = e => {
  const t = String(e || "").match(/_(\d+)$/);
  return t ? Number(t[1]) : 0;
};

const yv = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e,
    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
  const o = (e || []).filter(e => String(t(e) || "").trim().length),
    r = [];
  let i = 0,
    a = 0;
  for (; i < o.length;) {
    const e = gv(a, n),
      t = Fv(e);
    r.push({
      words: o.slice(i, i + t),
      layout: e
    }), i += t, a += 1;
  }
  return r;
};

const bv = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
  const o = av[e] || av[1],
    r = t || [],
    i = r.length,
    a = Number.isInteger(o.hero) ? o.hero : 0,
    s = g({}, Array.isArray(n) ? {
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

const Cv = (e, t, n, o) => {
  if (!e || !t) return null;
  const r = [];
  for (let a = 0; a < n; a += 1) {
    var i;
    null !== (i = t["".concat(e, ":").concat(a)]) && void 0 !== i && i[o] && r.push(a);
  }
  return r.length ? [Math.min(...r), Math.max(...r)] : null;
};

const vv = {
  sans: .7,
  script: .3,
  hand: .45
};

const Ev = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : e => e.word;
  const o = 2.3 * e.em,
    r = (t || []).map(e => String(n(e) || "")),
    i = (e.slot ? Math.max(0, ...r.map(e => e.length)) : r.join(" ").length) || 1,
    a = (e.fitW || 15) / (i * (e.gw || vv[e.face] || .6));
  return Math.min(o, a);
};

const wv = (e, t, n, o) => {
  if (!e || !t) return [];
  const r = [];
  for (let a = 0; a < n; a += 1) {
    var i;
    null !== (i = t["".concat(e, ":").concat(a)]) && void 0 !== i && i[o] && r.push(a);
  }
  return r;
};

const Av = "Bodoni Moda";

const kv = "Rubik Microbe";

const Bv = "#F6EEA4";

const Sv = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
  const n = (e || []).filter(e => String(t(e) || "").trim().length),
    o = [];
  let r = [];
  return n.forEach(e => {
    r.push(e), (r.length >= 4 || /[.!?\u2026]["')\]]*$/.test(String(t(e)).trim())) && (o.push({
      words: r
    }), r = []);
  }), r.length && o.push({
    words: r
  }), o;
};

const jv = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const Mv = function (e) {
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
    let e = o.findIndex(e => XC(n(e)));
    if (e < 0) {
      let t = -1;
      o.forEach((o, r) => {
        jv(n(o)) > t && (t = jv(n(o)), e = r);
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

const Tv = e => XC(e) ? String(e).toUpperCase() : String(e).toLowerCase();

const _v = cb;

const Iv = db;

const zv = Eb;

const Lv = "Plus Jakarta Sans";

const Pv = .78;

const Nv = "-0.06em";

const Wv = "#FFFFFF";

const Rv = {
  top: .28,
  bottom: .14,
  x: .52
};

const Ov = [1, 2, 3, 4];

const Hv = e => Ov[((Number(e) || 0) % Ov.length + Ov.length) % Ov.length];

const Vv = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
  const n = (e || []).filter(e => String(t(e) || "").trim().length),
    o = [];
  for (let r = 0; r < n.length;) {
    const e = BF(n, r, 5);
    o.push({
      layout: Hv(o.length),
      words: n.slice(r, r + e)
    }), r += e;
  }
  return o;
};

const Gv = (e, t) => {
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

const qv = function (e, t) {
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

const Zv = "Anton";

const Yv = "Inter";

const Qv = "Poppins";

const Kv = 1.22;

const Xv = "#E8231C";

const $v = Xv;

const Jv = "#FFFFFF";

const eE = Xv;

const tE = "#FFFFFF";

const oE = e => {
  const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  if (!t) return tE;
  const n = p([1, 2, 3].map(e => parseInt(t[e], 16)), 3);
  return (299 * n[0] + 587 * n[1] + 114 * n[2]) / 1e3 > 160 ? "#000000" : "#FFFFFF";
};

const rE = e => {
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

const iE = "poster-from-right";

const aE = [1, 2, 3, 4];

const lE = {
  1: 5,
  2: 4,
  3: 6,
  4: 3
};

const uE = e => aE[((Number(e) || 0) % aE.length + aE.length) % aE.length];

const cE = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
  const n = (e || []).filter(e => String(t(e) || "").trim().length),
    o = [];
  for (let r = 0; r < n.length;) {
    const e = uE(o.length),
      t = BF(n, r, lE[e]);
    o.push({
      layout: e,
      words: n.slice(r, r + t)
    }), r += t;
  }
  return o;
};

const dE = new Set("the a an and or but to of in on at for with from by is are was were be been it this that these those you your we our they them their he she his her i me my so if then than just very really can will would could should have has had do does did not no yes about into over also more most some any all what when where which who why how hai hain ka ki ke ko se me mein mai par aur ye yeh wo woh to bhi hi na nahi kya kar karo agar jo tum tumhe hum ham tha thi the ho raha rahi rahe wala wali wale liye keliye".split(/\s+/));

const pE = e => {
  const t = (e => {
    var t, n, o;
    return String(null !== (t = null !== (n = e && (null !== (o = e.word) && void 0 !== o ? o : e.text)) && void 0 !== n ? n : e) && void 0 !== t ? t : "");
  })(e).toLowerCase().replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "");
  return !t || dE.has(t) ? 0 : [...t].length;
};

const hE = (e, t, n) => {
  if (!e || !t || !n) return null;
  const o = [];
  for (let i = 0; i < n; i += 1) {
    var r;
    null !== (r = t["".concat(e, ":").concat(i)]) && void 0 !== r && r.posterMain && o.push(i);
  }
  return o.length ? o : null;
};

const fE = function (e, t) {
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
    const r = n.map(pE);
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

const DE = {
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
  dynamicLayout: !1,
  dynEstate: !1,
  dynClassic: !1,
  dynDoctor: !1,
  dynLuxe: !1,
  luxePalette: null,
  luxeLight: null,
  luxeDark: null,
  gilded: !1,
  scriptMix: !1,
  scriptMixAccent: null,
  scriptMixVariant: null,
  scriptMixExtrude: null,
  cursiveGlow: !1,
  dynCreator: !1,
  dynCreatorColor: cb,
  dynCreatorSubColor: db,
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

const mE = e => g(g({}, DE), e);

const gE = "#594c52";

const FE = /#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)/;

const xE = e => e && e.outlineColor || (e => {
  const t = e || {},
    n = t.textShadow || t.WebkitTextStroke || t.webkitTextStroke || "",
    o = String(n).match(FE);
  return o ? o[0] : gE;
})(e && e.customCSS) || gE;

const yE = [mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
  id: "estate-3",
  name: "Estate 4",
  description: "Three lines \u2014 a white headline, a bold+thin second line, and ONE big main word blended INTO the video beneath them",
  fontFamily: "Montserrat",
  lineFonts: ["Inter", "Inter", "Montserrat"],
  fontSize: 68,
  fontWeight: 700,
  color: fF,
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
  estateLightColor: pF,
  estateDarkColor: hF,
  estateSubColor: fF,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-up",
  tags: ["Three-line", "Blend", "Real-estate"]
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
  id: "creator-4",
  name: "Creator 4",
  description: "Two-line caption \u2014 a warm yellow-to-orange gradient headline with a glowing white script line tucked beneath it",
  fontFamily: fb,
  lineFonts: [fb, Db],
  fontSize: 33,
  fontWeight: mb,
  color: cb,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 2,
  maxWordsPerChunk: 6,
  linesPerBlock: 2,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  creator4: !0,
  creator4Color: cb,
  creator4SubColor: db,
  solo: !0,
  notifDefaultTransition: "slide-up",
  tags: ["Two-line", "Creator", "Gradient"]
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
}), mE({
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
  outlineColor: gE,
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
}), mE({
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
}), mE({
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
}), mE({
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
  lineFonts: Xy,
  oneWordEligible: !0,
  disableTransitions: !0,
  tags: ["Cut-out", "Ransom"]
}), mE({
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
  lineFonts: Xy,
  oneWordEligible: !0,
  disableTransitions: !0,
  tags: ["Cut-out", "Ransom", "Animated"]
}), mE({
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
}), mE({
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
}), mE({
  id: "shadow-3d",
  name: "Shadow 3D",
  description: "One huge yellow word with a solid 3D shadow, and two handwritten words tucked under its corner",
  fontFamily: nv,
  lineFonts: [nv, hv],
  fontSize: 60,
  fontWeight: 900,
  color: iv,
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
}), mE({
  id: "gilded",
  name: "Gilded",
  description: "A huge serif headline word up top that rises in as it is spoken, with the rest of the line building word by word near the bottom",
  fontFamily: kv,
  lineFonts: [kv, Av, Av],
  fontSize: 60,
  fontWeight: 900,
  color: Bv,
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

const bE = [mE({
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

const CE = [];

const EE = [mE({
  id: "dyn-estate",
  name: "Estate",
  description: "Cycles through four compositions as the reel runs \u2014 an opener, a stacked pair, one word at a time, and a three-line block \u2014 each with its own blended main word",
  fontFamily: "Montserrat",
  lineFonts: [_x, _x, "Montserrat"],
  fontSize: 60,
  fontWeight: 700,
  color: Ex,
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
  estateLightColor: Cx,
  estateDarkColor: vx,
  estateSubColor: Ex,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-left",
  tags: ["Dynamic", "Blend", "Real-estate"]
}), mE({
  id: "dyn-classic",
  name: "Classic",
  description: "Cycles through four white-on-video compositions as the reel runs \u2014 a headline over a three-line block, one word at a time, a spaced pair, and a pinned three-line block",
  fontFamily: $b,
  lineFonts: [$b, $b, $b],
  fontSize: 60,
  fontWeight: Jb,
  color: Xb,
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
}), mE({
  id: "dyn-creator",
  name: "Creator",
  description: "Cycles four compositions built on Creator 4 \u2014 a 3+2 gradient headline over its script line, a thin-framed script pair, one word at a time, then a 2+3 headline",
  fontFamily: fb,
  lineFonts: [fb, Db, Lv],
  fontSize: 30,
  fontWeight: mb,
  color: _v,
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
  dynCreatorColor: _v,
  dynCreatorSubColor: Iv,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-down-fade",
  tags: ["Dynamic", "Creator", "Gradient"]
}), mE({
  id: "dyn-simple",
  name: "Simple",
  description: "Cycles three compositions in one face \u2014 a boxed pair under a thin line, a big word two words take turns in, and a staggered three-line block whose box starts where the thin line ends",
  fontFamily: SF,
  lineFonts: [SF, SF, SF],
  fontSize: 33,
  fontWeight: 400,
  color: TF,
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
  simpleBoxColor: _F,
  simpleBoxTextColor: IF,
  simpleTextColor: TF,
  simpleBoldWeight: 800,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-left",
  tags: ["Dynamic", "Minimal", "Boxed"]
}), mE({
  id: "dyn-poster",
  name: "Poster",
  description: "Cycles four poster compositions \u2014 small words sandwiching a huge red headline, a red tag box, a small line over a big word that keeps swapping, and one giant word with a tag",
  fontFamily: Yv,
  lineFonts: [Zv, Yv, Yv],
  fontSize: 33,
  fontWeight: 700,
  color: Jv,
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
  posterHeroColor: $v,
  posterSubColor: Jv,
  posterBoxColor: eE,
  posterBoxTextColor: tE,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "slide-up",
  tags: ["Dynamic", "Bold", "Poster"]
}), mE({
  id: "dyn-doctor",
  name: "Doctor",
  description: "Green-on-black condensed captions that cycle four compositions \u2014 a badge laid inside a headline word, reversed badges arriving in two groups, a three-line stack, and a two-line block",
  fontFamily: FC,
  lineFonts: [FC, FC, FC],
  fontSize: 60,
  fontWeight: 400,
  color: mC,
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
  doctorInk: mC,
  doctorBox: gC,
  tags: ["Dynamic", "Bold", "Green"]
}), mE({
  id: "dyn-luxe",
  name: "Luxe",
  description: "Kinetic reel captions \u2014 tight overlapping stacks with a big gradient hero word that changes colour every chunk, single italic words, a headline, and a clean two-line pair",
  fontFamily: IC,
  lineFonts: [IC, zC, IC],
  fontSize: 60,
  fontWeight: 900,
  color: LC,
  singleLine: !0,
  fixedChunking: !0,
  minWordsPerChunk: 5,
  maxWordsPerChunk: 5,
  linesPerBlock: 3,
  fontBorderWidth: 0,
  position: "center",
  textCase: "none",
  estate: !0,
  estateSubColor: LC,
  dynamicLayout: !0,
  dynLuxe: !0,
  luxePalette: WC,
  solo: !0,
  disableTransitions: !0,
  notifDefaultTransition: "blur-reveal",
  tags: ["Dynamic", "Bold", "Gradient"]
}), mE({
  id: "script-mix",
  name: "Script Mix",
  description: "Bold sans lines mixed with a big flowing script word, in white and yellow, with four layouts that rotate every chunk",
  fontFamily: nv,
  lineFonts: [nv, ov],
  fontSize: 60,
  fontWeight: 900,
  color: iv,
  scriptMixAccent: rv,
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
}), mE({
  id: "scribble",
  name: "Scribble",
  description: "White words around one big orange brush-script word, with three layouts that rotate every chunk",
  fontFamily: cv,
  lineFonts: [cv, "Kaushan Script"],
  fontSize: 56,
  fontWeight: 600,
  color: iv,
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

const wE = [...yE, ...bE, ...CE, ...EE];

const kE = {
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

let BE = [];

const jE = e => {
  const t = kE[e] || e;
  return BE.find(e => e.id === t) || wE.find(e => e.id === t);
};

const ZE = {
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

const QE = e => ZE[e] || ZE.instagram;

const KE = (() => {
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

function XE(e) {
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
  return (0, Ky.jsxs)("span", {
    style: {
      position: "relative",
      display: "inline-block",
      whiteSpace: "nowrap"
    },
    children: [(0, Ky.jsx)("span", {
      "aria-hidden": "true",
      style: {
        visibility: "hidden",
        display: "inline-block",
        whiteSpace: "nowrap"
      },
      children: r
    }), KE.map((e, t) => (0, Ky.jsx)("span", {
      "aria-hidden": "true",
      style: g(g({}, i), {}, {
        left: "".concat(e.dx, "em"),
        top: "".concat(e.dy, "em"),
        color: o,
        WebkitTextFillColor: o,
        pointerEvents: "none"
      }),
      children: r
    }, t)), (0, Ky.jsx)("span", {
      style: g(g({}, i), {}, {
        color: n,
        WebkitTextFillColor: n
      }),
      children: r
    })]
  });
}

function $E(e) {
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
  return (0, Ky.jsx)("span", {
    className: c,
    style: g({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1.08,
      textTransform: s || "capitalize",
      letterSpacing: u
    }, d),
    children: p.map((e, t) => (0, Ky.jsx)(XE, {
      text: e,
      fillColor: o,
      outlineColor: i
    }, t))
  });
}

const JE = "#fde047";

const ew = "#ffffff";

const tw = "#fef08a";

const nw = "Anton";

const ow = {
  huge: 1,
  big: .78,
  mid: .6,
  small: .42
};

const rw = {
  hero: "huge",
  accent: "highlight",
  plain: "secondary"
};

const iw = {
  1: [[["huge|hero"]]],
  2: [[["mid|accent"], ["huge|hero"]], [["small|plain"], ["huge|hero"]], [["big|accent"], ["mid|plain"]]],
  3: [[["mid|accent", "small|plain"], ["huge|hero"]], [["small|plain", "small|plain", "wide"], ["huge|hero"]], [["small|plain", "small|plain"], ["huge|hero"]]],
  4: [[["small|plain", "small|plain"], ["mid|accent", "big|hero"]], [["small|plain", "small|plain", "wide"], ["mid|accent", "big|hero"]], [["small|plain", "small|plain"], ["mid|accent"], ["huge|hero"]]],
  5: [[["small|plain", "small|plain"], ["huge|hero"], ["mid|accent", "mid|accent"]], [["small|plain", "small|plain", "wide"], ["huge|hero"], ["mid|accent", "mid|accent"]], [["small|plain", "small|plain"], ["mid|accent", "mid|accent"], ["huge|hero"]]]
};

const aw = e => {
  const t = Math.max(1, Math.ceil(e / 3)),
    n = Math.max(1, Math.min(5, Math.ceil(e / 2))),
    o = [];
  for (let r = t; r <= n; r += 1) iw[r] && o.push(r);
  return o.length ? o : [Math.min(5, Math.max(1, t))];
};

const sw = (e, t) => {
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

function lw(e, t, n) {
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
    var h = uw(o, a, i, u);
    c = h.cells, d = h.shape;
  } else if (Number.isInteger(i)) {
    const e = ((e, t) => {
        const n = aw(e),
          o = [];
        for (const i of n) (iw[i] || []).forEach((e, t) => o.push([i, t]));
        if (!o.length) return [1, 0];
        const r = (t % o.length + o.length) % o.length;
        return o[r];
      })(o.length, i),
      t = p(e, 2),
      n = t[0],
      r = t[1];
    c = sw(o, n), d = (iw[c.length] || iw[1])[r] || (iw[c.length] || iw[1])[0];
  } else {
    const e = aw(o.length);
    c = sw(o, e[u % e.length]);
    const t = iw[c.length] || iw[1];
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
      n.push(g(g({}, i), {}, {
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
      cells: [g(g({}, e), {}, {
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

const uw = (e, t, n, o) => {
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
      return sw(e, n).map(e => g(g({}, e), {}, {
        firstWord: e.firstWord + t
      }));
    },
    f = h(u, 0),
    D = h(c, l + 1),
    m = {
      words: e.slice(s, l + 1),
      firstWord: s
    },
    F = [...f, m, ...D],
    x = d % 2 === 1,
    y = [];
  return f.length && y.push([...f.map(() => "small|plain"), ...(x ? ["wide"] : [])]), y.push(["huge|hero"]), D.length && y.push(D.map(() => "mid|accent")), {
    cells: F,
    shape: y
  };
};

function cw(e) {
  let t = e.text,
    n = e.highlightColor,
    r = void 0 === n ? JE : n,
    i = e.secondaryColor,
    a = void 0 === i ? ew : i,
    s = e.hugeColor,
    l = void 0 === s ? tw : s,
    u = e.fontFamily,
    c = void 0 === u ? nw : u,
    d = e.className,
    p = e.style,
    h = e.animate,
    f = void 0 === h || h,
    D = e.seed,
    m = e.wordDelays,
    F = e.wordColors,
    x = e.seekStyle,
    y = e.wrapWord;
  const b = lw(t, D, {
    layoutIndex: e.layoutIndex,
    heroRange: e.heroRange,
    accentSet: e.accentSet,
    noHero: e.noHero
  });
  if (!b.rows.length) return null;
  const C = cF("'".concat(c, "', sans-serif"), t);
  let v = 0;
  return (0, Ky.jsx)("span", {
    className: d,
    style: g({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      fontFamily: C,
      lineHeight: .92,
      textTransform: "uppercase",
      textAlign: "center"
    }, p),
    children: b.rows.map((e, t) => (0, Ky.jsx)("span", {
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
          s = ow[e.size] || ow.small;
        return (0, Ky.jsx)("span", {
          style: {
            display: "inline-block",
            fontSize: "".concat(s, "em")
          },
          children: e.words.map((t, n) => {
            const s = e.firstWord + n,
              u = (F ? F[s] : null) || (c = e.tone, d = r, p = a, h = l, "hero" === c ? h : "plain" === c ? p : d);
            var c, d, p, h;
            const D = Array.isArray(m) ? Number(m[s]) : NaN,
              b = Number.isFinite(D) && D >= 0 ? D : i + .12 * n,
              C = (e => "function" === typeof f ? !!f(e) : !!f)(s),
              v = (0, Ky.jsx)("span", {
                className: C ? "scatter-fly" : void 0,
                style: g({
                  display: "inline-block",
                  color: u,
                  WebkitTextFillColor: u
                }, C ? g({
                  animationDelay: "".concat(b, "s")
                }, x ? x(b) : null) : null),
                children: t
              });
            return (0, Ky.jsxs)(o.Fragment, {
              children: [n > 0 ? " " : "", y ? y(v, s, t, rw[e.tone] || "secondary", "w".concat(s)) : v]
            }, s);
          })
        }, "c".concat(e.firstWord));
      })
    }, "r".concat(t)))
  });
}

const dw = "#f25555";

const pw = "#f7f4ec";

const hw = "#1f1f1f";

const fw = "#141414";

const Dw = "'Alfa Slab One', cursive";

const mw = (e, t) => {
  const n = String(e || "").replace("#", "");
  if (!/^[0-9a-fA-F]{3,6}$/.test(n)) return e;
  const o = 3 === n.length ? n.split("").map(e => e + e).join("") : n.padEnd(6, "0"),
    r = Math.round((parseInt(o.slice(0, 2), 16) || 0) * t),
    i = Math.round((parseInt(o.slice(2, 4), 16) || 0) * t),
    a = Math.round((parseInt(o.slice(4, 6), 16) || 0) * t);
  return "rgb(".concat(r, ", ").concat(i, ", ").concat(a, ")");
};

const gw = function (e, t) {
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

function Fw(e, t) {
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

function xw(e) {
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
    l = "repeating-linear-gradient(-14deg, ".concat(n, " 0, ").concat(n, " 0.055em, ").concat(mw(n, .82), " 0.055em, ").concat(mw(n, .82), " 0.09em)"),
    u = [{
      color: i,
      offs: gw(28, .165, .06, .105)
    }, {
      color: o,
      offs: gw(28, .165)
    }, {
      color: r,
      offs: gw(18, .07)
    }];
  return (0, Ky.jsxs)("span", {
    style: {
      position: "relative",
      display: "inline-block",
      whiteSpace: "nowrap"
    },
    children: [(0, Ky.jsx)("span", {
      "aria-hidden": "true",
      style: {
        visibility: "hidden",
        display: "inline-block",
        whiteSpace: "nowrap"
      },
      children: a
    }), u.map((e, t) => e.offs.map((n, o) => (0, Ky.jsx)("span", {
      "aria-hidden": "true",
      style: g(g({}, s), {}, {
        left: "".concat(n.dx, "em"),
        top: "".concat(n.dy, "em"),
        color: e.color,
        WebkitTextFillColor: e.color
      }),
      children: a
    }, "".concat(t, "_").concat(o)))), (0, Ky.jsx)("span", {
      style: g(g({}, s), {}, {
        backgroundImage: l,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        color: "transparent"
      }, qy(a)),
      children: a
    })]
  });
}

function yw(e) {
  let t = e.text,
    n = e.fontFamily,
    o = void 0 === n ? Dw : n,
    r = e.fillColor,
    i = void 0 === r ? dw : r,
    a = e.paperColor,
    s = void 0 === a ? pw : a,
    l = e.outlineColor,
    u = void 0 === l ? hw : l,
    c = e.shadowColor,
    d = void 0 === c ? fw : c,
    p = e.scale,
    h = void 0 === p ? 1 : p,
    f = e.animate,
    D = void 0 === f || f,
    m = e.className,
    F = e.style,
    x = e.heroPick,
    y = e.wordDelays,
    b = e.wordColors,
    C = e.wrapWord;
  const v = Fw(t, x);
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
  const _ = function (e, t) {
      let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const o = j;
      j += .08;
      const r = T++,
        i = Array.isArray(y) ? Number(y[r]) : NaN,
        a = Number.isFinite(i) && i >= 0 ? i : o,
        s = Array.isArray(b) ? b[r] : null,
        l = (0, Ky.jsx)("span", {
          className: D ? "sticker-word" : void 0,
          style: {
            display: "inline-block",
            animationDelay: D ? "".concat(a, "s") : void 0,
            margin: "0 0.1em"
          },
          children: (0, Ky.jsx)(xw, g(g({
            text: n ? String(e).toUpperCase() : String(e).toLowerCase()
          }, M), s ? {
            fillColor: s
          } : null))
        }, t);
      return C ? C(l, r, e, n, t) : l;
    },
    I = (e, t, n) => e.length > 0 ? (0, Ky.jsx)("div", {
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
      children: e.map((e, n) => _(e, "".concat(t).concat(n)))
    }) : null;
  return (0, Ky.jsxs)("span", {
    className: m,
    style: g({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: 1.05,
      textAlign: "center"
    }, F),
    children: [I(E, "t", S), (0, Ky.jsx)("div", {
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
      children: (A && A.length ? A : [w]).map((e, t) => _(e, "hero".concat(t), !0))
    }), I(k, "b", S)]
  });
}

const bw = e => (e => String(e).replace(/[^a-zA-Z0-9]/g, "").length)(e) >= 4;

function Cw(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n += 1) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
  return t >>> 0;
}

function vw(e) {
  let t = e >>> 0;
  return () => {
    t |= 0, t = t + 1831565813 | 0;
    let e = Math.imul(t ^ t >>> 15, 1 | t);
    return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
  };
}

const Ew = "#f1ebd9";

const ww = "#6a9bd1";

function Aw(e) {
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
      let t = e() > .5 ? Ew : ww,
        n = t === Ew ? ww : Ew;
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
    }(vw(n));
  return (0, Ky.jsxs)("span", {
    className: "master-big master-pop",
    style: {
      animationDelay: "".concat(o, "s")
    },
    children: [a, (0, Ky.jsx)("span", {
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

function kw(e) {
  let t = e.text,
    n = e.className,
    o = e.style;
  const r = function (e) {
      const t = (e || []).map(String).filter(Boolean);
      if (!t.length) return {
        lines: []
      };
      const n = vw(Cw(t.join(" "))),
        o = e => e[Math.floor(n() * e.length)],
        r = t.length,
        i = t.map((e, t) => bw(e) ? t : -1).filter(e => e >= 0),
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
  return (0, Ky.jsx)("span", {
    className: "master-caption".concat(n ? " ".concat(n) : ""),
    style: g({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1
    }, o),
    children: i.map((e, t) => (0, Ky.jsx)("span", {
      className: "master-line",
      children: e.map((e, n) => {
        const o = (() => {
          const e = .09 * a;
          return a += 1, e;
        })();
        return e.big ? (0, Ky.jsx)(Aw, {
          word: e.word,
          seed: Cw(e.word) + 7 * t + n,
          animDelay: o
        }, n) : (0, Ky.jsx)("span", {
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

const Bw = "#6b3f7a";

const Sw = "#f4efe2";

const jw = "rgba(0,0,0,0.30)";

const Mw = function (e, t) {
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

const Tw = [...Mw(15, .275, .21), ...Mw(36, .22)];

function _w(e) {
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
  return (0, Ky.jsxs)("span", {
    style: {
      position: "relative",
      display: "inline-block",
      whiteSpace: "nowrap"
    },
    children: [(0, Ky.jsx)("span", {
      "aria-hidden": "true",
      style: {
        visibility: "hidden",
        display: "inline-block",
        whiteSpace: "nowrap"
      },
      children: a
    }), "fill" !== i && Tw.map((e, t) => (0, Ky.jsx)("span", {
      "aria-hidden": "true",
      style: g(g({}, s), {}, {
        left: "".concat(e.dx, "em"),
        top: "".concat(e.dy, "em"),
        color: o,
        WebkitTextFillColor: o
      }),
      children: a
    }, t)), "paper" !== i && (0, Ky.jsx)("span", {
      style: g(g({}, s), {}, {
        color: n,
        WebkitTextFillColor: n
      }),
      children: a
    })]
  });
}

function Iw(e) {
  let t = e.text,
    n = e.fontFamily,
    o = e.fillColor,
    r = void 0 === o ? Bw : o,
    i = e.paperColor,
    a = void 0 === i ? Sw : i,
    s = e.shadowColor,
    l = void 0 === s ? jw : s,
    u = e.textCase,
    c = void 0 === u ? "none" : u,
    d = e.className,
    p = e.style,
    h = e.layer,
    f = void 0 === h ? "all" : h,
    D = e.castShadow,
    m = void 0 === D || D;
  const F = n ? /[,'"]/.test(n) ? n : "'".concat(n, "', sans-serif") : "'Archivo Black', sans-serif",
    x = String(null == t ? "" : t).replace(/\r\n/g, "\n").split("\n");
  return (0, Ky.jsx)("span", {
    className: d,
    style: g(g({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      fontFamily: cF(F, t),
      fontWeight: 400,
      lineHeight: 1.5,
      textTransform: c || "none"
    }, "fill" !== f && m ? {
      filter: "drop-shadow(0 0.07em 0.05em ".concat(l, ")")
    } : null), p),
    children: x.map((e, t) => (0, Ky.jsx)(_w, {
      text: e,
      fillColor: r,
      paperColor: a,
      layer: f
    }, t))
  });
}

const zw = ["#46d9ff", "#ff9b3d", "#63ff6b"];

const Lw = "Playfair Display";

const Nw = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
    n = (Math.imul(e + 1, 2654435761) ^ Math.imul(t + 1, 40503)) >>> 0;
  return n ^= n << 13, n >>>= 0, n ^= n >> 17, n ^= n << 5, n >>>= 0, n >>> 0;
};

const Ww = (e, t, n) => {
  const o = Array.isArray(e) ? e : [],
    r = Array.isArray(t) ? t : [];
  if (0 === o.length && 0 === r.length) return null;
  const i = zw[Nw(n, 101) % zw.length],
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
  const d = c[Nw(n, 211) % c.length];
  return {
    lineIndex: d.lineIndex,
    wordIndex: d.wordIndex,
    color: i
  };
};

const Rw = (e, t, n) => {
  const o = Array.isArray(e) ? e : [];
  let r = 0;
  for (let i = 0; i < t; i += 1) r += (o[i] || []).length;
  return r + n;
};

const Ow = (e, t) => {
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

const Uw = (e, t) => {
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

const Vw = (e, t) => {
  const n = e && e.hindColors || null,
    o = n && Array.isArray(n.accents) && n.accents.length ? n.accents : zw;
  return e && e.hindColor || o[Nw(t, 101) % o.length];
};

const Gw = ["DM Serif Display", "Great Vibes"];

const qw = "#f9dced";

function Zw(e) {
  let t = e.word,
    n = e.fontFamily,
    r = e.color,
    i = void 0 === r ? qw : r,
    a = e.isScript,
    s = void 0 !== a && a;
  if (!t) return null;
  const l = String(t).split(/[iI]/),
    u = s ? "0.28em" : "0.45em",
    c = s ? "0.05em" : "-0.15em",
    d = s ? "0.12em" : "0em";
  return (0, Ky.jsx)("span", {
    style: {
      fontFamily: cF("'".concat(n, "', serif")),
      color: i,
      display: "inline-block",
      filter: "drop-shadow(2px 4px 3px rgba(0,0,0,0.15))"
    },
    children: l.map((e, t) => (0, Ky.jsxs)(o.Fragment, {
      children: [e, t < l.length - 1 && (0, Ky.jsxs)("span", {
        style: {
          position: "relative",
          display: "inline-block",
          margin: "0 0.02em"
        },
        children: [(0, Ky.jsx)("span", {
          style: {
            opacity: 0
          },
          children: "i"
        }), (0, Ky.jsx)("span", {
          style: {
            position: "absolute",
            inset: 0,
            clipPath: "inset(28% 0 0 0)"
          },
          children: "i"
        }), (0, Ky.jsx)("svg", {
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
          children: (0, Ky.jsx)("path", {
            d: "M256 0C256 141.4 370.6 256 512 256C370.6 256 256 370.6 256 512C256 370.6 141.4 256 0 256C141.4 256 256 141.4 256 0Z"
          })
        })]
      })]
    }, t))
  });
}

function Yw(e, t) {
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

function Qw(e) {
  let t = e.text,
    n = e.color,
    r = void 0 === n ? qw : n,
    i = e.fonts,
    a = void 0 === i ? Gw : i,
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
    F = e.heroPick,
    x = e.wordDelays,
    y = e.seekStyle;
  const b = Yw(t, F),
    C = b.line1Words,
    v = b.line1Idx,
    E = b.line2Words,
    w = b.line2Idxs,
    A = b.line2Word;
  if (!C.length && !A) return null;
  const k = a[0] || Gw[0],
    B = a[1] || Gw[1],
    S = Array.isArray(x),
    j = (e, t, n) => {
      if (!S) return e;
      const o = (e => {
        const t = S ? Number(x[e]) : NaN;
        return Number.isFinite(t) && t >= 0 ? t : 0;
      })(t);
      return (0, Ky.jsx)("span", {
        className: "girly-word",
        style: g({
          animationDelay: "".concat(o, "s")
        }, y ? y(o) : null),
        children: e
      }, n);
    };
  return (0, Ky.jsxs)("span", {
    className: s,
    style: g({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      lineHeight: 1,
      textTransform: c || "none"
    }, l),
    children: [C.length > 0 && (0, Ky.jsx)("span", {
      style: {
        display: "inline-block",
        fontSize: "".concat(p, "em"),
        lineHeight: 1.05,
        whiteSpace: "nowrap"
      },
      children: C.map((e, t) => (0, Ky.jsxs)(o.Fragment, {
        children: [j((0, Ky.jsx)(Zw, {
          word: e,
          fontFamily: k,
          color: r,
          isScript: !1
        }), v && null != v[t] ? v[t] : t, "l1_".concat(t)), t < C.length - 1 ? "\xa0" : ""]
      }, t))
    }), A && (0, Ky.jsx)("span", {
      style: {
        display: "inline-block",
        fontSize: "".concat(f, "em"),
        lineHeight: 1,
        marginTop: "".concat(m, "em"),
        whiteSpace: "nowrap"
      },
      children: E.map((e, t) => (0, Ky.jsxs)(o.Fragment, {
        children: [j((0, Ky.jsx)(Zw, {
          word: e,
          fontFamily: B,
          color: r,
          isScript: !0
        }), w && null != w[t] ? w[t] : t, "l2_".concat(t)), t < E.length - 1 ? " " : ""]
      }, "l2_".concat(t)))
    })]
  });
}

const Kw = "#ececec";

function $w(e) {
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

function Jw(e) {
  const t = $w(e),
    n = t.light,
    o = t.base,
    r = t.dark;
  return "radial-gradient(ellipse 65% 300% at 50% 50%, #ffffff 0%, #ffffff 12%, ".concat(n, " 34%, ").concat(o, " 74%, ").concat(r, " 98%)");
}

const eA = "#1cd0ff";

const tA = "#ffffff";

const nA = e => Math.min(255, Math.max(0, e));

function oA(e, t) {
  const n = String(e || "").replace(/^#/, "");
  if (n.length < 6) return e;
  let o = parseInt(n.slice(0, 2), 16),
    r = parseInt(n.slice(2, 4), 16),
    i = parseInt(n.slice(4, 6), 16);
  o = nA(o + o * t / 100), r = nA(r + r * t / 100), i = nA(i + i * t / 100);
  const a = e => Math.round(e).toString(16).padStart(2, "0");
  return "#".concat(a(o)).concat(a(r)).concat(a(i));
}

function rA(e) {
  const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  return t ? "".concat(parseInt(t[1], 16), ", ").concat(parseInt(t[2], 16), ", ").concat(parseInt(t[3], 16)) : "28, 208, 255";
}

function iA(e) {
  const t = e || eA;
  return {
    light: oA(t, 50),
    base: t,
    dark: oA(t, -30),
    glow: "rgba(".concat(rA(t), ", 0.6)")
  };
}

function aA(e) {
  const t = iA(e),
    n = t.light,
    o = t.base,
    r = t.dark;
  return ["linear-gradient(65deg,\n      transparent 20%,\n      rgba(255, 255, 255, 0.5) 23%,\n      rgba(255, 255, 255, 1) 25%,\n      rgba(255, 255, 255, 0.5) 27%,\n      transparent 30%,\n      transparent 65%,\n      rgba(255, 255, 255, 0.5) 68%,\n      rgba(255, 255, 255, 1) 70%,\n      rgba(255, 255, 255, 0.5) 72%,\n      transparent 75%)", "linear-gradient(180deg, ".concat(n, " 0%, ").concat(o, " 45%, ").concat(r, " 100%)")].join(", ");
}

function sA(e) {
  const t = iA(e).glow;
  return "drop-shadow(0px 0px 15px ".concat(t, ") drop-shadow(2px 4px 5px rgba(0, 0, 0, 0.8))");
}

const lA = "#00a3e0";

const uA = "#ffffff";

const cA = "Bebas Neue";

const dA = "Montserrat";

function pA(e, t) {
  const n = String(e || "").replace(/^#/, "");
  if (n.length < 6) return e;
  const o = parseInt(n, 16),
    r = Math.round(2.55 * t);
  let i = (o >> 16) + r,
    a = (o >> 8 & 255) + r,
    s = (255 & o) + r;
  return i = i > 255 ? 255 : i < 0 ? 0 : i, a = a > 255 ? 255 : a < 0 ? 0 : a, s = s > 255 ? 255 : s < 0 ? 0 : s, "#" + (16777216 + 65536 * i + 256 * a + s).toString(16).slice(1);
}

function hA(e) {
  const t = e || lA;
  return "linear-gradient(60deg, ".concat(t, " 0%, ").concat(pA(t, 40), " 100%)");
}

function fA(e) {
  const t = e || lA;
  return ["drop-shadow(0px 0px 3px ".concat(t, ")"), "drop-shadow(0px 0px 6px ".concat(t, ")"), "drop-shadow(0px 0px 12px ".concat(t, ")"), "drop-shadow(0px 2px 4px rgba(0,0,0,0.55))"].join(" ");
}

function DA(e) {
  const t = e || uA;
  return ["drop-shadow(0px 0px 4px ".concat(t, ")"), "drop-shadow(0px 0px 8px ".concat(t, ")"), "drop-shadow(0px 0px 16px ".concat(t, ")"), "drop-shadow(0px 2px 4px rgba(0,0,0,0.55))"].join(" ");
}

const mA = "Inter";

const gA = "'Inter', 'SF Pro Display', -apple-system, 'Helvetica Neue', sans-serif";

const FA = 1.02;

const xA = .56;

const yA = 550;

const bA = "-0.02em";

const CA = .1;

const vA = "drop-shadow(0 .04em .14em rgba(0,10,25,.55)) drop-shadow(0 0 .22em rgba(200,236,255,.35))";

const EA = "linear-gradient(#ffffff, #f3faff)";

const wA = 900;

const AA = "-0.025em";

const kA = "drop-shadow(0 .045em .015em rgba(6,38,88,.6)) drop-shadow(0 0 .06em rgba(150,232,255,.5)) drop-shadow(0 0 .32em rgba(84,196,255,.6))";

const BA = "linear-gradient(180deg, rgba(255,255,255,.10), rgba(255,255,255,0) 40%, rgba(0,40,110,.12)), linear-gradient(58deg, #4faff3 0%, #56bcf6 9%, #5fcaf5 17%, #7af0f7 26%, #6bdcf4 33%, #57c0f6 41%, #5ac5f4 50%, #70e4f3 58%, #7cf4f2 65%, #6ad9ef 72%, #56bcf5 82%, #52b4f6 91%, #4eacf2 100%)";

const SA = e => ({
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

const jA = [[0, .04], [9, .22], [17, .42], [26, .94], [33, .67], [41, .28], [50, .35], [58, .78], [65, 1], [72, .63], [82, .22], [91, .11], [100, 0]];

const MA = e => {
  const t = String(e).replace("#", "");
  return [0, 2, 4].map(e => parseInt(t.slice(e, e + 2), 16));
};

const TA = (e, t, n) => {
  const o = MA(e),
    r = MA(t);
  return "#".concat(o.map((e, t) => Math.round(e + (r[t] - e) * n).toString(16).padStart(2, "0")).join(""));
};

const _A = (e, t) => "rgba(".concat(e.join(","), ",").concat(t, ")");

const IA = e => {
  let t = e.deep,
    n = e.light,
    o = e.shade,
    r = e.rim,
    i = e.glow,
    a = e.halo;
  return {
    l1Fill: EA,
    l2Fill: "linear-gradient(180deg, rgba(255,255,255,.10), rgba(255,255,255,0) 40%, ".concat(_A(o, .12), "), ") + "linear-gradient(58deg, ".concat(jA.map(e => {
      let o = p(e, 2),
        r = o[0],
        i = o[1];
      return "".concat(TA(t, n, i), " ").concat(r, "%");
    }).join(", "), ")"),
    l2Filter: "drop-shadow(0 .045em .015em ".concat(_A(o, .6), ") drop-shadow(0 0 .06em ").concat(_A(r, .5), ") ") + "drop-shadow(0 0 .32em ".concat(_A(i, .6), ")"),
    l1Filter: "drop-shadow(0 .04em .14em rgba(0,10,25,.55)) drop-shadow(0 0 .22em ".concat(_A(a, .35), ")")
  };
};

const zA = "aqua";

const LA = [{
  id: "aqua",
  name: "Aqua",
  deep: "#4eacf2",
  light: "#7cf4f2",
  l1Fill: EA,
  l2Fill: BA,
  l2Filter: kA,
  l1Filter: vA
}, g(g({
  id: "green",
  name: "Green"
}, IA({
  deep: "#1fb04f",
  light: "#b4f77c",
  shade: [4, 60, 24],
  rim: [180, 255, 190],
  glow: [60, 220, 110],
  halo: [205, 255, 215]
})), {}, {
  deep: "#1fb04f",
  light: "#b4f77c"
}), g(g({
  id: "red",
  name: "Red"
}, IA({
  deep: "#e0202f",
  light: "#ff8f84",
  shade: [90, 6, 14],
  rim: [255, 175, 170],
  glow: [255, 60, 75],
  halo: [255, 210, 210]
})), {}, {
  deep: "#e0202f",
  light: "#ff8f84"
}), g(g({
  id: "yellow",
  name: "Yellow"
}, IA({
  deep: "#f2b705",
  light: "#fff47a",
  shade: [92, 62, 0],
  rim: [255, 246, 170],
  glow: [255, 205, 40],
  halo: [255, 245, 200]
})), {}, {
  deep: "#f2b705",
  light: "#fff47a"
}), g(g({
  id: "orange",
  name: "Orange"
}, IA({
  deep: "#f46a0c",
  light: "#ffc463",
  shade: [100, 38, 0],
  rim: [255, 215, 160],
  glow: [255, 135, 35],
  halo: [255, 225, 195]
})), {}, {
  deep: "#f46a0c",
  light: "#ffc463"
}), g(g({
  id: "pink",
  name: "Pink"
}, IA({
  deep: "#e8358f",
  light: "#ffa8dc",
  shade: [90, 10, 50],
  rim: [255, 190, 230],
  glow: [255, 90, 180],
  halo: [255, 215, 235]
})), {}, {
  deep: "#e8358f",
  light: "#ffa8dc"
}), g(g({
  id: "purple",
  name: "Purple"
}, IA({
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

const PA = "#ffffff";

const NA = e => /^#[0-9a-f]{6}$/i.test(String(e || ""));

const WA = e => {
  const t = e && e.editorColor || zA,
    n = LA.find(e => e.id === t) || LA[0],
    o = NA(e && e.editorMainColor) ? e.editorMainColor : null,
    r = NA(e && e.editorShineColor) ? e.editorShineColor : null,
    i = NA(e && e.editorTextColor) ? e.editorTextColor : null;
  let a = n;
  if (o && o.toLowerCase() !== n.deep || r && r.toLowerCase() !== n.light) {
    const e = o || n.deep,
      t = r || n.light;
    a = g(g(g({}, n), IA({
      deep: e,
      light: t,
      shade: MA(TA(e, "#000000", .7)),
      rim: MA(TA(t, "#ffffff", .45)),
      glow: MA(TA(e, t, .3)),
      halo: MA(TA(t, "#ffffff", .6))
    })), {}, {
      l1Filter: n.l1Filter,
      deep: e,
      light: t
    });
  }
  return i && i.toLowerCase() !== PA && (a = g(g({}, a), {}, {
    l1Fill: "linear-gradient(".concat(i, ", ").concat(TA(i, a.light, .06), ")")
  })), g(g({}, a), {}, {
    text: i || PA
  });
};

const OA = (e, t) => e ? "editorPop calc(.65s * var(--entrance-scale, 1)) cubic-bezier(.2,.8,.2,1) ".concat(t, "s both") : "editorRise calc(.5s * var(--entrance-scale, 1)) cubic-bezier(.2,.8,.2,1) ".concat(t, "s both");

const UA = "#76ff03";

const HA = "#d0d0d0";

const VA = e => Math.min(255, Math.max(0, e));

function GA(e, t) {
  const n = String(e || "").replace(/^#/, "");
  if (n.length < 6) return e;
  let o = parseInt(n.slice(0, 2), 16),
    r = parseInt(n.slice(2, 4), 16),
    i = parseInt(n.slice(4, 6), 16);
  o = VA(o + o * t / 100), r = VA(r + r * t / 100), i = VA(i + i * t / 100);
  const a = e => Math.round(e).toString(16).padStart(2, "0");
  return "#".concat(a(o)).concat(a(r)).concat(a(i));
}

function qA(e) {
  const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  return t ? "".concat(parseInt(t[1], 16), ", ").concat(parseInt(t[2], 16), ", ").concat(parseInt(t[3], 16)) : "118, 255, 3";
}

function ZA(e) {
  const t = e || UA;
  return {
    light: GA(t, 35),
    base: t,
    dark: GA(t, -30),
    glow: qA(t)
  };
}

function YA(e) {
  const t = ZA(e),
    n = t.light,
    o = t.base,
    r = t.dark;
  return ["linear-gradient(115deg,\n      transparent 18%,\n      rgba(255,255,255,0.15) 22%,\n      rgba(255,255,255,0.85) 25%,\n      rgba(255,255,255,0.15) 28%,\n      transparent 34%,\n      transparent 60%,\n      rgba(255,255,255,0.15) 64%,\n      rgba(255,255,255,0.85) 67%,\n      rgba(255,255,255,0.15) 70%,\n      transparent 76%)", "linear-gradient(180deg, ".concat(n, " 0%, ").concat(o, " 50%, ").concat(r, " 100%)")].join(", ");
}

function QA(e) {
  const t = ZA(e).glow;
  return "drop-shadow(0 0 8px rgba(".concat(t, ", 0.7)) drop-shadow(0 2px 3px rgba(0,0,0,0.6))");
}

const KA = "#FF8F00";

const XA = "#FFFFFF";

function $A(e) {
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

function JA(e, t, n) {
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

function ek(e) {
  const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  return t ? "".concat(parseInt(t[1], 16), ", ").concat(parseInt(t[2], 16), ", ").concat(parseInt(t[3], 16)) : "230, 81, 0";
}

function tk(e) {
  const t = e || KA;
  if (t.toLowerCase() === KA.toLowerCase()) return {
    top: "#FFA726",
    mid: "#FF8F00",
    low: "#E65100",
    bottom: "#D84315"
  };
  const n = $A(t),
    o = n.h,
    r = n.s,
    i = n.l;
  return {
    top: JA(o + 4, r, Math.min(100, i + 7)),
    mid: t,
    low: JA(o - 13, r, Math.max(0, i - 5)),
    bottom: JA(o - 18, r, Math.max(0, i - 4))
  };
}

function nk(e, t) {
  const n = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  if (!n) return "255, 255, 255";
  const o = e => Math.min(255, Math.max(0, parseInt(e, 16) + (255 - parseInt(e, 16)) * t));
  return "".concat(Math.round(o(n[1])), ", ").concat(Math.round(o(n[2])), ", ").concat(Math.round(o(n[3])));
}

function ok(e, t, n) {
  const o = e ? String(e).trim().length : 6,
    r = Math.max(1, Math.round(o / 3)),
    i = function (e, t) {
      if (t) return {
        edge: ek(t),
        center: nk(t, .35)
      };
      const n = e || KA;
      if (n.toLowerCase() === KA.toLowerCase()) return {
        edge: "255, 245, 100",
        center: "255, 255, 180"
      };
      const o = $A(n),
        r = JA(o.h, o.s, 74);
      return {
        edge: ek(r),
        center: nk(r, .4)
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
  const s = tk(t),
    l = s.top,
    u = s.mid,
    c = s.low,
    d = s.bottom,
    p = "linear-gradient(180deg, ".concat(l, " 0%, ").concat(u, " 45%, ").concat(c, " 85%, ").concat(d, " 100%)");
  return [...a, p].join(", ");
}

function rk(e) {
  const t = e || KA,
    n = t.toLowerCase() === KA.toLowerCase() ? "230, 81, 0" : ek(tk(t).low);
  return "drop-shadow(0 3px 8px rgba(".concat(n, ", 0.55)) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.5))");
}

const ik = "#04aefc";

const ak = "#FFFFFF";

const sk = .045;

function uk(e, t) {
  if (!t) return "0px 0px 12px ".concat(dk(e || ak, .35));
  const n = e || ik;
  return "0px 0px 8px ".concat(n, "66, 0px 0px 16px ").concat(n, "44");
}

function ck(e, t) {
  if (!t) return "drop-shadow(0 0 6px ".concat(dk(e || ak, .35), ")");
  const n = e || ik;
  return "drop-shadow(0 0 4px ".concat(n, "66) drop-shadow(0 0 8px ").concat(n, "44)");
}

function dk(e, t) {
  const n = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
  return n ? "rgba(".concat(parseInt(n[1], 16), ", ").concat(parseInt(n[2], 16), ", ").concat(parseInt(n[3], 16), ", ").concat(t, ")") : "rgba(255, 255, 255, ".concat(t, ")");
}

function pk(e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
  const n = Array.isArray(e) ? e : [],
    o = e => {
      var n;
      return String(null !== (n = t(e)) && void 0 !== n ? n : "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;
    },
    r = [];
  for (let i = 0; i < n.length; i += 1) {
    const e = o(n[i]) <= 2,
      t = r[r.length - 1];
    e && t && t.length < 2 ? t.push(n[i]) : e && i < n.length - 1 ? (r.push([n[i], n[i + 1]]), i += 1) : r.push([n[i]]);
  }
  return r;
}

function hk(e) {
  const t = pk(e, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e),
    n = [];
  for (let o = 0; o < t.length; o += 3) {
    const e = t.slice(o, o + 3);
    n.push([e[0] || [], e[1] || [], e[2] || []]);
  }
  return n;
}

const fk = "#9EFF12";

const Dk = "#FFFFFF";

function mk(e) {
  const t = e || fk;
  return "linear-gradient(0deg, ".concat(t, ", ").concat(t, ")");
}

function gk(e) {
  const t = function (e) {
    const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(String(e || ""));
    return t ? "".concat(parseInt(t[1], 16), ", ").concat(parseInt(t[2], 16), ", ").concat(parseInt(t[3], 16)) : "158, 255, 18";
  }(e);
  return "drop-shadow(0 0 4px rgba(".concat(t, ", 0.5)) drop-shadow(0 1px 3px rgba(0, 0, 0, 0.8))");
}

const Fk = {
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

const xk = ["blue", "yellow", "purple", "green", "white"];

const yk = "blue";

function bk(e, t) {
  const n = "".concat(e, "|").concat(Math.round(1e3 * (Number(t) || 0)));
  let o = 2166136261;
  for (let r = 0; r < n.length; r += 1) o ^= n.charCodeAt(r), o = Math.imul(o, 16777619);
  return o >>> 0;
}

function Ck(e, t, n) {
  if (e && e.gamerDynamicColor) {
    const e = xk[bk(t, n) % xk.length];
    return Fk[e] || Fk[yk];
  }
  return Fk[e && e.gamerColor || yk] || Fk[yk];
}

function vk(e) {
  const t = e || Fk[yk];
  return "linear-gradient(180deg, ".concat(t.top, " 0%, ").concat(t.mid, " 50%, ").concat(t.bot, " 100%)");
}

function Ek(e) {
  let t = e.text;
  const n = vk(e.palette),
    o = {
      fontFamily: "'Fredoka', 'Fredoka One', 'Inter', sans-serif",
      fontWeight: 700,
      letterSpacing: "-0.005em",
      whiteSpace: "nowrap",
      lineHeight: 1.1
    };
  return (0, Ky.jsxs)("span", {
    style: g(g({
      position: "relative",
      display: "inline-block"
    }, o), {}, {
      filter: "drop-shadow(0 0.067em 0.117em rgba(0,0,0,0.65))"
    }),
    children: [(0, Ky.jsx)("span", {
      "aria-hidden": "true",
      style: g({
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
    }), (0, Ky.jsx)("span", {
      "aria-hidden": "true",
      style: g({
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
    }), (0, Ky.jsx)("span", {
      style: g({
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

const Ak = "Dancing Script";

const kk = "#F472B6";

const Bk = "#FFFFFF";

const Sk = e => String(e || "").toLowerCase().includes("playfair");

function jk(e) {
  const t = e && e.cursiveColor || kk,
    n = e && e.cursiveFont || Ak;
  return {
    display: "inline-block",
    fontFamily: "'".concat(n, "', cursive"),
    fontStyle: Sk(n) ? "italic" : "normal",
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

function Mk(e) {
  const t = e && e.color || Bk;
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

function Tk(e, t) {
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

const _k = [{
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

const Lk = {
  underline: "hwUnderline",
  circle: "hwCircle",
  highlight: "hwHighlight",
  shake: "hwShake"
};

const Pk = e => {
  let t = 2166136261;
  const n = String(e || "");
  for (let o = 0; o < n.length; o += 1) t ^= n.charCodeAt(o), t = Math.imul(t, 16777619);
  return t >>> 0;
};

function Nk(e, t, n) {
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
    s = a[Pk(t) % a.length],
    l = new Set([s]);
  if (o.length >= 3 && Pk("".concat(t, "#2")) % 2 === 0) {
    const e = (a.length > 1 ? a : o.map((e, t) => t)).filter(e => e !== s);
    e.length && l.add(e[Pk("".concat(t, "#3")) % e.length]);
  }
  return l;
}

function Wk(e, t, n, o, r) {
  const i = {};
  if (n) {
    let n = t && t.hwStyle || e && e.handwrittenMark || "mixed";
    if ("mixed" === n) {
      const e = String(o || ""),
        t = e.lastIndexOf(":"),
        i = t >= 0 ? e.slice(0, t) : e,
        a = t >= 0 ? Number(e.slice(t + 1)) : NaN,
        s = r && Number.isFinite(a) ? [...r].sort((e, t) => e - t).indexOf(a) : -1;
      n = (s >= 0 ? Pk("hw:".concat(i)) + s : Pk("hw:".concat(e))) % 2 ? "shake" : "circle";
    }
    i[Lk[n] || "hwUnderline"] = !0, e && !0 === e.handwrittenBold && (i.hwBold = !0);
  }
  return t && _k.forEach(e => {
    let n = e.key;
    void 0 !== t[n] && (i[n] = !!t[n]);
  }), i;
}

const Rk = "polygon(.16em 0, calc(100% - .26em) 0, 100% 30%, calc(100% - .2em) 52%, calc(100% - .09em) 76%, calc(100% - .24em) 100%, .16em 100%, 0 88%, .17em 69%, 0 50%, .17em 31%, 0 12%)";

const Ok = {
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  vectorEffect: "non-scaling-stroke"
};

function Uk(e) {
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
    h = i ? g({
      animationDelay: "".concat(s, "s")
    }, u || {}) : void 0;
  return (0, Ky.jsxs)("span", {
    style: {
      position: "relative",
      display: "inline-block",
      isolation: "isolate",
      transform: d.hwItalic ? "skewX(-8deg)" : void 0
    },
    children: [d.hwHighlight && (0, Ky.jsx)("span", {
      "aria-hidden": "true",
      style: {
        position: "absolute",
        left: "-0.24em",
        right: "-0.3em",
        top: "0.2em",
        bottom: "0.12em",
        zIndex: -1,
        background: o,
        clipPath: Rk,
        WebkitClipPath: Rk
      }
    }), d.hwShake ? (0, Ky.jsx)("span", {
      className: i ? "hw-shake" : void 0,
      style: g({
        display: "inline-block",
        filter: "drop-shadow(0 0 0.12em currentColor) drop-shadow(0 0 0.28em rgba(255,255,255,0.35))"
      }, i ? g({
        animationDelay: "".concat(s, "s")
      }, u || {}) : null),
      children: c
    }) : c, d.hwUnderline && (0, Ky.jsxs)("svg", {
      className: p,
      "aria-hidden": "true",
      viewBox: "0 0 100 16",
      preserveAspectRatio: "none",
      style: g({
        position: "absolute",
        left: "4%",
        width: "94%",
        top: "76%",
        height: "0.36em",
        overflow: "visible",
        pointerEvents: "none"
      }, h),
      children: [(0, Ky.jsx)("path", {
        d: "M1,11 C16,7.6 46,5 80,4.3 C90,4.1 96,4.3 99,4.8",
        style: g(g({}, Ok), {}, {
          stroke: o,
          strokeWidth: "0.075em"
        })
      }), (0, Ky.jsx)("path", {
        d: "M99,4.8 C82,6.6 54,8.6 20,12.4",
        style: g(g({}, Ok), {}, {
          stroke: o,
          strokeWidth: "0.05em"
        })
      })]
    }), d.hwCircle && (0, Ky.jsx)("svg", {
      className: p,
      "aria-hidden": "true",
      viewBox: "0 0 100 64",
      preserveAspectRatio: "none",
      style: g({
        position: "absolute",
        left: "-20%",
        width: "140%",
        top: "-22%",
        height: "144%",
        overflow: "visible",
        pointerEvents: "none"
      }, h),
      children: (0, Ky.jsx)("path", {
        d: "M22 56 C4 46 6 18 38 9 C64 2 94 10 96 28 C98 48 70 60 44 59 C20 58 4 46 10 30 C15 17 34 9 50 8",
        style: g(g({}, Ok), {}, {
          stroke: o,
          strokeWidth: "0.06em"
        })
      })
    })]
  });
}

const Hk = "#FFFFFF";

const Vk = "#E50012";

const qk = [3, 2, 4];

const Zk = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const Yk = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4;
  const o = e => String(t(e) || ""),
    r = e.length,
    i = [];
  let a = 0;
  const s = Math.max(1, Math.min(10, parseInt(n, 10) || 4)),
    l = (e => {
      const t = qk.filter(t => t <= e);
      for (let n = 5; n <= e; n += 1) t.push(n);
      return t.length ? t : [Math.max(1, e)];
    })(s),
    u = s <= 4 ? 18 : 5 * s,
    c = (t, n) => {
      let r = 0;
      for (let i = 0; i < n; i += 1) r += o(e[t + i]).length;
      return n <= 2 || r <= u;
    },
    d = t => {
      const n = r - t;
      if (n <= 0) return 0;
      for (const r of l) if (!(r > n) && c(t, r) && Zk(o(e[t + r - 1])) >= 4) return r;
      for (const e of l) if (e <= n && c(t, e)) return e;
      return Math.min(n, s);
    },
    p = t => {
      const n = r - t;
      if (n <= 0) return 0;
      let i = 0,
        a = 0;
      for (; i < s && i < n;) {
        const n = o(e[t + i]).length;
        if (i >= 2 && a + n > u) break;
        a += n, i += 1;
      }
      return Math.max(1, i);
    };
  for (; a < r;) {
    const t = d(a);
    if (t <= 0) break;
    const n = e.slice(a, a + t);
    a += t;
    const o = a < r ? p(a) : 0,
      s = o > 0 ? e.slice(a, a + o) : [];
    a += o, i.push({
      line1: n,
      line2: s
    });
  }
  return i;
};

const dB = "#8af7ff";

const pB = "#ffffff";

const hB = "#ffffff";

const fB = e => String(e).replace(/[^a-zA-Z]/g, "").length;

function DB(e, t) {
  if (!e.length) return null;
  let n = 0,
    o = -1;
  e.forEach((e, t) => {
    const r = fB(e);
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
    const e = fB(u[u.length - 1]);
    e >= 3 && e <= 9 && (d = u.pop());
  }
  if (!d && c.length) {
    const e = fB(c[0]);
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

function mB(e) {
  let t = e.text,
    n = e.heroColor,
    r = void 0 === n ? dB : n,
    i = e.contextColor,
    a = void 0 === i ? pB : i,
    s = e.tuckColor,
    l = void 0 === s ? hB : s,
    u = e.className,
    c = e.style,
    d = e.wrapWord,
    p = e.heroPick,
    h = e.wordDelays;
  const f = DB(String(t).replace(/\n/g, " ").split(/\s+/).filter(Boolean), p);
  if (!f) return null;
  const D = f.topWords,
    m = f.hero,
    F = f.heroWords,
    x = f.bottomWords,
    y = f.lWord,
    b = f.rWord;
  let C = 0;
  let v = 0;
  const E = (e, t) => {
      const n = Array.isArray(h) ? Number(h[e]) : NaN;
      return Number.isFinite(n) && n >= 0 ? n : t;
    },
    w = (e, t, n) => {
      const o = C;
      C += .1;
      const r = v++,
        i = E(r, o),
        a = (0, Ky.jsx)("span", {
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
    B = (F && F.length ? F : [m]).map((e, t) => {
      const n = v++,
        o = C;
      return C += .1, {
        word: e,
        idx: n,
        delay: E(n, o),
        key: "hero".concat(t)
      };
    }),
    S = b ? w(b, "r") : null,
    j = x.map((e, t) => w(e, "b".concat(t)));
  return (0, Ky.jsxs)("span", {
    className: "spotlight-hero".concat(u ? " ".concat(u) : ""),
    style: g({
      color: r
    }, c),
    children: [A.length > 0 && (0, Ky.jsx)("span", {
      className: "spotlight-context spotlight-tc",
      style: {
        color: a
      },
      children: A
    }), k && (0, Ky.jsx)("span", {
      className: "spotlight-context spotlight-l",
      style: {
        color: l
      },
      children: k
    }), B.map((e, t) => {
      const n = (0, Ky.jsx)("span", {
          className: "spotlight-pop spotlight-hero-text",
          style: {
            animationDelay: "".concat(e.delay, "s")
          },
          children: e.word
        }, e.key),
        r = d ? d(n, e.idx, e.word, !0, e.key) : n;
      return 0 === t ? r : (0, Ky.jsxs)(o.Fragment, {
        children: [" ", r]
      }, "".concat(e.key, "_s"));
    }), S && (0, Ky.jsx)("span", {
      className: "spotlight-context spotlight-r",
      style: {
        color: l
      },
      children: S
    }), j.length > 0 && (0, Ky.jsx)("span", {
      className: "spotlight-context spotlight-bc",
      style: {
        color: a
      },
      children: j
    })]
  });
}

const gB = "cook-in-pop";

const FB = {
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

const xB = /[\u0900-\u0dff\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]/;

function yB(e) {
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
    g = void 0 === m ? {} : m,
    F = e.editable,
    x = void 0 !== F && F,
    y = e.selectedKey,
    b = void 0 === y ? null : y,
    C = e.onWordDown,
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
  const _ = w || "cook-mask-".concat(D),
    I = .88 * i,
    z = [];
  let L = 0;
  return T.forEach((e, t) => {
    e.forEach((n, o) => {
      const r = "".concat(D, ":").concat(L),
        a = g[r] || null,
        l = (c = t, p = T.length, f = o, m = e.length, {
          xPct: 50 + 34 * (f - (m - 1) / 2),
          yPct: 50 + 26 * (c - (p - 1) / 2)
        });
      var c, p, f, m;
      const F = a && "number" === typeof a.dx ? a.dx : 0,
        y = a && "number" === typeof a.dy ? a.dy : 0,
        C = a && "number" === typeof a.scale ? a.scale : 1,
        v = l.xPct + F,
        E = l.yPct + y,
        w = (e => "uppercase" === h ? e.toUpperCase() : "lowercase" === h ? e.toLowerCase() : e)(n),
        A = ((e, t, n) => {
          const o = Math.max(1, e.length) * t * .66,
            r = n > 1 ? I / n : I;
          return o > r ? t * (r / o) : t;
        })(w, d, e.length),
        B = k && "number" === typeof k[L] ? k[L] : 0,
        j = S && S(L) || gB;
      var _;
      z.push({
        key: r,
        word: w,
        x: v / 100 * i,
        y: E / 100 * s,
        size: A * C,
        font: a && a.fontFamily || u,
        complex: (_ = w, xB.test(String(_))),
        selected: x && b === r,
        delay: B,
        animCls: j,
        capSeek: M ? M(B) : null
      }), L += 1;
    });
  }), (0, Ky.jsxs)("div", {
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
      return (0, Ky.jsxs)("svg", {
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
        children: [(0, Ky.jsx)("defs", {
          children: (0, Ky.jsxs)("mask", {
            id: _,
            children: [(0, Ky.jsx)("rect", {
              x: -e,
              y: -e,
              width: t,
              height: n,
              fill: "white"
            }), z.map(e => (0, Ky.jsx)("text", {
              x: e.x,
              y: e.y,
              fill: "black",
              textAnchor: "middle",
              dominantBaseline: "central",
              style: {
                fontFamily: cF("'".concat(e.font, "', 'Archivo Black', sans-serif")),
                fontWeight: 900,
                fontSize: "".concat(e.size, "px"),
                letterSpacing: e.complex ? "normal" : "-0.04em"
              },
              children: e.word
            }, e.key))]
          })
        }), (0, Ky.jsx)("rect", {
          x: -e,
          y: -e,
          width: t,
          height: n,
          fill: "#000000",
          mask: "url(#".concat(_, ")")
        })]
      });
    })(), x && z.map(e => {
      const t = Math.max(40, e.word.length * e.size * .6),
        n = 1.1 * e.size;
      return (0, Ky.jsx)("div", {
        "data-export-exclude": "1",
        "data-solo-key": e.key,
        onMouseDown: C ? t => C(t, e.key) : void 0,
        onTouchStart: v || C ? t => (v || C)(t, e.key) : void 0,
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
        children: e.selected && E && (0, Ky.jsx)("div", {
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

const bB = e => {
  const t = String(e || "").trim().replace(/^['"]|['"]$/g, "");
  return t ? /^(sans-serif|serif|monospace|cursive|fantasy|system-ui)$/i.test(t) ? t : "'".concat(t, "'") : "";
};

const CB = e => String(e || "").split(",").map(e => e.trim().replace(/^['"]|['"]$/g, "")).filter(e => e && !/^(sans-serif|serif|monospace|cursive|fantasy|system-ui)$/i.test(e));

const vB = "undefined" !== typeof navigator && (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "") || /Macintosh/.test(navigator.userAgent || "") && (navigator.maxTouchPoints || 0) > 1);

function EB(e) {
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
    F = e.lightHex,
    x = e.darkHex,
    y = e.subColor,
    b = e.fontFamily,
    C = void 0 === b ? "Montserrat" : b,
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
    _ = e.mainScale,
    I = void 0 === _ ? null : _,
    z = e.subPlacement,
    L = void 0 === z ? "center" : z,
    P = e.bpMain,
    N = void 0 === P || P;
  const W = (0, o.useRef)(null),
    R = Number(I) > 0 ? Number(I) : T ? 1.62 : 1.32,
    O = Number(I) > 0 ? 1.75 * Number(I) / 1.32 : 1.75,
    U = Math.max(0, (Number.isFinite(Number(m)) ? Number(m) : u) - u),
    H = {
      animationDelay: "".concat(U, "s")
    },
    V = p((0, o.useState)(!1), 2),
    G = V[0],
    q = V[1],
    Z = p((0, o.useState)(!1), 2),
    Y = Z[0],
    Q = Z[1],
    K = (0, o.useRef)(!1),
    X = (0, o.useRef)(0),
    $ = (0, o.useRef)(!1),
    J = (0, o.useRef)(null),
    ee = (0, o.useRef)(i),
    te = (0, o.useRef)(s);
  ee.current = i, te.current = s;
  const ne = "".concat(i.join("\x01"), "\x02").concat(s.map(e => "".concat(null === e || void 0 === e ? void 0 : e.start, ":").concat(null === e || void 0 === e ? void 0 : e.end)).join("\x01")),
    oe = (0, o.useRef)(null),
    re = (0, o.useMemo)(() => ex(F), [F]),
    ie = (0, o.useMemo)(() => ex(x), [x]),
    ae = (0, o.useMemo)(() => {
      const e = ex(F) || {
          r: 125,
          g: 125,
          b: 125
        },
        t = ex(x) || {
          r: 35,
          g: 35,
          b: 35
        },
        n = (e, t) => Math.round((Number(e) + Number(t)) / 2);
      return "rgb(".concat(n(e.r, t.r), ", ").concat(n(e.g, t.g), ", ").concat(n(e.b, t.b), ")");
    }, [F, x]),
    se = (0, o.useMemo)(() => (e, t) => {
      const n = String(e);
      return "uppercase" === A ? n.toUpperCase() : "lowercase" === A ? n.toLowerCase() : t ? n.replace(/\S+/g, e => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()) : n.toLowerCase();
    }, [A]),
    le = (0, o.useMemo)(() => se(n, !0), [se, n]),
    ue = (0, o.useMemo)(() => i.map(e => se(e, !1)).join(" "), [se, i]),
    ce = (0, o.useMemo)(() => Gy(le) && cF(C, le) || "".concat(C, ", Montserrat, sans-serif"), [C, le]),
    de = p((0, o.useState)(0), 2),
    pe = de[0],
    he = de[1];
  (0, o.useEffect)(() => {
    const e = "undefined" !== typeof document ? document.fonts : null;
    if (!e) return;
    let t = !0;
    const n = () => {
      t && he(e => e + 1);
    };
    return e.ready && e.ready.then(n).catch(() => {}), e.addEventListener && e.addEventListener("loadingdone", n), () => {
      t = !1, e.removeEventListener && e.removeEventListener("loadingdone", n);
    };
  }, []);
  const fe = (0, o.useMemo)(() => {
      const e = String(le).length * R * (Gy(le) ? .95 : .62) + .5;
      try {
        const t = document.createElement("canvas").getContext("2d");
        t.font = "900 100px ".concat(ce);
        const n = t.measureText(le).width;
        return Number.isFinite(n) && n > 0 ? n / 100 * R + .5 : e;
      } catch (t) {
        return e;
      }
    }, [le, ce, R, pe]),
    De = (0, o.useMemo)(() => Gy(ue) && cF(E, ue) || "".concat(E, ", Inter, sans-serif"), [E, ue]);
  (0, o.useEffect)(() => {
    if ("undefined" === typeof document || !document.fonts || !document.fonts.load) return;
    const e = [];
    le && CB(ce).forEach(t => e.push(["900 40px ".concat(bB(t)), le])), ue && CB(De).forEach(t => e.push(["".concat(T ? 800 : 400, " 40px ").concat(bB(t)), ue])), e.forEach(e => {
      let t = p(e, 2),
        n = t[0],
        o = t[1];
      try {
        document.fonts.load(n, o).catch(() => {});
      } catch (r) {}
    });
  }, [ce, De, le, ue, T]);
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
          }(t, r, function (e) {
            for (let t = e && e.parentElement; t && t !== document.body; t = t.parentElement) if ("absolute" === getComputedStyle(t).position) return t.parentElement ? t.parentElement.getBoundingClientRect() : null;
            return null;
          }(e));
        if (!c) return !1;
        e.width !== s && (e.width = s), e.height !== l && (e.height = l), u.clearRect(0, 0, s, l), u.textAlign = "left", u.textBaseline = "alphabetic";
        const d = r.width > 0 ? s / r.width : a,
          p = r.height > 0 ? r.height / O : parseFloat(getComputedStyle(e).fontSize) || 40,
          h = se(n, !0);
        let f = Math.round(p * R * d);
        u.font = "900 ".concat(f, "px ").concat(ce);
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
          g = m.cssW;
        const F = t.getBoundingClientRect();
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
        const b = y && y.parentElement ? y.parentElement.getBoundingClientRect().width : 0,
          C = Math.max(F.width || 0, b || 0) || r.width || 0,
          v = Math.max(8, .9 * C - x - .5 * p);
        v > 0 && g > v && (f = Math.max(2, Math.round(f * (v / g))), u.font = "900 ".concat(f, "px ").concat(ce), m = D(), g = m.cssW);
        {
          const e = Math.round(.72 * l),
            t = u.measureText(h),
            n = t.actualBoundingBoxAscent,
            o = t.actualBoundingBoxDescent;
          if (Number.isFinite(n) && n > 0) {
            const t = Math.min(e / n, Number.isFinite(o) && o > 0 ? (l - e) / o : 1 / 0);
            Number.isFinite(t) && t < 1 && (f = Math.max(2, Math.floor(f * t * .97)), u.font = "900 ".concat(f, "px ").concat(ce), m = D(), g = m.cssW);
          }
        }
        const E = g / p + .5,
          w = r.width || g;
        g > 0 && w > 0 && g > w && (f = Math.max(2, Math.floor(f * (.98 * w) / g)), u.font = "900 ".concat(f, "px ").concat(ce), m = D(), g = m.cssW);
        const A = T ? .035 * f : 0,
          k = F.width || r.width || 1,
          S = F.height || r.height || 1,
          j = s / 2,
          M = (r.left + r.width / 2 - F.left) / k,
          _ = (r.top + .72 * r.height - F.top) / S,
          I = f / d / S;
        e.setAttribute("data-estate-geom", "".concat(M.toFixed(5), ",").concat(_.toFixed(5), ",").concat(I.toFixed(5))), e.setAttribute("data-estate-fontpx", (f / d).toFixed(2)), e.setAttribute("data-estate-fontfam", ce);
        {
          const t = getComputedStyle(e).animationDuration || "",
            n = t.endsWith("ms") ? parseFloat(t) / 1e3 : parseFloat(t);
          Number.isFinite(n) && n > 0 && e.setAttribute("data-estate-entry-sec", n.toFixed(4));
        }
        e.setAttribute("data-estate-bolden", (A / f || 0).toFixed(4));
        const z = parseFloat(e.dataset.estateWidthEm),
          L = Math.ceil(4 * E) / 4;
        (!Number.isFinite(z) || L > z || z - L >= .5) && (e.dataset.estateWidthEm = L.toFixed(4), e.style.width = "".concat(L.toFixed(2), "em"));
        const P = oe.current;
        if (P) {
          const e = .58 * p;
          u.font = "".concat(T ? 800 : 400, " ").concat(e, "px ").concat(De);
          const t = u.measureText("Hxg"),
            n = t.fontBoundingBoxAscent,
            o = t.fontBoundingBoxDescent;
          if (Number.isFinite(n) && Number.isFinite(o)) {
            const t = (Gy(ue) ? .5 : 0) * p + (e - (n + o)) / 2 + n,
              r = P.getBoundingClientRect().height || .9 * p;
            r > 0 && P.setAttribute("data-estate-subbase", (t / r).toFixed(4));
          }
        }
        u.font = "900 ".concat(f, "px ").concat(ce), bx(u, {
          text: h,
          cx: j,
          baselineY: Math.round(.72 * l),
          font: "900 ".concat(f, "px ").concat(ce),
          light: re,
          dark: ie,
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
    const g = () => {
      if (o) return;
      const n = W.current,
        i = t && t.current,
        F = a(),
        x = !B && !!n && ((e, t) => {
          if (!D && t - m < 250) return !1;
          m = t;
          let n = !1;
          try {
            n = "hidden" === getComputedStyle(e).visibility;
          } catch (o) {
            n = !1;
          }
          return D && !n && (l = ""), D = n, n;
        })(n, F),
        y = !B && F < s,
        b = n && i && !B && !y && !x,
        C = b ? ((e, t) => {
          const n = e.getBoundingClientRect(),
            o = t.getBoundingClientRect();
          return "".concat(n.width.toFixed(1), ",").concat(n.height.toFixed(1), ",").concat(n.left.toFixed(1), ",").concat(n.top.toFixed(1)) + "|".concat(o.width.toFixed(1), ",").concat(o.height.toFixed(1), ",").concat(o.left.toFixed(1), ",").concat(o.top.toFixed(1));
        })(n, i) : "",
        v = b ? ((e, t, n) => {
          const o = "undefined" !== typeof document && document.fonts ? document.fonts.status : "";
          return "".concat((t.currentTime || 0).toFixed(3), "|").concat(n, "|").concat(o);
        })(0, i, C) : "",
        E = "" !== C && "" !== c && C !== c,
        w = !B && E ? .6 : 1,
        A = !B && h && !E && !x && !y,
        k = "" !== v && C === c && v.slice(v.indexOf("|")) === l.slice(l.indexOf("|")),
        S = !B && (x || y || vB && !B && k && !A && F - p < 66 || "" !== v && v === l && !A);
      if (i && i.readyState >= 2 ? (X.current = 0, K.current && (K.current = !1, Q(!1))) : (X.current || (X.current = F), !B && F - X.current > 400 && !K.current && (K.current = !0, Q(!0))), n && i && i.readyState >= 2 && !S) {
        l = v, "" !== C && (c = C);
        let e = !1;
        try {
          e = !1 !== r(n, i, w);
        } catch (j) {
          e = !1;
        }
        if (e ? p = F : l = "", h = !B && w < 1, !B) {
          const e = a();
          s = e + Math.min(120, 3 * (e - F));
        }
        if (!$.current && n.width > 0 && n.height > 0) {
          $.current = !0;
          try {
            n.getContext("2d").getImageData(0, 0, 1, 1);
          } catch (M) {
            M && "SecurityError" === M.name && (console.warn("[estate] video is cross-origin \u2014 the canvas is tainted, so the blend cannot be captured. The preview is unaffected; cloud downloads bake the main word as a flat colour instead."), q(!0));
          }
        }
      }
      if (!B && i) {
        const e = Number(i.currentTime) || 0;
        e !== f && (f = e, (e => {
          const t = J.current,
            n = ee.current || [];
          if (!t || !n.length) return;
          const o = JF(e && Number.isFinite(e.currentTime) ? e.currentTime : u, te.current || [], u, d),
            r = o && n[o.idx] ? {
              word: se(n[o.idx], !1),
              xEm: o.xEm,
              op: o.op
            } : null;
          if (!r) return t.style.opacity = "0", void (t.textContent = "");
          t.textContent = r.word, t.style.transform = "translate(-50%, 0) translateX(".concat(r.xEm.toFixed(3), "em)"), t.style.opacity = r.op.toFixed(3);
        })(i));
      }
      e = requestAnimationFrame(g);
    };
    return e = requestAnimationFrame(g), () => {
      o = !0, cancelAnimationFrame(e);
    };
  }, [n, ne, u, d, F, x, C, E, ce, De, ue, A, re, ie, t, se, B, T, R, O]);
  const me = Y ? F : ae;
  return (0, Ky.jsxs)("span", {
    style: g({
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1,
      pointerEvents: "none"
    }, T ? {
      position: "relative"
    } : null),
    children: [G && B || Y ? (0, Ky.jsx)("span", {
      className: "anim-estate-mainword",
      "data-estate-mainword": "1",
      "data-estate-flat": "1",
      "data-bp-main": N ? "1" : void 0,
      "data-bp-unit": "1",
      "data-estate-text": se(n, !0),
      "data-estate-slot": f,
      "data-estate-light": F,
      "data-estate-dark": x,
      "data-estate-window": "".concat((u + U).toFixed(3), ",").concat(Number(d).toFixed(3)),
      style: g(g({
        display: "block",
        position: "relative",
        height: "".concat(O, "em"),
        width: "".concat(fe.toFixed(3), "em"),
        fontSize: "1em",
        lineHeight: "".concat(O, "em"),
        fontFamily: ce,
        fontWeight: 900,
        whiteSpace: "nowrap",
        textAlign: "center",
        color: me,
        WebkitTextFillColor: me
      }, H), B ? {
        filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
      } : {
        textShadow: "0 3px 10px rgba(0,0,0,0.55)"
      }),
      children: (0, Ky.jsx)("span", {
        style: {
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          fontSize: "".concat(R, "em"),
          lineHeight: "".concat((O / R).toFixed(4), "em")
        },
        children: se(n, !0)
      })
    }, f) : (0, Ky.jsx)("canvas", {
      ref: W,
      className: "anim-estate-mainword",
      "data-estate-mainword": "1",
      "data-bp-main": N ? "1" : void 0,
      "data-bp-unit": "1",
      "data-estate-text": se(n, !0),
      "data-estate-slot": f,
      "data-estate-light": F,
      "data-estate-dark": x,
      "data-estate-window": "".concat((u + U).toFixed(3), ",").concat(Number(d).toFixed(3)),
      style: g({
        display: "block",
        width: "".concat((Math.ceil(4 * fe) / 4).toFixed(2), "em"),
        height: "".concat(O, "em"),
        fontSize: "1em"
      }, H)
    }, f), i.length > 0 && (() => {
      const e = Gy(ue) ? .5 : 0,
        t = g({
          position: "absolute",
          left: "50%",
          top: "".concat((e / .58).toFixed(3), "em"),
          whiteSpace: "nowrap",
          willChange: "transform, opacity",
          fontFamily: De,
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
          const t = JF(e, s, u, d);
          return t && i[t.idx] ? {
            word: se(i[t.idx], !1),
            xEm: t.xEm,
            op: t.op
          } : null;
        })(j) : null;
      return (0, Ky.jsx)("span", {
        "data-bp-unit": "1",
        "data-estate-sub": "1",
        "data-estate-subcolor": y,
        "data-estate-subfont": De,
        "data-estate-subweight": T ? "800" : "400",
        "data-estate-subwords": JSON.stringify(i.map(e => se(e, !1))),
        "data-estate-subtimes": JSON.stringify(s.map(e => [Number(null === e || void 0 === e ? void 0 : e.start) || 0, Number(null === e || void 0 === e ? void 0 : e.end) || 0])),
        ref: oe,
        style: T ? g(g({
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
        children: B ? n ? (0, Ky.jsx)("span", {
          style: g(g({}, t), {}, {
            transform: "translate(-50%, 0) translateX(".concat(n.xEm.toFixed(3), "em)"),
            opacity: n.op
          }),
          children: n.word
        }) : null : (0, Ky.jsx)("span", {
          ref: J,
          style: g(g({}, t), {}, {
            opacity: 0
          })
        })
      });
    })()]
  });
}

const wB = "#FFED00";

const AB = "#FFFFFF";

const kB = 1 / 8;

const BB = (e, t) => "".concat((e / 128 / t).toFixed(4), "em");

const SB = {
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

const jB = {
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

const MB = 15 / 128;

const TB = -5 / 128;

const _B = ["punch-in-left", "punch-in-right", "punch-in-up"];

const IB = {
  "punch-in-left": "punch-out-left",
  "punch-in-right": "punch-out-right",
  "punch-in-up": "punch-out-down"
};

const zB = (e, t) => Math.max(t + .5 + .25, (Number(e) || 0) - .4);

const LB = e => {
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

const PB = (e, t, n) => {
  const o = Math.min(n, e.length);
  for (let r = t + 1; r < o; r += 1) {
    const t = e[r - 1],
      n = e[r];
    if (!t || !n || "object" !== typeof t || "object" !== typeof n) return o;
    const i = Number(n.start) - Number(t.end);
    if (Number.isFinite(i) && i > .25) return r;
  }
  return o;
};

const NB = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
  const o = [];
  let r = 0;
  for (; r < e.length;) {
    const i = LB("punch#".concat(o.length, "#").concat(t)),
      a = n ? Number(n[o.length]) : NaN,
      s = Number.isFinite(a) && a >= RB && a <= OB ? Math.round(a) : 2 + Math.floor(4 * i()),
      l = PB(e, r, r + s),
      u = e.slice(r, l);
    r += u.length;
    const c = u.length > 3 ? i() > .5 ? 2 : 3 : 2,
      d = [];
    let p = 0;
    for (let e = 0; e < c && p < u.length; e += 1) {
      const t = e === c - 1 ? u.length - p : Math.min(u.length - p, Math.ceil(u.length / c));
      d.push(u.slice(p, p + t)), p += t;
    }
    for (; d.length < 3;) d.push([]);
    o.push({
      lines: d
    });
  }
  return o;
};

const WB = e => e.lines;

const RB = 1;

const OB = 8;

const UB = e => e.map(e => String(e && "object" === typeof e && null != e.word ? e.word : null == e ? "" : e)).join("\x01");

const HB = (e, t) => {
  if (!t || !Array.isArray(t.lines)) return null;
  if (void 0 !== t.sig && t.sig !== UB(e)) return null;
  const n = e.length,
    o = new Set(),
    r = [];
  for (let i = 0; i < 3; i += 1) {
    const a = Array.isArray(t.lines[i]) ? t.lines[i] : [],
      s = [];
    for (const t of a) {
      const r = Number(t);
      Number.isInteger(r) && r >= 0 && r < n && !o.has(r) && (o.add(r), s.push(e[r]));
    }
    r.push(s);
  }
  for (let i = 0; i < n; i += 1) o.has(i) || r[0].push(e[i]);
  return r.some(e => e.length) ? r : null;
};

const VB = function (e, t, n) {
  let o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
  const r = LB("punchc#".concat(e, "#").concat(o)),
    i = t > 0 ? Math.floor(r() * t) : 0,
    a = [],
    s = [];
  for (let l = 0; l < 3; l += 1) {
    a.push(_B[Math.floor(r() * _B.length)]);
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

const GB = [[-1, -1], [1, -1], [-1, 1], [1, 1]];

function qB(e) {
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
  return (0, Ky.jsxs)("span", {
    style: {
      position: "relative",
      display: "inline-block",
      whiteSpace: "nowrap"
    },
    children: [(0, Ky.jsx)("span", {
      "aria-hidden": "true",
      style: {
        visibility: "hidden",
        display: "inline-block",
        whiteSpace: "nowrap"
      },
      children: s
    }), GB.map((e, t) => {
      let n = p(e, 2),
        i = n[0],
        s = n[1];
      return (0, Ky.jsx)("span", {
        "aria-hidden": "true",
        style: g(g({}, u), {}, {
          left: BB(i * o.outline, r),
          top: BB(s * o.outline, r),
          color: o.outlineColor,
          WebkitTextFillColor: o.outlineColor,
          pointerEvents: "none"
        }, a ? {
          textShadow: "none"
        } : null),
        children: l()
      }, t);
    }), (0, Ky.jsx)("span", {
      style: g(g({}, u), {}, {
        color: n,
        WebkitTextFillColor: n
      }, a ? {
        textShadow: a
      } : null),
      children: l()
    })]
  });
}

const ZB = (e, t) => {
  const n = p(e.shadow, 4),
    o = n[0],
    r = n[1],
    i = n[2],
    a = n[3];
  return "drop-shadow(".concat(BB(o, t), " ").concat(BB(r, t), " ").concat(BB(i, t), " rgba(0,0,0,").concat(a, "))");
};

const YB = (e, t) => {
  const n = p(e.shadow, 4),
    o = n[0],
    r = n[1],
    i = n[2],
    a = n[3];
  return "".concat(BB(o, t), " ").concat(BB(r, t), " ").concat(BB(i, t), " rgba(0,0,0,").concat(a, ")");
};

const QB = (e, t) => {
  const n = Math.max(1, e);
  return n <= t.budget ? 1 : Math.max(.5, t.budget / n);
};

const KB = (e, t) => "upper" === t.cap ? String(e).toUpperCase() : String(e).toLowerCase();

const XB = "#E60000";

const $B = "#FFFFFF";

const JB = 1 / 9;

const eS = 144;

const tS = (e, t) => "".concat((e / eS / t).toFixed(4), "em");

const nS = [{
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

const rS = [{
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

const iS = "#FFFFFF";

const aS = e => !(!e || "clean" !== e.impactVariant);

const sS = e => aS(e) ? rS : nS;

const lS = e => aS(e) ? {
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

const uS = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const cS = rS[1].rem / rS[0].rem;

const dS = ["hero", "lead", "stack", "sandwich"];

const pS = e => ({
  idx: e,
  big: !1
});

const hS = e => ({
  idx: e,
  big: !0
});

const fS = (e, t) => {
  const n = [];
  for (let o = e; o < t; o++) n.push(o);
  return n;
};

const DS = (e, t) => {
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
    r = dS[(o % 4 + 4) % 4];
  return ("stack" === r || "sandwich" === r) && t < 3 ? 2 === t ? "lead" : "hero" : "lead" === r && t < 2 ? "hero" : r;
};

const mS = (e, t) => e.reduce((e, n) => e + (uS(t[n.idx]) + .5) * (n.big ? 1 : cS), 0);

const gS = (e, t) => e.reduce((e, n) => e + uS(t[n.idx]) + 1, -1);

const FS = (e, t, n) => {
  let o = e.filter(e => e.items.length);
  const r = o[o.length - 1],
    i = o[o.length - 2];
  r && i && 1 === r.items.length && !r.items[0].big && uS(t[r.items[0].idx]) <= 4 && i.items.some(e => e.big) && (i.items = [...i.items, r.items[0]], o = o.slice(0, -1)), o.forEach((e, r) => {
    if (!e.items.every(e => e.big)) return;
    const i = o[r - 1] && o[r - 1].items.every(e => !e.big) ? o[r - 1] : null,
      a = o[r + 1] && o[r + 1].items.every(e => !e.big) ? o[r + 1] : null,
      s = i || a;
    if (!s) return;
    if (n) for (; s.items.length > 1 && mS(s.items, t) > 1.2 * mS(e.items, t);) {
      const n = s === i ? s.items[s.items.length - 1] : s.items[0];
      if (gS(e.items, t) + 1 + uS(t[n.idx]) > 15) break;
      s === i ? (s.items = s.items.slice(0, -1), e.items = [hS(n.idx), ...e.items]) : (s.items = s.items.slice(1), e.items = [...e.items, hS(n.idx)]);
    }
    const l = mS(s.items, t),
      u = mS(e.items, t);
    "flex-start" === e.align && l > 1.25 * u && (e.indent = Math.min(1.2, .55 * (l - u) / 2));
  });
  const a = o[o.length - 1],
    s = o.find(e => e.items.some(e => e.big));
  return a && a !== s && "flex-end" === a.align && a.items.every(e => !e.big) && s && mS(a.items, t) < .5 * mS(s.items, t) && (a.align = "flex-start"), o;
};

const xS = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
  const o = e.length;
  if (!o) return [];
  const r = DS(t, o),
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
        items: o.idxs.map(hS)
      });
      let a = o.idxs;
      const s = n[n.length - 1];
      if ("stack" === r && i > 0 && s && (s.items.push(pS(a[0])), a = a.slice(1)), s && 1 === a.length && i < t.length - 1 && uS(e[a[0]]) <= 4 && (s.items.push(pS(a[0])), a = []), !a.length) return;
      const l = 0 === i,
        u = i === t.length - 1,
        c = "lead" === r || l ? "flex-start" : u ? "flex-end" : "center";
      n.push({
        align: c,
        items: a.map(pS)
      });
    }), FS(n, e, !1);
  }
  let a;
  if ("lead" === r) a = [{
    align: "flex-start",
    items: fS(0, o - 1).map(pS)
  }, {
    align: "flex-start",
    items: [hS(o - 1)]
  }];else if ("stack" === r) a = [], o > 3 && a.push({
    align: "flex-start",
    items: fS(0, o - 3).map(pS)
  }), a.push({
    align: "center",
    items: [hS(o - 3), pS(o - 2)]
  }), a.push({
    align: "center",
    items: [hS(o - 1)]
  });else if ("sandwich" === r) {
    let t = 1;
    for (let n = 1; n < o - 1; n++) uS(e[n]) >= uS(e[t]) && (t = n);
    a = [{
      align: "flex-start",
      items: fS(0, t).map(pS)
    }, {
      align: "center",
      items: [hS(t)]
    }, {
      align: "flex-end",
      items: fS(t + 1, o).map(pS)
    }];
  } else {
    const t = o >= 2 && uS(e[0]) + uS(e[1]) <= 10,
      n = 1 === o ? 1 : t ? 2 : 1;
    a = [{
      align: "center",
      items: fS(0, n).map(hS)
    }], o > n && a.push({
      align: "flex-end",
      items: fS(n, o).map(pS)
    });
  }
  return FS(a, e, !0);
};

const yS = (e, t) => {
  const n = e.items.reduce((e, n) => e + (Math.max(1, String(t[n.idx] || "").length) + .6) * (n.big ? 1 : cS), 0),
    o = rS[0].budget + 1;
  return n <= o ? 1 : Math.max(.5, o / n);
};

const bS = e => {
  const t = /^#?([0-9a-f]{6})$/i.exec(String(e || "").trim());
  if (!t) return null;
  const n = parseInt(t[1], 16);
  return [n >> 16 & 255, n >> 8 & 255, 255 & n];
};

const CS = e => {
  let t = p(e, 3),
    n = t[0],
    o = t[1],
    r = t[2];
  return "#".concat((1 << 24 | Math.round(n) << 16 | Math.round(o) << 8 | Math.round(r)).toString(16).slice(1));
};

const vS = e => {
  const t = bS(e) || [230, 0, 0];
  return [[4, 4, CS(t.map(e => .44 * e))], [-2, -2, CS(t.map(e => e + .667 * (255 - e)))]];
};

function ES(e) {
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
  return (0, Ky.jsxs)("span", {
    style: {
      display: "inline-grid",
      whiteSpace: "nowrap"
    },
    children: [(0, Ky.jsx)("span", {
      "aria-hidden": "true",
      style: g(g({}, l), {}, u ? {
        color: n,
        WebkitTextFillColor: n,
        filter: i
      } : {
        visibility: "hidden"
      }),
      children: u ? s() : a
    }), vS(n).map((e, t) => {
      let n = p(e, 3),
        r = n[0],
        i = n[1],
        a = n[2];
      return (0, Ky.jsx)("span", {
        "aria-hidden": "true",
        style: g(g({}, l), {}, {
          position: "relative",
          left: tS(r, o),
          top: tS(i, o),
          color: a,
          WebkitTextFillColor: a
        }),
        children: s()
      }, t);
    }), (0, Ky.jsx)("span", {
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

const wS = (e, t, n) => e.glow.map(o => {
  let r = p(o, 3),
    i = r[0],
    a = r[1],
    s = r[2],
    l = void 0 === s ? 0 : s;
  return "drop-shadow(0 ".concat(l ? tS(l, n) : 0, " ").concat(tS(i, n), " ").concat(((e, t) => {
    const n = bS(e);
    return n ? "rgba(".concat(n[0], ", ").concat(n[1], ", ").concat(n[2], ", ").concat(t, ")") : "rgba(255, 255, 255, ".concat(t, ")");
  })(e.glowColor || t, a), ")");
}).join(" ");

const AS = (e, t) => {
  const n = Math.max(1, e);
  return n <= t.budget ? 1 : Math.max(.5, t.budget / n);
};

const kS = (e, t) => "upper" === t.cap ? String(e).toUpperCase() : "asis" === t.cap ? String(e) : String(e).toLowerCase();

const BS = (e, t) => {
  const n = sS(t),
    o = [],
    r = n.reduce((e, t) => e + t.maxWords, 0);
  for (let i = 0; i < e.length; i += r) {
    const t = e.slice(i, i + r);
    o.push({
      lines: [t.slice(0, n[0].maxWords), t.slice(n[0].maxWords)]
    });
  }
  return o;
};

const SS = e => e.lines;

const jS = "#D11100";

const MS = "#FFFFFF";

const TS = 1 / 6.5;

const _S = 104;

const IS = (e, t) => "".concat((e / _S / t).toFixed(4), "em");

const zS = [{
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

const LS = .14423076923076922;

const PS = .14423076923076922;

const NS = e => {
  const t = dF(e).length > 0;
  return {
    indic: t,
    lineGapEm: t ? 0 : -.09615384615384616
  };
};

const WS = 1.0576923076923077;

const RS = .4;

const OS = .4;

const US = (e, t) => {
  const n = Math.max(0, Number(t) || 0),
    o = n + .18000000000000002 + .06,
    r = Number(e);
  if (!Number.isFinite(r) || r <= 0) return {
    riseSec: RS,
    boxDelay: o,
    boxDur: OS
  };
  const i = Math.max(0, r - .06);
  let a = Math.min(o, i - OS),
    s = OS;
  return a < n && (a = Math.max(0, Math.min(n, i - .22)), s = Math.max(.22, i - a)), {
    riseSec: RS,
    boxDelay: Math.max(0, a),
    boxDur: s
  };
};

const VS = e => {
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

const GS = e => String(e && "object" === typeof e && null != e.word ? e.word : null == e ? "" : e);

const qS = e => {
  if (e.length <= 1) return [e, []];
  let t = Math.ceil(e.length / 2),
    n = 1 / 0;
  for (let o = 1; o < e.length; o += 1) {
    const r = e.slice(0, o).reduce((e, t) => e + GS(t).length, 0),
      i = 1.3 * e.slice(o).reduce((e, t) => e + GS(t).length, 0),
      a = Math.abs(r - i);
    a < n && (n = a, t = o);
  }
  return [e.slice(0, t), e.slice(t)];
};

const ZS = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
  const n = [];
  let o = 0;
  for (; o < e.length;) {
    const r = VS("redwipe#".concat(n.length, "#").concat(t)),
      i = 4 + Math.floor(3 * r()),
      a = e.slice(o, o + i);
    o += a.length, n.push({
      lines: qS(a)
    });
  }
  return n;
};

const YS = e => e.lines;

const QS = ["full_red", "end_red", "offset_red"];

const KS = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
  const o = VS("redwipec#".concat(e, "#").concat(n));
  let r = QS[Math.floor(o() * QS.length)];
  "end_red" === r && t < 2 && (r = "full_red");
  return {
    variant: r,
    plain: "end_red" === r ? Math.max(1, Math.floor(t / 2)) : 0,
    offset: "offset_red" === r
  };
};

const XS = (e, t) => {
  const n = (e[0] || []).length,
    o = [];
  for (let r = t.plain; r < (e[1] || []).length; r += 1) o.push(n + r);
  return o;
};

const $S = e => {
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

const JS = (e, t) => {
  const n = e.join(" ");
  if (!n.length) return 1;
  const o = e.filter((e, n) => t[n]).join(" ").length / n.length,
    r = zS[0].budget * (1 - o) + zS[1].budget * o;
  return ej(n.length, {
    budget: r
  });
};

const ej = (e, t) => {
  const n = Math.max(1, e);
  return n <= t.budget ? 1 : Math.max(.55, t.budget / n);
};

const tj = "drop-shadow(0.02em 0.02em 0.11em rgba(0,0,0,0.6))";

const nj = function (e, t, n, o) {
  let r = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
  const i = t || 1,
    a = -(r ? -.04 : -.02) * i,
    s = -(r ? -.05 : -.19) * i;
  return g({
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

const oj = "#FFFFFF";

const rj = "#FFF76B";

const ij = "#00C7FC";

const aj = 1 / 11;

const sj = 1e3 / 176;

const lj = 700 / 176;

const uj = (e, t) => "".concat((e / 176 / t).toFixed(4), "em");

const cj = [{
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

const dj = {
  rise: "kinetic-rise",
  left: "kinetic-from-left",
  right: "kinetic-from-right"
};

const pj = e => dj[e.anim] || "kinetic-rise";

const hj = [.755, .64, .56, .48, .4];

const fj = (e, t) => {
  const n = /^#?([0-9a-f]{6})$/i.exec(String(e || "").trim());
  if (!n) return e;
  const o = parseInt(n[1], 16),
    r = e => Math.max(0, Math.min(255, Math.round(e * t))),
    i = r(o >> 16 & 255),
    a = r(o >> 8 & 255),
    s = r(255 & o);
  return "#".concat((1 << 24 | i << 16 | a << 8 | s).toString(16).slice(1));
};

const Dj = e => [...hj.map((t, n) => [5 - n, 5 - n, fj(e, t)]).reverse(), [-1, -1, "#FFFFFF"]];

function mj(e) {
  let t = e.text,
    n = e.color,
    o = e.emSize;
  const r = t && t.length ? t : " ",
    i = n || ij,
    a = {
      position: "absolute",
      left: 0,
      top: 0,
      whiteSpace: "nowrap"
    };
  return (0, Ky.jsxs)("span", {
    style: {
      position: "relative",
      display: "inline-block",
      whiteSpace: "nowrap"
    },
    children: [(0, Ky.jsx)("span", {
      "aria-hidden": "true",
      style: {
        visibility: "hidden",
        display: "inline-block",
        whiteSpace: "nowrap"
      },
      children: r
    }), Dj(i).map((e, t) => {
      let n = p(e, 3),
        i = n[0],
        s = n[1],
        l = n[2];
      return (0, Ky.jsx)("span", {
        "aria-hidden": "true",
        style: g(g({}, a), {}, {
          left: uj(i, o),
          top: uj(s, o),
          color: l,
          WebkitTextFillColor: l,
          pointerEvents: "none"
        }),
        children: r
      }, t);
    }), (0, Ky.jsx)("span", {
      style: g(g({}, a), {}, {
        color: i,
        WebkitTextFillColor: i
      }),
      children: r
    })]
  });
}

const gj = [[2, 0], [3, 0], [1, 0]];

const Fj = {
  1: [0, 3],
  2: [0, 3],
  3: [0, 4]
};

const xj = () => [[], [], [], [], [], []];

const yj = (e, t) => {
  const n = e => String(t(e) || "").replace(/[^a-zA-Z0-9]/g, "").length,
    o = e.length,
    r = [];
  let i = 0;
  for (; i < o;) {
    const t = o - i;
    if (t <= 3) {
      const n = xj();
      1 === t ? n[3] = [e[i]] : 2 === t ? (n[2] = [e[i]], n[3] = [e[i + 1]]) : (n[0] = [e[i]], n[2] = [e[i + 1]], n[3] = [e[i + 2]]), r.push({
        layout: r.length % 3 + 1,
        slots: n
      });
      break;
    }
    const a = r.length % 3 + 1,
      s = p(Fj[a], 2),
      l = s[0],
      u = s[1];
    let c = null,
      d = null;
    for (const r of gj) {
      const t = i + r[0] + r[1],
        a = t + 1;
      if (!(a >= o) && (!d && n(e[a]) >= 4 && (d = r), n(e[t]) >= 4 && n(e[a]) >= 4)) {
        c = r;
        break;
      }
    }
    c || (c = d || gj[0]);
    const h = xj();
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

const bj = e => e.slots;

const Cj = (e, t, n) => {
  const o = String(e),
    r = String(n || "").toLowerCase();
  return "uppercase" === r ? o.toUpperCase() : "lowercase" === r ? o.toLowerCase() : "capitalize" === r ? o.charAt(0).toUpperCase() + o.slice(1).toLowerCase() : "none" === r ? o : "upper" === t.cap ? o.toUpperCase() : "first" === t.cap ? o.charAt(0).toUpperCase() + o.slice(1).toLowerCase() : o.toLowerCase();
};

const vj = e => (e - 1.219) / 2 + .968;

const Ej = /[gjpqy]/;

const wj = 8;

const Aj = 20;

const kj = 16;

const Bj = (e, t, n) => {
  const o = cj.map((o, r) => ((e, t, n) => {
      const o = 16 * e.rem * t,
        r = "upper" === e.cap;
      return {
        F: o,
        above: (r ? .7 : .75) * o,
        below: !r && Ej.test(String(n || "")) ? .212 * o : 0
      };
    })(o, t[r], e[r].map(e => Cj(e, o, n)).join(" "))),
    r = cj.map((e, t) => (e => cj[e].top / 100 * 700 + 16 * cj[e].rem * vj(cj[e].lh))(t));
  r[0] = r[2] - o[2].above - wj - o[0].below;
  let i = Math.max(r[2] + o[2].below, r[3] + o[3].below),
    a = !0;
  return [4, 5].forEach(t => {
    e[t].length && (r[t] = i + (a ? Aj : kj) + o[t].above, i = r[t] + o[t].below, a = !1);
  }), cj.map((e, t) => (r[t] - o[t].F * vj(e.lh)) / 700 * 100);
};

const Sj = (e, t) => {
  const n = .7 * String(e || "").length * cj[2].rem * 16 * t / 176;
  return -Math.min(.5, .25 * n);
};

const jj = e => {
  const t = cj.map((t, n) => ((e, t) => {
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

const Mj = e => (e[3] - e[2]) / 100 * 700 / 176;

const Tj = (e, t) => "metal" === e.paint ? "drop-shadow(".concat(uj(6, t), " ").concat(uj(6, t), " ").concat(uj(15, t), " rgba(0,0,0,0.7))") : "accent" === e.paint ? "drop-shadow(".concat(uj(3, t), " ").concat(uj(3, t), " ").concat(uj(8, t), " rgba(0,0,0,0.4))") : "drop-shadow(".concat(uj(2, t), " ").concat(uj(2, t), " ").concat(uj(8, t), " rgba(0,0,0,0.3))");

const _j = "#FFFFFF";

const Ij = 10 / 88;

const zj = 2 / 5.5;

const Lj = e => {
  const t = Math.max(1, Number(e) || 1);
  return t <= 5 ? 1 : Math.max(zj, 5 / t);
};

const Pj = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
  const n = [];
  for (let o = 0; o < e.length; o += 3) {
    const r = e.slice(o, o + 3);
    r.length && n.push({
      words: r,
      text: r.map(e => String(t(e) || ""))
    });
  }
  return n;
};

const Nj = e => ((null === e || void 0 === e ? void 0 : e.words) || []).map(e => [e]);

const Wj = e => String(e).toUpperCase();

const Rj = e => {
  const t = t => "".concat((t / 88 * e).toFixed(4), "em");
  return "drop-shadow(".concat(t(4), " ").concat(t(4), " 0 ").concat("rgba(0, 0, 0, 0.35)", ")");
};

const Oj = function (e, t) {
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

function Uj(e, t) {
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
          lines: [[Oj(n[0].w, n[0].i, {
            size: "big"
          })]],
          align: ["center"],
          layout: "stack"
        };
        const e = [Oj(n[0].w, n[0].i, {
            size: "big"
          })],
          t = n.slice(1).map((e, t) => Oj(e.w, e.i, {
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
          r = n.map((n, o) => Oj(n.w, n.i, {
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
        return e.length && (i.push(e.map(e => Oj(e.w, e.i, {
          accent: !0,
          size: "small"
        }))), a.push("end")), t.length && (i.push(t.map(e => Oj(e.w, e.i, {
          accent: !1,
          size: "big"
        }))), a.push("center")), r.length && (i.push(r.map(e => Oj(e.w, e.i, {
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
        lines: [[Oj(n[0].w, n[0].i, {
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
        return t.length && (i.push(t.map(e => Oj(e.w, e.i, {
          accent: !1,
          size: "base"
        }))), a.push("center")), r.length && (i.push(r.map(e => Oj(e.w, e.i, {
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
        return s.push(t.map((e, t) => Oj(e.w, e.i, {
          accent: t === a,
          size: t === a ? "big" : "base"
        }))), l.push("center"), i.length && (s.push(i.map(e => Oj(e.w, e.i, {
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
        return e.length && (a.push(e.map(e => Oj(e.w, e.i, {
          accent: !1,
          size: "small"
        }))), s.push("center")), t.length && (a.push(t.map((e, t) => Oj(e.w, e.i, {
          accent: t === i,
          size: t === i ? "big" : "small"
        }))), s.push("center")), r.length && (a.push(r.map(e => Oj(e.w, e.i, {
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
          lines: [i.map(e => Oj(e.w, e.i, {
            accent: !1,
            size: "base"
          })), a ? [Oj(a.w, a.i, {
            accent: !0,
            size: "base"
          })] : [], r.map(e => Oj(e.w, e.i, {
            accent: !1,
            size: "base"
          }))],
          align: ["end", "start", "start"],
          layout: "grid8"
        };
      }
    default:
      return {
        lines: [n.map(e => Oj(e.w, e.i))],
        align: ["center"],
        layout: "stack"
      };
  }
}

const Hj = {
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

const Vj = {
  1: "typo-pop-up",
  2: "typo-pop-up",
  3: "typo-pop-up",
  4: "typo-pop-scale",
  5: "typo-pop-up",
  6: "typo-pop-up",
  7: "typo-pop-up",
  8: "typo-pop-up"
};

const qj = (e, t) => {
  const n = "".concat(e, "|").concat(Math.round(1e3 * (Number(t) || 0)));
  let o = 2166136261;
  for (let r = 0; r < n.length; r += 1) o ^= n.charCodeAt(r), o = Math.imul(o, 16777619);
  return o >>> 0;
};

const Zj = [[[1, 2, 14], [2, 4, 22], [1, 1, 14, 4], [1, 2, 14]], [[1, 2, 14], [1, 2, 14], [2, 4, 22]]];

const Yj = [[1, 1, 14], [1, 1, 14], [1, 1, 14]];

const Xj = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 360;
  if (!e) return [];
  const o = e.trim().split(/\s+/);
  if (!o.length) return [];
  const r = t || {},
    i = Math.max(1, parseInt((null === r || void 0 === r ? void 0 : r.linesPerBlock) || 1, 10)),
    a = e => {
      if (i <= 1) return e;
      const t = [];
      for (let n = 0; n < e.length; n += i) t.push(e.slice(n, n + i).join("\n"));
      return t;
    };
  if (null !== r && void 0 !== r && r.creator) {
    const t = 13,
      n = [];
    let r = 0;
    for (; r < o.length;) {
      const e = [];
      let i = 0;
      for (; r < o.length && e.length < 3;) {
        const n = o[r],
          a = i + n.length + (e.length > 0 ? 1 : 0);
        if (e.length > 0 && a > t) break;
        e.push(n), i = a, r += 1;
      }
      e.length && n.push(e.join(" "));
    }
    return a(n.length ? n : [e]);
  }
  if (null !== r && void 0 !== r && r.cook) {
    const t = "word" === (r.cookLayout || "word") ? 1 : 3,
      n = [];
    let i = 0;
    for (; i < o.length;) {
      const e = [];
      for (; i < o.length && e.length < t;) e.push(o[i]), i += 1;
      e.length && n.push(e.join(" "));
    }
    return n.length ? n : [e];
  }
  if (null !== r && void 0 !== r && r.boxed) {
    const t = Math.max(1, parseInt(r.minWordsPerChunk || 2, 10)),
      n = Math.max(t, parseInt(r.maxWordsPerChunk || 3, 10)),
      i = 5,
      s = [];
    let l = 0;
    for (; l < o.length;) {
      const e = o.length - l;
      let r = Math.min(n, e);
      e > n && e - r === 1 && t < n && (r = Math.max(t, n - 1));
      let a = r;
      for (; a > t && o[l + a - 1].length < i;) a -= 1;
      if (a < t && (a = t), o[l + a - 1] && o[l + a - 1].length < i && a < e) {
        let t = a;
        for (; t < Math.min(n, e) && o[l + t - 1].length < i;) t += 1;
        a = t;
      }
      r = Math.max(1, Math.min(a, e)), s.push(o.slice(l, l + r).join(" ")), l += r;
    }
    return a(s.length ? s : [e]);
  }
  if (null !== r && void 0 !== r && r.fixedChunking) {
    const t = Math.max(1, parseInt(r.minWordsPerChunk || 2, 10)),
      n = Math.max(t, parseInt(r.maxWordsPerChunk || 3, 10)),
      i = [];
    let s = 0;
    for (; s < o.length;) {
      const e = o.length - s;
      let r = e <= n ? e : n;
      e > n && e - r === 1 && t < n && (r = Math.max(t, n - 1)), i.push(o.slice(s, s + r).join(" ")), s += r;
    }
    return a(i.length ? i : [e]);
  }
  const s = Math.round(r.fontSize || 36),
    l = Math.round(1.15 * s),
    u = {
      Impact: .55,
      Arial: .5,
      Helvetica: .5
    }[r.fontFamily] || .5,
    c = .9 * n,
    d = [];
  let p = [],
    h = 0;
  for (const f of o) {
    const e = p.length > 0 ? l * u : 0,
      t = f.length * l * u;
    h + e + t <= c ? (p.push(f), h += e + t) : (p.length > 0 && d.push(p.join(" ")), p = [f], h = t);
  }
  return p.length > 0 && d.push(p.join(" ")), a(d.length ? d : [e]);
};

const $j = [2, 1, 3, 4];

const Jj = {
  1: [0, 1],
  2: [1, 1],
  3: [2, 2]
};

const eM = e => [e.lead, [e.big], e.cursive ? [e.cursive] : [], e.extras || [], e.tail || []];

const tM = (e, t, n) => {
  if (!e || !e.length) return [];
  const o = [];
  if (e.forEach(e => {
    (e.words || []).forEach(e => {
      e && e.word && "number" === typeof e.start && o.push({
        word: e.word,
        start: e.start,
        end: e.end
      });
    });
  }), !o.length) return [];
  const r = t,
    i = "oneWord" === n || (null === r || void 0 === r ? void 0 : r.sampleWord),
    a = [];
  let s = 0;
  const l = () => "blk_demo_".concat(s++);
  if (i) return o.forEach(e => {
    e.word && a.push({
      start: e.start,
      end: e.end,
      text: e.word,
      blockId: l(),
      words: [e],
      lineWords: [[e]]
    });
  }), a.sort((e, t) => e.start - t.start), a;
  if (null !== r && void 0 !== r && r.story) {
    let e = 0;
    for (const t of Yk(o, e => e.word, r.maxWordsPerChunk)) {
      const n = [t.line1, t.line2].filter(e => e.length > 0);
      if (0 === n.length) continue;
      const o = n.flat(),
        r = n.map(e => e.map(e => ({
          word: e.word,
          start: e.start,
          end: e.end
        })));
      a.push({
        start: o[0].start,
        end: o[o.length - 1].end,
        text: n.map(e => e.map(e => e.word).join(" ")).join("\n"),
        blockId: "blk_demo_".concat(e),
        words: r.flat(),
        lineWords: r
      }), e += 1;
    }
    return a.sort((e, t) => e.start - t.start), a;
  }
  if (null !== r && void 0 !== r && r.slam) {
    let e = 0;
    for (const t of Pj(o, e => e.word)) {
      const n = Nj(t),
        o = n.flat();
      if (!o.length) continue;
      const r = n.map(e => e.map(e => ({
        word: e.word,
        start: e.start,
        end: e.end
      })));
      a.push({
        start: o[0].start,
        end: o[o.length - 1].end,
        text: n.map(e => e.map(e => e.word).join(" ")).join("\n"),
        blockId: "blk_demo_".concat(e),
        words: r.flat(),
        lineWords: r
      }), e += 1;
    }
    return a.sort((e, t) => e.start - t.start), a;
  }
  if (null !== r && void 0 !== r && r.estateTri) {
    let e = 0;
    for (const t of AF(o, e => e.word)) {
      const n = kF(t);
      if (!n.length) continue;
      const o = n.map(e => e.map(e => ({
          word: e.word,
          start: e.start,
          end: e.end
        }))),
        r = [...t.line1, ...t.line2, ...t.main];
      a.push({
        start: r[0].start,
        end: r[r.length - 1].end,
        text: n.map(e => e.map(e => e.word).join(" ")).join("\n"),
        blockId: "blk_demo_".concat(e),
        words: r.map(e => ({
          word: e.word,
          start: e.start,
          end: e.end
        })),
        lineWords: o
      }), e += 1;
    }
    return a.sort((e, t) => e.start - t.start), a;
  }
  if (null !== r && void 0 !== r && r.estate) {
    const e = 3,
      t = e => String(e).replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length,
      n = Math.max(1, parseInt((null === r || void 0 === r ? void 0 : r.linesPerBlock) || 2, 10)) <= 1,
      i = n ? Math.min(e, Math.max(1, parseInt((null === r || void 0 === r ? void 0 : r.maxWordsPerChunk) || e, 10))) : 4;
    let s = 0,
      l = 0;
    for (; s < o.length;) {
      const e = o.slice(s, s + i);
      if (s += e.length, !e.length) break;
      let r;
      if (n) r = [e];else {
        let n = e.findIndex(e => t(e.word) >= 4);
        n < 0 && (n = 0, e.forEach((o, r) => {
          t(o.word) > t(e[n].word) && (n = r);
        }));
        const o = e[n],
          i = e.filter((e, t) => t !== n);
        r = i.length ? [[o], i] : [[o]];
      }
      const u = r.map(e => e.map(e => ({
        word: e.word,
        start: e.start,
        end: e.end
      })));
      a.push({
        start: e[0].start,
        end: e[e.length - 1].end,
        text: r.map(e => e.map(e => e.word).join(" ")).join("\n"),
        blockId: "blk_demo_".concat(l),
        words: e.map(e => ({
          word: e.word,
          start: e.start,
          end: e.end
        })),
        lineWords: u
      }), l += 1;
    }
    return a.sort((e, t) => e.start - t.start), a;
  }
  if (null !== r && void 0 !== r && r.discipline) {
    let e = 0;
    for (const t of ((e, t) => {
      const n = e => String(t(e) || "").replace(/[^a-zA-Z0-9]/g, "").length,
        o = e.length,
        r = [];
      let i = 0;
      for (; i < o;) {
        const t = r.length % 3 + 1,
          a = p(Jj[t], 2),
          s = a[0],
          l = a[1];
        let u = -1,
          c = -1;
        for (const r of $j) {
          if (r > 4) continue;
          const t = i + r;
          if (t >= o) continue;
          if (n(e[t]) < 4) continue;
          -1 === c && (c = t);
          const a = t + 1;
          if (a >= o || n(e[a]) >= 4) {
            u = t;
            break;
          }
        }
        -1 === u && (u = c), -1 === u && (u = Math.min(i + 1, o - 1)), u < i && (u = i);
        let d = u + 1;
        const h = t => {
            const n = [];
            for (; n.length < t && d < o;) n.push(e[d]), d += 1;
            return n;
          },
          f = d < o ? e[d] : null;
        f && (d += 1);
        const D = h(s),
          m = h(l);
        r.push({
          layout: t,
          lead: e.slice(i, u),
          big: e[u],
          cursive: f,
          extras: D,
          tail: m
        }), i = Math.max(d, u + 1);
      }
      return r;
    })(o, e => e.word)) {
      const n = eM(t),
        o = n.flat();
      if (0 === o.length) continue;
      const r = n.map(e => e.map(e => ({
        word: e.word,
        start: e.start,
        end: e.end
      })));
      a.push({
        start: Math.min(...o.map(e => Number(e.start))),
        end: Math.max(...o.map(e => Number(e.end))),
        text: n.map(e => e.map(e => e.word).join(" ")).join("\n"),
        blockId: "blk_demo_".concat(e),
        words: o.map(e => ({
          word: e.word,
          start: e.start,
          end: e.end
        })).sort((e, t) => Number(e.start) - Number(t.start)),
        lineWords: r,
        disciplineLayout: t.layout
      }), e += 1;
    }
    return a.sort((e, t) => e.start - t.start), a;
  }
  if (null !== r && void 0 !== r && r.punch) {
    let e = 0;
    for (const t of NB(o, r.punchSeed || 0)) {
      const n = WB(t),
        o = n.flat();
      if (0 === o.length) continue;
      const r = n.map(e => e.map(e => ({
        word: e.word,
        start: e.start,
        end: e.end
      })));
      a.push({
        start: Math.min(...o.map(e => Number(e.start))),
        end: Math.max(...o.map(e => Number(e.end))),
        text: n.map(e => e.map(e => e.word).join(" ")).join("\n"),
        blockId: "blk_demo_".concat(e),
        words: o.map(e => ({
          word: e.word,
          start: e.start,
          end: e.end
        })).sort((e, t) => Number(e.start) - Number(t.start)),
        lineWords: r
      }), e += 1;
    }
    return a.sort((e, t) => e.start - t.start), a;
  }
  if (null !== r && void 0 !== r && r.redWipe) {
    let e = 0;
    for (const t of ZS(o, r.redWipeSeed || 0)) {
      const n = YS(t),
        o = n.flat();
      if (0 === o.length) continue;
      const r = n.map(e => e.map(e => ({
        word: e.word,
        start: e.start,
        end: e.end
      })));
      a.push({
        start: Math.min(...o.map(e => Number(e.start))),
        end: Math.max(...o.map(e => Number(e.end))),
        text: n.map(e => e.map(e => e.word).join(" ")).join("\n"),
        blockId: "blk_demo_".concat(e),
        words: o.map(e => ({
          word: e.word,
          start: e.start,
          end: e.end
        })).sort((e, t) => Number(e.start) - Number(t.start)),
        lineWords: r
      }), e += 1;
    }
    return a.sort((e, t) => e.start - t.start), a;
  }
  if (null !== r && void 0 !== r && r.impactGlow) {
    let e = 0;
    for (const t of BS(o, r)) {
      const n = SS(t),
        o = n.flat();
      if (0 === o.length) continue;
      const r = n.map(e => e.map(e => ({
        word: e.word,
        start: e.start,
        end: e.end
      })));
      a.push({
        start: Math.min(...o.map(e => Number(e.start))),
        end: Math.max(...o.map(e => Number(e.end))),
        text: n.map(e => e.map(e => e.word).join(" ")).join("\n"),
        blockId: "blk_demo_".concat(e),
        words: o.map(e => ({
          word: e.word,
          start: e.start,
          end: e.end
        })).sort((e, t) => Number(e.start) - Number(t.start)),
        lineWords: r
      }), e += 1;
    }
    return a.sort((e, t) => e.start - t.start), a;
  }
  if (null !== r && void 0 !== r && r.kinetic) {
    let e = 0;
    for (const t of yj(o, e => e.word)) {
      const n = bj(t),
        o = n.flat();
      if (0 === o.length) continue;
      const r = n.map(e => e.map(e => ({
        word: e.word,
        start: e.start,
        end: e.end
      })));
      a.push({
        start: Math.min(...o.map(e => Number(e.start))),
        end: Math.max(...o.map(e => Number(e.end))),
        text: n.map(e => e.map(e => e.word).join(" ")).join("\n"),
        blockId: "blk_demo_".concat(e),
        words: o.map(e => ({
          word: e.word,
          start: e.start,
          end: e.end
        })).sort((e, t) => Number(e.start) - Number(t.start)),
        lineWords: r
      }), e += 1;
    }
    return a.sort((e, t) => e.start - t.start), a;
  }
  if (null !== r && void 0 !== r && r.hind) {
    const e = o,
      t = 20;
    let n = 0,
      r = 0;
    for (; n < e.length;) {
      const o = Nw(r, 7) % 2 === 0,
        i = 3 + Nw(r, 11) % 2,
        s = 2 + Nw(r, 13) % 2,
        l = o ? s : i,
        u = o => {
          const r = [];
          let i = 0;
          for (; n < e.length && r.length < o && !(r.length > 0 && i + e[n].word.length > t);) r.push(e[n]), i += e[n].word.length, n += 1;
          return r;
        },
        c = [u(o ? i : s), u(l)].filter(e => e.length > 0);
      if (0 === c.length) break;
      const d = c.flat();
      a.push({
        start: d[0].start,
        end: d[d.length - 1].end,
        text: c.map(e => e.map(e => e.word).join(" ")).join("\n"),
        blockId: "blk_demo_".concat(r),
        words: d,
        lineWords: c.map(e => e.map(e => ({
          word: e.word,
          start: e.start,
          end: e.end
        })))
      }), r += 1;
    }
    return a.sort((e, t) => e.start - t.start), a;
  }
  if (null !== r && void 0 !== r && r.singleLine || null !== r && void 0 !== r && r.fixedChunking) {
    var u;
    const e = o,
      t = null !== (u = null === r || void 0 === r ? void 0 : r.gapThreshold) && void 0 !== u ? u : .3,
      n = [];
    let i = [e[0]];
    for (let o = 1; o < e.length; o++) {
      e[o].start - e[o - 1].end > t ? (n.push(i), i = [e[o]]) : i.push(e[o]);
    }
    i.length > 0 && n.push(i);
    const s = parseInt((null === r || void 0 === r ? void 0 : r.linesPerBlock) || 1, 10);
    if (null !== r && void 0 !== r && r.podcast) {
      let t = 0,
        n = 0;
      for (; n < e.length;) {
        let o = n + 1;
        for (; o < e.length && Number(e[o].start) - Number(e[o - 1].end) < .35;) o += 1;
        const r = e.slice(n, o),
          i = "blk_demo_".concat(t),
          s = qj(i, r[0].start),
          l = r.length >= 5,
          u = l ? s % Zj.length : -1,
          c = l ? Zj[u] : Yj,
          d = e => String(e).replace(/[^a-zA-Z0-9]/g, "").length,
          h = [];
        let f = 0;
        for (let e = 0; e < c.length && !(f >= r.length); e += 1) {
          const t = p(c[e], 3),
            n = t[0],
            o = t[1],
            i = t[2],
            a = c[e + 1] && c[e + 1][3] || 0,
            s = [];
          let l = 0;
          for (; f < r.length && s.length < o;) {
            const e = r[f];
            if (s.length >= n && l + e.word.length > i) break;
            if (s.push(e), l += e.word.length, f += 1, s.length >= n && a && f < r.length && d(r[f].word) >= a) break;
          }
          s.length && h.push(s);
        }
        if (0 === h.length) break;
        const D = h.flat();
        n += D.length;
        const m = h.map(e => e.map(e => ({
          word: e.word,
          start: e.start,
          end: e.end
        })));
        a.push({
          start: D[0].start,
          end: D[D.length - 1].end,
          text: h.map(e => e.map(e => e.word).join(" ")).join("\n"),
          blockId: i,
          words: m.flat(),
          lineWords: m,
          podcastShape: u
        }), t += 1;
      }
      return a.sort((e, t) => e.start - t.start), a;
    }
    if (s > 1) {
      const t = !!(null !== r && void 0 !== r && r.tripleColors || null !== r && void 0 !== r && r.smooth);
      if (null !== r && void 0 !== r && r.gamer) {
        const t = r.gamerMode || "word",
          n = [];
        if ("word" === t) e.forEach(e => n.push([e]));else {
          let t = [],
            o = 0;
          for (const r of e) {
            if (0 === t.length) {
              t = [r], o = r.word.length;
              continue;
            }
            const e = r.word.length + 1;
            t.length < 3 && o + e <= 15 ? (t.push(r), o += e) : (n.push(t), t = [r], o = r.word.length);
          }
          t.length && n.push(t);
        }
        for (const e of n) {
          const t = e.map(e => ({
            word: e.word,
            start: e.start,
            end: e.end
          }));
          a.push({
            start: e[0].start,
            end: e[e.length - 1].end,
            text: t.map(e => e.word).join(" "),
            blockId: l(),
            words: t,
            lineWords: [t]
          });
        }
      } else if (null !== r && void 0 !== r && r.spark) {
        const t = 10,
          n = [];
        let o = [],
          r = 0;
        for (const a of e) {
          const e = String(a.word);
          if (0 === o.length) {
            o = [a], r = e.length;
            continue;
          }
          const i = e.length + 1;
          o.length < 2 && r + i <= t ? (o.push(a), r += i) : (n.push(o), o = [a], r = e.length);
        }
        o.length && n.push(o);
        const i = e => 1 === e.length ? [[], e[0], []] : 2 === e.length ? [e[0], e[1], []] : [e[0], e[1], e[2]];
        for (let e = 0; e < n.length; e += 3) {
          const t = p(i(n.slice(e, e + 3)), 3),
            o = [t[0], t[1], t[2]],
            r = o.flat();
          0 !== r.length && a.push({
            start: Math.min(...r.map(e => Number(e.start))),
            end: Math.max(...r.map(e => Number(e.end))),
            text: o.map(e => e.map(e => e.word).join(" ")).join("\n"),
            blockId: l(),
            words: r,
            lineWords: o
          });
        }
      } else if (null !== r && void 0 !== r && r.crazy2) for (const n of hk(e, e => e.word)) {
        const e = n.flat();
        0 !== e.length && a.push({
          start: Math.min(...e.map(e => Number(e.start))),
          end: Math.max(...e.map(e => Number(e.end))),
          text: n.map(e => e.map(e => e.word).join(" ")).join("\n"),
          blockId: l(),
          words: e,
          lineWords: n
        });
      } else if (null !== r && void 0 !== r && r.crazy) {
        let t = 0;
        for (; t < e.length;) {
          const n = e.slice(t, t + 3);
          t += n.length;
          let o = [],
            r = [],
            i = [];
          1 === n.length ? r = [n[0]] : 2 === n.length ? (o = [n[0]], r = [n[1]]) : (o = [n[0]], r = [n[1]], i = [n[2]]);
          const s = [o, r, i],
            u = s.flat();
          if (0 === u.length) break;
          a.push({
            start: Math.min(...u.map(e => Number(e.start))),
            end: Math.max(...u.map(e => Number(e.end))),
            text: s.map(e => e.map(e => e.word).join(" ")).join("\n"),
            blockId: l(),
            words: u,
            lineWords: s
          });
        }
      } else if (null !== r && void 0 !== r && r.creator4) for (const n of Kb(e, e => e.word)) {
        const e = [n.line1, n.line2].filter(e => e.length > 0);
        if (!e.length) continue;
        const t = e.flat();
        a.push({
          start: Math.min(...t.map(e => Number(e.start))),
          end: Math.max(...t.map(e => Number(e.end))),
          text: e.map(e => e.map(e => e.word).join(" ")).join("\n"),
          blockId: l(),
          words: t,
          lineWords: e
        });
      } else if (null !== r && void 0 !== r && r.creator3) {
        const t = e => String(e).replace(/[^a-zA-Z0-9]/g, "").length;
        let n = 0;
        for (; n < e.length;) {
          let o = n;
          for (; o < e.length && t(e[o].word) < 4 && o - n < 2;) o += 1;
          (o >= e.length || t(e[o].word) < 4) && (o = n);
          const r = e.slice(n, o),
            i = e[o],
            s = e.slice(o + 1, o + 1 + Math.max(0, 2 - r.length)),
            u = [...r, ...s];
          n = o + 1 + s.length;
          const c = [[i], u].filter(e => e.length > 0),
            d = c.flat();
          a.push({
            start: Math.min(...d.map(e => Number(e.start))),
            end: Math.max(...d.map(e => Number(e.end))),
            text: c.map(e => e.map(e => e.word).join(" ")).join("\n"),
            blockId: l(),
            words: d,
            lineWords: c
          });
        }
      } else if (null !== r && void 0 !== r && r.cyber || null !== r && void 0 !== r && r.editor) {
        const t = null !== r && void 0 !== r && r.editor ? 4 : 3;
        let n = 0;
        const o = (t, o) => {
          const r = [];
          let i = 0;
          for (; n < e.length && r.length < t && !(r.length > 0 && i + e[n].word.length > o);) r.push(e[n]), i += e[n].word.length, n += 1;
          return r;
        };
        for (; n < e.length;) {
          const e = [o(t, 15), o(t, 15)].filter(e => e.length > 0);
          if (!e.length) break;
          const n = e.flat();
          a.push({
            start: n[0].start,
            end: n[n.length - 1].end,
            text: e.map(e => e.map(e => e.word).join(" ")).join("\n"),
            blockId: l(),
            words: n,
            lineWords: e
          });
        }
      } else if (null !== r && void 0 !== r && r.creator2) {
        let t = 0;
        const n = (n, o) => {
          const r = [];
          let i = 0;
          for (; t < e.length && r.length < n && !(r.length > 0 && i + e[t].word.length > o);) r.push(e[t]), i += e[t].word.length, t += 1;
          return r;
        };
        for (; t < e.length;) {
          const e = [n(2, 12), n(4, 22)].filter(e => e.length > 0);
          if (!e.length) break;
          const t = e.flat();
          a.push({
            start: t[0].start,
            end: t[t.length - 1].end,
            text: e.map(e => e.map(e => e.word).join(" ")).join("\n"),
            blockId: l(),
            words: t,
            lineWords: e
          });
        }
      } else if (t) {
        const t = ((e, t) => {
          const n = [];
          if (!e || !e.length) return n;
          const o = e => e <= 0 ? [0, 0, 0] : 1 === e ? [0, 1, 0] : 2 === e ? [1, 1, 0] : 3 === e ? [1, 1, 1] : 4 === e ? [1, 2, 1] : 5 === e ? [1, 3, 1] : 6 === e ? [2, 2, 2] : 7 === e ? [2, 3, 2] : [3, 3, 2];
          let r = 0;
          for (; r < e.length;) {
            let i, a, s, l;
            if (t) {
              const t = e.length - r,
                n = t => {
                  var n;
                  return ((null === (n = e[r + t]) || void 0 === n ? void 0 : n.word) || "").length;
                },
                o = (e, t) => {
                  if (e > 2) return !1;
                  if (1 === e) return !0;
                  let o = !0,
                    r = 0;
                  for (let i = 0; i < e; i += 1) n(i) > 4 && (o = !1), r += n(i) + (i > 0 ? 1 : 0);
                  return o || r <= t;
                },
                u = e => Math.max(4, Math.round(2.1 * n(e))),
                c = Math.min(3, t);
              let d = -1;
              for (let e = Math.min(2, c - 1); e >= 1; e -= 1) if (n(e) >= 4 && o(e, u(e))) {
                d = e;
                break;
              }
              if (d < 0 && n(0) >= 4 && (d = 0), d < 0) {
                let e = 0;
                for (let t = 1; t < c; t += 1) n(t) > n(e) && (e = t);
                d = Math.min(e, 2);
              }
              const p = Math.max(4, Math.round(2.1 * n(d))),
                h = d;
              let f = 0;
              {
                let e = 0;
                const o = Math.min(2, t - d - 1);
                for (let t = 1; t <= o; t += 1) {
                  const o = e + n(d + t) + (f > 0 ? 1 : 0);
                  if (f > 0 && o > p) break;
                  e = o, f += 1;
                }
              }
              l = h + 1 + f;
              const D = e.slice(r, r + l);
              i = D.slice(0, h), a = [D[h]], s = D.slice(h + 1);
            } else {
              const t = e.length - r;
              let n = Math.min(6, t);
              const u = t - n;
              u > 0 && u < 3 && n + u <= 8 && (n = t);
              const c = e.slice(r, r + n),
                d = p(o(c.length), 3),
                h = d[0],
                f = d[1],
                D = d[2];
              i = c.slice(0, h), a = c.slice(h, h + f), s = c.slice(h + f, h + f + D), l = n;
            }
            n.push([i, a, s]), r += Math.max(1, l);
          }
          return n;
        })(e, !(null === r || void 0 === r || !r.smooth));
        t.forEach(e => {
          const t = p(e, 3),
            n = t[0],
            o = t[1],
            r = t[2],
            i = [...n, ...o, ...r];
          if (!i.length) return;
          const s = e.map(e => e.map(e => e.word).join(" ")).join("\n");
          a.push({
            start: i[0].start,
            end: i[i.length - 1].end,
            text: s,
            blockId: l(),
            words: i,
            lineWords: [n, o, r]
          });
        });
      } else {
        const t = e.map(e => e.word).join(" "),
          n = g(g({}, r), {}, {
            linesPerBlock: 1
          }),
          o = Xj(t, n);
        let i = 0;
        const u = o.map(t => {
          const n = t.trim().split(/\s+/).filter(Boolean).length,
            o = e.slice(i, i + n);
          return i += n, {
            text: t,
            words: o
          };
        }).filter(e => e.words.length > 0);
        for (let e = 0; e < u.length; e += s) {
          const t = u.slice(e, e + s),
            n = t.map(e => e.text).join("\n"),
            o = t.map(e => e.words),
            r = t[t.length - 1];
          a.push({
            start: t[0].words[0].start,
            end: r.words[r.words.length - 1].end,
            text: n,
            blockId: l(),
            words: o.flat(),
            lineWords: o
          });
        }
      }
    } else n.forEach(e => {
      const t = e.map(e => e.word).join(" "),
        n = Xj(t, r);
      let o = 0;
      n.forEach(t => {
        const n = t.trim().split(/\s+/).filter(Boolean).length,
          r = e.slice(o, o + n);
        r.length > 0 && a.push({
          start: r[0].start,
          end: r[r.length - 1].end,
          text: t,
          blockId: l(),
          words: r,
          lineWords: [r]
        }), o += n;
      });
    });
    return a.sort((e, t) => e.start - t.start), a;
  }
  return e.forEach(e => {
    const t = (e.words || []).filter(e => e.word);
    t.length > 0 && a.push({
      start: t[0].start,
      end: t[t.length - 1].end,
      text: t.map(e => e.word).join(" "),
      blockId: l(),
      words: t,
      lineWords: [t]
    });
  }), a.sort((e, t) => e.start - t.start), a;
};

const OT = e => {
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

const UT = (e, t, n) => (e || []).map(e => ({
  x: e.x * t,
  y: e.y * n
}));

const HT = e => {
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

function y_(e) {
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
    F = void 0 === m ? 400 : m,
    x = e.fontSizeEm,
    y = void 0 === x ? .62 : x,
    b = e.letterSpacing,
    C = void 0 === b ? "-0.06em" : b,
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
    _ = e.outDir,
    I = void 0 === _ ? "left" : _,
    z = e.clip,
    L = void 0 === z || z;
  const P = (0, o.useRef)(null),
    N = i.map(e => String(e || "")).join(" "),
    W = Gy(N) ? cF(D, N) || "".concat(D, ", sans-serif") : "'".concat(D, "', sans-serif"),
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
        const t = Nx(a, U.current, u, I);
        if (t) {
          var s;
          const n = String(null !== (s = O.current[t.idx]) && void 0 !== s ? s : "");
          e.textContent !== n && (e.textContent = n), e.style.transform = "translateX(".concat(t.xEm.toFixed(3), "em)"), e.style.opacity = String(t.op);
        } else e.style.opacity = "0";
      }
      t = requestAnimationFrame(r);
    };
    return t = requestAnimationFrame(r), () => cancelAnimationFrame(t);
  }, [n, R, u, d, I]);
  const H = d ? Nx(h, s, u, I) : null,
    V = g({
      display: "inline-block",
      whiteSpace: "nowrap",
      fontFamily: W,
      fontWeight: F,
      letterSpacing: C,
      color: E,
      WebkitTextFillColor: E,
      willChange: "transform, opacity"
    }, d ? {
      filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
    } : {
      textShadow: "0 3px 10px rgba(0,0,0,0.55)"
    });
  return (0, Ky.jsx)("span", {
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
    children: d ? H ? (0, Ky.jsx)("span", {
      style: g(g({}, V), {}, {
        transform: "translateX(".concat(H.xEm.toFixed(3), "em)"),
        opacity: H.op
      }),
      children: String(null !== (t = i[H.idx]) && void 0 !== t ? t : "")
    }) : null : (0, Ky.jsx)("span", {
      ref: P,
      style: g(g({}, V), {}, {
        opacity: 0
      })
    })
  });
}

function b_(e) {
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
        const t = Nx(s, m.current, a, p);
        t && (e.style.transform = "translateX(".concat(t.xEm.toFixed(3), "em)"), e.style.opacity = String(t.op));
      }
      n = requestAnimationFrame(r);
    };
    return n = requestAnimationFrame(r), () => cancelAnimationFrame(n);
  }, [t, D, a, l, p]);
  const F = r.length < 2,
    x = l && !F ? Nx(c, r, a, p) : null;
  return (0, Ky.jsx)("span", {
    ref: f,
    style: g({
      display: "block",
      willChange: "transform, opacity"
    }, x ? {
      transform: "translateX(".concat(x.xEm.toFixed(3), "em)"),
      opacity: x.op
    } : null),
    children: h
  });
}

const C_ = "#FFFFFF";

const v_ = "#FFF995";

const E_ = "#FFFFFF";

const A_ = e => String(e || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;

const k_ = function (e) {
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
    const t = A_(e[a]);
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

const B_ = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4;
  const o = Math.max(2, Math.min(6, parseInt(n, 10) || 4)),
    r = e.length,
    i = [];
  let a = 0;
  for (; a < r;) {
    let n = 0,
      s = 0;
    for (; n < o && a + n < r;) {
      const o = String(t(e[a + n]) || "").length;
      if (n >= 2 && s + o > 24) break;
      s += o + 1, n += 1;
    }
    r - (a + n) === 1 && n < o + 1 && (n += 1), i.push(e.slice(a, a + n)), a += n;
  }
  return i;
};

const S_ = function (e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : e => e;
  const n = k_(e.map(t)),
    o = n.kicker,
    r = n.hero,
    i = n.heroEnd,
    a = n.tail;
  return [o.map(t => e[t]), r >= 0 ? e.slice(r, i + 1) : [], a.map(t => e[t])].filter(e => e.length > 0);
};

const rK = e => Math.max(1, String(e && e.word || "").trim().split(/\s+/).filter(Boolean).length);

const sK = e => String(e || "").replace(/\n/g, " ").split(/\s+/).filter(Boolean);

const lK = (e, t, n) => {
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

const uK = (e, t) => {
  const n = new Set(t || []);
  return {
    small: (e || []).filter((e, t) => !n.has(t)),
    large: (e || []).filter((e, t) => n.has(t))
  };
};

const rX = ["animationDelay"];

const iX = ["filter", "fontSize"];

const aX = ["animationDelay"];

const sX = ["animationDelay"];

const lX = ["animationDelay"];

const uX = ["transform"];

const cX = ["transform"];

const bX = [[1, 4], [2, 3], [3, 5], [4, 1], [5, 6], [6, 4], [7, 7], [8, 6]];

const CX = (e, t) => {
  const n = "".concat(e, "|").concat(Math.round(1e3 * (Number(t) || 0)));
  let o = 2166136261;
  for (let r = 0; r < n.length; r += 1) o ^= n.charCodeAt(r), o = Math.imul(o, 16777619);
  return o >>> 0;
};

const vX = [[[1, 2, 14], [2, 4, 22], [1, 1, 14, 4], [1, 2, 14]], [[1, 2, 14], [1, 2, 14], [2, 4, 22]]];

const EX = [[1, 1, 14], [1, 1, 14], [1, 1, 14]];

const wX = [[1, .62, 1.18, 1], [1, 1, .62]];

const AX = [1, 1, 1];

const SX = (e, t, n) => {
  const o = e => String(e).replace(/[^a-zA-Z0-9]/g, "").length,
    r = [];
  let i = 0;
  for (let a = 0; a < t.length && !(i >= e.length); a += 1) {
    const s = p(t[a], 3),
      l = s[0],
      u = s[1],
      c = s[2],
      d = t[a + 1] && t[a + 1][3] || 0,
      h = [];
    let f = 0;
    for (; i < e.length && h.length < u;) {
      const t = String(n(e[i]));
      if (h.length >= l && f + t.length > c) break;
      if (h.push(e[i]), f += t.length, i += 1, h.length >= l && d && i < e.length && o(n(e[i])) >= d) break;
    }
    h.length && r.push(h);
  }
  return r;
};

const jX = (e, t, n) => {
  const o = [];
  let r = 0;
  for (; r < e.length;) {
    const i = e.slice(r),
      a = CX("".concat(n, "_").concat(o.length), o.length),
      s = i.length >= 5,
      l = s ? a % vX.length : -1,
      u = SX(i, s ? vX[l] : EX, t);
    if (!u.length) break;
    o.push({
      lines: u,
      shapeIdx: l
    }), r += u.reduce((e, t) => e + t.length, 0);
  }
  return o;
};

const MX = (e, t) => {
  const n = [];
  let o = [],
    r = 0;
  for (const i of e) {
    const e = String(t(i));
    if (0 === o.length) {
      o = [i], r = e.length;
      continue;
    }
    const a = e.length + 1;
    o.length < 2 && r + a <= 10 ? (o.push(i), r += a) : (n.push(o), o = [i], r = e.length);
  }
  return o.length && n.push(o), n;
};

const TX = e => 1 === e.length ? [[], e[0], []] : 2 === e.length ? [e[0], e[1], []] : [e[0], e[1], e[2]];

const IX = (e, t) => {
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

const zX = (e, t, n) => {
  const o = Array.isArray(e && e.lineCases) ? e.lineCases : null,
    r = o && null != t && o[t] || e && e.textCase || n;
  return r ? String(r).toLowerCase() : r;
};

const LX = (e, t) => {
  const n = Array.isArray(e && e.lineCases) ? e.lineCases[t] : null;
  return n ? {
    textTransform: "none" === n ? "none" : n
  } : null;
};

const PX = e => {
  const t = String(e || "").toLowerCase();
  return "uppercase" === t || "lowercase" === t || "capitalize" === t || "none" === t;
};

const RX = [2, 1, 3, 4];

const OX = {
  1: [0, 1],
  2: [1, 1],
  3: [2, 2]
};

const UX = e => e && e.color ? {
  color: e.color,
  WebkitTextFillColor: e.color,
  backgroundImage: "none"
} : null;

const VX = e => e <= 0 || !Number.isFinite(e) ? 0 : e >= 1 ? 1 : e;

const GX = (e, t, n, o, r) => {
  if (r <= 0) return 0;
  if (r >= 1) return 1;
  const i = (e, t, n) => 3 * e * n * (1 - n) * (1 - n) + 3 * t * n * n * (1 - n) + n * n * n;
  let a = 0,
    s = 1,
    l = r;
  for (let u = 0; u < 30; u += 1) l = (a + s) / 2, i(e, n, l) < r ? a = l : s = l;
  return i(t, o, l);
};

const ZX = (e, t) => {
  const n = e => String(t(e) || "").replace(/[^a-zA-Z0-9]/g, "").length,
    o = e.length,
    r = [];
  let i = 0;
  for (; i < o;) {
    const t = r.length % 3 + 1,
      a = p(OX[t], 2),
      s = a[0],
      l = a[1];
    let u = -1,
      c = -1;
    for (const r of RX) {
      if (r > 4) continue;
      const t = i + r;
      if (t >= o) continue;
      if (n(e[t]) < 4) continue;
      -1 === c && (c = t);
      const a = t + 1;
      if (a >= o || n(e[a]) >= 4) {
        u = t;
        break;
      }
    }
    -1 === u && (u = c), -1 === u && (u = Math.min(i + 1, o - 1)), u < i && (u = i);
    let d = u + 1;
    const h = t => {
        const n = [];
        for (; n.length < t && d < o;) n.push(e[d]), d += 1;
        return n;
      },
      f = d < o ? e[d] : null;
    f && (d += 1);
    const D = h(s),
      m = h(l);
    r.push({
      layout: t,
      lead: e.slice(i, u),
      big: e[u],
      cursive: f,
      extras: D,
      tail: m
    }), i = Math.max(d, u + 1);
  }
  return r;
};

const YX = e => [e.lead, [e.big], e.cursive ? [e.cursive] : [], e.extras || [], e.tail || []];

function QX(e, t) {
  return e ? t && e >= t ? t / 600 : Math.min(1, e / 340) : 1;
}

const XX = e => {
  var t;
  if (!e) return !1;
  const n = jE(e.id) || {};
  return !e.smoothFusion && !n.smoothFusion && !e.cursive && !n.cursive && !e.impactGlow && !n.impactGlow && !e.punch && !n.punch && !e.vogue && !n.vogue && !e.redWipe && !n.redWipe && !e.slam && !n.slam && !e.tripleColors && !n.tripleColors && !(null !== (t = e.disableTransitions) && void 0 !== t ? t : n.disableTransitions);
};

const $X = ((e, t, n, o) => {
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

const g$ = e => e && e.filter && "none" !== e.filter ? g(g({}, e), {}, {
  "--word-glow": e.filter
}) : e;

const F$ = e => {
  if (!e || "string" !== typeof e || "none" === e.trim()) return "";
  const t = [];
  let n = 0,
    o = "";
  for (const r of e) "(" === r ? n += 1 : ")" === r && (n -= 1), "," === r && 0 === n ? (t.push(o), o = "") : o += r;
  return o.trim() && t.push(o), t.map(e => e.trim()).filter(Boolean).map(e => "drop-shadow(".concat(e, ")")).join(" ");
};

const y$ = (e, t, n) => {
  if (!e || !t || !n) return null;
  const o = new Set();
  let r = !1;
  for (let i = 0; i < n; i += 1) {
    const n = t["".concat(e, ":").concat(i)];
    n && void 0 !== n.scatterAccent && (r = !0, n.scatterAccent && o.add(i));
  }
  return r ? o : null;
};

const b$ = (e, t) => {
  var n;
  return !!(e && t && null !== (n = t["".concat(e, ":0")]) && void 0 !== n && n.scatterNoHero);
};

const C$ = (e, t) => !!(e && t && t.includes(e[0]) && t.includes(e[1]));

const v$ = e => /^you\s*tube[.!?,]*$/i.test(String(e || "").trim());

const E$ = new Set("the a an and or but to of in on at for with from by is are was were be been it this that these those you your we our they them their he she his her i me my so if then than just very really can will would could should have has had do does did not no yes about into over also more most some any all what when where which who why how hai hain ka ki ke ko se me mein par aur ye yeh wo woh to bhi hi na nahi kya kar karo agar jo".split(/\s+/));

const w$ = (e, t) => {
  const n = (t || []).map(e => {
    var t, n, o;
    return String(null !== (t = null !== (n = e && (null !== (o = e.word) && void 0 !== o ? o : e.text)) && void 0 !== n ? n : e) && void 0 !== t ? t : "");
  });
  if (!n.length) return -1;
  let o = -1,
    r = 0;
  return n.forEach((e, t) => {
    const n = e.toLowerCase().replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "");
    n.length >= 4 && !E$.has(n) && n.length > r && (o = t, r = n.length);
  }), o;
};

const A$ = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
  return e && "boolean" === typeof e.hookHl ? e.hookHl : v$(t) || n;
};

const k$ = (e, t) => e && "boolean" === typeof e.hookItalic ? e.hookItalic : !!t;

const j$ = (e, t, n) => {
  if (!e || !t || !n) return null;
  const o = [];
  for (let i = 0; i < n; i += 1) {
    var r;
    null !== (r = t["".concat(e, ":").concat(i)]) && void 0 !== r && r.mainWord && o.push(i);
  }
  return o.length ? [o[0], o[o.length - 1]] : null;
};

const M$ = new Map();

let T$ = null;

const _$ = (e, t, n, o, r, i) => {
  const a = Math.round(e / 100 * r),
    s = Math.round(t / 100 * i);
  if (a || s || 1 !== n || o) return "translate(".concat(a, "px, ").concat(s, "px) scale(").concat(n, ") rotate(").concat(o, "deg)");
};

const I$ = (e, t, n) => {
  if (!e || !t || !n) return null;
  const o = new Set();
  for (let i = 0; i < n; i += 1) {
    var r;
    null !== (r = t["".concat(e, ":").concat(i)]) && void 0 !== r && r.typoAccent && o.add(i);
  }
  return o.size ? o : null;
};

const z$ = {
  1: 1,
  2: 1.35,
  3: 1,
  4: 1,
  5: 1.15,
  6: 1,
  7: 1,
  8: 1.4
};

const L$ = (e, t, n) => {
  if (!e || !t || !n) return null;
  const o = new Set();
  for (let i = 0; i < n; i += 1) {
    var r;
    null !== (r = t["".concat(e, ":").concat(i)]) && void 0 !== r && r.storyAccent && o.add(i);
  }
  return o.size ? o : null;
};

const P$ = (e, t, n) => {
  const o = bX.filter(e => {
      let t = p(e, 2)[1];
      return n <= t;
    }).map(e => p(e, 1)[0]),
    r = o.length ? o : [2];
  return r[CX(e, t) % r.length];
};

const N$ = (e, t, n) => {
  if (!t || !n || !Array.isArray(e) || !e.length) return null;
  const o = j$(t, n, e.length);
  if (!o) return null;
  const r = p(o, 2),
    i = r[0],
    a = r[1];
  return [e.slice(0, i), e.slice(i, a + 1), e.slice(a + 1)];
};

const R$ = new Set(["mrbeast-classic", "classic-2", "hormozi-viral", "mint-punch", "mashup", "oneword-green", "shine-1", "shine-2", "fusion-1", "fusion-2", "glowly-1", "glowly-2", "bubble-pop", "torn-paper", "gradient-blue-shine", "handwritten"]);

const O$ = e => !(!e || !R$.has(e.id));

const q$ = (e, t) => {
  const n = e && Array.isArray(e.lineScales) ? e.lineScales : null,
    o = n ? Number(n[t]) : NaN;
  return Number.isFinite(o) && o > 0 ? o : 1;
};

const Z$ = function (e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1em";
  const o = q$(e, t);
  return 1 === o ? void 0 : "calc(".concat(n, " * ").concat(o, ")");
};

const Y$ = e => !(!e || !e.solo || e.creator || e.creator2 || e.creator3 || e.cyber || e.editor || e.cook || e.podcast || e.typographyDynamic || e.crazy || e.crazy2 || e.spark || e.discipline || e.kinetic || e.impactGlow || e.punch || e.redWipe || e.story || e.vogue || e.estateTri || e.dynEstate || e.dynClassic || e.dynDoctor || e.dynLuxe || e.gilded || e.scriptMix || e.dynCreator || e.dynSimple || e.dynPoster || e.slam || e.creator4);

const Q$ = e => Math.max(0, e.length - 1);

const K$ = e => {
  const t = e => String((null === e || void 0 === e ? void 0 : e.word) || "").replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length;
  if (e.length <= 1) return 0;
  const n = e.findIndex(e => t(e) >= 4);
  if (n >= 0) return n;
  let o = 0;
  return e.forEach((n, r) => {
    t(n) > t(e[o]) && (o = r);
  }), o;
};

const X$ = e => !(!e || !e.estate) && Math.max(1, parseInt(e && e.linesPerBlock || 2, 10)) > 1;

const $$ = e => {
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

const J$ = e => {
  const t = e => String((null === e || void 0 === e ? void 0 : e.word) || "").replace(/[^a-zA-Z0-9]/g, "").length,
    n = e.length;
  let o = 0;
  for (; o < n && o < 2 && t(e[o]) < 4;) o += 1;
  return (o >= n || t(e[o]) < 4) && (o = 0), o;
};

const tJ = e => !(!e || !(e.smooth || e.smoothFusion || e.tripleColors || e.spark || e.crazy || e.crazy2));

const nJ = e => (e => !(!e || !(e.typographyDynamic || e.story || e.punch || e.redWipe || e.discipline)))(e) || !(!e || !(e.hind || e.spotlight || e.sticker || e.girly || e.scatter));

const rJ = (e, t) => e && PX(t) ? g(g({}, e), {}, {
  textCase: t,
  lineCases: []
}) : e;

const iJ = (e, t) => e && void 0 !== t && null !== t ? g(g(g({}, e), e.cursive ? {
  cursivePick: t
} : null), nJ(e) ? {
  miniHighlightPick: t
} : null) : e;

const aJ = (e, t) => {
  const n = null === e || void 0 === e ? void 0 : e.miniHighlightPick;
  if (void 0 === n || null === n || !t) return null;
  const o = sJ(n, t);
  if (!o) return null;
  const r = new Set();
  for (let i = o[0]; i <= o[1]; i += 1) r.add(i);
  return r;
};

const sJ = (e, t) => {
  let n, o;
  if (Array.isArray(e)) {
    var r = p(e, 2);
    n = r[0], o = r[1];
  } else Number.isInteger(e) && (n = e, o = e);
  return Number.isInteger(n) && Number.isInteger(o) ? (n = Math.max(0, Math.min(t - 1, n)), o = Math.max(n, Math.min(t - 1, o)), [n, o]) : null;
};

const lJ = (e, t, n) => {
  const o = t.length;
  if (null !== e && void 0 !== e && e.creator3) {
    if (o <= 1) return [t];
    const e = J$(t),
      r = p(sJ(n, o) || [e, e], 2),
      i = r[0],
      a = r[1],
      s = t.slice(i, a + 1),
      l = [...t.slice(0, i), ...t.slice(a + 1)];
    return l.length ? [s, l] : [s];
  }
  if (null !== e && void 0 !== e && e.kinetic) {
    const e = () => [[], [], [], [], [], []];
    if (!o) return e();
    const n = yj(t, e => e.word)[0],
      r = n ? n.slots.map(e => e.slice()) : e(),
      i = r.reduce((e, t) => e + t.length, 0);
    return i < o && (r[5] = [...r[5], ...t.slice(i)]), r;
  }
  if (null !== e && void 0 !== e && e.cyber || null !== e && void 0 !== e && e.editor) {
    if (o <= 1) return [t];
    const n = Math.min(null !== e && void 0 !== e && e.editor ? 4 : 3, Math.ceil(o / 2));
    return [t.slice(0, n), t.slice(n)];
  }
  if (null !== e && void 0 !== e && e.vogue) return S_(t);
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
  if (tJ(e)) {
    if (o <= 1) return [[], t];
    const e = $$(t),
      r = p(sJ(n, o) || [e, e], 2),
      i = r[0],
      a = r[1],
      s = t.slice(i, a + 1),
      l = t.slice(0, i),
      u = t.slice(a + 1),
      c = !!sJ(n, o);
    return u.length ? [l, s, u] : l.length || c ? [l, s] : [t];
  }
  if (null !== e && void 0 !== e && e.estateTri) {
    if (o <= 1) return [t];
    const e = p(sJ(n, o) || [Q$(t)], 1)[0];
    return kF(wF(t, e, e => e.word));
  }
  if (null !== e && void 0 !== e && e.estate) {
    if (!X$(e) || o <= 1) return [t];
    const r = K$(t),
      i = p(sJ(n, o) || [r, r], 2),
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

const uJ = ["master", "sticker", "ransom", "girly", "popupChat", "slidingHighlight", "gamer", "spotlight", "boxed"];

const cJ = e => !(!e || !uJ.some(t => e[t]));

const dJ = (e, t, n) => lJ(e, t, n).map(e => e.map(e => e.word).join(" ")).join("\n");

const pJ = (e, t, n) => lJ(e, t, n);

const DJ = e => Math.min(3, Math.max(1, parseInt((null === e || void 0 === e ? void 0 : e.maxWordsPerChunk) || 3, 10)));

const gJ = (e, t, n) => {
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

const FJ = e => {
  const t = e.peak,
    n = e.mid,
    o = e.dark,
    r = gJ(n, t, .7),
    i = gJ(n, o, .5);
  return {
    backgroundImage: "linear-gradient(90deg, ".concat(r, " 0%, ").concat(n, " 22%, ").concat(t, " 45%, ").concat(t, " 58%, ").concat(i, " 82%, ").concat(o, " 100%)"),
    backgroundColor: "transparent",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    color: "transparent"
  };
};

const xJ = ["Alfa Slab One", "Pacifico", "Luckiest Guy", "Permanent Marker", "Chewy", "Amatic SC"];

const yJ = .4;

export function renderCaptionText(text, settings, block, context={}) {
const {Tu = block,
ac = {current:block},
Os = settings,
dc = context.transition || null,
mc = false,
Au = 1,
mi = {},
Rn = {current:true},
zn = context.time || 0,
Ur = context.wordStyles || {},
Pc = {current:null},
Tn = true,
Mo = false,
wi = {},
Qn = {width:1080,height:1920},
ei = null,
oi = [],
qi = Math.floor((context.time||0)/0.12),
Fd = ()=>{},
yd = ()=>{},
xd = ()=>{},
Xr = {},
Sn = context.videoRef || {current:null},
Gr = null,
Ze = null} = context;
const zc=function (e, t) {
  var n;
  let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
    i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
  if (!e) return null;
  const a = i ? i.block : Tu || ac.current,
    s = i ? i.settings : Os,
    l = i ? i.wordByWord : mc,
    u = Rn.current && !(null !== i && void 0 !== i && i.isOverlay),
    c = u ? Math.max(0, zn - (null !== (n = null === a || void 0 === a ? void 0 : a.start) && void 0 !== n ? n : 0)) : 0,
    d = e => u ? {
      "--cap-delay": "".concat(e - c, "s")
    } : null,
    h = (null === a || void 0 === a ? void 0 : a.theme) || null || s || {},
    f = g(g({}, jE(h.id) || {}), Object.fromEntries(Object.entries(h).filter(e => null !== p(e, 2)[1])));
  if (f.noCaption || "no-caption" === h.id || "no-caption" === (null === a || void 0 === a ? void 0 : a.themeId)) return null;
  if (f.disableTransitions) return e;
  const D = String(e).split("\n").map(e => e.replace(/\r/g, "")),
    m = "".concat(r, "_").concat((null === t || void 0 === t ? void 0 : t.id) || "default"),
    F = f.line2Style || null,
    x = Array.isArray(f.lineFonts) ? f.lineFonts : null,
    y = e => {
      const t = Number(null === a || void 0 === a ? void 0 : a.headlineHl);
      return Number.isFinite(t) && D.length > 1 ? e === t : e >= 1 || 1 === D.length;
    },
    b = e => {
      const t = f.headlineGlow ? y(e) ? 1 : 0 : e,
        n = (e => x && x[e] ? x[e] : null)(t),
        o = Array.isArray(f.lineCases) ? f.lineCases[t] : null;
      if (!F && !n && !o && 1 === q$(f, t)) return null;
      const r = 0 === t ? f.color || "#FFFFFF" : (null === F || void 0 === F ? void 0 : F.color) || f.color,
        i = (null === F || void 0 === F ? void 0 : F.textCase) || (null === F || void 0 === F ? void 0 : F.textTransform) || "lowercase",
        s = n || (0 === t || null === F || void 0 === F ? void 0 : F.fontFamily) || void 0,
        l = 0 === t || f.headlineGlow ? "none" : (null === F || void 0 === F ? void 0 : F.textShadow) || void 0;
      let u = Z$(f, t);
      if (f.headlineGlow) {
        const n = Array.isArray(null === a || void 0 === a ? void 0 : a.lineWords) && a.lineWords.length === D.length ? a.lineWords[e] : null,
          o = Array.isArray(n) && n.length ? n.map(e => {
            var t;
            return String(null !== (t = null === e || void 0 === e ? void 0 : e.word) && void 0 !== t ? t : "");
          }).join(" ") : String(D[e] || ""),
          r = o.replace(/\s+/g, "").length + .5 * (o.match(/\s+/g) || []).length,
          i = 0 === t ? 20 : 7.5,
          s = r > i ? i / r : 1,
          l = q$(f, t) * s;
        u = 1 === l ? void 0 : "calc(1em * ".concat(l.toFixed(4), ")");
      }
      const c = g(g({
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
        letterSpacing: 0 === t ? void 0 : (null === F || void 0 === F ? void 0 : F.letterSpacing) || void 0,
        fontFamily: cF(s, D[t], f.fontFamily),
        display: "inline"
      });
      if (Rn.current && l && "none" !== l) {
        const e = F$(l);
        e && (c.filter = e, c.textShadow = "none", c.display = "inline-block");
      }
      return c;
    };
  if (!t || "default" === t.id || !t.cssClass) return (0, Ky.jsx)(Ky.Fragment, {
    children: D.map((e, t) => {
      const n = b(t);
      return (0, Ky.jsxs)(o.Fragment, {
        children: [n ? (0, Ky.jsx)("span", {
          style: n,
          children: e
        }) : e, t < D.length - 1 && (0, Ky.jsx)("br", {})]
      }, "".concat(m, "_plain_").concat(t));
    })
  });
  if ("char" === t.type) {
    let e = 0;
    const n = () => {
      const n = e * t.delayBase;
      return e += 1, n;
    };
    return (0, Ky.jsx)("span", {
      className: t.cssClass,
      style: {
        display: "inline"
      },
      children: D.map((e, t) => {
        const r = b(t),
          i = e.split(/\s+/).filter(Boolean),
          a = [];
        return i.forEach((e, o) => {
          const r = ty(e);
          if (a.push((0, Ky.jsx)("span", {
            style: {
              display: "inline-block"
            },
            children: r.map((e, r) => {
              const i = n();
              return (0, Ky.jsx)("span", {
                className: "char-span",
                style: g({
                  animationDelay: "".concat(i, "s")
                }, d(i)),
                children: e
              }, "".concat(t, "_").concat(o, "_").concat(r));
            })
          }, "".concat(t, "_w").concat(o))), o < i.length - 1) {
            const e = n();
            a.push((0, Ky.jsx)("span", {
              className: "char-span",
              style: g({
                animationDelay: "".concat(e, "s")
              }, d(e)),
              children: " "
            }, "".concat(t, "_sp").concat(o)));
          }
        }), (0, Ky.jsxs)(o.Fragment, {
          children: [r ? (0, Ky.jsx)("span", {
            style: r,
            children: a
          }) : a, t < D.length - 1 && (0, Ky.jsx)("br", {})]
        }, "".concat(m, "_line_").concat(t));
      })
    }, m);
  }
  const C = (l || t.realTimings) && (null === a || void 0 === a ? void 0 : a.lineWords) && void 0 !== (null === a || void 0 === a ? void 0 : a.start),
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
  const S = (0, Ky.jsx)("span", {
    className: B ? "".concat(t.cssClass, " az-lines") : t.cssClass,
    style: {
      display: "inline"
    },
    children: D.map((e, n) => {
      const r = b(n),
        i = e.split(/\s+/).filter(Boolean),
        s = C ? a.lineWords[n] || [] : null,
        l = [];
      i.forEach((e, o) => {
        let r;
        const a = B ? 0 : o;
        r = C && s && s[a] ? Math.max(0, s[a].start - v) : (B ? n : E) * t.delayBase, E += 1;
        const u = f.headlineGlow || null;
        if (u && y(n)) {
          var c, p, h;
          const t = null === (c = f.line2Style) || void 0 === c ? void 0 : c.color,
            i = t && t.toLowerCase() !== String(u.color).toLowerCase() && t.toLowerCase() !== String((null === (p = jE("headline")) || void 0 === p || null === (h = p.line2Style) || void 0 === h ? void 0 : h.color) || "").toLowerCase() ? t : u.color,
            a = rk(i),
            s = ok(e, i, null);
          l.push((0, Ky.jsx)("span", {
            className: "word-span",
            style: g(g({
              display: "inline-block",
              animationDelay: "".concat(r, "s")
            }, u.stretchY ? {
              transform: "scaleY(".concat(u.stretchY, ")"),
              transformOrigin: "50% 100%",
              marginTop: "".concat((.9 * (u.stretchY - 1)).toFixed(2), "em")
            } : null), d(r)),
            children: (0, Ky.jsx)("span", {
              style: g(g({
                display: "inline-block",
                filter: a,
                textShadow: "none"
              }, SA(s)), qy(e)),
              children: e
            })
          }, "".concat(n, "_").concat(o)));
        } else {
          const t = u && !y(n) ? ((e, t) => {
            if (!Rn.current) return g(g({}, e), {}, {
              textShadow: t
            });
            const n = F$(t);
            return g(g({}, e), {}, n ? {
              filter: n,
              textShadow: "none"
            } : {
              textShadow: t
            });
          })({}, "0 2px 4px rgba(0,0,0,0.6)") : null;
          l.push((0, Ky.jsx)("span", {
            className: "word-span",
            style: g(g({
              animationDelay: "".concat(r, "s")
            }, t), d(r)),
            children: e
          }, "".concat(n, "_").concat(o)));
        }
        o < i.length - 1 && l.push((0, Ky.jsx)("span", {
          className: "word-span",
          style: g({
            animationDelay: "".concat(r, "s"),
            marginInlineEnd: Gy(e) ? "0.15em" : 0
          }, d(r)),
          children: " "
        }, "".concat(n, "_sp").concat(o)));
      });
      let p = r ? (0, Ky.jsx)("span", {
        style: r,
        children: l
      }) : l;
      if (B) {
        var h;
        const e = k(n),
          t = Math.max(.3, (null !== (h = A) && void 0 !== h ? h : e + .8) - e);
        if (u) {
          const n = VX((c - e) / .25),
            o = GX(.25, .6, .4, 1, VX((c - e) / t));
          p = (0, Ky.jsx)("span", {
            style: {
              display: "inline-block",
              transformOrigin: "50% 60%",
              opacity: n,
              transform: "scale(".concat((.7 + .3 * o).toFixed(5), ")")
            },
            children: p
          });
        } else p = (0, Ky.jsx)("span", {
          className: "az-line",
          style: {
            "--az-dur": "".concat(t, "s"),
            animationDelay: "".concat(e, "s")
          },
          children: p
        });
      }
      return (0, Ky.jsxs)(o.Fragment, {
        children: [p, n < D.length - 1 && (0, Ky.jsx)("br", {})]
      }, "".concat(m, "_line_").concat(n));
    })
  }, m);
  return null !== w ? (0, Ky.jsx)("span", {
    className: u ? void 0 : "headline" === f.id ? "appear-zoom-wrap az-headline-zoom" : "appear-zoom-wrap",
    style: u ? {
      display: "inline-block",
      transformOrigin: "50% 50%",
      transform: "scale(".concat(("headline" === f.id ? .78 + .26 * VX((c - w) / Math.max(.3, A - w)) : .94 + .06 * GX(.25, .6, .4, 1, VX((c - w) / Math.max(.3, A - w)))).toFixed(5), ")")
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
  const l = s ? s.block : Tu || ac.current,
    u = s ? s.settings : Os,
    c = s ? s.transition : dc,
    d = s ? s.wordByWord : mc,
    h = s ? s.captionScale : Au,
    f = s ? {
      current: s.block
    } : ac,
    D = s ? s.transitionAssignments || {} : mi,
    m = !!s && !s.overlayEditable,
    F = Rn.current && !(null !== s && void 0 !== s && s.isOverlay),
    x = F ? Math.max(0, zn - (null !== (t = null === l || void 0 === l ? void 0 : l.start) && void 0 !== t ? t : 0)) : 0,
    y = e => F ? {
      "--cap-delay": "".concat(e - x, "s")
    } : null,
    b = (null === l || void 0 === l ? void 0 : l.theme) || null || u || {},
    C = g(g({}, jE(b.id) || {}), Object.fromEntries(Object.entries(b).filter(e => null !== p(e, 2)[1]))),
    v = (e, t, n, o, r) => r ? (0, Ky.jsx)("span", {
      className: "char-span",
      style: g(g({}, r), {}, {
        animationDelay: "".concat(t, "s")
      }, F ? {
        "--cap-delay": "".concat(o - zn, "s")
      } : null),
      children: String(e)
    }) : ty(String(e)).map((e, r) => (0, Ky.jsx)("span", {
      className: "char-span",
      style: g({
        animationDelay: "".concat(t + r * n, "s")
      }, F ? {
        "--cap-delay": "".concat(o + r * n - zn, "s")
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
      const c = n && n.themeId && n.themeId !== C.id ? jE(n.themeId) : null;
      if (!c) return null;
      const d = rJ(g(g({}, c), n.themeOverrides || {}), n.textCase);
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
            return (null === (n = Ur["".concat(e, ":").concat(t)]) || void 0 === n ? void 0 : n.groupId) === f;
          });
        if (i.length > 1) {
          if ("".concat(e, ":").concat(i[0]) !== t) return (0, Ky.jsx)("span", {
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
        m = iJ(d, D),
        F = i || "pop-in",
        x = Number(null === l || void 0 === l ? void 0 : l.start),
        y = Number(null === l || void 0 === l ? void 0 : l.end),
        b = cJ(m) ? Number(null === (u = p[0]) || void 0 === u ? void 0 : u.start) : NaN,
        v = !(Number.isFinite(b) && Number.isFinite(x) && b > x + .001) || zn + .001 >= b,
        E = Number.isFinite(x) ? x : o,
        w = Number.isFinite(y) ? y : r,
        A = {
          block: {
            blockId: "".concat((null === l || void 0 === l ? void 0 : l.blockId) || "none", "_pw").concat(t),
            start: E,
            end: w,
            lineWords: pJ(m, p, D),
            captionPos: {
              x: 50,
              y: 50
            },
            captionScale: 1
          },
          settings: m,
          transition: Kx(F),
          wordByWord: !0,
          captionScale: 1,
          focused: !1,
          transitionAssignments: {},
          isOverlay: !0 === (null === s || void 0 === s ? void 0 : s.isOverlay)
        };
      return (0, Ky.jsx)("span", {
        className: "pw-crisp",
        style: {
          fontFamily: cF(m.fontFamily, h, C.fontFamily),
          color: m.color || void 0,
          WebkitTextFillColor: "currentcolor",
          textShadow: "none",
          WebkitTextStroke: "0"
        },
        children: (0, Ky.jsx)("span", {
          style: v ? void 0 : {
            visibility: "hidden"
          },
          children: Pc.current ? Pc.current(dJ(m, p, D), A) : h
        }, v ? "pw-in" : "pw-pre")
      });
    };
  if (C.noCaption || "no-caption" === b.id || "no-caption" === (null === l || void 0 === l ? void 0 : l.themeId)) {
    return !s && !Tn && !Rn.current && Mo ? (0, Ky.jsx)("span", {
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
    k = $x(null === c || void 0 === c ? void 0 : c.id),
    B = k ? HT(k) : wi[A];
  if (!s && Jx(null === c || void 0 === c ? void 0 : c.id) && XX(C) && Array.isArray(B) && B.length > 1) {
    const t = A,
      n = Qn.width || 360,
      o = Qn.height || 640,
      r = UT(B, n, o),
      i = OT(r),
      a = "capPath_".concat(t).concat(k ? "_".concat(k) : ""),
      s = k ? 1 : .6 * (h || 1);
    let u = Math.max(10, Math.round((C.fontSize || 36) * s * Math.min(1, n / 340)));
    const c = C.color || "#FFFFFF",
      d = C.fontFamily || "Arial",
      p = e => {
        const t = C.textCase;
        return "uppercase" === t ? e.toUpperCase() : "lowercase" === t ? e.toLowerCase() : e;
      },
      f = (null === l || void 0 === l ? void 0 : l.start) || 0,
      D = (null === l || void 0 === l ? void 0 : l.end) || f + 2;
    let m = [];
    const g = null === l || void 0 === l ? void 0 : l.lineWords;
    if (Array.isArray(g) && g.length ? g.forEach(e => (e || []).forEach(e => m.push(e))) : Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length && (m = l.words.slice()), !m.length) {
      const t = String(e).split(/\s+/).filter(Boolean),
        n = t.length ? (D - f) / t.length : 0;
      m = t.map((e, t) => ({
        word: e,
        start: f + t * n
      }));
    }
    const F = k ? "middle" : "start",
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
            o = M$.get(n);
          if (void 0 !== o) return o;
          let r = 0;
          try {
            T$ || "undefined" === typeof document || (T$ = document.createElement("canvas").getContext("2d")), T$ && (T$.font = t, r = T$.measureText(e).width || 0);
          } catch (i) {
            r = 0;
          }
          return ("undefined" === typeof document || !document.fonts || "loaded" === document.fonts.status) && M$.set(n, r), r;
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
    return (0, Ky.jsxs)("svg", {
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
      children: [(0, Ky.jsx)("defs", {
        children: (0, Ky.jsx)("path", {
          id: a,
          d: i,
          fill: "none"
        })
      }), (0, Ky.jsx)("text", {
        fill: c,
        fontFamily: d,
        fontSize: u,
        fontWeight: 700,
        dominantBaseline: "middle",
        textAnchor: F,
        style: {
          filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.55))"
        },
        children: (0, Ky.jsx)("textPath", {
          href: "#".concat(a),
          startOffset: x,
          children: m.map((e, t) => {
            var n, o;
            const r = e && Number.isFinite(e.start) ? e.start : f,
              i = zn >= r - 1e-4,
              a = p(String(null !== (n = null !== (o = null === e || void 0 === e ? void 0 : e.word) && void 0 !== o ? o : null === e || void 0 === e ? void 0 : e.text) && void 0 !== n ? n : ""));
            return (0, Ky.jsxs)("tspan", {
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
      if (!j || C.disableTransitions) return e;
      const t = "".concat(S, "_").concat(c.id);
      return (0, Ky.jsx)("span", {
        className: c.cssClass,
        style: {
          display: "inline-block"
        },
        children: (0, Ky.jsx)("span", {
          className: "block-anim-target",
          style: g({
            display: "inline-block"
          }, y(0)),
          children: e
        })
      }, t);
    },
    T = (null === l || void 0 === l ? void 0 : l.start) || 0,
    _ = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
    I = d && j && !C.disableTransitions && _,
    z = j && !C.disableTransitions && "char" === (null === c || void 0 === c ? void 0 : c.type),
    L = j && !C.disableTransitions && "char" !== (null === c || void 0 === c ? void 0 : c.type) && I,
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
        return ty(String(e)).map((e, r) => {
          const i = P.n++ * W;
          return (0, Ky.jsx)("span", {
            className: "char-span",
            style: g(g({}, o), {}, {
              animationDelay: "".concat(i, "s")
            }, y(i)),
            children: e
          }, "".concat(n, "_").concat(t, "_").concat(r));
        });
      }(e, t, n, o);
      if (!L) return e;
      const r = I && _ ? _[t] || [] : null,
        i = String(e).split(/\s+/).filter(Boolean);
      return i.length ? i.map((e, a) => {
        const s = r && r[a],
          l = s ? Math.max(0, s.start - T) : N.n * R;
        return N.n += 1, (0, Ky.jsxs)("span", {
          className: "word-span",
          style: g(g({}, o), {}, {
            fontSize: Z$(C, t),
            animationDelay: "".concat(l, "s")
          }, y(l)),
          children: [e, a < i.length - 1 ? " " : ""]
        }, "".concat(n, "_").concat(t, "_").concat(a));
      }) : e;
    },
    U = e => z || L ? (0, Ky.jsx)("span", {
      className: c.cssClass,
      style: {
        display: "inline"
      },
      children: e
    }, "".concat(S, "_").concat(c.id, "_u")) : M(e),
    H = function (e, t, n) {
      const o = Z$(C, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
      return o && (t = g(g({}, t), {}, {
        fontSize: o
      })), !j || C.disableTransitions ? (0, Ky.jsx)("span", {
        style: t,
        children: e
      }, n) : (0, Ky.jsx)("span", {
        className: c.cssClass,
        style: {
          display: "inline-block"
        },
        children: (0, Ky.jsx)("span", {
          className: "block-anim-target",
          style: g(g({}, t), y(0)),
          children: e
        })
      }, "".concat(S, "_").concat(c.id, "_").concat(n));
    },
    V = (z || I) && "anim-blur" !== (null === c || void 0 === c ? void 0 : c.cssClass),
    G = t => g(g({
      backgroundImage: t.backgroundImage,
      backgroundColor: "transparent",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      WebkitTextFillColor: "transparent",
      color: "transparent"
    }, t.textShadow ? {
      textShadow: t.textShadow
    } : {}), qy(e));
  if (!m && null !== l && void 0 !== l && l.blockId && O$(C) && !C.disableTransitions) return function () {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      r = !Tn && !Rn.current,
      i = Qn.width || 360,
      a = Qn.height || 640,
      s = C.color || "#FFFFFF",
      u = String(e).split("\n").map(e => e.replace(/\r/g, "")),
      p = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      h = (d || !!C.handwritten) && p && void 0 !== (null === l || void 0 === l ? void 0 : l.start),
      f = c && "default" !== c.id && c.cssClass ? c : null,
      D = C.line2Style || null,
      m = Array.isArray(C.lineFonts) ? C.lineFonts : null,
      F = C.handwritten ? Nk(u.flatMap(e => e.split(/\s+/).filter(Boolean)), t, Ur) : null,
      x = !!C.bubble,
      b = !!C.tornPaper,
      v = x || b,
      E = C.textCase || (x ? "capitalize" : "none"),
      w = e => "uppercase" === E ? e.toUpperCase() : "lowercase" === E ? e.toLowerCase() : "capitalize" === E ? e.replace(/(^|\s+)(\S)/g, (e, t, n) => t + n.toUpperCase()) : e;
    let A = "all";
    const k = (e, t, n) => x ? (0, Ky.jsx)($E, {
        text: e,
        fillColor: t,
        outlineColor: xE(C),
        textCase: "none"
      }) : (0, Ky.jsx)(Iw, {
        text: e,
        fontFamily: n || C.fontFamily || "Archivo Black",
        fillColor: t,
        paperColor: C.tornPaperColor || Sw,
        shadowColor: C.tornShadowColor || jw,
        textCase: "none",
        layer: A,
        castShadow: "all" === A
      }),
      B = t => {
        const n = qy(e);
        if (C.shineColors) {
          const e = !(null === D || void 0 === D || !D.shineColors);
          return e && 0 === t ? {
            color: s,
            WebkitTextFillColor: s
          } : g(g({}, (e => ({
            backgroundImage: "linear-gradient(105deg, ".concat(e.base, " 0%, ").concat(e.base, " 32%, ").concat(e.shine, " 42%, ").concat(e.base, " 52%, ").concat(e.base, " 82%, ").concat(e.shine, " 92%, ").concat(e.base, " 100%)"),
            backgroundColor: "transparent",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            textShadow: "0 0 8px ".concat(e.glow, ", 0 0 20px ").concat(e.glow)
          }))(e ? D.shineColors : C.shineColors)), n);
        }
        if (C.fusionColors) {
          const e = !(null === D || void 0 === D || !D.fusionColors);
          return e && 0 === t ? {
            color: s,
            WebkitTextFillColor: s
          } : g(g({}, FJ(e ? D.fusionColors : C.fusionColors)), n);
        }
        if (Array.isArray(C.gradientColors) && C.gradientColors.length >= 2 && !D) return g(g({}, (e => {
          const t = e.gradientColors || [],
            n = "vertical" === e.gradientDirection ? "180deg" : "90deg",
            o = e.glowEffect ? e.glowColor || t[0] : null;
          return g({
            backgroundImage: "linear-gradient(".concat(n, ", ").concat(t.join(", "), ")"),
            backgroundColor: "transparent",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent"
          }, o ? {
            textShadow: "0 0 8px ".concat(o, ", 0 0 18px ").concat(o)
          } : {});
        })(C)), n);
        if (D && t > 0) {
          const e = D.color || s;
          let t = {
            color: e,
            WebkitTextFillColor: e,
            textTransform: D.textCase || D.textTransform || void 0
          };
          if (D.textShadow) if (Rn.current) {
            const e = F$(D.textShadow);
            e && (t = g(g({}, t), {}, {
              filter: e,
              display: "inline-block"
            }));
          } else t = g(g({}, t), {}, {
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
          return (0, Ky.jsx)("span", {
            className: n.cssClass,
            style: {
              display: "inline-block"
            },
            children: ty(e).map((e, n) => {
              const r = j++ * t;
              return (0, Ky.jsx)("span", {
                className: "char-span",
                style: g(g({}, o), {}, {
                  animationDelay: "".concat(r, "s")
                }, y(r)),
                children: e
              }, n);
            })
          });
        }
        return n ? (0, Ky.jsx)("span", {
          className: n.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, Ky.jsx)("span", {
            className: "word-span",
            style: g(g({}, o), {}, {
              display: "inline-block",
              animationDelay: "".concat(t, "s")
            }, y(t)),
            children: e
          })
        }) : (0, Ky.jsx)("span", {
          style: g(g({}, o), {}, {
            display: "inline-block"
          }),
          children: e
        });
      },
      T = (e, t, n, o, r) => {
        const i = w(e);
        if (n && "char" === n.type) {
          const e = n.delayBase || .04,
            t = b ? "0.2em" : "0em";
          return (0, Ky.jsx)("span", {
            className: n.cssClass,
            style: {
              display: "inline-block"
            },
            children: ty(i).map((n, i) => {
              const a = j++ * e;
              return " " === n ? (0, Ky.jsx)("span", {
                className: "char-span",
                style: g({
                  display: "inline-block",
                  width: b ? "0.25em" : "0.32em",
                  animationDelay: "".concat(a, "s")
                }, y(a))
              }, i) : (0, Ky.jsx)("span", {
                className: "char-span",
                style: g({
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
        return n ? (0, Ky.jsx)("span", {
          className: n.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, Ky.jsx)("span", {
            className: "word-span",
            style: g({
              display: "inline-block",
              animationDelay: "".concat(t, "s")
            }, y(t)),
            children: k(i, o, r)
          })
        }) : k(i, o, r);
      },
      _ = function (e, o) {
        const c = "paper" === (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "all"),
          d = String(e).split(/\s+/).filter(Boolean),
          x = p && p[o] || [],
          b = [];
        return d.forEach((e, n) => {
          var r;
          let i = n;
          for (let t = 0; t < o; t += 1) i += String(u[t]).split(/\s+/).filter(Boolean).length;
          const a = "".concat(t, ":").concat(i),
            s = null === (r = Ur[a]) || void 0 === r ? void 0 : r.groupId,
            l = b[b.length - 1];
          s && l && l.gid === s ? (l.words.push(e), l.keys.push(a), l.timings.push(x[n] || null)) : b.push({
            gid: s,
            words: [e],
            keys: [a],
            timings: [x[n] || null],
            first: n
          });
        }), b.map((e, u) => {
          var d;
          const p = e.keys[0],
            x = e.words.join(" "),
            E = Number(String(p).slice(String(p).lastIndexOf(":") + 1)),
            w = Ur[p] || null,
            A = r && e.keys.some(e => e === ei || oi.includes(e)),
            k = r && e.keys.includes(ei),
            j = e.timings[0],
            _ = e.timings[e.timings.length - 1];
          let I;
          I = h && j ? Math.max(0, j.start - n) : S * ((null === f || void 0 === f ? void 0 : f.delayBase) || .06), S += e.words.length;
          let z = f;
          if (w && void 0 !== w.transition) if (w.transition && "none" !== w.transition && "default" !== w.transition) {
            const e = Kx(w.transition);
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
          H = g(g({}, H), {}, {
            fontFamily: cF(U, x, C.fontFamily)
          });
          const V = Z$(C, o);
          let G;
          V && (H = g(g({}, H), {}, {
            fontSize: V
          }));
          const q = w && w.themeId && w.themeId !== C.id ? jE(w.themeId) : null,
            Z = q ? rJ(iJ(g(g({}, q), w.themeOverrides || {}), null !== (d = null === w || void 0 === w ? void 0 : w.mainWordRange) && void 0 !== d ? d : null === w || void 0 === w ? void 0 : w.mainWordIdx), null === w || void 0 === w ? void 0 : w.textCase) : null;
          if (w && w.alive) {
            const e = Tn || Rn.current ? Math.floor(Math.max(0, zn - n) / yJ) % xJ.length : qi % xJ.length;
            G = (0, Ky.jsxs)("span", {
              style: {
                position: "relative",
                display: "inline-block"
              },
              children: [(0, Ky.jsx)("span", {
                "aria-hidden": "true",
                style: {
                  visibility: "hidden",
                  display: "inline-block",
                  whiteSpace: "nowrap"
                },
                children: x
              }), (0, Ky.jsx)("span", {
                style: g(g({
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  whiteSpace: "nowrap",
                  transform: R,
                  transformOrigin: "center center"
                }, H), {}, {
                  fontFamily: cF("'".concat(xJ[e], "'"), x)
                }),
                children: x
              })]
            });
          } else if (Z) {
            var Y, Q, K, X, $, J;
            const o = null !== (Y = j && j.start) && void 0 !== Y ? Y : n,
              r = null !== (Q = _ && _.end) && void 0 !== Q ? Q : null !== (K = null === l || void 0 === l ? void 0 : l.end) && void 0 !== K ? K : n,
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
              u = cJ(Z) ? Number(null === (X = i[0]) || void 0 === X ? void 0 : X.start) : NaN,
              c = !(Number.isFinite(u) && Number.isFinite(a) && u > a + .001) || zn + .001 >= u,
              d = {
                block: {
                  blockId: "".concat(t, "_pw").concat(E),
                  start: Number.isFinite(a) ? a : o,
                  end: Number.isFinite(s) ? s : r,
                  lineWords: pJ(Z, i, null !== ($ = null === w || void 0 === w ? void 0 : w.mainWordRange) && void 0 !== $ ? $ : null === w || void 0 === w ? void 0 : w.mainWordIdx),
                  captionPos: {
                    x: 50,
                    y: 50
                  },
                  captionScale: 1
                },
                settings: Z,
                transition: Kx(z ? z.id : "pop-in"),
                wordByWord: !0,
                captionScale: 1,
                focused: !1,
                transitionAssignments: {},
                isOverlay: !1
              };
            G = (0, Ky.jsx)("span", {
              className: "pw-crisp",
              style: {
                fontFamily: cF(Z.fontFamily, x, C.fontFamily),
                color: Z.color || void 0,
                WebkitTextFillColor: "currentcolor",
                textShadow: "none",
                WebkitTextStroke: "0"
              },
              children: (0, Ky.jsx)("span", {
                style: c ? void 0 : {
                  visibility: "hidden"
                },
                children: Pc.current ? Pc.current(dJ(Z, i, null !== (J = null === w || void 0 === w ? void 0 : w.mainWordRange) && void 0 !== J ? J : null === w || void 0 === w ? void 0 : w.mainWordIdx), d) : x
              }, c ? "pw-in" : "pw-pre")
            });
          } else if (v) G = T(x, I, z, w && w.color || s, U);else if (C.handwritten) {
            const e = Wk(C, w, F && F.has(E), "".concat(t, ":").concat(E), F);
            e.hwBold && (H = g(g({}, H), {}, {
              WebkitTextStroke: "0.05em currentColor",
              paintOrder: "stroke fill",
              textShadow: "none"
            })), e.hwHighlight && (H = g(g({}, H), {}, {
              textShadow: "none"
            })), G = (0, Ky.jsx)(Uk, {
              ov: e,
              markColor: w && w.hwMarkColor || C.handwrittenMarkColor || "#2f6bff",
              animate: !0,
              drawDelay: I,
              seek: y(I),
              children: M(x, I, z, H)
            }), z || (G = (0, Ky.jsx)("span", {
              className: "hw-pop",
              style: g({
                display: "inline-block",
                animationDelay: "".concat(I, "s")
              }, y(I)),
              children: G
            }));
          } else G = M(x, I, z, H);
          return (0, Ky.jsxs)("span", g(g({}, c ? {
            "aria-hidden": "true"
          } : {
            "data-solo-key": p,
            "data-bp-main": D && o > 0 ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: r ? t => Fd(t, p, e.keys) : void 0,
            onTouchStart: r ? t => Fd(t, p, e.keys) : void 0
          }), {}, {
            style: g(g(g({}, w && w.textCase ? {
              textTransform: "none" === w.textCase ? "none" : w.textCase
            } : null), {}, {
              display: "inline-block",
              position: "relative"
            }, e.keys.length > 1 ? {
              whiteSpace: "pre"
            } : null), {}, {
              touchAction: "none",
              fontFamily: cF(U, x, C.fontFamily),
              marginInlineEnd: u < b.length - 1 ? "".concat(Zy(e.words[e.words.length - 1]), "em") : 0,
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
            children: [G, k && !c && (0, Ky.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => yd(e, p),
              onTouchStart: e => yd(e, p),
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
      I = (e, t) => {
        const n = S,
          o = j;
        A = "paper";
        const r = _(e, t, "paper");
        A = "fill", S = n, j = o;
        const i = _(e, t, "fill");
        return A = "all", (0, Ky.jsxs)("span", {
          style: {
            position: "relative",
            display: "inline-block",
            whiteSpace: "nowrap"
          },
          children: [(0, Ky.jsx)("span", {
            "aria-hidden": "true",
            style: {
              position: "absolute",
              left: 0,
              top: 0,
              whiteSpace: "nowrap",
              pointerEvents: "none",
              filter: "drop-shadow(0 0.07em 0.05em ".concat(C.tornShadowColor || jw, ")")
            },
            children: r
          }), i]
        });
      };
    return (0, Ky.jsx)("span", {
      style: {
        display: "inline-block",
        textAlign: "center",
        lineHeight: 1.3
      },
      children: u.map((e, t) => (0, Ky.jsxs)(o.Fragment, {
        children: [b ? I(e, t) : _(e, t), t < u.length - 1 && (0, Ky.jsx)("br", {})]
      }, "ewl_".concat(t)))
    }, "ew_".concat(t));
  }();
  if (C.cursive) {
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
      return !(null === (n = Ur["".concat(t, ":").concat(e)]) || void 0 === n || !n.cursive);
    }));
    if (!r.size && void 0 !== C.cursivePick && null !== C.cursivePick) {
      const e = sJ(C.cursivePick, o.length);
      if (e) for (let t = e[0]; t <= e[1]; t += 1) r.add(t);
    }
    r.size || r.add(Tk(o.map(e => e.w), t));
    const i = Mk(C),
      a = jk(C),
      s = e => {
        if (Rn.current && e.textShadow && "none" !== e.textShadow) {
          const t = F$(e.textShadow);
          if (t) return g(g({}, e), {}, {
            filter: t,
            textShadow: "none"
          });
        }
        return e;
      },
      u = !Tn && !Rn.current && !m,
      d = c && "default" !== c.id && c.cssClass ? c : null,
      p = (null === l || void 0 === l ? void 0 : l.start) || 0,
      h = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      f = Qn.width || 360,
      D = Qn.height || 640;
    let F = 0,
      b = 0;
    const v = (e, n, o) => {
      var c, m, v;
      const E = "".concat(t, ":").concat(n),
        A = Ur[E] || null,
        k = r.has(n),
        B = u && ei === E;
      let S = d;
      if (A && void 0 !== A.transition) if (A.transition && "none" !== A.transition && "default" !== A.transition) {
        const e = Kx(A.transition);
        S = e && e.cssClass ? e : null;
      } else S = null;
      const j = h && h[e.li] ? h[e.li][e.i] : null,
        M = w(e.w, E, A, null !== (c = j && j.start) && void 0 !== c ? c : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (m = j && j.end) && void 0 !== m ? m : null !== (v = null === l || void 0 === l ? void 0 : l.end) && void 0 !== v ? v : (null === l || void 0 === l ? void 0 : l.start) || 0, A && A.transition),
        T = j ? Math.max(0, (Number(j.start) || p) - p) : 0,
        _ = C.cursiveGlow ? 0 : j ? T : b * ((null === d || void 0 === d ? void 0 : d.delayBase) || .06);
      b += 1;
      const I = A && "number" === typeof A.dx ? A.dx : 0,
        z = A && "number" === typeof A.dy ? A.dy : 0,
        L = A && "number" === typeof A.scale && A.scale > 0 ? A.scale : 1,
        P = A && "number" === typeof A.rotation ? A.rotation : 0,
        N = I || z || 1 !== L || P ? "translate(".concat(I / 100 * f, "px, ").concat(z / 100 * D, "px) scale(").concat(L, ") rotate(").concat(P, "deg)") : void 0;
      let W,
        R = g({}, k ? a : i);
      if (k && C.cursiveGlow && (R = g(g({}, R), {}, {
        fontSize: "1.3em",
        fontWeight: 500
      })), A && A.color && (R = g(g({}, R), {}, {
        color: A.color,
        WebkitTextFillColor: A.color
      })), R.fontFamily = cF(k ? R.fontFamily : (null === A || void 0 === A ? void 0 : A.fontFamily) || C.fontFamily, e.w, C.fontFamily), R = s(R), S && "char" === S.type) {
        const t = S.delayBase || .04;
        W = (0, Ky.jsx)("span", {
          className: S.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, Ky.jsx)("span", {
            style: R,
            children: ty(e.w).map((e, n) => {
              const o = F++ * t;
              return (0, Ky.jsx)("span", {
                className: "char-span",
                style: g({
                  display: "inline",
                  animationDelay: "".concat(o, "s")
                }, y(o)),
                children: e
              }, n);
            })
          })
        });
      } else W = S ? (0, Ky.jsx)("span", {
        className: S.cssClass,
        style: {
          display: "inline-block"
        },
        children: (0, Ky.jsx)("span", {
          className: "word-span",
          style: g(g({}, R), {}, {
            animationDelay: "".concat(_, "s")
          }, y(_)),
          children: e.w
        })
      }) : (0, Ky.jsx)("span", {
        style: R,
        children: e.w
      });
      return (0, Ky.jsx)("span", {
        "data-solo-key": E,
        onMouseDown: u ? e => Fd(e, E) : void 0,
        onTouchStart: u ? e => Fd(e, E) : void 0,
        style: g(g({}, A && A.textCase ? {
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
        children: M || (k && C.cursiveGlow ? (() => {
          const t = ((e, t) => {
              const n = String(e || "#ffffff").replace("#", ""),
                o = 3 === n.length ? n.split("").map(e => e + e).join("") : n.padEnd(6, "f"),
                r = e => parseInt(o.slice(e, e + 2), 16) || 255;
              return "rgba(".concat(r(0), ",").concat(r(2), ",").concat(r(4), ",").concat(t, ")");
            })(A && A.color || C.cursiveColor || "#FFFFFF", .95),
            n = Rn.current,
            o = n ? Math.max(0, Math.min(1, (x - T) / .35)) : null,
            r = (r, i) => (0, Ky.jsx)("span", {
              "aria-hidden": "true",
              "data-export-keep": "1",
              className: n ? void 0 : "cursive-glow-layer",
              style: g(g({}, R), {}, {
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
          return (0, Ky.jsxs)("span", {
            style: {
              position: "relative",
              display: "inline-block"
            },
            children: [r(.06, "g1"), r(.18, "g2"), r(.42, "g3"), (0, Ky.jsx)("span", {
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
    return (0, Ky.jsx)("span", {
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
        return (0, Ky.jsx)("span", {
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
  if (C.smoothFusion) {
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
        return g({
          backgroundImage: "linear-gradient(90deg, ".concat(a, " 0%, ").concat(r, " 22%, ").concat(o, " 45%, ").concat(o, " 58%, ").concat(s, " 82%, ").concat(i, " 100%)"),
          backgroundColor: "transparent",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: "none",
          display: "inline-block",
          letterSpacing: "-0.02em"
        }, qy(e));
      },
      o = C.fusionColors || {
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
          o = zX(C, t, "capitalize");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()).replace(/\B\w/g, e => e.toLowerCase()) : n;
      },
      D = e => {
        if (Rn.current && e.textShadow && "none" !== e.textShadow) {
          const t = F$(e.textShadow);
          if (t) return g(g({}, e), {}, {
            filter: t,
            textShadow: "none"
          });
        }
        return e;
      },
      F = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      x = t => cF(F[t], e, C.fontFamily),
      b = (t, n) => D({
        display: "inline-block",
        color: t,
        WebkitTextFillColor: t,
        fontSize: "56%",
        fontWeight: 600,
        letterSpacing: "0.05em",
        lineHeight: 1,
        whiteSpace: "nowrap",
        fontFamily: cF(n, e),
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
      k = !Tn && !Rn.current && !m,
      B = c && "default" !== c.id && c.cssClass ? c : null;
    let S = 0,
      j = 0,
      M = 0;
    const T = (Array.isArray(null === l || void 0 === l ? void 0 : l.lineWords) ? l.lineWords : []).flat(),
      _ = Number(null === l || void 0 === l ? void 0 : l.start) || 0,
      I = e => (0, Ky.jsx)("span", {
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "stretch",
          lineHeight: 1,
          gap: 0
        },
        children: e
      }, "smoothfusion_".concat(A)),
      z = (e, t, n) => (0, Ky.jsx)("span", {
        style: g(g({}, b(e)), {}, {
          alignSelf: t,
          [n]: "-0.05em",
          visibility: "hidden"
        }),
        children: "\xa0"
      }),
      L = (e, t, r, i, a, s) => {
        var u;
        const c = Ur[t] || null,
          p = T[s] || null,
          h = p ? Number(p.start) : NaN,
          f = !(!d || !Number.isFinite(h)),
          D = k && ei === t,
          m = w(e, t, c, Number.isFinite(h) ? h : (null === l || void 0 === l ? void 0 : l.start) || 0, p && Number.isFinite(Number(p.end)) ? Number(p.end) : null !== (u = null === l || void 0 === l ? void 0 : l.end) && void 0 !== u ? u : (null === l || void 0 === l ? void 0 : l.start) || 0, c && c.transition);
        let F = B;
        if (c && void 0 !== c.transition) if (c.transition && "none" !== c.transition && "default" !== c.transition) {
          const e = Kx(c.transition);
          F = e && e.cssClass && "char" !== e.type ? e : null;
        } else F = null;
        const x = c && "number" === typeof c.dx ? c.dx : 0,
          b = c && "number" === typeof c.dy ? c.dy : 0,
          C = c && "number" === typeof c.scale && c.scale > 0 ? c.scale : 1,
          E = c && c.color ? c.color : null,
          A = c && "number" === typeof c.rotation ? c.rotation : 0,
          M = Qn.width || 360,
          I = Qn.height || 640,
          z = x || b || 1 !== C || A ? "translate(".concat(x / 100 * M, "px, ").concat(b / 100 * I, "px) scale(").concat(C, ") rotate(").concat(A, "deg)") : void 0;
        i = E || i;
        const L = j * ((null === B || void 0 === B ? void 0 : B.delayBase) || .06);
        j += 1;
        const P = f ? Math.max(0, h - _) : L;
        let N;
        if (F && "char" === F.type) {
          const t = F.delayBase || .04;
          let a = 0;
          const s = () => {
            const e = S++ * t;
            return f ? P + a++ * t : e;
          };
          N = r ? (0, Ky.jsx)("span", {
            className: F.cssClass,
            style: {
              display: "inline-block"
            },
            children: (0, Ky.jsx)("span", {
              className: E ? void 0 : "clip-text-gradient",
              style: E ? {
                color: E,
                WebkitTextFillColor: E,
                display: "inline-block"
              } : g(g({}, n(o)), {}, {
                display: "inline-block"
              }),
              children: ty(e).map((e, t) => {
                const n = s();
                return (0, Ky.jsx)("span", {
                  className: "char-span",
                  style: g({
                    display: "inline",
                    animationDelay: "".concat(n, "s")
                  }, y(n)),
                  children: e
                }, t);
              })
            })
          }) : (0, Ky.jsx)("span", {
            className: F.cssClass,
            style: {
              display: "inline-block"
            },
            children: ty(e).map((e, t) => {
              const n = s();
              return (0, Ky.jsx)("span", {
                className: "char-span",
                style: g(g({}, v(i)), {}, {
                  animationDelay: "".concat(n, "s")
                }, y(n)),
                children: e
              }, t);
            })
          });
        } else if (F) {
          const t = E ? {
            color: E,
            WebkitTextFillColor: E
          } : r ? FJ(o) : v(i);
          N = (0, Ky.jsx)("span", {
            className: F.cssClass,
            style: {
              display: "inline-block"
            },
            children: (0, Ky.jsx)("span", {
              className: "word-span",
              style: g(g({}, t), {}, {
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
          } : r ? n(o) : g(g({}, v(i)), {}, {
            display: "inline-block"
          });
          N = (0, Ky.jsx)("span", {
            style: t,
            children: e
          });
        }
        return (0, Ky.jsxs)("span", {
          "data-solo-key": t,
          "data-bp-main": r ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: k ? e => xd(e, t) : void 0,
          onTouchStart: k ? e => Fd(e, t) : void 0,
          style: g(g({}, c && c.textCase ? {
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
          children: [m || N, D && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, t),
            onTouchStart: e => yd(e, t),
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
    return I((0, Ky.jsxs)(Ky.Fragment, {
      children: [N ? (0, Ky.jsx)("span", {
        style: g(g({}, b(r, x(0))), {}, {
          alignSelf: "flex-start",
          textAlign: "left",
          marginBottom: "-0.05em"
        }),
        children: N
      }, "sfl0") : z(r, "flex-start", "marginBottom"), W ? (0, Ky.jsx)("span", {
        style: g(g({}, E), {}, {
          alignSelf: "center",
          textAlign: "center"
        }),
        children: W
      }, "sfl1") : (0, Ky.jsx)("span", {
        style: g(g({}, E), {}, {
          alignSelf: "center",
          textAlign: "center",
          visibility: "hidden"
        }),
        children: "\xa0"
      }, "sfl1"), R ? (0, Ky.jsx)("span", {
        style: g(g({}, b(i, x(2))), {}, {
          alignSelf: "flex-end",
          textAlign: "right",
          marginTop: "-0.05em"
        }),
        children: R
      }, "sfl2") : z(i, "flex-end", "marginTop")]
    }));
  }
  if (C.shineColors) {
    var Y;
    const t = t => g({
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
      }, qy(e)),
      n = C.shineColors,
      r = {
        color: C.color || "#FFFFFF",
        WebkitTextFillColor: C.color || "#FFFFFF"
      };
    if (null !== (Y = C.line2Style) && void 0 !== Y && Y.shineColors) {
      const n = String(e).split("\n"),
        i = C.line2Style.shineColors,
        a = C.line2Style.textCase || C.line2Style.textTransform || "lowercase";
      return V ? U((0, Ky.jsx)(Ky.Fragment, {
        children: n.map((e, s) => (0, Ky.jsxs)(o.Fragment, {
          children: [0 === s ? (0, Ky.jsx)("span", {
            style: r,
            children: O(e, s, "sh1_".concat(s), r)
          }) : (0, Ky.jsx)("span", {
            style: {
              textTransform: a
            },
            children: O(e, s, "sh2_".concat(s), G(t(i)))
          }), s < n.length - 1 && (0, Ky.jsx)("br", {})]
        }, s))
      })) : (0, Ky.jsx)(Ky.Fragment, {
        children: n.map((e, s) => (0, Ky.jsxs)(o.Fragment, {
          children: [0 === s ? H(e, g({
            display: "inline-block",
            letterSpacing: "-1px"
          }, r), "sh1_".concat(s), s) : H(e, g(g({}, t(i)), {}, {
            textTransform: a
          }), "sh2_".concat(s), s), s < n.length - 1 && (0, Ky.jsx)("br", {})]
        }, s))
      });
    }
    return V ? U(O(e, 0, "sh", G(t(n)))) : H(e, t(n), "sh");
  }
  if (Array.isArray(C.gradientColors) && C.gradientColors.length >= 2 && !C.line2Style) {
    const t = "vertical" === C.gradientDirection ? "180deg" : "90deg",
      n = C.gradientColors,
      r = C.glowEffect ? C.glowColor || n[0] : null,
      i = g(g({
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
      } : {}), qy(e)),
      a = String(e).split("\n");
    return V ? U((0, Ky.jsx)(Ky.Fragment, {
      children: a.map((e, t) => (0, Ky.jsxs)(o.Fragment, {
        children: [O(e, t, "grad_".concat(t), G(i)), t < a.length - 1 && (0, Ky.jsx)("br", {})]
      }, t))
    })) : (0, Ky.jsx)(Ky.Fragment, {
      children: a.map((e, t) => (0, Ky.jsxs)(o.Fragment, {
        children: [H(e, i, "grad_".concat(t), t), t < a.length - 1 && (0, Ky.jsx)("br", {})]
      }, t))
    });
  }
  if (C.fusionColors) {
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
        return g({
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
        }, qy(e));
      },
      r = C.fusionColors,
      i = {
        color: C.color || "#FFFFFF",
        WebkitTextFillColor: C.color || "#FFFFFF"
      };
    if (null !== (Q = C.line2Style) && void 0 !== Q && Q.fusionColors) {
      const t = String(e).split("\n"),
        r = C.line2Style.fusionColors,
        a = C.line2Style.textCase || C.line2Style.textTransform || "lowercase";
      return V ? U((0, Ky.jsx)(Ky.Fragment, {
        children: t.map((e, s) => (0, Ky.jsxs)(o.Fragment, {
          children: [0 === s ? (0, Ky.jsx)("span", {
            style: i,
            children: O(e, s, "fu1_".concat(s), i)
          }) : (0, Ky.jsx)("span", {
            style: {
              textTransform: a
            },
            children: O(e, s, "fu2_".concat(s), G(n(r)))
          }), s < t.length - 1 && (0, Ky.jsx)("br", {})]
        }, s))
      })) : (0, Ky.jsx)(Ky.Fragment, {
        children: t.map((e, s) => (0, Ky.jsxs)(o.Fragment, {
          children: [0 === s ? H(e, g({
            display: "inline-block",
            letterSpacing: "-1px"
          }, i), "fu1_".concat(s), s) : H(e, g(g({}, n(r)), {}, {
            textTransform: a
          }), "fu2_".concat(s), s), s < t.length - 1 && (0, Ky.jsx)("br", {})]
        }, s))
      });
    }
    return V ? U(O(e, 0, "fu", G(n(r)))) : H(e, n(r), "fu");
  }
  if (C.smooth) {
    const t = C.smoothColors || {
        main: C.color || "#ef4444",
        glow: C.color || "#ef4444"
      },
      n = t.main || C.color || "#ef4444",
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
      F = (e, t) => {
        const n = h[e];
        if (!d && !C.hookStack || !f || n < 0 || !Number.isFinite(D)) return t;
        const o = f[n],
          r = o && o[0] ? Number(o[0].start) : NaN;
        return Number.isFinite(r) ? Math.max(0, r - D) : t;
      },
      x = F(0, 0),
      b = F(1, .2),
      v = F(2, .4),
      E = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      A = t => cF(E[t], e, C.fontFamily),
      k = e => zX(C, e, "capitalize"),
      B = (e, t) => {
        const n = String(e),
          o = k(t);
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()).replace(/\B\w/g, e => e.toLowerCase()) : n;
      },
      S = e => {
        if (Rn.current && e.textShadow && "none" !== e.textShadow) {
          const t = F$(e.textShadow);
          if (t) return g(g({}, e), {}, {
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
    if (C.hookStack) {
      const e = !m && !Tn && !Rn.current,
        t = C.hookBoxColor || "#FF0000",
        o = Qn.width || 360,
        a = Qn.height || 640,
        d = Number.isFinite(D) ? D : 0,
        p = (e, t, n) => {
          const o = h[e],
            r = f && o >= 0 && f[o] ? f[o][t] : null,
            i = r ? Number(r.start) : NaN;
          return Number.isFinite(i) ? Math.max(0, i - d) : n + .12 * t;
        },
        F = [s, u, c].map(e => String(e || "").split(/\s+/).filter(Boolean)),
        E = [0, F[0].length, F[0].length + F[1].length],
        k = F.flat(),
        S = w$(0, k),
        j = (e, t) => {
          const n = h[e];
          return f && n >= 0 && f[n] ? f[n][t] : null;
        },
        M = (e, t) => "".concat(T, ":").concat(E[e] + t),
        _ = (e, t) => A$(Ur[M(e, t)], F[e][t], S === E[e] + t),
        I = (t, n, r, i, s, u, c) => {
          var d;
          const p = M(n, r),
            h = Ur[p] || null,
            f = k$(h, u),
            D = e && (ei === p || oi.includes(p)),
            m = h && "number" === typeof h.dx ? h.dx : 0,
            F = h && "number" === typeof h.dy ? h.dy : 0,
            x = h && "number" === typeof h.scale && h.scale > 0 ? h.scale : 1,
            b = h && "number" === typeof h.rotation ? h.rotation : 0,
            C = h && "number" === typeof h.sizeMul && h.sizeMul > 0 ? h.sizeMul : 1,
            v = j(n, r),
            E = Number.isFinite(Number(null === v || void 0 === v ? void 0 : v.start)) ? Number(v.start) : (null === l || void 0 === l ? void 0 : l.start) || 0,
            A = Number.isFinite(Number(null === v || void 0 === v ? void 0 : v.end)) ? Number(v.end) : null !== (d = null === l || void 0 === l ? void 0 : l.end) && void 0 !== d ? d : E,
            k = w(t, p, h, E, A, h && h.transition);
          return (0, Ky.jsxs)("span", {
            "data-solo-key": p,
            "data-bp-unit": "1",
            "data-bp-main": 1 === n ? "1" : void 0,
            onMouseDown: e ? e => Fd(e, p) : void 0,
            onTouchStart: e ? e => Fd(e, p) : void 0,
            style: g(g({
              display: "inline-block",
              position: "relative",
              transform: _$(m, F, x, b, o, a),
              transformOrigin: "center center"
            }, 1 !== C ? {
              fontSize: "".concat(C, "em")
            } : null), {}, {
              cursor: e ? "move" : "default",
              touchAction: "none",
              outline: D ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              pointerEvents: e ? "auto" : "none"
            }),
            children: [k || (0, Ky.jsx)("span", {
              className: "hook-line",
              style: g(g(g(g(g(g(g({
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
                fontFamily: cF("'".concat(h.fontFamily, "', sans-serif"), t)
              } : null), h && h.textCase ? {
                textTransform: "none" === h.textCase ? "none" : h.textCase
              } : null), {}, {
                animationDelay: "".concat(i, "s")
              }, y(i)),
              children: t
            }), D && ei === p && (0, Ky.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => yd(e, p),
              onTouchStart: e => yd(e, p),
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
          for (let s = 0; s < n.length;) if (a.length && a.push(" "), _(e, s)) {
            let l = s;
            for (; l + 1 < n.length && _(e, l + 1);) l += 1;
            const u = p(e, s, o),
              c = [];
            for (let t = s; t <= l; t += 1) t > s && c.push(" "), c.push(I(n[t], e, t, p(e, t, o), r, i(t), !0));
            const d = u + .08;
            a.push((0, Ky.jsxs)("span", {
              style: {
                position: "relative",
                display: "inline-block",
                isolation: "isolate",
                padding: 1 === e ? "0.02em 0.2em 0.06em" : "0.04em 0.26em 0.1em"
              },
              children: [(0, Ky.jsx)("span", {
                "aria-hidden": "true",
                className: "hook-wipe",
                style: g({
                  position: "absolute",
                  inset: 0,
                  zIndex: -1,
                  background: t,
                  borderRadius: "0.16em",
                  animationDelay: "".concat(d, "s")
                }, y(d))
              }), c]
            }, "run".concat(s))), s = l + 1;
          } else a.push(I(n[s], e, s, p(e, s, o), r, i(s), !1)), s += 1;
          return a;
        },
        L = (e, t) => B(e, t),
        P = (e, t, n, o, r, i) => {
          const a = L(F[e].join(" "), t).split(/\s+/).filter(Boolean);
          return (0, Ky.jsx)("span", {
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
        N = L(F[1].join(" "), 1).split(/\s+/).filter(Boolean).map((e, t) => v$(F[1][t]) ? "YouTube" : e),
        W = N.some((e, t) => _(1, t)),
        R = {
          color: n,
          WebkitTextFillColor: n,
          filter: "drop-shadow(0 0.06em 0.14em rgba(0,0,0,0.75))"
        };
      return (0, Ky.jsxs)("span", {
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          lineHeight: 1,
          gap: 0
        },
        children: [s ? P(0, 0, x, r, 0, "-0.32em") : null, (0, Ky.jsx)("span", {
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
          children: z(1, N, b, R, () => !1)
        }), c ? P(2, 2, v, i, "-0.12em", 0) : null]
      }, "hook_".concat(T));
    }
    return (0, Ky.jsxs)("span", {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "stretch",
        lineHeight: 1,
        gap: 0
      },
      children: [s ? (0, Ky.jsx)("span", {
        "data-bp-unit": "1",
        className: "smooth-line-1",
        style: g(g({}, j(r)), {}, {
          alignSelf: "flex-start",
          textAlign: "left",
          marginBottom: "-0.1em",
          fontFamily: A(0),
          animationDelay: "".concat(x, "s")
        }, y(x)),
        children: B(s, 0)
      }) : (0, Ky.jsx)("span", {
        style: g(g({}, j(r)), {}, {
          alignSelf: "flex-start",
          marginBottom: "-0.1em",
          visibility: "hidden"
        }),
        children: "\xa0"
      }), (0, Ky.jsx)("span", {
        "data-bp-unit": "1",
        "data-bp-main": "1",
        className: "smooth-line-2",
        style: g(g({}, M), {}, {
          alignSelf: "center",
          textAlign: "center",
          animationDelay: "".concat(b, "s")
        }, y(b)),
        children: u ? B(u, 1) : " "
      }), c ? (0, Ky.jsx)("span", {
        "data-bp-unit": "1",
        className: "smooth-line-3",
        style: g(g({}, j(i)), {}, {
          alignSelf: "flex-end",
          textAlign: "right",
          marginTop: "-0.1em",
          fontFamily: A(2),
          animationDelay: "".concat(v, "s")
        }, y(v)),
        children: B(c, 2)
      }) : (0, Ky.jsx)("span", {
        style: g(g({}, j(i)), {}, {
          alignSelf: "flex-end",
          marginTop: "-0.1em",
          visibility: "hidden"
        }),
        children: "\xa0"
      })]
    }, "smooth_".concat(T));
  }
  if (C.tripleColors) {
    const t = C.tripleColors,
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
    const a = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      s = t => cF(a[t], e, C.fontFamily),
      l = Gy(e),
      u = {
        display: "inline-block",
        color: "#FFFFFF",
        WebkitTextFillColor: "#FFFFFF",
        fontSize: "50%",
        fontWeight: 700,
        letterSpacing: "0.04em",
        lineHeight: l ? 1.2 : 1
      };
    return U((0, Ky.jsxs)("div", {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1,
        gap: l ? "0.1em" : "0.08em"
      },
      children: [o ? (0, Ky.jsx)("span", {
        style: g(g({}, u), {}, {
          fontFamily: s(0)
        }, LX(C, 0)),
        children: O(o, 0, "tr")
      }) : (0, Ky.jsx)("span", {
        style: g(g({}, u), {}, {
          visibility: "hidden"
        }),
        children: "\xa0"
      }), (0, Ky.jsx)("span", {
        style: g({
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
        }, LX(C, 1)),
        children: r ? O(r, 1, "tr") : "\xa0"
      }), i ? (0, Ky.jsx)("span", {
        style: g(g({}, u), {}, {
          fontFamily: s(2)
        }, LX(C, 2)),
        children: O(i, 2, "tr")
      }) : (0, Ky.jsx)("span", {
        style: g(g({}, u), {}, {
          visibility: "hidden"
        }),
        children: "\xa0"
      })]
    }));
  }
  if (C.pillBg) {
    const t = C.pillBg,
      n = C.customCSS || {};
    return U((0, Ky.jsx)("span", {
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
  if (C.slidingHighlight) {
    const t = C.slidingHighlightColor || "#63c69f",
      n = C.slidingHighlightBg || "rgba(144, 219, 187, 0.35)",
      o = C.slidingHighlightText || C.color || "#8b928f",
      r = (null === l || void 0 === l ? void 0 : l.blockId) || "none";
    return (0, Ky.jsxs)("span", {
      className: "sliding-highlight-wrapper",
      style: {
        color: o,
        WebkitTextFillColor: o
      },
      children: [(0, Ky.jsx)("div", {
        className: "sliding-highlight-box",
        style: {
          "--sh-color": t,
          "--sh-bg": n
        }
      }), e]
    }, r);
  }
  if (C.karaoke) {
    const t = C.karaokeColors || {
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
            l = !!s && zn >= s.start;
          return (0, Ky.jsx)("span", {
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
    return (0, Ky.jsx)("span", {
      style: {
        background: t.bg,
        padding: "0.25em 0.55em",
        borderRadius: "0.45em",
        backdropFilter: Rn.current ? "none" : "blur(8px)",
        WebkitBackdropFilter: Rn.current ? "none" : "blur(8px)",
        display: "inline-block",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        lineHeight: 1.25
      },
      children: s.map((e, t) => (0, Ky.jsxs)(o.Fragment, {
        children: [a(e, t), t < s.length - 1 && (0, Ky.jsx)("br", {})]
      }, "kl_".concat(t)))
    }, r);
  }
  if (C.popular) {
    const t = C.popularColors || {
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
            l = !!s && zn >= s.start && zn < s.end;
          return (0, Ky.jsx)("span", {
            style: {
              color: l ? i : "#FFFFFF",
              display: "inline-block",
              transform: l ? "scale(1)" : "scale(".concat(1 / r, ")"),
              transformOrigin: "center",
              transition: Rn.current ? "none" : "color 0.12s ease-out, transform 0.12s ease-out",
              marginInlineEnd: a < n.length - 1 ? "".concat((.15 / r).toFixed(3), "em") : 0
            },
            children: e
          }, "".concat(t, "_").concat(a));
        });
      },
      c = String(e).split("\n");
    return (0, Ky.jsx)("span", {
      style: {
        display: "inline-block",
        fontSize: "".concat(r, "em"),
        lineHeight: 1.25 / r,
        letterSpacing: "0.04em"
      },
      children: c.map((e, t) => (0, Ky.jsxs)(o.Fragment, {
        children: [u(e, t), t < c.length - 1 && (0, Ky.jsx)("br", {})]
      }, "pop_".concat(t)))
    }, a);
  }
  if (C.open) {
    const t = C.openColor || C.color || "#FFFFFF",
      n = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      r = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      i = void 0 !== (null === l || void 0 === l ? void 0 : l.captionScale) ? l.captionScale : h,
      a = Math.max(.04, .05 * i),
      s = (e, n) => {
        const o = String(e).split(/\s+/).filter(Boolean),
          i = r && r[n] || [];
        return o.map((e, r) => {
          const s = i[r],
            l = !!s && zn >= s.start;
          return (0, Ky.jsx)("span", {
            style: {
              display: "inline-block",
              color: l ? t : "transparent",
              WebkitTextStroke: "".concat(a, "px ").concat(t),
              WebkitTextFillColor: l ? t : "transparent",
              paintOrder: "stroke fill",
              textShadow: l ? "0 1px 3px rgba(0,0,0,0.45)" : "none",
              transition: "color 0.06s ease-in, -webkit-text-fill-color 0.06s ease-in",
              marginInlineEnd: r < o.length - 1 ? "".concat(Zy(e), "em") : 0,
              letterSpacing: "0.1em"
            },
            children: e
          }, "".concat(n, "_").concat(r));
        });
      },
      u = String(e).split("\n");
    return (0, Ky.jsx)("span", {
      style: {
        display: "inline-block",
        lineHeight: 1.1
      },
      children: u.map((e, t) => (0, Ky.jsxs)(o.Fragment, {
        children: [s(e, t), t < u.length - 1 && (0, Ky.jsx)("br", {})]
      }, "op_".concat(t)))
    }, n);
  }
  if (C.hind) {
    const t = C.hindColors || {
        accents: zw,
        highlightFont: Lw
      },
      n = (Array.isArray(C.lineFonts) ? C.lineFonts : [])[1] || t.highlightFont || Lw,
      r = C.textCase,
      i = e => PX(r) ? IX(e, r) : e,
      a = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      s = /_(\d+)$/.exec(a),
      u = s ? parseInt(s[1], 10) : 0,
      c = String(e).split("\n").map(e => e.split(/\s+/).filter(Boolean)),
      d = Uw(a, Ur).length ? null : aJ(C, c.reduce((e, t) => e + t.length, 0)),
      p = d && d.size ? d : ((e, t, n, o) => {
        const r = Array.isArray(e) ? e : [],
          i = Uw(n, o).filter(e => !!Ow(r, e));
        if (i.length) return new Set(i);
        const a = Ww(r[0] || [], r[1] || [], t);
        return new Set(a ? [Rw(r, a.lineIndex, a.wordIndex)] : []);
      })(c, u, a, Ur),
      h = Vw(C, u),
      f = "0 0 8px rgba(255,255,255,0.9), 0 0 20px rgba(255,255,255,0.7), 0 0 40px rgba(255,255,255,0.35)",
      D = e => "0 0 10px ".concat(e, ", 0 0 25px ").concat(e, ", 0 0 50px ").concat(e),
      m = (null === l || void 0 === l ? void 0 : l.start) || 0,
      F = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      x = (e, t) => e.map((o, r) => {
        const a = p.has(Rw(c, t, r)),
          s = F && F[t] && F[t][r] || null,
          l = s ? Math.max(0, s.start - m) : 0,
          u = g({
            display: "inline-block",
            marginRight: r < e.length - 1 ? "0.18em" : 0,
            animationDelay: "".concat(l, "s")
          }, y(l));
        return (0, Ky.jsx)("span", {
          className: "hind-word",
          style: g(g({}, u), {}, a ? {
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
    return (0, Ky.jsx)("span", {
      style: {
        display: "inline-block",
        lineHeight: 1.15,
        textAlign: "center"
      },
      children: c.map((e, t) => (0, Ky.jsx)(o.Fragment, {
        children: (0, Ky.jsx)("span", {
          style: {
            display: "block"
          },
          children: x(e, t)
        })
      }, "hd_".concat(t)))
    }, a);
  }
  if (C.gamer) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = Ck(C, t, n),
      r = (C.textCase || "none").toLowerCase(),
      i = e => {
        const t = String(e).replace(/\n/g, " ");
        return "uppercase" === r ? t.toUpperCase() : "lowercase" === r ? t.toLowerCase() : "capitalize" === r ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
      };
    return (0, Ky.jsx)("span", {
      className: "anim-gamer-door",
      style: g({
        display: "inline-block",
        transformOrigin: "center center",
        animationDelay: "0s"
      }, y(0) || {}),
      children: (0, Ky.jsx)(Ek, {
        text: i(e),
        palette: o
      })
    }, t);
  }
  if (C.spark) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = C.sparkColor || fk,
      i = C.sparkSubColor || Dk,
      a = gk(r),
      s = "drop-shadow(0 0 6px rgba(255, 255, 255, 0.65)) drop-shadow(0 1px 3px rgba(0, 0, 0, 0.85))",
      u = Array.isArray(C.lineFonts) ? C.lineFonts : ["Inter", "Playfair Display", "Inter"],
      d = !m && !Tn && !Rn.current,
      p = Qn.width || 360,
      h = Qn.height || 640,
      f = (e, t) => {
        const n = String(e),
          o = zX(C, t, "lowercase");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      D = String(e).split("\n"),
      x = c && c.id && "default" !== c.id && c.cssClass ? c : null,
      y = x ? x.cssClass : null,
      b = e => 0 === e ? "anim-slide-down-fade" : 1 === e ? "anim-slide-left" : "anim-slide-up";
    let A = 0;
    const k = (e, c, D) => {
        var m, C, k;
        const B = "".concat(t, ":").concat(A);
        A += 1;
        const S = Ur[B] || null,
          j = o && o[c] && o[c][D] || null,
          M = j ? Math.max(0, j.start - n) : 0,
          T = d && ei === B,
          _ = w(e, B, S, null !== (m = j && j.start) && void 0 !== m ? m : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (C = j && j.end) && void 0 !== C ? C : null !== (k = null === l || void 0 === l ? void 0 : l.end) && void 0 !== k ? k : (null === l || void 0 === l ? void 0 : l.start) || 0, S && S.transition),
          I = 1 === c;
        let z,
          L = null;
        if (S && void 0 !== S.transition) {
          if ("none" !== S.transition && "default" !== S.transition && S.transition) {
            const e = Kx(S.transition);
            z = e && e.cssClass ? e.cssClass : "", L = z ? e : null;
          } else z = "";
        } else z = y || b(c), L = y ? x : null;
        const P = !!z,
          N = !(!L || "char" !== L.type),
          W = L && L.delayBase || .04,
          R = S && "number" === typeof S.scale ? S.scale : 1,
          O = S && "number" === typeof S.rotation ? S.rotation : 0,
          U = S && "number" === typeof S.dx ? S.dx : 0,
          H = S && "number" === typeof S.dy ? S.dy : 0,
          V = S && "number" === typeof S.sizeMul ? S.sizeMul : 1,
          G = S && S.fontFamily || void 0,
          q = S && S.color,
          Z = j && Number.isFinite(Number(j.start)) ? Number(j.start) : n,
          Y = F ? {
            "--cap-delay": "".concat(Z - zn, "s")
          } : null,
          Q = u[c] || (I ? "Playfair Display" : "Inter"),
          K = cF("'".concat(G || Q, "', ").concat(I ? "'Georgia', serif" : "'Helvetica Neue', sans-serif"), e);
        let X,
          $ = null;
        if (I) {
          const t = g({
            display: "inline-block",
            fontFamily: K,
            fontWeight: 900,
            fontSize: "".concat(1.55 * V, "em"),
            lineHeight: .92,
            letterSpacing: "-0.02em",
            backgroundImage: mk(q || r),
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            filter: q ? gk(q) : a,
            padding: "0 0.1em",
            paddingBottom: "0.22em",
            marginBottom: "-0.22em"
          }, qy(e));
          X = (0, Ky.jsx)("span", {
            style: t,
            children: N ? v(f(e, c), M, W, Z, E(t)) : f(e, c)
          });
        } else {
          const e = q || i;
          $ = {
            fontFamily: K,
            fontWeight: 600,
            fontSize: "".concat(1 * V, "em"),
            lineHeight: 1,
            letterSpacing: "-0.03em",
            color: e,
            WebkitTextFillColor: e,
            backgroundImage: "none",
            filter: s
          };
        }
        const J = (0, Ky.jsx)("span", {
            className: P && !N ? "word-span" : void 0,
            style: g$(g(g({
              display: "inline-block",
              animationDelay: "".concat(M, "s")
            }, I ? null : $), Y)),
            children: I ? X : N ? v(f(e, c), M, W, Z, E($)) : f(e, c)
          }),
          ee = P ? (0, Ky.jsx)("span", {
            className: z,
            style: {
              display: "inline-flex"
            },
            children: J
          }) : J;
        return (0, Ky.jsxs)("span", {
          "data-solo-key": B,
          "data-bp-main": I ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: d ? e => xd(e, B) : void 0,
          style: g(g({}, S && S.textCase ? {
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
          children: [_, !_ && (0, Ky.jsx)(Ky.Fragment, {
            children: ee
          }), T && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, B),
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
        return (0, Ky.jsx)("span", {
          style: g({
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
    return (0, Ky.jsxs)("span", {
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
  if (C.crazy2) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = C.crazy2Color || ik,
      i = C.crazy2SubColor || ak,
      a = !C.crazy2WordByWord,
      s = !m && !Tn && !Rn.current,
      u = Qn.width || 360,
      c = Qn.height || 640,
      d = (e, t) => {
        const n = String(e),
          o = zX(C, t, "lowercase");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      p = String(e).split("\n"),
      h = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      f = (e, t, n) => n > 1 ? 0 === t ? "anim-crazy2-left" : "anim-crazy2-right" : 1 === e ? "anim-crazy2-left" : "anim-crazy2-right";
    let D = 0;
    const x = (e, p, m, x, y) => {
        var b, v, E;
        const A = "".concat(t, ":").concat(D);
        D += 1;
        const k = Ur[A] || null,
          B = o && o[p] && o[p][m] || null,
          S = B ? Math.max(0, B.start - n) : 0,
          j = s && ei === A,
          M = w(e, A, k, null !== (b = B && B.start) && void 0 !== b ? b : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (v = B && B.end) && void 0 !== v ? v : null !== (E = null === l || void 0 === l ? void 0 : l.end) && void 0 !== E ? E : (null === l || void 0 === l ? void 0 : l.start) || 0, k && k.transition),
          T = 1 === p,
          _ = k && "number" === typeof k.scale ? k.scale : 1,
          I = k && "number" === typeof k.rotation ? k.rotation : 0,
          z = k && "number" === typeof k.dx ? k.dx : 0,
          L = k && "number" === typeof k.dy ? k.dy : 0,
          P = k && "number" === typeof k.sizeMul ? k.sizeMul : 1,
          N = k && k.fontFamily || void 0,
          W = k && k.color || (T ? r : i),
          R = B && Number.isFinite(Number(B.start)) ? Number(B.start) : n,
          O = F ? R - zn : 0,
          U = g(g({
            fontFamily: cF("'".concat(N || h[p] || C.fontFamily || "Montserrat", "', 'Arial Black', sans-serif"), e),
            fontWeight: 800,
            fontSize: "".concat(1 * P, "em"),
            lineHeight: .68,
            letterSpacing: "-0.03em",
            color: W,
            WebkitTextFillColor: W,
            backgroundImage: "none"
          }, Rn.current ? {
            filter: ck(W, T)
          } : {
            textShadow: uk(W, T)
          }), qy(e));
        let H = null;
        if (k && k.transition && "none" !== k.transition && "default" !== k.transition) {
          const e = Kx(k.transition);
          e && e.cssClass && (H = e);
        }
        const V = (e, t, n) => H ? H.cssClass : f(e, t, n),
          G = (H ? "char" === H.type : a) ? (0, Ky.jsx)("span", {
            className: V(p, m, y),
            style: g({
              display: "inline-flex"
            }, U),
            children: ty(d(e, p)).map((e, t) => (0, Ky.jsx)("span", {
              className: "char-span",
              style: g({
                display: "inline-block",
                animationDelay: "".concat(S + t * sk, "s")
              }, F ? {
                "--cap-delay": "".concat(O + t * sk, "s")
              } : null),
              children: e
            }, t))
          }) : (0, Ky.jsx)("span", {
            className: V(p, m, y),
            style: {
              display: "inline-flex"
            },
            children: (0, Ky.jsx)("span", {
              className: "word-span",
              style: g(g({
                display: "inline-block",
                animationDelay: "".concat(S, "s")
              }, U), F ? {
                "--cap-delay": "".concat(O, "s")
              } : null),
              children: d(e, p)
            })
          });
        return (0, Ky.jsxs)("span", {
          "data-solo-key": A,
          "data-bp-main": T ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: s ? e => xd(e, A) : void 0,
          style: g(g(g({}, k && k.textCase ? {
            textTransform: "none" === k.textCase ? "none" : k.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            marginRight: x ? 0 : "0.25em"
          }, z || L || 1 !== _ || I ? {
            transform: "translate(".concat(z / 100 * u, "px, ").concat(L / 100 * c, "px) scale(").concat(_, ") rotate(").concat(I, "deg)")
          } : null), {}, {
            transformOrigin: "center center",
            cursor: s ? "move" : "default",
            outline: j ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: k ? 2 : 1,
            pointerEvents: s ? "auto" : "none"
          }),
          children: [M, !M && (0, Ky.jsx)(Ky.Fragment, {
            children: G
          }), j && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, A),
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
        return t.length ? (0, Ky.jsx)("span", {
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
    return (0, Ky.jsxs)("span", {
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
  if (C.crazy) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = C.crazyColor || KA,
      i = C.crazyShineColor || null,
      a = C.crazySubColor || XA,
      s = rk(r),
      u = !m && !Tn && !Rn.current,
      d = Qn.width || 360,
      p = Qn.height || 640,
      h = (e, t) => {
        const n = String(e),
          o = zX(C, t, "capitalize");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      f = String(e).split("\n"),
      D = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      x = c && c.id && "default" !== c.id && c.cssClass ? c : null,
      y = x ? x.cssClass : null,
      b = e => 1 === e ? "anim-slide-right" : "anim-slide-left";
    let A = 0;
    const k = (e, c) => {
      var f, m, k;
      if (!e) return null;
      const B = "".concat(t, ":").concat(A);
      A += 1;
      const S = Ur[B] || null,
        j = o && o[c] && o[c][0] || null,
        M = j ? Math.max(0, j.start - n) : 0,
        T = u && ei === B,
        _ = w(e, B, S, null !== (f = j && j.start) && void 0 !== f ? f : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (m = j && j.end) && void 0 !== m ? m : null !== (k = null === l || void 0 === l ? void 0 : l.end) && void 0 !== k ? k : (null === l || void 0 === l ? void 0 : l.start) || 0, S && S.transition),
        I = 1 === c;
      let z,
        L = null;
      if (S && void 0 !== S.transition) {
        if ("none" !== S.transition && "default" !== S.transition && S.transition) {
          const e = Kx(S.transition);
          z = e && e.cssClass ? e.cssClass : "", L = z ? e : null;
        } else z = "";
      } else z = y || b(c), L = y ? x : null;
      const P = !!z,
        N = !(!L || "char" !== L.type),
        W = L && L.delayBase || .04,
        R = S && "number" === typeof S.scale ? S.scale : 1,
        O = S && "number" === typeof S.rotation ? S.rotation : 0,
        U = S && "number" === typeof S.dx ? S.dx : 0,
        H = S && "number" === typeof S.dy ? S.dy : 0,
        V = S && "number" === typeof S.sizeMul ? S.sizeMul : 1,
        G = S && S.fontFamily || void 0,
        q = S && S.color,
        Z = j && Number.isFinite(Number(j.start)) ? Number(j.start) : n,
        Y = F ? {
          "--cap-delay": "".concat(Z - zn, "s")
        } : null,
        Q = cF("'".concat(G || D[c] || C.fontFamily || "Montserrat", "', 'Arial Black', sans-serif"), e);
      let K;
      if (I) {
        const t = ok(e, r, i);
        K = g(q ? {
          fontFamily: Q,
          fontWeight: 800,
          fontSize: "".concat(1.95 * V, "em"),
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
          fontSize: "".concat(1.95 * V, "em"),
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
        }, qy(e));
      } else {
        const e = q || a;
        K = g({
          fontFamily: Q,
          fontWeight: 700,
          fontStyle: "italic",
          fontSize: "".concat(.94 * V, "em"),
          lineHeight: 1,
          letterSpacing: "-0.015em",
          color: e,
          WebkitTextFillColor: e,
          backgroundImage: "none"
        }, Rn.current ? {
          filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.95))"
        } : {
          textShadow: "0 2px 4px rgba(0,0,0,0.95)"
        });
      }
      const X = (0, Ky.jsx)("span", {
          className: P && !N ? "word-span" : void 0,
          style: g$(g(g({
            display: "inline-block",
            animationDelay: "".concat(M, "s"),
            animationDuration: "0.24s"
          }, K), Y)),
          children: N ? v(h(e, c), M, W, Z, E(g(g({}, K), UX(S)))) : h(e, c)
        }),
        $ = P ? (0, Ky.jsx)("span", {
          className: z,
          style: {
            display: "inline-flex"
          },
          children: X
        }) : X;
      return (0, Ky.jsxs)("span", {
        "data-solo-key": B,
        "data-bp-main": I ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: u ? e => xd(e, B) : void 0,
        style: g(g({}, S && S.textCase ? {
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
        children: [_, !_ && (0, Ky.jsx)(Ky.Fragment, {
          children: $
        }), T && (0, Ky.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => yd(e, B),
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
    return (0, Ky.jsxs)("span", {
      className: "crazy-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        lineHeight: .66,
        textAlign: "center"
      },
      children: [f[0] ? (0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 1,
          marginBottom: "-0.32em"
        },
        children: k(f[0], 0)
      }) : null, f[1] ? (0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 3
        },
        children: k(f[1], 1)
      }) : null, f[2] ? (0, Ky.jsx)("span", {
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
  if (C.punch) {
    var ee;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || (null === (ee = f.current) || void 0 === ee ? void 0 : ee.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = String(e).split("\n"),
      i = C.punchAccent || wB,
      a = C.punchColor || AB,
      s = C.punchSeed || 0,
      u = !m && !Tn && !Rn.current,
      c = Rn.current,
      d = Qn.width || 360,
      p = Qn.height || 640,
      h = Array.from({
        length: 3
      }, (e, t) => (r[t] || "").split(" ").filter(Boolean)),
      D = Math.max(.4, (Number(null === l || void 0 === l ? void 0 : l.end) || n + 2) - n),
      x = !!C.punchExit,
      y = h.filter(e => e.length).length,
      b = VB(t, y, h.map(e => e.length), s),
      v = [];
    h.forEach((e, t) => {
      e.length && v.push(t);
    });
    const E = (() => {
        const e = Xr[t];
        if (!e) return null;
        const n = UB(((null === l || void 0 === l ? void 0 : l.words) || []).map(e => e.word));
        return void 0 === e.sig || e.sig === n ? e : null;
      })(),
      A = v.length ? v[Math.min(b.loud, v.length - 1)] : 0,
      k = E && Number.isInteger(E.loud) ? E.loud : null,
      B = null != k && (h[k] || []).length ? k : A,
      S = e => e === B ? SB : jB,
      j = h.map((e, t) => QB(e.join(" ").length, S(t))),
      M = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      T = e => e === B ? M[0] : M[1],
      _ = [];
    h.reduce((e, t) => (_.push(e), e + t.length), 0);
    const I = aJ(C, h.reduce((e, t) => e + t.length, 0)),
      z = (e, n, o) => {
        var r;
        const s = S(e),
          h = "".concat(t, ":").concat(_[e] + n),
          f = Ur[h] || null,
          D = u && ei === h,
          m = w(o, h, f, (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (r = null === l || void 0 === l ? void 0 : l.end) && void 0 !== r ? r : (null === l || void 0 === l ? void 0 : l.start) || 0, f && f.transition),
          F = f && "number" === typeof f.sizeMul ? f.sizeMul : 1,
          x = f && "number" === typeof f.scale ? f.scale : 1,
          y = f && "number" === typeof f.rotation ? f.rotation : 0,
          v = f && "number" === typeof f.dx ? f.dx : 0,
          E = f && "number" === typeof f.dy ? f.dy : 0,
          A = f && f.fontFamily || null,
          k = I ? I.has(_[e] + n) : b.highlights[e] === n,
          M = f && "boolean" === typeof f.punchHighlight ? f.punchHighlight : k,
          z = s.rem * kB * j[e] * F,
          L = f && f.textCase || zX(C, e),
          P = PX(L) ? IX(o, L) : KB(o, s),
          N = f && f.color || (e === B || M ? i : a),
          W = g(g({
            fontFamily: cF("'".concat(A || T(e) || s.font, "', ").concat(s.italic ? "serif" : "sans-serif"), P),
            fontWeight: s.weight,
            fontStyle: s.italic ? "italic" : "normal",
            fontSize: "".concat(z.toFixed(4), "em"),
            lineHeight: s.lh,
            whiteSpace: "nowrap",
            display: "inline-block"
          }, s.ls ? {
            letterSpacing: BB(s.ls, z)
          } : null), c ? {
            filter: ZB(s, z)
          } : null),
          R = c ? null : YB(s, z);
        let O = null;
        if (f && f.transition && "none" !== f.transition && "default" !== f.transition) {
          const e = Kx(f.transition);
          e && e.cssClass && (O = e);
        }
        const U = O && "char" !== O.type ? O.cssClass : "";
        return (0, Ky.jsxs)("span", {
          "data-solo-key": h,
          onMouseDown: u ? e => xd(e, h) : void 0,
          onTouchStart: u ? e => Fd(e, h) : void 0,
          style: g(g({}, f && f.textCase ? {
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
          children: [m, !m && (U ? (0, Ky.jsx)("span", {
            className: U,
            style: {
              display: "inline-flex"
            },
            children: (0, Ky.jsx)("span", {
              className: "word-span",
              style: W,
              children: (0, Ky.jsx)(qB, {
                text: P,
                color: N,
                line: s,
                emSize: z,
                previewShadow: R
              })
            })
          }) : (0, Ky.jsx)("span", {
            style: W,
            children: (0, Ky.jsx)(qB, {
              text: P,
              color: N,
              line: s,
              emSize: z,
              previewShadow: R
            })
          })), D && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, h),
            onTouchStart: e => yd(e, h),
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
    return (0, Ky.jsx)("span", {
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
          l = F ? {
            "--cap-delay": "".concat(s - zn, "s")
          } : null,
          u = (0, Ky.jsx)("span", {
            className: b.anims[r],
            style: g({
              display: "block",
              animationDelay: "".concat(a, "s")
            }, l),
            children: (0, Ky.jsx)("span", {
              style: g({
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                whiteSpace: "nowrap",
                gap: "".concat(MB.toFixed(4), "em")
              }, r === B ? null : {
                margin: "".concat(TB.toFixed(4), "em 0")
              }),
              children: e.map((e, t) => z(r, t, e))
            })
          }, "pl_".concat(t, "_").concat(r));
        if (!x) return u;
        const c = zB(D, a),
          d = F ? {
            "--cap-delay": "".concat(n + c - zn, "s")
          } : null;
        return (0, Ky.jsx)("span", {
          className: IB[b.anims[r]],
          style: g({
            display: "block",
            animationDelay: "".concat(c, "s")
          }, d),
          children: u
        }, "px_".concat(t, "_").concat(r));
      })
    });
  }
  if (C.redWipe) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      r = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      i = String(e).split("\n"),
      s = C.redWipeAccent || jS,
      u = C.redWipeColor || MS,
      d = !m && !Tn && !Rn.current,
      p = Qn.width || 360,
      h = Qn.height || 640,
      f = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      D = c && c.id && "default" !== c.id ? c : null,
      x = NS(e),
      y = zS.map((e, t) => (i[t] || "").split(" ").filter(Boolean)),
      b = KS(t, y[1].length, C.redWipeSeed || 0),
      v = [];
    y.reduce((e, t) => (v.push(e), e + t.length), 0);
    const E = aJ(C, y.reduce((e, t) => e + t.length, 0)) || new Set(XS(y, b)),
      A = e => {
        const n = Ur["".concat(t, ":").concat(e)];
        return n && "boolean" === typeof n.redWipeMark ? n.redWipeMark : E.has(e);
      },
      k = y.map((e, t) => e.map((e, n) => A(v[t] + n))),
      B = y.map((e, t) => JS(e, k[t])),
      S = (Number(null === l || void 0 === l ? void 0 : l.end) || 0) - (Number(null === l || void 0 === l ? void 0 : l.start) || 0),
      j = (e, o, i, s) => {
        var c, m, x;
        const y = r && r[o] && r[o][i] || null,
          b = y ? Math.max(0, Number(y.start) - n) : 0,
          E = y && Number.isFinite(Number(y.start)) ? Number(y.start) : n,
          A = F ? {
            "--cap-delay": "".concat(E - zn, "s")
          } : null,
          k = "".concat(t, ":").concat(v[o] + i),
          S = Ur[k] || null,
          j = d && ei === k,
          M = w(s, k, S, null !== (c = y && y.start) && void 0 !== c ? c : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (m = y && y.end) && void 0 !== m ? m : null !== (x = null === l || void 0 === l ? void 0 : l.end) && void 0 !== x ? x : (null === l || void 0 === l ? void 0 : l.start) || 0, S && S.transition),
          T = S && "number" === typeof S.sizeMul ? S.sizeMul : 1,
          _ = S && "number" === typeof S.scale ? S.scale : 1,
          I = S && "number" === typeof S.rotation ? S.rotation : 0,
          z = S && "number" === typeof S.dx ? S.dx : 0,
          L = S && "number" === typeof S.dy ? S.dy : 0,
          P = S && S.fontFamily || null;
        let N = D;
        S && S.transition && "none" !== S.transition && "default" !== S.transition && (N = Kx(S.transition));
        const W = N && N.cssClass ? N.cssClass : "",
          R = !!W && "char" === N.type,
          O = e.rem * TS * B[o] * T,
          U = S && S.textCase || zX(C, o),
          H = PX(U) ? IX(s, U) : String(s),
          V = g(g(g(g({
            fontFamily: cF("'".concat(P || f[e.slot] || e.font, "', ").concat(e.italic ? "serif" : "sans-serif"), H),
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
            letterSpacing: IS(e.ls, O)
          } : null), {}, {
            filter: tj
          }, Gy(H) ? {
            paddingTop: "0.34em",
            paddingBottom: "0.20em",
            marginTop: "-0.34em",
            marginBottom: "-0.20em",
            paddingRight: e.italic ? "0.26em" : "0.12em",
            marginRight: e.italic ? "-0.26em" : "-0.12em",
            paddingLeft: "0.08em",
            marginLeft: "-0.08em"
          } : null), {}, {
            animationDelay: "".concat(b, "s")
          }, A);
        return (0, Ky.jsxs)("span", {
          "data-solo-key": k,
          onMouseDown: d ? e => xd(e, k) : void 0,
          onTouchStart: d ? e => Fd(e, k) : void 0,
          style: g(g({}, S && S.textCase ? {
            textTransform: "none" === S.textCase ? "none" : S.textCase
          } : null), {}, {
            display: "flex",
            position: "relative",
            transform: "translate(".concat(z / 100 * p, "px, ").concat(L / 100 * h, "px) scale(").concat(_, ") rotate(").concat(I, "deg)"),
            transformOrigin: "center center",
            cursor: d ? "move" : "default",
            touchAction: "none",
            outline: j ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: d ? "auto" : "none"
          }),
          children: [M, !M && (0, Ky.jsx)(Ky.Fragment, {
            children: (() => {
              const e = N && N.delayBase || .04;
              if (R) {
                V.animationDelay;
                const n = a(V, rX);
                return (0, Ky.jsx)("span", {
                  className: W,
                  style: n,
                  children: (t = H, ty(String(t)).map((t, n) => (0, Ky.jsx)("span", {
                    className: "char-span",
                    style: g({
                      animationDelay: "".concat(b + n * e, "s")
                    }, F ? {
                      "--cap-delay": "".concat(E + n * e - zn, "s")
                    } : null),
                    children: t
                  }, n)))
                });
              }
              var t;
              if (W) {
                const e = V.filter,
                  t = V.fontSize,
                  n = a(V, iX);
                return (0, Ky.jsx)("span", {
                  className: W,
                  style: {
                    display: "inline-flex",
                    fontSize: t,
                    filter: e
                  },
                  children: (0, Ky.jsx)("span", {
                    className: "word-span",
                    style: n,
                    children: H
                  })
                });
              }
              return (0, Ky.jsx)("span", {
                className: "redwipe-rise",
                style: V,
                children: H
              });
            })()
          }), j && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, k),
            onTouchStart: e => yd(e, k),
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
        gap: "".concat(LS.toFixed(4), "em")
      },
      T = e => {
        const i = y[e];
        return i.length ? (0, Ky.jsx)("span", {
          style: g(g(g({
            display: "flex",
            alignItems: "baseline",
            justifyContent: "center",
            whiteSpace: "nowrap"
          }, M), e > 0 ? {
            marginTop: "".concat(x.lineGapEm.toFixed(4), "em")
          } : null), b.offset ? 0 === e ? {
            marginRight: "".concat(WS.toFixed(4), "em")
          } : {
            marginLeft: "".concat(WS.toFixed(4), "em")
          } : null),
          children: $S(k[e]).map((a, l) => {
            const u = [];
            for (let t = a.from; t <= a.to; t += 1) u.push(j(zS[a.marked ? 1 : 0], e, t, i[t]));
            if (!a.marked) return (0, Ky.jsx)(o.Fragment, {
              children: u
            }, "rwseg_".concat(t, "_").concat(e, "_").concat(l));
            const c = r && r[e] && r[e][a.to] || null,
              d = c && Number.isFinite(Number(c.start)) ? Math.max(0, Number(c.start) - n) : 0,
              p = US(S, d);
            return (0, Ky.jsx)("span", {
              className: "redwipe-run",
              style: g(g(g({
                display: "flex",
                alignItems: "baseline",
                whiteSpace: "nowrap"
              }, M), {}, {
                paddingLeft: "".concat(PS.toFixed(4), "em"),
                paddingRight: "".concat(PS.toFixed(4), "em")
              }, nj(s, zS[1].rem * TS * B[e], p.boxDelay, p.boxDur, x.indic)), F ? {
                "--cap-delay": "".concat(n + p.boxDelay - zn, "s")
              } : null),
              children: u
            }, "rwrun_".concat(t, "_").concat(e, "_").concat(l));
          })
        }, "rwl".concat(e, "_").concat(t)) : null;
      };
    return (0, Ky.jsxs)("span", {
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
  if (C.slam) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      i = Array.isArray(o) ? o.flat() : [],
      s = C.color || C.slamColor || _j,
      u = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      d = e => u[e] || C.fontFamily || "Anton",
      p = !m && !Tn && !Rn.current,
      h = Qn.width || 360,
      f = Qn.height || 640,
      D = c && c.id && "default" !== c.id ? c : null,
      x = (e, o) => {
        var r, u, c;
        const m = i[o] || null,
          x = m && Number.isFinite(Number(m.start)) ? Math.max(0, Number(m.start) - n) : 0,
          y = m && Number.isFinite(Number(m.start)) ? Number(m.start) : n,
          b = F ? {
            "--cap-delay": "".concat(y - zn, "s")
          } : null,
          v = "".concat(t, ":").concat(o),
          E = Ur[v] || null,
          A = p && ei === v,
          k = w(e, v, E, null !== (r = m && m.start) && void 0 !== r ? r : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (u = m && m.end) && void 0 !== u ? u : null !== (c = null === l || void 0 === l ? void 0 : l.end) && void 0 !== c ? c : (null === l || void 0 === l ? void 0 : l.start) || 0, E && E.transition),
          B = E && "number" === typeof E.sizeMul ? E.sizeMul : 1,
          S = E && "number" === typeof E.scale ? E.scale : 1,
          j = E && "number" === typeof E.rotation ? E.rotation : 0,
          M = E && "number" === typeof E.dx ? E.dx : 0,
          T = E && "number" === typeof E.dy ? E.dy : 0,
          _ = E && E.fontFamily || null;
        let I = D;
        E && E.transition && "none" !== E.transition && "default" !== E.transition && (I = Kx(E.transition));
        const z = I && I.cssClass ? I.cssClass : "",
          L = !!z && "char" === I.type,
          P = E && E.textCase || C.textCase,
          N = PX(P) ? IX(e, P) : Wj(e),
          W = Lj(N.length) * B,
          R = E && E.color || s;
        return (0, Ky.jsxs)("span", {
          "data-solo-key": v,
          "data-bp-main": "1",
          "data-bp-unit": "1",
          onMouseDown: p ? e => xd(e, v) : void 0,
          onTouchStart: p ? e => Fd(e, v) : void 0,
          style: g(g(g({}, E && E.textCase ? {
            textTransform: "none" === E.textCase ? "none" : E.textCase
          } : null), {}, {
            display: "flex",
            justifyContent: "center",
            position: "relative"
          }, o > 0 ? {
            marginTop: "".concat(Ij.toFixed(4), "em")
          } : null), {}, {
            filter: Rj(W),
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
            const e = g({
              fontFamily: cF("'".concat(_ || d(o), "', sans-serif"), N),
              fontWeight: C.fontWeight || 400,
              fontSize: "".concat(W.toFixed(4), "em"),
              lineHeight: .9,
              color: R,
              WebkitTextFillColor: R,
              whiteSpace: "nowrap",
              display: "inline-block",
              animationDelay: "".concat(x, "s")
            }, b);
            if (L) {
              const t = I && I.delayBase || .04,
                n = (e.animationDelay, a(e, aX));
              return (0, Ky.jsx)("span", {
                className: z,
                style: n,
                children: ty(N).map((e, n) => (0, Ky.jsx)("span", {
                  className: "char-span",
                  style: g({
                    animationDelay: "".concat(x + n * t, "s")
                  }, F ? {
                    "--cap-delay": "".concat(y + n * t - zn, "s")
                  } : null),
                  children: e
                }, n))
              });
            }
            return z ? (0, Ky.jsx)("span", {
              className: z,
              style: {
                display: "inline-flex"
              },
              children: (0, Ky.jsx)("span", {
                className: "word-span",
                style: g$(e),
                children: N
              })
            }) : (0, Ky.jsx)("span", {
              className: "slam-word",
              style: e,
              children: N
            });
          })(), A && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, v),
            onTouchStart: e => yd(e, v),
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
    return (0, Ky.jsx)("span", {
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
  if (C.impactGlow) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = String(e).split("\n"),
      i = sS(C),
      s = lS(C),
      u = C.impactAccent || (aS(C) ? iS : XB),
      d = C.impactColor || $B,
      h = {
        accent: u,
        text: d
      },
      f = !m && !Tn && !Rn.current,
      D = Qn.width || 360,
      x = Qn.height || 640,
      y = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      b = c && c.id && "default" !== c.id ? c : null,
      v = i.map((e, t) => (r[t] || "").split(" ").filter(Boolean)),
      E = i.map((e, t) => AS(v[t].join(" ").length, e)),
      A = [];
    v.reduce((e, t) => (A.push(e), e + t.length), 0);
    const k = function (e, r, i, u) {
      var c, p, m;
      let v = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      const k = v && null != v.role ? v.role : r,
        B = o && o[r] && o[r][i] || null,
        S = B ? Math.max(0, Number(B.start) - n) : 0,
        j = B && Number.isFinite(Number(B.start)) ? Number(B.start) : n,
        M = F ? {
          "--cap-delay": "".concat(j - zn, "s")
        } : null,
        T = "".concat(t, ":").concat(A[r] + i),
        _ = Ur[T] || null,
        I = f && ei === T,
        z = w(u, T, _, null !== (c = B && B.start) && void 0 !== c ? c : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (p = B && B.end) && void 0 !== p ? p : null !== (m = null === l || void 0 === l ? void 0 : l.end) && void 0 !== m ? m : (null === l || void 0 === l ? void 0 : l.start) || 0, _ && _.transition),
        L = _ && "number" === typeof _.sizeMul ? _.sizeMul : 1,
        P = _ && "number" === typeof _.scale ? _.scale : 1,
        N = _ && "number" === typeof _.rotation ? _.rotation : 0,
        W = _ && "number" === typeof _.dx ? _.dx : 0,
        R = _ && "number" === typeof _.dy ? _.dy : 0,
        O = _ && _.fontFamily || null;
      let U = b;
      _ && _.transition && "none" !== _.transition && "default" !== _.transition && (U = Kx(_.transition));
      const H = U && U.cssClass ? U.cssClass : "",
        V = !!H && "char" === U.type,
        G = e.rem * JB * (v && null != v.fit ? v.fit : E[r]) * L,
        q = _ && _.textCase || zX(C, k),
        Z = PX(q) ? IX(u, q) : kS(u, e),
        Y = _ && _.color || h[e.paint] || d,
        Q = g(g(g({
          fontFamily: cF("'".concat(O || y[k] || e.font, "', sans-serif"), Z),
          fontWeight: e.weight,
          fontSize: "".concat(G.toFixed(4), "em"),
          lineHeight: e.lh,
          whiteSpace: "nowrap",
          display: "inline-block"
        }, e.ls ? {
          letterSpacing: tS(e.ls, G)
        } : null), e.bevel ? null : {
          color: Y,
          WebkitTextFillColor: Y
        }), {}, {
          filter: C.impactNoGlow ? "none" : wS(e, Y, G),
          animationDelay: "".concat(S, "s")
        }, M);
      return (0, Ky.jsxs)("span", {
        "data-solo-key": T,
        "data-bp-main": 0 === k ? "1" : void 0,
        "data-bp-unit": "1",
        onMouseDown: f ? e => xd(e, T) : void 0,
        onTouchStart: f ? e => Fd(e, T) : void 0,
        style: g(g({}, _ && _.textCase ? {
          textTransform: "none" === _.textCase ? "none" : _.textCase
        } : null), {}, {
          display: "flex",
          position: "relative",
          transform: "translate(".concat(W / 100 * D, "px, ").concat(R / 100 * x, "px) scale(").concat(P, ") rotate(").concat(N, "deg)"),
          transformOrigin: "center center",
          cursor: f ? "move" : "default",
          touchAction: "none",
          outline: I ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: f ? "auto" : "none"
        }),
        children: [z, !z && (0, Ky.jsx)(Ky.Fragment, {
          children: (() => {
            const t = U && U.delayBase || .04,
              n = e => ty(String(e)).map((e, n) => (0, Ky.jsx)("span", {
                className: "char-span",
                style: g({
                  animationDelay: "".concat(S + n * t, "s")
                }, F ? {
                  "--cap-delay": "".concat(j + n * t - zn, "s")
                } : null),
                children: e
              }, n)),
              o = t => e.bevel ? (0, Ky.jsx)(ES, {
                text: Z,
                color: Y,
                emSize: G,
                renderContent: t
              }) : t ? t(Z) : Z;
            if (V) {
              Q.animationDelay;
              const e = a(Q, sX);
              return (0, Ky.jsx)("span", {
                className: H,
                style: e,
                children: o(n)
              });
            }
            return H ? (0, Ky.jsx)("span", {
              className: H,
              style: {
                display: "inline-flex"
              },
              children: (0, Ky.jsx)("span", {
                className: "word-span",
                style: g$(Q),
                children: o(null)
              })
            }) : (0, Ky.jsx)("span", {
              className: s.pop,
              style: Q,
              children: o(null)
            });
          })()
        }), I && (0, Ky.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => yd(e, T),
          onTouchStart: e => yd(e, T),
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
    if (aS(C)) {
      const e = v.flat(),
        n = [];
      v.forEach((e, t) => e.forEach((e, o) => n.push([t, o])));
      const o = e.map((e, t) => t).filter(e => {
          var n;
          return !(null === (n = Ur["".concat(t, ":").concat(e)]) || void 0 === n || !n.cleanHero);
        }),
        r = xS(e, t, o);
      return (0, Ky.jsx)("span", {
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
          const a = yS(o, e);
          return (0, Ky.jsx)("span", {
            style: g(g({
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
    return (0, Ky.jsx)("span", {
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
      children: i.map((e, t) => v[t].length ? (0, Ky.jsx)("span", {
        style: g({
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
  if (C.kinetic) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = String(e).split("\n"),
      i = C.kineticColor || oj,
      s = C.kineticAccent || rj,
      u = C.kineticMetal || ij,
      c = {
        text: i,
        accent: s,
        metal: u
      },
      d = !m && !Tn && !Rn.current,
      p = Qn.width || 360,
      h = Qn.height || 640,
      f = cj.map((e, t) => (r[t] || "").split(" ").filter(Boolean)),
      D = jj(f),
      x = C.textCase,
      y = (Array.isArray(C.lineFonts) ? C.lineFonts : [])[0] || C.fontFamily || "Montserrat",
      b = Bj(f, D, x),
      v = [];
    f.reduce((e, t) => (v.push(e), e + t.length), 0);
    const E = (e, r, s, f) => {
      const m = o && o[r] && o[r][s] || null,
        b = m ? Math.max(0, Number(m.start) - n) : 0,
        C = m && Number.isFinite(Number(m.start)) ? Number(m.start) : n,
        E = F ? {
          "--cap-delay": "".concat(C - zn, "s")
        } : null,
        A = "".concat(t, ":").concat(v[r] + s),
        k = Ur[A] || null,
        B = d && ei === A,
        S = k && "number" === typeof k.sizeMul ? k.sizeMul : 1,
        j = k && "number" === typeof k.scale ? k.scale : 1,
        M = k && "number" === typeof k.rotation ? k.rotation : 0,
        T = k && "number" === typeof k.dx ? k.dx : 0,
        _ = k && "number" === typeof k.dy ? k.dy : 0,
        I = e.rem * aj * D[r] * S,
        z = Cj(f, e, k && k.textCase || x),
        L = k && k.color || c[e.paint] || i,
        P = k && k.fontFamily || null;
      let N = null;
      k && k.transition && "none" !== k.transition && "default" !== k.transition && (N = Kx(k.transition));
      const W = N && N.cssClass ? N.cssClass : "",
        R = !!W && "char" === N.type,
        O = g(g({
          fontFamily: cF("'".concat(P || y, "', sans-serif"), z),
          fontWeight: e.weight,
          fontSize: "".concat(I.toFixed(4), "em"),
          lineHeight: e.lh,
          letterSpacing: uj(e.ls, I),
          whiteSpace: "nowrap",
          display: "inline-block",
          margin: "0 0.06em"
        }, "metal" !== e.paint || k && k.color ? {
          color: L,
          WebkitTextFillColor: L
        } : null), {}, {
          filter: Tj(e, I),
          animationDelay: "".concat(b, "s")
        }, E);
      return (0, Ky.jsxs)("span", {
        "data-solo-key": A,
        onMouseDown: d ? e => xd(e, A) : void 0,
        onTouchStart: d ? e => Fd(e, A) : void 0,
        style: g(g({}, k && k.textCase ? {
          textTransform: "none" === k.textCase ? "none" : k.textCase
        } : null), {}, {
          display: "flex",
          position: "relative",
          transform: "translate(".concat(T / 100 * p, "px, ").concat(_ / 100 * h, "px) scale(").concat(j, ") rotate(").concat(M, "deg)"),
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
          const o = (0, Ky.jsx)(Ky.Fragment, {
            children: "metal" === e.paint ? (0, Ky.jsx)(mj, {
              text: z,
              color: k && k.color || u,
              emSize: I
            }) : z
          });
          if (R) {
            const t = N && N.delayBase || .04,
              n = (O.animationDelay, a(O, lX));
            return (0, Ky.jsx)("span", {
              className: W,
              style: n,
              children: "metal" === e.paint ? (0, Ky.jsx)(mj, {
                text: z,
                color: k && k.color || u,
                emSize: I
              }) : ty(String(z)).map((e, n) => (0, Ky.jsx)("span", {
                className: "char-span",
                style: g({
                  animationDelay: "".concat(b + n * t, "s")
                }, F ? {
                  "--cap-delay": "".concat(C + n * t - zn, "s")
                } : null),
                children: e
              }, n))
            });
          }
          return W ? (0, Ky.jsx)("span", {
            className: W,
            style: {
              display: "inline-flex"
            },
            children: (0, Ky.jsx)("span", {
              className: "word-span",
              style: g$(O),
              children: o
            })
          }) : (0, Ky.jsx)("span", {
            className: pj(e),
            style: O,
            children: o
          });
        })(), B && (0, Ky.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => yd(e, A),
          onTouchStart: e => yd(e, A),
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
    return (0, Ky.jsx)("span", {
      className: "kinetic-caption",
      style: {
        position: "relative",
        display: "inline-block",
        lineHeight: 1,
        textAlign: "left",
        width: "".concat(sj.toFixed(4), "em"),
        height: "".concat(lj.toFixed(4), "em")
      },
      children: cj.map((e, t) => {
        if (void 0 !== e.pairedInto) return null;
        const n = e.pairWith,
          o = void 0 !== n ? cj[n] : null,
          r = o ? f[n] : [];
        return f[t].length || r.length ? (0, Ky.jsxs)("span", {
          style: g(g({
            position: "absolute",
            whiteSpace: "nowrap",
            zIndex: o ? Math.max(e.z, o.z) : e.z,
            top: "".concat(b[t].toFixed(3), "%")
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
          children: [f[t].map((n, o) => E(e, t, o, n)), r.length ? (0, Ky.jsx)("span", {
            style: {
              display: "flex",
              alignItems: "baseline",
              position: "relative",
              marginLeft: "".concat(Sj(f[t].join(" "), D[t]).toFixed(4), "em"),
              marginTop: "".concat(Mj(b).toFixed(4), "em")
            },
            children: r.map((e, t) => E(o, n, t, e))
          }) : null]
        }, "kslot_".concat(t)) : null;
      })
    });
  }
  if (C.discipline) {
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
      b = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      v = String(e).split("\n"),
      E = C.disciplineColor || "#ffffff",
      A = C.disciplineAccent || "#E50012",
      k = Number(null === l || void 0 === l ? void 0 : l.disciplineLayout) || 1,
      B = C.textCase,
      S = PX(B),
      j = e => S ? IX(e, B) : String(e).toLowerCase(),
      M = e => {
        if (S) return IX(e, B);
        const t = String(e);
        return t.charAt(0).toUpperCase() + t.slice(1);
      },
      T = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      _ = (v[0] || "").split(" ").filter(Boolean),
      I = v[1] || "",
      z = v[2] || "",
      L = (v[3] || "").split(" ").filter(Boolean),
      P = (v[4] || "").split(" ").filter(Boolean),
      N = [..._, ...(I ? [I] : []), ...(z ? [z] : []), ...L, ...P],
      W = Array.isArray(b) ? b.flat() : [],
      R = N.length;
    let O = _.length,
      U = !1;
    for (let e = 0; e < R; e += 1) {
      var te;
      const t = null === (te = Ur["".concat(x, ":").concat(e)]) || void 0 === te ? void 0 : te.disciplineRole;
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
      const e = aJ(C, R);
      e && e.size && (O = Math.min(...e));
    }
    O = Math.max(0, Math.min(O, R - 1));
    const H = O + 1 < R ? O + 1 : -1,
      V = (OX[k] || OX[1])[0],
      G = N.slice((H >= 0 ? H : O) + 1),
      q = N.slice(0, O),
      Z = N[O] || "",
      Y = H >= 0 && N[H] || "",
      Q = G.slice(0, V),
      K = G.slice(V),
      X = 1 !== k && !!Y || Q.length > 0,
      $ = !m && !Tn && !Rn.current,
      J = Qn.width || 360,
      ee = Qn.height || 640,
      ne = q.length,
      oe = ne + 1,
      re = oe + (Y ? 1 : 0),
      ie = re + Q.length,
      ae = (e, t, n, o, r, i, a) => {
        var s, u, c;
        const d = W[o] || b && b[t] && b[t][n] || null,
          p = d ? Math.max(0, Number(d.start) - y) : 0,
          h = d && Number.isFinite(Number(d.start)) ? Number(d.start) : y,
          f = F ? {
            "--cap-delay": "".concat(h - zn, "s")
          } : null,
          D = "".concat(x, ":").concat(o),
          m = Ur[D] || null,
          C = $ && ei === D,
          v = w(e, D, m, null !== (s = d && d.start) && void 0 !== s ? s : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (u = d && d.end) && void 0 !== u ? u : null !== (c = null === l || void 0 === l ? void 0 : l.end) && void 0 !== c ? c : (null === l || void 0 === l ? void 0 : l.start) || 0, m && m.transition),
          E = m && "number" === typeof m.sizeMul ? m.sizeMul : 1,
          A = m && "number" === typeof m.scale ? m.scale : 1,
          k = m && "number" === typeof m.rotation ? m.rotation : 0,
          B = m && "number" === typeof m.dx ? m.dx : 0,
          S = m && "number" === typeof m.dy ? m.dy : 0;
        let j = "";
        if (m && void 0 !== m.transition && m.transition && "none" !== m.transition && "default" !== m.transition) {
          const e = Kx(m.transition);
          j = e && e.cssClass && "char" !== e.type ? e.cssClass : "";
        }
        const M = !!j,
          T = parseFloat(i.fontSize),
          _ = m && m.fontFamily || null,
          I = m && m.textCase,
          z = PX(I) ? IX(e, I) : e,
          L = g(g(g(g(g(g({}, i), UX(m)), PX(I) ? {
            textTransform: "none"
          } : null), _ ? {
            fontFamily: cF("'".concat(_, "', sans-serif"), z)
          } : null), Number.isFinite(T) ? {
            fontSize: "".concat(T * E, "em")
          } : null), {}, {
            animationDelay: "".concat(p, "s")
          }, f),
          P = (0, Ky.jsx)("span", {
            className: M ? "word-span" : r,
            style: g$(L),
            children: z
          });
        return (0, Ky.jsxs)("span", {
          "data-solo-key": D,
          "data-bp-main": 1 === t ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: $ ? e => xd(e, D) : void 0,
          onTouchStart: $ ? e => Fd(e, D) : void 0,
          style: g(g({}, m && m.textCase ? {
            textTransform: "none" === m.textCase ? "none" : m.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            transform: "translate(".concat(B / 100 * J, "px, ").concat(S / 100 * ee, "px) scale(").concat(A, ") rotate(").concat(k, "deg)"),
            transformOrigin: "center center",
            cursor: $ ? "move" : "default",
            touchAction: "none",
            outline: C ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: void 0 !== a ? a : m ? 2 : 1,
            pointerEvents: $ ? "auto" : "none"
          }),
          children: [v, !v && (0, Ky.jsx)(Ky.Fragment, {
            children: M ? (0, Ky.jsx)("span", {
              className: j,
              style: {
                display: "inline-flex"
              },
              children: P
            }) : P
          }), C && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, D),
            onTouchStart: e => yd(e, D),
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
      le = (e, t, o, r) => Rn.current ? {
        filter: "drop-shadow(0 ".concat(n(e, r), " ").concat(n(t, r), " rgba(0,0,0,").concat(o, "))")
      } : {
        textShadow: "0 ".concat(n(e, r), " ").concat(n(t, r), " rgba(0,0,0,").concat(o, ")")
      },
      ue = g(g({}, se), {}, {
        fontWeight: 700,
        fontSize: "".concat(o, "em"),
        letterSpacing: "-0.03em"
      }, le(3, 10, .95, o)),
      ce = g(g({}, se), {}, {
        fontWeight: 800,
        fontSize: "".concat(r, "em"),
        letterSpacing: "-0.05em",
        lineHeight: .85,
        whiteSpace: "nowrap"
      }, le(4, 14, .95, r)),
      de = g(g({}, se), {}, {
        fontWeight: 700,
        fontSize: "".concat(o, "em"),
        letterSpacing: "-0.03em"
      }, le(3, 8, .9, o)),
      pe = g(g({}, se), {}, {
        fontWeight: 800,
        fontSize: "".concat(a, "em"),
        letterSpacing: "-0.02em",
        lineHeight: .9,
        whiteSpace: "nowrap"
      }, le(3, 8, .9, a)),
      he = {
        fontFamily: cF("'".concat(T[1] || "Alex Brush", "', cursive"), Y),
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
      fe = (0, Ky.jsx)("div", {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          whiteSpace: "nowrap",
          zIndex: 10,
          height: n(16 * s, 1),
          marginBottom: n(16 * h, 1)
        },
        children: q.map((e, t) => ae(j(e), 0, t, t, "discipline-word", g(g({}, ue), {}, {
          margin: "0 0.1em"
        })))
      }),
      De = (0, Ky.jsx)("div", {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          width: "100%",
          whiteSpace: "nowrap",
          height: n(16 * p, 1),
          marginTop: n(16 * D, 1)
        },
        children: K.map((e, t) => ae(j(e), 4, t, ie + t, "discipline-word", g(g({}, pe), {}, {
          margin: "0 0.1em"
        })))
      }, "d_tail"),
      me = ((u / 6.3 - .8 * i) / 2 - .1) / i,
      ge = Y && (1 === k ? ae(M(Y), 2, 0, oe, "discipline-script discipline-script-overlay", g(g({}, he), {}, {
        position: "absolute",
        top: "".concat(me.toFixed(4), "em"),
        left: "50%",
        zIndex: 30
      }), 40) : ae(M(Y), 2, 0, oe, "discipline-script", he, 40));
    return (0, Ky.jsxs)("span", {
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
      children: [fe, (0, Ky.jsxs)("span", {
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
        children: [ae(j(Z), 1, 0, ne, "discipline-word", ce, 3), 1 === k && ge]
      }), (() => {
        const e = (0, Ky.jsxs)("span", {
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
          children: [1 !== k && ge, Q.map((e, t) => ae(j(e), 3, t, re + t, "discipline-word", de))]
        }, "d_row3");
        return X ? (0, Ky.jsxs)("span", {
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
  if (C.creator4) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      o = n[0] || fb,
      r = n[1] || Db,
      i = zb(C.creator4GradFrom, C.creator4GradTo, C.creator4Color || C.color || cb),
      a = i.from,
      u = i.to,
      d = C.creator4SubColor || db,
      p = Ub(a, u),
      h = Rb(a, u),
      f = Hb(a, u),
      x = Vb(a, u),
      b = qb(d, p),
      v = Array.isArray(null === l || void 0 === l ? void 0 : l.lineWords) ? l.lineWords : null,
      E = String(e).split("\n"),
      A = v && v[0] ? v[0].map(e => String(e.word)) : (E[0] || "").split(/\s+/).filter(Boolean),
      k = v && v[1] ? v[1].map(e => String(e.word)) : (E[1] || "").split(/\s+/).filter(Boolean);
    if (!A.length && !k.length) return null;
    const B = e => (0 === e ? zX(C, 0, "none") || "none" : String(Array.isArray(C.lineCases) && C.lineCases[e] || "none")).toLowerCase(),
      S = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const n = String(e),
          o = B(t);
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      j = null !== l && void 0 !== l && l.blockId ? D[l.blockId] : null,
      M = ((s || j && "default" !== j) && c && "default" !== c.id && c.cssClass ? c : null) || Kx(ub) || null,
      T = M && M.cssClass ? M.cssClass : null,
      _ = Number(null === l || void 0 === l ? void 0 : l.start) || 0,
      I = M && M.delayBase || .06,
      z = (e, t) => {
        const n = v && v[e] && v[e][t],
          o = n ? Number(n.start) : NaN;
        return Number.isFinite(o) ? o : null;
      },
      L = (e, t) => 0 === e ? t : A.length + t,
      P = (e, t) => {
        const n = z(e, t);
        return null === n ? L(e, t) * I : Math.max(0, n - _);
      },
      N = (e, t) => {
        if (!F) return null;
        const n = z(e, t),
          o = null === n ? _ + L(e, t) * I : n;
        return {
          "--cap-delay": "".concat(o - zn, "s")
        };
      };
    let W = 0;
    const R = !(!M || "char" !== M.type),
      O = M && M.delayBase || .04,
      U = function (e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : T;
        return n ? (0, Ky.jsx)("span", {
          className: n,
          style: {
            display: "inline-block"
          },
          children: e
        }, t) : e;
      },
      H = function (e, t) {
        return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : T) && !(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : R) ? g({
          animationDelay: "".concat(P(e, t), "s")
        }, N(e, t)) : null;
      },
      V = e => {
        if (e && void 0 !== e.transition) {
          if (!e.transition || "none" === e.transition || "default" === e.transition) return {
            cls: null,
            isChar: !1
          };
          const t = Kx(e.transition);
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
      G = function (e, t, n) {
        if (!(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : R)) return n;
        const o = P(e, t),
          r = z(e, t);
        return ty(String(n)).map((n, i) => {
          const a = W++,
            s = null === r ? _ + a * O : r + i * O;
          return (0, Ky.jsx)("span", {
            className: "char-span",
            style: g({
              animationDelay: "".concat(o + i * O, "s")
            }, F ? {
              "--cap-delay": "".concat(s - zn, "s")
            } : null),
            children: n
          }, "c4ch_".concat(e, "_").concat(t, "_").concat(i));
        });
      },
      q = Zb(B(0)),
      Z = q ? {
        textTransform: "capitalize"
      } : null,
      Y = Zb(B(1)) ? {
        textTransform: "capitalize"
      } : null,
      Q = !m && !Tn && !Rn.current,
      K = Qn.width || 360,
      X = Qn.height || 640,
      $ = (e, n) => Ur["".concat(t, ":").concat(L(e, n))] || null,
      J = (e, t) => e ? g(g(g(g({}, "number" === typeof e.sizeMul && e.sizeMul > 0 && 1 !== e.sizeMul ? {
        fontSize: "".concat(e.sizeMul, "em")
      } : null), e.fontFamily ? {
        fontFamily: "'".concat(e.fontFamily, "', sans-serif")
      } : null), e.textCase ? {
        textTransform: "none" === e.textCase ? "none" : e.textCase
      } : null), e.color ? g(g({}, t ? {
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
          a = Ur[i] || null;
        if (!a || !a.themeId) return null;
        const s = v && v[e] && v[e][n],
          u = Number.isFinite(Number(null === s || void 0 === s ? void 0 : s.start)) ? Number(s.start) : (null === l || void 0 === l ? void 0 : l.start) || 0,
          c = Number.isFinite(Number(null === s || void 0 === s ? void 0 : s.end)) ? Number(s.end) : null !== (r = null === l || void 0 === l ? void 0 : l.end) && void 0 !== r ? r : (null === l || void 0 === l ? void 0 : l.start) || 0;
        return w(o, i, a, u, c, a.transition);
      },
      te = (e, n, o, r) => {
        const i = "".concat(t, ":").concat(L(n, o)),
          a = Ur[i] || null,
          s = Q && ei === i,
          l = a && "number" === typeof a.scale ? a.scale : 1,
          u = a && "number" === typeof a.dx ? a.dx : 0,
          c = a && "number" === typeof a.dy ? a.dy : 0;
        return (0, Ky.jsxs)("span", {
          "data-solo-key": i,
          "data-bp-unit": "1",
          "data-bp-main": 0 === n ? "1" : void 0,
          onMouseDown: Q ? e => Fd(e, i) : void 0,
          onTouchStart: Q ? e => Fd(e, i) : void 0,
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
          children: [e, s && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, i),
            onTouchStart: e => yd(e, i),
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
      ne = (e, t) => (0, Ky.jsx)("span", {
        className: "word-span",
        style: g(g(g(g(g({
          display: "inline-block",
          backgroundImage: h,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent"
        }, Rn.current ? {
          filter: x
        } : {
          textShadow: f
        }), vb(Eb)), T ? null : y(0)), H(0, t, V($(0, t)).cls, V($(0, t)).isChar)), J($(0, t), !0)),
        children: G(0, t, S(e), V($(0, t)).isChar)
      }, "c4a_".concat(t));
    return (0, Ky.jsxs)("span", {
      className: "creator4-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: 1
      },
      children: [A.length > 0 && (0, Ky.jsx)("span", {
        style: g(g({
          display: "block",
          fontFamily: cF("'".concat(o, "', sans-serif"), A.join(" ")),
          fontWeight: C.fontWeight || mb,
          fontSize: "".concat(xb(A.map(e => S(e)), q), "em")
        }, Z), {}, {
          letterSpacing: Fb,
          lineHeight: 1,
          whiteSpace: "nowrap",
          marginBottom: "".concat(Cb(A.map(e => S(e)).map(e => q ? e.replace(/\b\w/g, e => e.toUpperCase()) : e).join(" ")), "em"),
          position: "relative",
          zIndex: 2
        }),
        children: A.map((e, t) => {
          const n = ee(0, t, S(e)) || U(ne(e, t), "c4a1_".concat(t), V($(0, t)).cls),
            o = te(n, 0, t, "c4w1_".concat(t));
          return 0 === t ? o : [" ", o];
        })
      }), k.length > 0 && (0, Ky.jsx)("span", {
        style: g(g({
          display: "block",
          fontFamily: cF("'".concat(r, "', cursive"), k.join(" ")),
          fontWeight: gb,
          fontSize: "".concat(2.3, "em"),
          lineHeight: 1,
          color: d,
          WebkitTextFillColor: d,
          whiteSpace: "nowrap",
          marginTop: "".concat(yb, "em"),
          position: "relative",
          zIndex: 1
        }, Rn.current ? {
          filter: b
        } : {
          textShadow: Gb(d, p)
        }), Y),
        children: k.map((e, t) => {
          const n = $(1, t),
            o = V(n),
            r = ee(1, t, S(e, 1)) || U((0, Ky.jsx)("span", {
              className: "word-span",
              style: g(g(g({
                display: "inline-block"
              }, o.cls ? null : y(0)), H(1, t, o.cls, o.isChar)), J(n, !1)),
              children: G(1, t, S(e, 1), o.isChar)
            }, "c4b_".concat(t)), "c4a2_".concat(t), o.cls),
            i = te(r, 1, t, "c4w2_".concat(t));
          return 0 === t ? i : [" ", i];
        })
      })]
    }, "".concat(t, "_").concat(T || "c4"));
  }
  if (C.creator3) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = String(e).split("\n"),
      i = C.creator3Color || "#76ff03",
      a = C.creator3SubColor || HA,
      s = YA(i),
      u = QA(i),
      d = (e, t) => {
        const n = String(e),
          o = zX(C, t, "lowercase");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      p = c && c.id && "default" !== c.id ? c : Kx(C.notifDefaultTransition || "slide-up"),
      h = p && p.cssClass ? p.cssClass : "",
      f = !(!p || "char" !== p.type),
      D = p && p.delayBase || .04,
      m = e => {
        const t = Ur[e];
        if (t && void 0 !== t.transition) {
          if ("none" === t.transition || "default" === t.transition || !t.transition) return {
            cls: "",
            anim: !1
          };
          const e = Kx(t.transition),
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
          l = Ur[i] || null,
          c = o && o[r] && o[r][0] || null,
          p = c ? Math.max(0, c.start - n) : 0,
          h = m(i),
          f = h.cls,
          D = h.anim,
          x = h.char,
          y = h.step,
          b = l && l.fontFamily || void 0,
          w = 0 === r,
          A = c && Number.isFinite(Number(c.start)) ? Number(c.start) : n,
          k = F ? {
            "--cap-delay": "".concat(A - zn, "s")
          } : null,
          B = Array.isArray(C.lineFonts) ? C.lineFonts : [],
          S = w ? g({
            fontFamily: cF("'".concat(b || B[0] || C.fontFamily || "Playfair Display", "', 'Times New Roman', serif"), e),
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
          }, qy(e)) : g({
            fontFamily: cF("'".concat(b || B[1] || "Allura", "', cursive"), e),
            fontWeight: 400,
            fontSize: "0.72em",
            lineHeight: 1,
            color: a,
            WebkitTextFillColor: a,
            backgroundImage: "none"
          }, Rn.current ? {
            filter: "drop-shadow(0 0 3px rgba(255,255,255,0.35)) drop-shadow(2px 2px 4px rgba(0,0,0,0.8))"
          } : {
            textShadow: "0 0 4px rgba(255,255,255,0.35), 2px 2px 4px rgba(0,0,0,0.8)"
          }),
          j = (0, Ky.jsx)("span", {
            className: D && !x ? "word-span" : void 0,
            style: g$(g(g(g({
              display: "inline-block",
              animationDelay: "".concat(p, "s")
            }, S), UX(l)), k)),
            children: x ? v(d(e, r), p, y, n + p, E(g(g({}, S), UX(l)))) : d(e, r)
          });
        return (0, Ky.jsx)("span", {
          "data-bp-main": w ? "1" : void 0,
          "data-bp-unit": "1",
          style: {
            display: "inline-block",
            position: "relative",
            pointerEvents: "none"
          },
          children: D ? (0, Ky.jsx)("span", {
            className: f,
            style: {
              display: "inline-flex"
            },
            children: j
          }) : j
        }, i);
      };
    return (0, Ky.jsxs)("span", {
      className: "creator3-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: .8
      },
      children: [(0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: x(r[0] || "", 0)
      }), void 0 !== r[1] && "" !== r[1] && (0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "-0.74em"
        },
        children: x(r[1], 1)
      })]
    });
  }
  if (C.editor) {
    const t = WA(C),
      n = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      o = (null === l || void 0 === l ? void 0 : l.start) || 0,
      r = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      i = !m && !Tn && !Rn.current,
      a = String(e).split("\n").filter((e, t) => 0 === t || "" !== e),
      s = e => a.length > 1 && 0 === e ? "sub" : "title",
      u = (e, t) => {
        const n = String(e),
          o = zX(C, t, "none");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/(^|[\t-\r "\(\xA0\u1680\u2000-\u200A\u2018\u201C\u2028\u2029\u202F\u205F\u3000\uFEFF])((?:[A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2\uDFF3]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]))/g, (e, t, n) => t + n.toUpperCase()) : n;
      },
      d = c && "default" !== c.id && c.cssClass ? c : null,
      p = d ? d.cssClass : "",
      h = !(!d || "char" !== d.type),
      f = d && d.delayBase || .04,
      D = (e, t) => {
        for (const n of [Ur[e], Ur[t]]) if (n && void 0 !== n.transition) {
          if ("none" === n.transition || "default" === n.transition || !n.transition) return {
            cls: "",
            anim: !1,
            picked: !0
          };
          const e = Kx(n.transition),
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
      F = (e, t) => {
        let n = t;
        for (let o = 0; o < e; o += 1) n += String(a[o]).split(/\s+/).filter(Boolean).length;
        return n;
      },
      x = e => String(a[e] || "").split(/\s+/).filter(Boolean).some((t, o) => {
        const r = "".concat(n, ":").concat(F(e, o)),
          i = Ur[r] || null,
          a = D(r, "".concat(n, ":line").concat(e));
        return a.anim || !a.picked || !(!i || !(i.dx || i.dy || "number" === typeof i.scale && 1 !== i.scale));
      }),
      b = (e, a, c) => {
        const d = String(e).split(/\s+/).filter(Boolean),
          p = r && r[a] || [],
          h = "title" === s(a),
          f = h ? t.l2Fill : t.l1Fill;
        return d.map((e, r) => {
          var s, m, x;
          const b = "".concat(n, ":").concat(F(a, r)),
            C = "".concat(n, ":line").concat(a),
            A = Ur[b] || null,
            k = p[r],
            B = k ? Math.max(0, k.start - o) : 0,
            S = i && ei === b,
            j = w(e, b, A, null !== (s = k && k.start) && void 0 !== s ? s : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (m = k && k.end) && void 0 !== m ? m : null !== (x = null === l || void 0 === l ? void 0 : l.end) && void 0 !== x ? x : (null === l || void 0 === l ? void 0 : l.start) || 0, A && A.transition),
            M = D(b, C),
            T = M.cls,
            _ = M.anim,
            I = M.char,
            z = M.step,
            L = !M.picked,
            P = A && "number" === typeof A.scale ? A.scale : 1,
            N = A && "number" === typeof A.dx ? A.dx : 0,
            W = A && "number" === typeof A.dy ? A.dy : 0,
            R = Qn.width || 360,
            O = Qn.height || 640,
            U = A && A.fontFamily || void 0,
            H = g(g({}, A && A.textCase ? {
              textTransform: "none" === A.textCase ? "none" : A.textCase
            } : null), {}, {
              cursor: i ? "move" : "default",
              touchAction: "none",
              pointerEvents: i ? "auto" : "none"
            });
          if (!c) return (0, Ky.jsxs)("span", {
            "data-solo-key": b,
            "data-bp-main": h ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: i ? e => xd(e, b) : void 0,
            onTouchStart: i ? e => Fd(e, b) : void 0,
            style: g(g(g({}, H), {}, {
              display: "inline"
            }, U ? {
              fontFamily: cF(U, e, mA)
            } : null), {}, {
              textDecoration: S ? "underline dashed rgba(124,58,237,0.95)" : "none",
              textUnderlineOffset: "4px"
            }),
            children: [j, !j && (0, Ky.jsxs)(Ky.Fragment, {
              children: [u(e, a), r < d.length - 1 ? " " : ""]
            })]
          }, b);
          const V = SA(f),
            G = h ? t.l2Filter : t.l1Filter,
            q = (0, Ky.jsx)("span", {
              className: _ && !I ? "word-span" : void 0,
              style: g(g(g({
                display: "inline-block"
              }, U ? {
                fontFamily: cF(U, e, mA)
              } : null), L ? {
                animation: OA(h, B)
              } : {
                animationDelay: "".concat(B, "s")
              }), y(B)),
              children: I ? (0, Ky.jsx)("span", {
                style: {
                  display: "inline-block",
                  filter: G
                },
                children: v(u(e, a), B, z, o + B, E(g(g({}, V), UX(A))))
              }) : (0, Ky.jsx)("span", {
                style: g(g(g({
                  display: "inline-block",
                  filter: G
                }, V), qy(e)), UX(A)),
                children: u(e, a)
              })
            });
          return (0, Ky.jsxs)("span", {
            "data-solo-key": b,
            "data-bp-main": h ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: i ? e => xd(e, b) : void 0,
            onTouchStart: i ? e => Fd(e, b) : void 0,
            style: g(g({}, H), {}, {
              display: "inline-block",
              position: "relative",
              marginInlineEnd: r < d.length - 1 ? "0.25em" : 0,
              transform: "translate(".concat(N / 100 * R, "px, ").concat(W / 100 * O, "px) scale(").concat(P, ") rotate(").concat(A && "number" === typeof A.rotation ? A.rotation : 0, "deg)"),
              transformOrigin: "center center",
              outline: S ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px"
            }),
            children: [j, !j && (0, Ky.jsx)(Ky.Fragment, {
              children: _ ? (0, Ky.jsx)("span", {
                className: T,
                style: {
                  display: "inline-flex"
                },
                children: q
              }) : q
            }), S && (0, Ky.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => yd(e, b),
              onTouchStart: e => yd(e, b),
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
          }, b);
        });
      },
      A = o => {
        const r = "title" === s(o),
          i = x(o),
          l = Array.isArray(C.lineFonts) && C.lineFonts[o] || C.fontFamily;
        return (0, Ky.jsx)("span", {
          style: g(g({
            display: "block",
            whiteSpace: "nowrap"
          }, l && l !== mA ? {
            fontFamily: cF("'".concat(l, "', ").concat(gA), a[o] || "")
          } : null), {}, {
            fontSize: r ? "1em" : "".concat(xA, "em"),
            fontWeight: r ? wA : yA,
            letterSpacing: r ? AA : bA,
            marginBottom: r ? 0 : "".concat(CA, "em")
          }, i ? null : {
            filter: r ? t.l2Filter : t.l1Filter
          }),
          children: (0, Ky.jsx)("span", {
            style: i ? {
              display: "inline"
            } : g(g({}, SA(r ? t.l2Fill : t.l1Fill)), qy(e)),
            children: b(a[o] || "", o, i)
          })
        }, "".concat(n, "-ed").concat(o));
      };
    return (0, Ky.jsx)("span", {
      className: "editor-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        fontFamily: cF(gA, e),
        lineHeight: Gy(e) ? 1.28 : FA,
        fontOpticalSizing: "auto",
        fontKerning: "normal",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
        isolation: "isolate"
      },
      children: a.map((e, t) => A(t))
    });
  }
  if (C.cyber) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = !m && !Tn && !Rn.current,
      i = String(e).split("\n"),
      a = C.cyberL1Color || lA,
      s = C.cyberL2Color || uA,
      u = C.cyberL1Font || cA,
      d = C.cyberL2Font || dA,
      p = hA(a),
      h = fA(a),
      f = DA(s),
      D = (e, t) => {
        const n = String(e),
          o = zX(C, t, "uppercase");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      F = c && "default" !== c.id && c.cssClass ? c : null,
      x = F ? F.cssClass : "",
      b = !(!F || "char" !== F.type),
      A = F && F.delayBase || .04,
      k = (e, t) => {
        const n = Ur[e];
        if (n && void 0 !== n.transition) {
          if ("none" === n.transition || "default" === n.transition || !n.transition) return {
            cls: "",
            anim: !1
          };
          const e = Kx(n.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        const o = Ur[t];
        if (o && void 0 !== o.transition) {
          if ("none" === o.transition || "default" === o.transition || !o.transition) return {
            cls: "",
            anim: !1
          };
          const e = Kx(o.transition),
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
          char: b,
          step: A
        };
      },
      B = String(i[0] || "").split(/\s+/).filter(Boolean).some((e, n) => {
        const o = "".concat(t, ":").concat(n),
          r = Ur[o] || null;
        return k(o, "".concat(t, ":line0")).anim || !(!r || !(r.dx || r.dy || "number" === typeof r.scale && 1 !== r.scale));
      }),
      S = (e, a) => {
        const c = String(e).split(/\s+/).filter(Boolean),
          m = o && o[a] || [],
          F = 0 === a;
        return c.map((e, o) => {
          var x, b, C;
          let A = o;
          for (let t = 0; t < a; t += 1) A += String(i[t]).split(/\s+/).filter(Boolean).length;
          const S = "".concat(t, ":").concat(A),
            j = "".concat(t, ":line").concat(a),
            M = Ur[S] || null,
            T = m[o],
            _ = T ? Math.max(0, T.start - n) : 0,
            I = r && ei === S,
            z = w(e, S, M, null !== (x = T && T.start) && void 0 !== x ? x : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (b = T && T.end) && void 0 !== b ? b : null !== (C = null === l || void 0 === l ? void 0 : l.end) && void 0 !== C ? C : (null === l || void 0 === l ? void 0 : l.start) || 0, M && M.transition),
            L = k(S, j),
            P = L.cls,
            N = L.anim,
            W = L.char,
            R = L.step,
            O = M && "number" === typeof M.scale ? M.scale : 1,
            U = M && "number" === typeof M.dx ? M.dx : 0,
            H = M && "number" === typeof M.dy ? M.dy : 0,
            V = Qn.width || 360,
            G = Qn.height || 640,
            q = M && M.fontFamily || void 0;
          if (F && !B) return (0, Ky.jsxs)("span", {
            "data-solo-key": S,
            "data-bp-main": F ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: r ? e => xd(e, S) : void 0,
            onTouchStart: r ? e => Fd(e, S) : void 0,
            style: g(g({}, M && M.textCase ? {
              textTransform: "none" === M.textCase ? "none" : M.textCase
            } : null), {}, {
              display: "inline",
              fontFamily: cF(q, e, u),
              cursor: r ? "move" : "default",
              touchAction: "none",
              textDecoration: I ? "underline dashed rgba(124,58,237,0.95)" : "none",
              textUnderlineOffset: "4px",
              pointerEvents: r ? "auto" : "none"
            }),
            children: [z, !z && (0, Ky.jsxs)(Ky.Fragment, {
              children: [D(e, a), o < c.length - 1 ? " " : ""]
            })]
          }, S);
          const Z = F ? {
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
              fontFamily: cF("'".concat(q || d, "', 'Montserrat', sans-serif"), e)
            },
            Y = (0, Ky.jsx)("span", {
              className: N && !W ? "word-span" : void 0,
              style: g(g(g({
                display: "inline-block",
                fontFamily: cF(q, e, F ? u : d),
                animationDelay: "".concat(_, "s")
              }, Z), UX(M)), y(_)),
              children: W ? v(D(e, a), _, R, n + _, E(g(g({}, Z), UX(M)))) : D(e, a)
            });
          return (0, Ky.jsxs)("span", {
            "data-solo-key": S,
            "data-bp-main": F ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: r ? e => xd(e, S) : void 0,
            onTouchStart: r ? e => Fd(e, S) : void 0,
            style: g(g({}, M && M.textCase ? {
              textTransform: "none" === M.textCase ? "none" : M.textCase
            } : null), {}, {
              display: "inline-block",
              position: "relative",
              marginInlineEnd: o < c.length - 1 ? F ? "0.18em" : "0.12em" : 0,
              transform: "translate(".concat(U / 100 * V, "px, ").concat(H / 100 * G, "px) scale(").concat(O, ") rotate(").concat(M && "number" === typeof M.rotation ? M.rotation : 0, "deg)"),
              transformOrigin: "center center",
              filter: F ? h : f,
              cursor: r ? "move" : "default",
              touchAction: "none",
              outline: I ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              pointerEvents: r ? "auto" : "none"
            }),
            children: [z, !z && (0, Ky.jsx)(Ky.Fragment, {
              children: N ? (0, Ky.jsx)("span", {
                className: P,
                style: {
                  display: "inline-flex"
                },
                children: Y
              }) : Y
            }), I && (0, Ky.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => yd(e, S),
              onTouchStart: e => yd(e, S),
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
    return (0, Ky.jsxs)("span", {
      className: "cyber-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: Gy(e) ? 1.28 : .92,
        fontWeight: 700,
        textTransform: Array.isArray(C.lineCases) || "uppercase" !== zX(C, null, "uppercase") ? "none" : "uppercase"
      },
      children: [(0, Ky.jsx)("span", {
        style: g({
          display: "block",
          whiteSpace: "nowrap",
          fontFamily: cF("'".concat(u, "', sans-serif"), e),
          fontWeight: 700,
          fontSize: "1.14em",
          letterSpacing: "1px",
          padding: "0 0.1em"
        }, B ? null : g({
          backgroundImage: p,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: h
        }, qy(e))),
        children: S(i[0] || "", 0)
      }), void 0 !== i[1] && "" !== i[1] && (0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: Gy(e) ? "-0.06em" : "-0.24em"
        },
        children: S(i[1], 1)
      })]
    });
  }
  if (C.scriptMix) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !Tn && !Rn.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const a = av[Number(null === l || void 0 === l ? void 0 : l.smLayout)] ? Number(l.smLayout) : gv(xv(t), C),
      s = av[a],
      u = mv(C),
      d = bv(a, i, {
        heroSet: u ? wv(t, Ur, i.length, "mainWord") : null,
        hero: u ? null : j$(t, Ur, i.length),
        big: Cv(t, Ur, i.length, "smBig")
      }),
      p = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      h = p[0] || C.fontFamily || nv,
      f = p[1] || ov,
      D = ("shadow3d" === C.scriptMixVariant ? p[1] : p[2]) || hv,
      F = fv(C, C.scriptMixAccent || rv),
      x = !C.disableTransitions && c && c.id && "default" !== c.id && c.cssClass || null,
      b = C.color || iv,
      v = C.scriptMixAccent || rv,
      E = Qn.width || 360,
      A = Qn.height || 640,
      k = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      B = "drop-shadow(0 5px 8px rgba(0,0,0,0.5))",
      S = "scribble" === C.scriptMixVariant,
      j = E / 1080,
      M = new Set(d.filter(e => e.hero).flatMap(e => e.words)),
      T = function (e, i, a, s) {
        var l;
        let u = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "smix-in",
          c = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const d = k(e),
          p = "".concat(t, ":").concat(d),
          m = Ur[p] || null,
          S = m && "number" === typeof m.sizeMul && m.sizeMul > 0 ? m.sizeMul : 1,
          T = w(String(e.word), p, m, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, m && m.transition),
          _ = r && (ei === p || oi.includes(p)),
          I = m && "number" === typeof m.scale ? m.scale : 1,
          z = m && "number" === typeof m.dx ? m.dx : 0,
          L = m && "number" === typeof m.dy ? m.dy : 0,
          P = "script" === i.face,
          N = c ? s : Math.max(s, Number(null !== (l = null === e || void 0 === e ? void 0 : e.start) && void 0 !== l ? l : n) - n),
          W = m && m.color || ("accent" === i.ink ? v : b),
          R = "shadow3d" === C.scriptMixVariant && !x && !(m && void 0 !== m.transition),
          O = e => R ? Array.from(String(e)).map((e, t) => {
            const n = N + .035 * t;
            return (0, Ky.jsx)("span", {
              className: "smix-letter",
              style: g({
                display: "inline-block",
                whiteSpace: "pre",
                animationDelay: "".concat(n, "s")
              }, y(n)),
              children: e
            }, t);
          }) : e;
        let U = R ? "" : x || u;
        if (m && void 0 !== m.transition) {
          const e = "none" !== m.transition && "default" !== m.transition && m.transition ? Kx(m.transition) : null;
          U = e && e.cssClass ? e.cssClass : "";
        }
        const H = (0, Ky.jsxs)("span", {
          className: "word-span",
          style: g(g(g(g(g(g(g({
            display: "inline-block",
            whiteSpace: "nowrap",
            fontFamily: cF("'".concat(m && m.fontFamily || ("hand" === i.face ? D : P ? f : h), "', ").concat(P || "hand" === i.face ? "cursive" : "sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
            fontWeight: P || "hand" === i.face ? 400 : C.fontWeight || 900,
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
            filter: "url(#".concat(dv(j), ")")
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
              r = i.extrude ? F : "#111111";
            return (0, Ky.jsx)("span", {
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
          }).reverse(), (0, Ky.jsx)("span", {
            style: {
              position: "relative"
            },
            children: O(e.word)
          })]
        });
        return (0, Ky.jsxs)("span", {
          "data-solo-key": p,
          "data-bp-unit": "1",
          "data-bp-main": M.has(e) ? "1" : void 0,
          onMouseDown: r ? e => Fd(e, p) : void 0,
          onTouchStart: r ? e => Fd(e, p) : void 0,
          style: {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            marginLeft: a > 0 ? P ? "0.18em" : "0.24em" : 0,
            transform: "translate(".concat(z / 100 * E, "px, ").concat(L / 100 * A, "px) scale(").concat(I, ") rotate(").concat(m && "number" === typeof m.rotation ? m.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: _ ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          },
          children: [T || (U ? (0, Ky.jsx)("span", {
            className: U,
            style: {
              display: "inline-flex"
            },
            children: H
          }) : H), _ && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, p),
            onTouchStart: e => yd(e, p),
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
    return (0, Ky.jsxs)("span", {
      className: "scriptmix-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: s.align,
        position: "relative",
        textAlign: "left"
      },
      children: [S && (0, Ky.jsx)(pv, {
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
        Tn || Rn.current || (c = null);
        const m = Ev(s, e.words) * q$(C, t),
          F = [s.center ? "translate(-50%, -50%)" : "", s.tf || "", s.rotate ? "rotate(".concat(s.rotate, "deg)") : ""].filter(Boolean).join(" "),
          b = g(g(g(g(g(g({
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
          } : null), F ? {
            transform: F
          } : null), s.tfo ? {
            transformOrigin: s.tfo
          } : null), s.extrude ? {
            isolation: "isolate"
          } : null), c && o > n ? g({
            animationDelay: "".concat(D, "s")
          }, y(D)) : null);
        return (0, Ky.jsx)("span", {
          className: c && o > n ? c : void 0,
          style: b,
          children: p ? (0, Ky.jsx)("span", {
            style: {
              display: "inline-grid"
            },
            children: e.words.map((t, o) => {
              var r, i;
              const a = e.words[o + 1],
                c = a ? Math.max(0, Number(null !== (r = a.start) && void 0 !== r ? r : n) - n) : null;
              return (0, Ky.jsx)("span", {
                className: null != c ? "smix-out-right-fast" : void 0,
                style: g({
                  gridArea: "1 / 1",
                  justifySelf: s.slotAlign || "end"
                }, null != c ? g({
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
  if (C.gilded) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !Tn && !Rn.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const a = C.color || Bv,
      s = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      u = s[0] || C.fontFamily || kv,
      c = s[1] || Av,
      d = Qn.width || 360,
      p = Qn.height || 640,
      h = j$(t, Ur, i.length),
      f = Mv(i, h, e => e.word),
      D = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      F = "drop-shadow(0 3px 10px rgba(0,0,0,0.35))",
      x = (e, i, s) => {
        var l;
        const h = D(e),
          f = "".concat(t, ":").concat(h),
          m = Ur[f] || null,
          x = m && "number" === typeof m.sizeMul && m.sizeMul > 0 ? m.sizeMul : 1,
          b = i ? String(e.word).toUpperCase() : Tv(e.word),
          v = w(b, f, m, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, m && m.transition),
          E = r && (ei === f || oi.includes(f)),
          A = m && "number" === typeof m.scale ? m.scale : 1,
          k = m && "number" === typeof m.dx ? m.dx : 0,
          B = m && "number" === typeof m.dy ? m.dy : 0,
          S = m && m.color || a,
          j = Math.max(0, Number(null !== (l = null === e || void 0 === e ? void 0 : e.start) && void 0 !== l ? l : n) - n);
        let M = i ? "luxe-up-far" : "gilded-in";
        if (m && void 0 !== m.transition) {
          const e = "none" !== m.transition && "default" !== m.transition && m.transition ? Kx(m.transition) : null;
          M = e && e.cssClass ? e.cssClass : "";
        }
        const T = (0, Ky.jsx)("span", {
          className: "word-span",
          style: g({
            display: "inline-block",
            whiteSpace: "nowrap",
            fontFamily: cF("'".concat(m && m.fontFamily || (i ? u : c), "', serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
            fontWeight: C.fontWeight || 900,
            fontSize: "".concat((i ? 2.6 : .95) * x, "em"),
            letterSpacing: i ? "-0.02em" : "0.01em",
            lineHeight: .95,
            color: S,
            WebkitTextFillColor: S,
            filter: F,
            WebkitTextStroke: "".concat(.018, "em ").concat(S),
            animationDelay: "".concat(j, "s")
          }, y(j)),
          children: b
        });
        return (0, Ky.jsxs)("span", {
          "data-solo-key": f,
          "data-bp-unit": "1",
          "data-bp-main": i ? "1" : void 0,
          onMouseDown: r ? e => Fd(e, f) : void 0,
          onTouchStart: r ? e => Fd(e, f) : void 0,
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
          children: [v || (M ? (0, Ky.jsx)("span", {
            className: M,
            style: {
              display: "inline-flex"
            },
            children: T
          }) : T), E && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, f),
            onTouchStart: e => yd(e, f),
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
    return (0, Ky.jsxs)("span", {
      className: "gilded-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center"
      },
      children: [f.main.length > 0 && (0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: f.main.map((e, t) => x(e, !0, t))
      }), f.line.length > 0 && (0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: f.main.length ? "".concat(Math.round(.42 * p), "px") : 0
        },
        children: f.line.map((e, t) => x(e, !1, t))
      })]
    });
  }
  if (C.dynLuxe) {
    var ne;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      r = (null === l || void 0 === l ? void 0 : l.end) || 0,
      i = !m && !Tn && !Rn.current,
      a = Rn.current,
      s = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: r
      }));
    if (!s.length) return null;
    const u = VC.includes(Number(null === l || void 0 === l ? void 0 : l.dynLayout)) ? Number(l.dynLayout) : qC(0),
      c = j$(t, Ur, s.length),
      d = C$(c, JC(u, s)) ? c : null,
      p = $C(u, s, d, e => e.word, ev(t, Ur, s.length)).slots,
      h = HC(t, C.luxePalette || WC),
      f = "custom" === C.luxePalette && C.luxeLight && C.luxeDark ? [C.luxeLight, C.luxeDark] : 1 === u && (C.luxePalette || WC) === WC ? RC : h.hero.blend,
      D = C.color || LC,
      F = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      x = F[0] || C.fontFamily || IC,
      b = Qn.width || 360,
      v = Qn.height || 640,
      E = e => {
        const t = String(e),
          n = (C.textCase || "none").toLowerCase();
        return "uppercase" === n ? t.toUpperCase() : "lowercase" === n ? t.toLowerCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
      },
      A = Number.isFinite(Number(zn)) ? Number(zn) : Number(null === Sn || void 0 === Sn || null === (ne = Sn.current) || void 0 === ne ? void 0 : ne.currentTime) || 0,
      k = e => s.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      B = "drop-shadow(0 3px 8px rgba(0,0,0,0.45))",
      S = function (e) {
        var o, s;
        let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!e) return null;
        const u = k(e),
          c = "".concat(t, ":").concat(u),
          d = Ur[c] || null,
          p = d && "number" === typeof d.sizeMul && d.sizeMul > 0 ? d.sizeMul : 1,
          f = w(E(null !== (o = null === e || void 0 === e ? void 0 : e.word) && void 0 !== o ? o : e), c, d, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : r, d && d.transition),
          m = i && (ei === c || oi.includes(c)),
          F = l.role || "plain",
          A = d && "number" === typeof d.scale ? d.scale : 1,
          S = d && "number" === typeof d.dx ? d.dx : 0,
          j = d && "number" === typeof d.dy ? d.dy : 0,
          M = d && d.fontFamily || l.font || x,
          T = Math.max(0, Number(null !== (s = null === e || void 0 === e ? void 0 : e.start) && void 0 !== s ? s : n) - n),
          _ = Number.isFinite(Number(l.delay)) ? Number(l.delay) : T,
          I = Number.isFinite(Number(l.seek)) ? Number(l.seek) : T;
        let z = void 0 !== l.anim ? l.anim : "hero" === F ? "luxe-hero-in" : "luxe-in";
        if (d && void 0 !== d.transition) {
          const e = "none" !== d.transition && "default" !== d.transition && d.transition ? Kx(d.transition) : null;
          z = e && e.cssClass ? e.cssClass : "";
        }
        const L = "hero" !== F || d && d.color ? (() => {
            const e = d && d.color || ("accent" === F ? h.accent.solid : D);
            return {
              color: e,
              WebkitTextFillColor: e
            };
          })() : {
            backgroundImage: OC(h.hero),
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            padding: "0.04em 0.06em"
          },
          P = (0, Ky.jsx)("span", {
            className: "word-span",
            style: g(g({
              display: "inline-block",
              fontFamily: cF("'".concat(M, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
              fontWeight: l.weight || C.fontWeight || 900,
              fontStyle: l.italic ? "italic" : "normal",
              fontSize: "".concat((l.sizeEm || 1) * p, "em"),
              letterSpacing: PC,
              lineHeight: .9,
              whiteSpace: "nowrap",
              animationDelay: "".concat(a ? I : _, "s"),
              filter: B
            }, L), y(I)),
            children: E(null === e || void 0 === e ? void 0 : e.word)
          });
        return (0, Ky.jsxs)("span", {
          "data-solo-key": c,
          "data-bp-unit": "1",
          "data-bp-main": "hero" === F ? "1" : void 0,
          onMouseDown: i ? e => Fd(e, c) : void 0,
          onTouchStart: i ? e => Fd(e, c) : void 0,
          style: g({
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            transform: "translate(".concat(S / 100 * b, "px, ").concat(j / 100 * v, "px) scale(").concat(A, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: i ? "move" : "default",
            touchAction: "none",
            outline: m ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: i ? "auto" : "none"
          }, l.style || null),
          children: [f || (z ? (0, Ky.jsx)("span", {
            className: z,
            style: {
              display: "inline-flex"
            },
            children: P
          }) : P), m && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, c),
            onTouchStart: e => yd(e, c),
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
        return (e || []).map((n, o) => S(n, g(g(g({}, t), {}, {
          role: "function" === typeof t.roleAt ? t.roleAt(o, e.length) : t.role,
          anim: "function" === typeof t.animAt ? t.animAt(o, e.length) : t.anim,
          sizeEm: (t.sizeEm || 1) * ("function" === typeof t.sizeAt ? t.sizeAt(o) : 1)
        }, "function" === typeof t.delayAt ? {
          delay: t.delayAt(n),
          seek: t.delayAt(n)
        } : null), {}, {
          style: g(g({}, o > 0 ? {
            marginLeft: "0.22em"
          } : null), "function" === typeof t.styleAt ? t.styleAt(o) : null)
        })));
      },
      M = (e, t) => (0, Ky.jsx)("span", {
        style: g({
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
      for (let o = 0; o < (p.rotate || []).length && tv(A, p.rotate[o], n); o += 1) e = o;
      const t = (p.rotate || [])[e];
      return (0, Ky.jsx)("span", {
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
    const _ = function (e) {
      let o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
        s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const l = s.group || p.hero || [];
      if (!l.length) return null;
      const u = l[0],
        c = "".concat(t, ":").concat(k(u)),
        d = Ur[c] || null,
        h = i && (ei === c || oi.includes(c)),
        m = d && "number" === typeof d.scale ? d.scale : 1,
        F = d && "number" === typeof d.dx ? d.dx : 0,
        A = d && "number" === typeof d.dy ? d.dy : 0,
        B = Number.isFinite(Number(null === u || void 0 === u ? void 0 : u.start)) ? Number(u.start) : n,
        S = w(l.map(e => E(e.word)).join(" "), c, d, B, Number.isFinite(Number(null === u || void 0 === u ? void 0 : u.end)) ? Number(u.end) : r, d && d.transition) || (0, Ky.jsx)(EB, {
          videoRef: Sn,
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
          textCase: (C.textCase || "none").toLowerCase(),
          isCapturing: a,
          currentTime: zn,
          bpMain: !1 !== s.bpMain
        }),
        j = Math.max(0, B - n),
        M = o.reduceRight((e, t, n) => {
          var o, r, i, s;
          return (0, Ky.jsx)("span", {
            className: t.cls,
            style: g({
              display: "block",
              animationDelay: "".concat(a ? null !== (o = t.at) && void 0 !== o ? o : j : null !== (r = null !== (i = t.live) && void 0 !== i ? i : t.at) && void 0 !== r ? r : j, "s")
            }, y(null !== (s = t.at) && void 0 !== s ? s : j)),
            children: e
          }, "m".concat(n));
        }, S);
      return (0, Ky.jsxs)("span", {
        "data-solo-key": c,
        "data-bp-unit": "1",
        "data-bp-main": !1 === s.bpMain || s.sub ? void 0 : "1",
        onMouseDown: i ? e => Fd(e, c) : void 0,
        onTouchStart: i ? e => Fd(e, c) : void 0,
        style: g({
          display: "block",
          position: "relative",
          transform: "translate(".concat(F / 100 * b, "px, ").concat(A / 100 * v, "px) scale(").concat(m, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
          transformOrigin: "center center",
          cursor: i ? "move" : "default",
          touchAction: "none",
          outline: h ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: i ? "auto" : "none"
        }, e || null),
        children: [M, h && (0, Ky.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => yd(e, c),
          onTouchStart: e => yd(e, c),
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
    if (4 === u) {
      var oe;
      const e = {
          sizeEm: .7,
          italic: !0,
          weight: 300,
          font: F[1] || zC,
          anim: "luxe-left",
          styleAt: () => ({
            letterSpacing: "0.02em"
          })
        },
        t = p.highlight || [];
      let r = 0;
      for (let o = 1; o < t.length && tv(A, t[o], n); o += 1) r = o;
      const i = t[r],
        s = Math.max(0, Number(null !== (oe = null === i || void 0 === i ? void 0 : i.start) && void 0 !== oe ? oe : n) - n);
      return (0, Ky.jsxs)("span", {
        className: "dyn-luxe-caption",
        style: g(g({}, T), {}, {
          alignItems: "stretch"
        }),
        children: [p.l1.length > 0 && M(j(p.l1, e), {
          textAlign: "left",
          marginBottom: "-0.55em",
          position: "relative",
          zIndex: 2
        }), i && (0, Ky.jsx)(o.Fragment, {
          children: _(void 0, [0 === r ? {
            cls: "luxe-up-self"
          } : {
            cls: "luxe-up-self",
            at: s,
            live: 0
          }], g({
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
        t = Math.max(0, e - .6),
        o = e => {
          var o;
          return Math.min(t, Math.max(0, Number(null !== (o = null === e || void 0 === e ? void 0 : e.start) && void 0 !== o ? o : n) - n));
        };
      return (0, Ky.jsx)("span", {
        className: "dyn-luxe-caption".concat(Tn || a ? " luxe-exit-right-self" : ""),
        style: g({
          display: "inline-flex",
          animationDelay: "".concat(e, "s")
        }, y(e)),
        children: (0, Ky.jsxs)("span", {
          style: g(g({}, T), {}, {
            alignItems: "flex-start"
          }),
          children: [(0, Ky.jsxs)("span", {
            style: {
              display: "inline-flex",
              position: "relative"
            },
            children: [p.top.length > 0 && _(void 0, [{
              cls: "luxe-left-far-self",
              at: o(p.top[0])
            }], {
              group: p.top,
              slot: "top",
              mainStart: n,
              light: UC(f[0], .35),
              dark: UC(f[1], .45)
            }), p.mid.length > 0 && M(j(p.mid, {
              sizeEm: .78,
              anim: "luxe-left-far",
              delayAt: o,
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
          }), (0, Ky.jsxs)("span", {
            style: {
              display: "inline-flex",
              position: "relative",
              marginTop: p.top.length || p.mid.length ? "-0.95em" : 0,
              marginLeft: p.top.length ? "0.7em" : 0
            },
            children: [_(void 0, [{
              cls: "luxe-left-far-self",
              at: o(p.hero[0])
            }], {
              bpMain: !p.top.length,
              mainStart: n
            }), p.tail.length > 0 && M(j(p.tail, {
              sizeEm: .78,
              anim: "luxe-left-far",
              delayAt: o,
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
      });
    }
    return (0, Ky.jsx)("span", {
      className: "dyn-luxe-caption",
      style: T,
      children: _(void 0, [{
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
  if (C.dynDoctor) {
    var re;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !Tn && !Rn.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const a = EC.includes(Number(null === l || void 0 === l ? void 0 : l.dynLayout)) ? Number(l.dynLayout) : AC(0),
      s = j$(t, Ur, i.length),
      u = MC(a, i, "main"),
      c = C$(s, u) ? s : null,
      d = _C(t, Ur, i.length),
      p = jC(a, i, c, d, e => e.word).slots,
      h = C.doctorInk || C.color || mC,
      f = C.doctorBox || gC,
      D = (Array.isArray(C.lineFonts) ? C.lineFonts : [])[0] || FC,
      F = Qn.width || 360,
      x = Qn.height || 640,
      b = e => {
        const t = String(e),
          n = (C.textCase || "uppercase").toLowerCase();
        return "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : "none" === n ? t : t.toUpperCase();
      },
      v = Number.isFinite(Number(zn)) ? Number(zn) : Number(null === Sn || void 0 === Sn || null === (re = Sn.current) || void 0 === re ? void 0 : re.currentTime) || 0,
      E = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      A = function (e) {
        var i, a;
        let s = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!e) return null;
        const l = E(e),
          u = "".concat(t, ":").concat(l),
          c = Ur[u] || null,
          d = c && "number" === typeof c.sizeMul && c.sizeMul > 0 ? c.sizeMul : 1,
          p = w(b(null !== (i = null === e || void 0 === e ? void 0 : e.word) && void 0 !== i ? i : e), u, c, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, c && c.transition),
          m = r && (ei === u || oi.includes(u)),
          v = s.role || "normal",
          A = !!s.reversed,
          k = c && "number" === typeof c.scale ? c.scale : 1,
          B = c && "number" === typeof c.dx ? c.dx : 0,
          S = c && "number" === typeof c.dy ? c.dy : 0,
          j = c && c.fontFamily || D,
          M = c && c.color || (A ? f : h),
          T = A ? h : f,
          _ = s.sizeEm || bC,
          I = Math.max(0, Number(null !== (a = null === e || void 0 === e ? void 0 : e.start) && void 0 !== a ? a : n) - n),
          z = Number.isFinite(Number(s.delay)) ? Number(s.delay) : I,
          L = Number.isFinite(Number(s.seek)) ? Number(s.seek) : I;
        let P = s.anim || "anim-slide-up";
        if (c && void 0 !== c.transition) {
          const e = "none" !== c.transition && "default" !== c.transition && c.transition ? Kx(c.transition) : null;
          P = e && e.cssClass ? e.cssClass : "";
        }
        const N = (0, Ky.jsx)("span", {
            style: {
              display: "inline-block",
              transform: "scaleY(".concat(yC, ")"),
              transformOrigin: "center center",
              color: M,
              WebkitTextFillColor: M
            },
            children: b(null === e || void 0 === e ? void 0 : e.word)
          }),
          W = (0, Ky.jsx)("span", {
            className: P ? "word-span" : void 0,
            style: g(g({
              display: "inline-block",
              fontFamily: cF("'".concat(j, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
              fontWeight: C.fontWeight || 400,
              fontSize: "".concat(_ * d, "em"),
              letterSpacing: xC,
              lineHeight: .96,
              whiteSpace: "nowrap",
              animationDelay: "".concat(Rn.current ? L : z, "s")
            }, "main" === v ? g({}, Rn.current ? {
              filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
            } : {
              textShadow: "0 3px 10px rgba(0,0,0,0.55)"
            }) : {
              background: T,
              borderRadius: s.radius || CC,
              padding: "".concat(.13, "em ").concat(.22, "em")
            }), y(L)),
            children: N
          });
        return (0, Ky.jsxs)("span", {
          "data-solo-key": u,
          "data-bp-unit": "1",
          "data-bp-main": "main" === v ? "1" : void 0,
          onMouseDown: r ? e => Fd(e, u) : void 0,
          onTouchStart: r ? e => Fd(e, u) : void 0,
          style: g({
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            transform: "translate(".concat(B / 100 * F, "px, ").concat(S / 100 * x, "px) scale(").concat(k, ") rotate(").concat(c && "number" === typeof c.rotation ? c.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: m ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }, s.style || null),
          children: [p || (P ? (0, Ky.jsx)("span", {
            className: P,
            style: {
              display: "inline-flex"
            },
            children: W
          }) : W), m && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, u),
            onTouchStart: e => yd(e, u),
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
        return (e || []).map((e, o) => A(e, g(g({}, t), {}, {
          radius: vC(o, n),
          style: g(g({}, t.style || null), o > 0 ? {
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
          return o.length && TC(e, o[0], n) ? "second" : "first";
        }(v, p, n),
        t = e ? p.second : p.first,
        o = e ? Math.max(0, Number(null !== (ie = null === (ae = p.second[0]) || void 0 === ae ? void 0 : ae.start) && void 0 !== ie ? ie : n) - n) : 0,
        r = e => {
          var t;
          return Math.max(0, Number(null !== (t = null === e || void 0 === e ? void 0 : e.start) && void 0 !== t ? t : n) - n - o);
        };
      return (0, Ky.jsx)("span", {
        className: "dyn-doctor-caption",
        style: B,
        children: (0, Ky.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: (t || []).map((e, t, n) => A(e, {
            reversed: !0,
            sizeEm: bC,
            delay: r(e),
            radius: vC(t, n.length),
            style: t > 0 ? {
              marginLeft: "".concat(-.02, "em")
            } : void 0
          }))
        }, e ? "second" : "first")
      });
    }
    if (4 === a) return (0, Ky.jsxs)("span", {
      className: "dyn-doctor-caption",
      style: B,
      children: [(0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: k(p.l1, {
          sizeEm: bC
        })
      }), (0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "".concat(.1, "em")
        },
        children: k(p.l2, {
          sizeEm: bC
        })
      })]
    });
    if (3 === a) {
      let e = 0;
      for (let o = 0; o < (p.rotate || []).length && TC(v, p.rotate[o], n); o += 1) e = o;
      const t = (p.rotate || [])[e];
      return (0, Ky.jsxs)("span", {
        className: "dyn-doctor-caption",
        style: B,
        children: [(0, Ky.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: k(p.line1, {
            sizeEm: bC
          })
        }), (0, Ky.jsx)("span", {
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
        }), (0, Ky.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap",
            marginTop: "".concat(-.14, "em")
          },
          children: t ? A(t, {
            reversed: !0,
            sizeEm: bC,
            delay: 0
          }) : null
        })]
      });
    }
    return (0, Ky.jsxs)("span", {
      className: "dyn-doctor-caption",
      style: B,
      children: [(0, Ky.jsxs)("span", {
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
        })), p.inside.length > 0 && (0, Ky.jsx)("span", {
          style: {
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: "translateY(".concat((se = 1.85, -.05 * yC * (Number(se) || 0)).toFixed(4), "em)"),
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
      }), (0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "".concat(.85, "em")
        },
        children: k(p.normal, {
          sizeEm: bC
        })
      })]
    });
  }
  var se, le, ue;
  if (C.dynCreator) {
    var ce;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !Tn && !Rn.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const a = Ov.includes(Number(null === l || void 0 === l ? void 0 : l.dynLayout)) ? Number(l.dynLayout) : Hv(0),
      s = Gv(a, i).slots,
      u = zb(C.dynCreatorGradFrom, C.dynCreatorGradTo, C.dynCreatorColor || _v),
      c = u.from,
      d = u.to,
      p = C.dynCreatorSubColor || Iv,
      h = Ub(c, d),
      f = Rb(c, d),
      D = Hb(c, d),
      F = Vb(c, d),
      x = Gb(p, h),
      b = qb(p, h),
      v = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      E = v[0] || fb,
      A = v[1] || Db,
      k = v[2] || Lv,
      B = Qn.width || 360,
      S = Qn.height || 640,
      j = e => "head" === e ? 0 : "script" === e || "scriptMain" === e ? 1 : 2,
      M = e => 0 === e ? zX(C, 0, "none") || "none" : String(Array.isArray(C.lineCases) && C.lineCases[e] || "none").toLowerCase(),
      T = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const n = String(e),
          o = M(t);
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      _ = e => Zb(M(e)),
      I = _(0),
      z = Number.isFinite(Number(zn)) ? Number(zn) : Number(null === Sn || void 0 === Sn || null === (ce = Sn.current) || void 0 === ce ? void 0 : ce.currentTime) || 0,
      L = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      P = function (e, i) {
        var a;
        let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        if (!e) return null;
        const l = L(e),
          u = "".concat(t, ":").concat(l),
          c = Ur[u] || null,
          d = c && "number" === typeof c.sizeMul && c.sizeMul > 0 ? c.sizeMul : 1,
          m = j(i),
          v = c && c.textCase ? null : {
            textTransform: _(m) ? "capitalize" : "none"
          },
          M = w(T(null !== (a = null === e || void 0 === e ? void 0 : e.word) && void 0 !== a ? a : e, m), u, c, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, c && c.transition),
          I = r && (ei === u || oi.includes(u)),
          z = c && "number" === typeof c.scale ? c.scale : 1,
          P = c && "number" === typeof c.dx ? c.dx : 0,
          N = c && "number" === typeof c.dy ? c.dy : 0,
          W = Number(s.delay) || 0,
          R = "head" === i || "scriptMain" === i,
          O = "head" === i ? {
            fontFamily: cF("'".concat(c && c.fontFamily || E, "', sans-serif"), e.word),
            fontWeight: C.fontWeight || mb,
            letterSpacing: Fb
          } : "scriptMain" === i || "script" === i ? {
            fontFamily: cF("'".concat(c && c.fontFamily || A, "', cursive"), e.word),
            fontWeight: gb
          } : {
            fontFamily: cF("'".concat(c && c.fontFamily || k, "', sans-serif"), e.word),
            fontWeight: 400,
            letterSpacing: Nv
          },
          U = R ? g(g({
            backgroundImage: f,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent"
          }, Rn.current ? {
            filter: F
          } : {
            textShadow: D
          }), vb("scriptMain" === i ? Rv : zv)) : (() => {
            const e = c && c.color || ("script" === i ? p : Wv),
              t = "script" === i && c && c.color;
            return g({
              color: e,
              WebkitTextFillColor: e
            }, "script" === i ? Rn.current ? {
              filter: t ? qb(e, h) : b
            } : {
              textShadow: t ? Gb(e, h) : x
            } : null);
          })(),
          H = (0, Ky.jsx)("span", {
            className: "word-span",
            style: g(g(g(g({
              display: "inline-block",
              fontSize: "".concat((s.sizeEm || 1) * d, "em"),
              lineHeight: 1.08,
              animationDelay: "".concat(W, "s")
            }, O), U), v), y(W)),
            children: T(e.word, m)
          });
        return (0, Ky.jsxs)("span", {
          "data-solo-key": u,
          "data-bp-unit": "1",
          "data-bp-main": "head" === i || "scriptMain" === i ? "1" : void 0,
          onMouseDown: r ? e => Fd(e, u) : void 0,
          onTouchStart: r ? e => Fd(e, u) : void 0,
          style: g(g({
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
            outline: I ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }),
          children: [M || H, I && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, u),
            onTouchStart: e => yd(e, u),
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
          const i = o ? g(g({}, n), o(e, r)) : n;
          return 0 === r ? P(e, t, i) : [" ", P(e, t, i)];
        });
      },
      R = (e, t) => (0, Ky.jsx)("span", {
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
        o = qv(z, e, n),
        r = o >= 0 ? e[o] : null;
      return R((0, Ky.jsx)("span", {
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
      return R((0, Ky.jsxs)(Ky.Fragment, {
        children: [n.length > 0 && (0, Ky.jsx)("span", {
          className: "anim-slide-down-fade",
          style: {
            display: "block",
            whiteSpace: "nowrap",
            lineHeight: 0
          },
          children: W(n, "thin", {
            sizeEm: Pv
          }, t => ({
            delay: e(t)
          }))
        }), o.length > 0 && (0, Ky.jsx)("span", {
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
        }), r.length > 0 && (0, Ky.jsx)("span", {
          className: "anim-slide-up",
          style: {
            display: "block",
            whiteSpace: "nowrap",
            lineHeight: 0,
            marginTop: "".concat(-.16, "em"),
            wordSpacing: "".concat(1.8, "em")
          },
          children: W(r, "thin", {
            sizeEm: Pv
          }, t => ({
            delay: e(t)
          }))
        })]
      }), "".concat(t, "_l2"));
    }
    const O = s.line1 || [],
      U = s.line2 || [],
      H = xb(O.map(e => T(e.word)), I),
      V = O.map(e => T(e.word)).map(e => I ? e.replace(/\b\w/g, e => e.toUpperCase()) : e).join(" ");
    return R((0, Ky.jsxs)(Ky.Fragment, {
      children: [O.length > 0 && (0, Ky.jsx)("span", {
        className: "anim-slide-up",
        style: {
          display: "block",
          whiteSpace: "nowrap",
          lineHeight: 1,
          marginBottom: "".concat(Cb(V), "em"),
          position: "relative",
          zIndex: 2
        },
        children: W(O, "head", {
          sizeEm: H
        }, e => ({
          delay: N(e)
        }))
      }), U.length > 0 && (0, Ky.jsx)("span", {
        className: "anim-slide-up",
        style: {
          display: "block",
          whiteSpace: "nowrap",
          lineHeight: 1,
          marginTop: "".concat(yb, "em"),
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
  if (C.dynPoster) {
    var de;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !Tn && !Rn.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const a = aE.includes(Number(null === l || void 0 === l ? void 0 : l.dynLayout)) ? Number(l.dynLayout) : uE(0),
      s = fE(a, i, hE(t, Ur, i.length)).slots,
      u = C.posterHeroColor || $v,
      c = C.posterSubColor || Jv,
      d = C.posterBoxColor || eE,
      p = C.posterBoxTextColor || oE(d),
      h = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      f = h[0] || Zv,
      D = h[1] || Yv,
      F = Qn.width || 360,
      x = Qn.height || 640,
      b = "drop-shadow(0 0.06em 0.16em rgba(0,0,0,0.65))",
      v = e => {
        const t = String(e),
          n = (C.textCase || "none").toLowerCase();
        return "uppercase" === n ? t.toUpperCase() : "lowercase" === n ? t.toLowerCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
      },
      E = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      A = e => Math.max(0, Number(null === e || void 0 === e ? void 0 : e.start) - n) || 0,
      k = Number.isFinite(Number(zn)) ? Number(zn) : Number(null === Sn || void 0 === Sn || null === (de = Sn.current) || void 0 === de ? void 0 : de.currentTime) || 0,
      B = function (e, i) {
        var a, s;
        let l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        if (!e) return null;
        const d = E(e),
          h = "".concat(t, ":").concat(d),
          m = Ur[h] || null,
          C = m && "number" === typeof m.sizeMul && m.sizeMul > 0 ? m.sizeMul : 1,
          A = "hero" === i ? String(null !== (a = e.word) && void 0 !== a ? a : "").toUpperCase() : v(null !== (s = e.word) && void 0 !== s ? s : ""),
          k = w(A, h, m, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, m && m.transition),
          B = r && (ei === h || oi.includes(h)),
          S = m && "number" === typeof m.scale ? m.scale : 1,
          j = m && "number" === typeof m.dx ? m.dx : 0,
          M = m && "number" === typeof m.dy ? m.dy : 0,
          T = Number(l.delay) || 0,
          _ = Number.isFinite(Number(l.seek)) ? Number(l.seek) : T,
          I = m && m.color || ("hero" === i ? u : "boxed" === i ? p : c),
          z = m && m.fontFamily || ("hero" === i ? f : "boxed" === i ? Qv : D),
          L = l.anim || ("hero" === i ? "poster-hero-up" : "boxed" === i ? "poster-pop" : iE);
        return (0, Ky.jsxs)("span", {
          "data-solo-key": h,
          "data-bp-unit": "1",
          "data-bp-main": "hero" === i ? "1" : void 0,
          onMouseDown: r ? e => Fd(e, h) : void 0,
          onTouchStart: r ? e => Fd(e, h) : void 0,
          style: g(g({
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline"
          }, m && m.textCase ? {
            textTransform: "none" === m.textCase ? "none" : m.textCase
          } : null), {}, {
            transform: "translate(".concat(j / 100 * F, "px, ").concat(M / 100 * x, "px) scale(").concat(S, ") rotate(").concat(m && "number" === typeof m.rotation ? m.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: B ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }),
          children: [k, !k && (0, Ky.jsx)("span", {
            className: "word-span ".concat(L),
            style: g(g({
              display: "inline-block",
              fontFamily: cF("'".concat(z, "', sans-serif"), e.word),
              fontWeight: "hero" === i ? 400 : "boxed" === i ? 600 : 700,
              fontSize: "".concat(C, "em"),
              letterSpacing: "hero" === i ? "0.005em" : "-0.02em",
              lineHeight: "hero" === i ? .9 : 1.1,
              color: I,
              WebkitTextFillColor: I,
              whiteSpace: "nowrap"
            }, "boxed" === i ? null : {
              filter: b
            }), {}, {
              animationDelay: "".concat(Rn.current ? _ : T, "s")
            }, y(_)),
            children: A
          }), B && ei === h && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, h),
            onTouchStart: e => yd(e, h),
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
        const n = rE(e);
        return (0, Ky.jsx)("span", {
          style: {
            display: "block",
            textAlign: "center",
            whiteSpace: "nowrap",
            fontSize: "".concat(n, "em"),
            lineHeight: .9,
            padding: "".concat(.149, "em 0")
          },
          children: (0, Ky.jsx)("span", {
            style: {
              display: "inline-block",
              transform: "scaleY(".concat(Kv, ")"),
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
          o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iE;
        return e.length ? (0, Ky.jsx)("span", {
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
        return (0, Ky.jsx)("span", {
          style: {
            display: "block",
            textAlign: "center"
          },
          children: (0, Ky.jsxs)("span", {
            style: {
              display: "inline-block",
              position: "relative",
              fontSize: "".concat(t, "em"),
              padding: "".concat(.12, "em ").concat(.32, "em"),
              lineHeight: 1.1,
              whiteSpace: "nowrap"
            },
            children: [(0, Ky.jsx)("span", {
              "aria-hidden": "true",
              className: "poster-box-fill",
              style: g({
                position: "absolute",
                inset: 0,
                background: d,
                animationDelay: "".concat(n, "s")
              }, y(n))
            }), (0, Ky.jsx)("span", {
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
    return (0, Ky.jsxs)("span", {
      className: "poster-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "stretch",
        textAlign: "center",
        lineHeight: 1
      },
      children: [2 === a && M(s.box || [], 1.3), (1 === a || 3 === a) && j(s.top || [], 0, .1, iE), (1 === a || 4 === a) && S(s.hero || []), 3 === a && (() => {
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
        return n ? (0, Ky.jsx)("span", {
          style: {
            display: "block"
          },
          children: S([n], g({
            delay: 0,
            seek: A(n)
          }, t > 0 ? {
            anim: "poster-still"
          } : null))
        }, "pdrot_".concat(t)) : null;
      })(), 1 === a && j(s.bottom || [], .1, 0, "poster-from-left"), 4 === a && (0, Ky.jsx)("span", {
        style: {
          display: "block",
          marginTop: "0.15em"
        },
        children: M(s.box || [], 1.45)
      })]
    }, "".concat(t, "_pd").concat(a));
  }
  if (C.dynSimple) {
    var pe;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !Tn && !Rn.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const a = OF.includes(Number(null === l || void 0 === l ? void 0 : l.dynLayout)) ? Number(l.dynLayout) : HF(0),
      s = GF(a, i, qF(t, Ur, i.length)).slots,
      u = C.simpleBoxColor || _F,
      c = C.simpleBoxTextColor || zF(u),
      d = C.simpleTextColor || TF,
      p = LF(u),
      h = C.simpleBoldWeight || 800,
      f = (Array.isArray(C.lineFonts) ? C.lineFonts : [])[0] || C.fontFamily || SF,
      D = Qn.width || 360,
      F = Qn.height || 640,
      x = e => {
        const t = String(e),
          n = (C.textCase || "none").toLowerCase();
        return "uppercase" === n ? t.toUpperCase() : "lowercase" === n ? t.toLowerCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
      },
      b = Number.isFinite(Number(zn)) ? Number(zn) : Number(null === Sn || void 0 === Sn || null === (pe = Sn.current) || void 0 === pe ? void 0 : pe.currentTime) || 0,
      v = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      E = e => Math.max(0, Number(null === e || void 0 === e ? void 0 : e.start) - n) || 0,
      A = function (e, i) {
        var a;
        let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        if (!e) return null;
        const l = v(e),
          u = "".concat(t, ":").concat(l),
          m = Ur[u] || null,
          b = m && "number" === typeof m.sizeMul && m.sizeMul > 0 ? m.sizeMul : 1,
          C = w(x(null !== (a = null === e || void 0 === e ? void 0 : e.word) && void 0 !== a ? a : e), u, m, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, m && m.transition),
          E = r && (ei === u || oi.includes(u)),
          A = m && "number" === typeof m.scale ? m.scale : 1,
          k = m && "number" === typeof m.dx ? m.dx : 0,
          B = m && "number" === typeof m.dy ? m.dy : 0,
          S = Number(s.delay) || 0,
          j = Number.isFinite(Number(s.seek)) ? Number(s.seek) : S,
          M = "thin" === i,
          T = m && m.color || ("boxed" === i ? c : "highlight" === i ? p : d);
        return (0, Ky.jsxs)("span", {
          "data-solo-key": u,
          "data-bp-unit": "1",
          "data-bp-main": "boxed" === i || "highlight" === i ? "1" : void 0,
          onMouseDown: r ? e => Fd(e, u) : void 0,
          onTouchStart: r ? e => Fd(e, u) : void 0,
          style: g(g({
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline"
          }, m && m.textCase ? {
            textTransform: "none" === m.textCase ? "none" : m.textCase
          } : null), {}, {
            transform: "translate(".concat(k / 100 * D, "px, ").concat(B / 100 * F, "px) scale(").concat(A, ") rotate(").concat(m && "number" === typeof m.rotation ? m.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: E ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }),
          children: [C, !C && (0, Ky.jsx)("span", {
            className: "word-span".concat(s.anim ? " ".concat(s.anim) : ""),
            style: g({
              display: "inline-block",
              fontFamily: cF("'".concat(m && m.fontFamily || f, "', sans-serif"), e.word),
              fontWeight: M ? 400 : h,
              fontSize: "".concat((s.sizeEm || 1) * b, "em"),
              letterSpacing: M ? jF : MF,
              lineHeight: 1,
              color: T,
              WebkitTextFillColor: T,
              whiteSpace: "nowrap",
              animationDelay: "".concat(Rn.current ? j : S, "s")
            }, y(j)),
            children: x(e.word)
          }), E && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, u),
            onTouchStart: e => yd(e, u),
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
          const i = o ? g(g({}, n), o(e, r)) : n;
          return 0 === r ? A(e, t, i) : [" ", A(e, t, i)];
        });
      },
      B = function (e, t, n) {
        let o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : n;
        return (0, Ky.jsxs)("span", {
          style: {
            display: "inline-block",
            position: "relative",
            fontSize: "".concat(t, "em"),
            padding: "".concat(WF, "em ").concat(NF, "em"),
            lineHeight: 1,
            whiteSpace: "nowrap"
          },
          children: [(0, Ky.jsx)("span", {
            className: "simple-box-fill",
            "aria-hidden": "true",
            "data-bp-unit": "1",
            "data-bp-main": "1",
            style: g({
              position: "absolute",
              inset: 0,
              background: u,
              borderRadius: "".concat(.04, "em"),
              animationDelay: "".concat(Rn.current ? o : n, "s")
            }, y(o))
          }), (0, Ky.jsx)("span", {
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
        return (0, Ky.jsx)("span", {
          className: "simple-caption",
          style: g({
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
        i = ZF(b, r, n),
        a = i >= 0 ? r[i] : null;
      return S((0, Ky.jsxs)(Ky.Fragment, {
        children: [e.length > 0 && (0, Ky.jsx)("span", {
          className: "anim-slide-down-fade",
          style: {
            gridRow: 1,
            gridColumn: 2,
            justifySelf: "center",
            whiteSpace: "nowrap",
            marginBottom: "".concat(RF, "em"),
            transform: "translateX(".concat(1.6, "em)")
          },
          children: k(e, "thin", {
            sizeEm: 1
          }, e => ({
            delay: E(e)
          }))
        }), o.length > 0 && (0, Ky.jsx)("span", {
          className: "anim-slide-left",
          style: {
            gridRow: 2,
            gridColumn: "1 / 3",
            justifySelf: "end",
            whiteSpace: "nowrap",
            marginBottom: "".concat(RF, "em")
          },
          children: k(o, "big", {
            sizeEm: 2
          }, e => ({
            delay: E(e)
          }))
        }), r.length > 0 && (0, Ky.jsxs)("span", {
          style: {
            gridRow: 2,
            gridColumn: 3,
            justifySelf: "start",
            alignSelf: "end",
            display: "inline-grid",
            whiteSpace: "nowrap",
            paddingLeft: "".concat(.1, "em")
          },
          children: [r.map((e, t) => (0, Ky.jsx)("span", {
            "aria-hidden": "true",
            style: {
              gridArea: "1 / 1",
              visibility: "hidden",
              pointerEvents: "none",
              display: "inline-block",
              fontSize: "".concat(1.5, "em"),
              padding: "".concat(WF, "em ").concat(NF, "em"),
              lineHeight: 1,
              whiteSpace: "nowrap",
              fontFamily: cF("'".concat(f, "', sans-serif"), e.word),
              fontWeight: h,
              letterSpacing: MF
            },
            children: x(e.word)
          }, "sdsz_".concat(t))), a && (0, Ky.jsx)("span", {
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
        r = ZF(b, o, n),
        i = Number(null === (he = o[0]) || void 0 === he ? void 0 : he.start),
        a = (!Number.isFinite(i) || b + .001 >= i) && r >= 0 ? o[r] : null;
      return S((0, Ky.jsxs)(Ky.Fragment, {
        children: [e.length > 0 && (0, Ky.jsx)("span", {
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
        }), a && (0, Ky.jsx)("span", {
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
    return S((0, Ky.jsxs)(Ky.Fragment, {
      children: [j.length > 0 && (0, Ky.jsx)("span", {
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
      }), M.length > 0 && (0, Ky.jsx)("span", {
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
  if (C.dynClassic) {
    var fe;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !Tn && !Rn.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const a = sC.includes(Number(null === l || void 0 === l ? void 0 : l.dynLayout)) ? Number(l.dynLayout) : uC(0),
      s = j$(t, Ur, i.length),
      u = fC(a, i),
      c = C$(s, u) ? s : null,
      d = hC(a, i, c, e => e.word),
      p = d.slots,
      h = C.color || Xb,
      f = (Array.isArray(C.lineFonts) ? C.lineFonts : [])[0] || $b,
      D = Qn.width || 360,
      F = Qn.height || 640,
      x = e => {
        const t = String(e),
          n = (C.textCase || "none").toLowerCase();
        return "uppercase" === n ? t.toUpperCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t;
      },
      y = Number.isFinite(Number(zn)) ? Number(zn) : Number(null === Sn || void 0 === Sn || null === (fe = Sn.current) || void 0 === fe ? void 0 : fe.currentTime) || 0,
      b = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      v = function (e) {
        var i;
        let a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!e) return null;
        const s = b(e),
          l = "".concat(t, ":").concat(s),
          u = Ur[l] || null,
          c = u && "number" === typeof u.sizeMul && u.sizeMul > 0 ? u.sizeMul : 1,
          d = w(x(null !== (i = null === e || void 0 === e ? void 0 : e.word) && void 0 !== i ? i : e), l, u, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, u && u.transition),
          p = r && (ei === l || oi.includes(l)),
          m = u && "number" === typeof u.scale ? u.scale : 1,
          C = u && "number" === typeof u.dx ? u.dx : 0,
          v = u && "number" === typeof u.dy ? u.dy : 0,
          E = u && u.color || h,
          A = u && u.fontFamily || f,
          k = a.sizeEm || nC,
          B = DC(y, e, n);
        return (0, Ky.jsxs)("span", {
          "data-solo-key": l,
          "data-bp-unit": "1",
          "data-bp-main": k >= tC ? "1" : void 0,
          onMouseDown: r ? e => Fd(e, l) : void 0,
          onTouchStart: r ? e => Fd(e, l) : void 0,
          style: g(g(g({}, u && u.textCase ? {
            textTransform: "none" === u.textCase ? "none" : u.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            fontFamily: cF("'".concat(A, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
            fontWeight: Jb,
            fontSize: "".concat(k * c, "em"),
            letterSpacing: eC,
            lineHeight: rC,
            color: E,
            WebkitTextFillColor: E,
            whiteSpace: "nowrap",
            opacity: B ? 1 : 0,
            transform: "translate(".concat(C / 100 * D, "px, ").concat(v / 100 * F, "px) scale(").concat(m, ") rotate(").concat(u && "number" === typeof u.rotation ? u.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: p ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }, Rn.current ? {
            filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
          } : {
            textShadow: "0 3px 10px rgba(0,0,0,0.55)"
          }), a.style || null),
          children: [d || x(null === e || void 0 === e ? void 0 : e.word), p && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, l),
            onTouchStart: e => yd(e, l),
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
        return e && e.length ? (0, Ky.jsx)(y_, {
          videoRef: Sn,
          words: e.map(e => x(e.word)),
          timings: e,
          blockEnd: o,
          isCapturing: Rn.current,
          currentTime: zn,
          fontFamily: f,
          fontWeight: Jb,
          fontSizeEm: t.sizeEm || oC,
          letterSpacing: eC,
          color: h,
          align: t.align || "center",
          inline: !!t.inline,
          lineHeight: t.lineHeight || rC
        }) : null;
      },
      A = e => {
        if (!e || !e.length) return null;
        let t = 0;
        for (let o = 0; o < e.length && DC(y, e[o], n); o += 1) t = o;
        return e[t];
      },
      k = {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: rC
      },
      B = e => g({
        width: 0,
        minWidth: "100%",
        boxSizing: "border-box",
        whiteSpace: "nowrap"
      }, e);
    return 2 === a ? (0, Ky.jsx)("span", {
      className: "dyn-classic-caption",
      style: k,
      children: v(A(p.carousel), {
        sizeEm: nC
      })
    }) : 3 === a ? (0, Ky.jsxs)("span", {
      className: "dyn-classic-caption",
      style: k,
      children: [(0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          transform: "translateY(".concat(iC(nC).toFixed(3), "em)")
        },
        children: p.pair.map((e, t) => v(e, {
          sizeEm: nC,
          style: t > 0 ? {
            marginLeft: "".concat(1.6, "em")
          } : null
        }))
      }), (0, Ky.jsx)("span", {
        style: {
          display: "block",
          marginTop: "".concat((.62 + .3).toFixed(3), "em")
        },
        children: p.stack.map((e, t) => (0, Ky.jsx)("span", {
          style: g({
            display: "block",
            whiteSpace: "nowrap"
          }, t > 0 ? {
            marginTop: "".concat(aC, "em")
          } : null),
          children: v(e, {
            sizeEm: nC
          })
        }, "cl3_".concat(t)))
      })]
    }) : 4 === a ? (0, Ky.jsxs)("span", {
      className: "dyn-classic-caption",
      style: g(g({}, k), {}, {
        display: "inline-grid",
        gridTemplateColumns: "max-content",
        justifyItems: "stretch"
      }),
      children: [(0, Ky.jsx)("span", {
        style: {
          display: "block",
          textAlign: "center",
          whiteSpace: "nowrap"
        },
        children: p.l1.map(e => v(e, {
          sizeEm: nC
        }))
      }), (0, Ky.jsx)("span", {
        style: {
          display: "block",
          textAlign: "center",
          whiteSpace: "nowrap",
          marginTop: "".concat(aC, "em")
        },
        children: p.l2.map(e => v(e, {
          sizeEm: tC
        }))
      }), (0, Ky.jsxs)("span", {
        style: B({
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginTop: "".concat(-.52, "em")
        }),
        children: [(0, Ky.jsx)("span", {
          style: {
            whiteSpace: "nowrap"
          },
          children: p.l3Left.map(e => v(e, {
            sizeEm: oC
          }))
        }), (0, Ky.jsx)("span", {
          style: {
            whiteSpace: "nowrap"
          },
          children: p.l3Right.length > 1 ? E(p.l3Right, {
            align: "right",
            inline: !0,
            sizeEm: oC
          }) : p.l3Right.map(e => v(e, {
            sizeEm: oC
          }))
        })]
      })]
    }) : (0, Ky.jsxs)("span", {
      className: "dyn-classic-caption",
      style: k,
      children: [(0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          transform: "translateY(".concat(iC(1.8).toFixed(3), "em)")
        },
        children: d.main.map((e, t) => v(e, {
          sizeEm: 1.8,
          style: t > 0 ? {
            marginLeft: "0.25em"
          } : void 0
        }))
      }), (0, Ky.jsxs)("span", {
        style: {
          display: "inline-grid",
          gridTemplateColumns: "max-content",
          justifyItems: "stretch",
          marginTop: "".concat(.62, "em")
        },
        children: [(0, Ky.jsx)("span", {
          style: {
            display: "block",
            textAlign: "center",
            whiteSpace: "nowrap"
          },
          children: p.line1.map(e => v(e, {
            sizeEm: oC
          }))
        }), (0, Ky.jsx)("span", {
          style: {
            display: "block",
            textAlign: "center",
            whiteSpace: "nowrap",
            marginTop: "".concat(aC, "em")
          },
          children: p.line2.map(e => v(e, {
            sizeEm: nC
          }))
        }), (0, Ky.jsxs)("span", {
          style: B({
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginTop: "".concat(-.52, "em")
          }),
          children: [(0, Ky.jsx)("span", {
            style: {
              whiteSpace: "nowrap"
            },
            children: p.line3Left.map(e => v(e, {
              sizeEm: oC
            }))
          }), (0, Ky.jsx)("span", {
            style: {
              whiteSpace: "nowrap"
            },
            children: p.line3Right.length > 1 ? E(p.line3Right, {
              align: "right",
              inline: !0,
              sizeEm: oC
            }) : p.line3Right.map(e => v(e, {
              sizeEm: oC
            }))
          })]
        })]
      })]
    });
  }
  if (C.dynEstate) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.end) || 0,
      r = !m && !Tn && !Rn.current,
      i = Array.isArray(null === l || void 0 === l ? void 0 : l.words) && l.words.length ? l.words : String(e).split(/\s+/).filter(Boolean).map(e => ({
        word: e,
        start: n,
        end: o
      }));
    if (!i.length) return null;
    const s = wx.includes(Number(null === l || void 0 === l ? void 0 : l.dynLayout)) ? Number(l.dynLayout) : Sx(0),
      u = j$(t, Ur, i.length),
      c = Vx(s, i),
      d = C$(u, c) ? u : null,
      p = 1 === s ? Hx(t, Ur, i.length) : null,
      h = Ux(s, i, d, e => e.word, p),
      f = C.estateSubColor || Ex,
      D = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      F = D[0] || _x,
      x = D[2] || C.fontFamily || "Montserrat",
      b = Qn.width || 360,
      v = Qn.height || 640,
      E = e => {
        const t = String(e),
          n = (C.textCase || "none").toLowerCase();
        return "uppercase" === n ? t.toUpperCase() : "capitalize" === n ? t.replace(/\b\w/g, e => e.toUpperCase()) : t.toLowerCase();
      },
      A = e => i.findIndex(t => t === e || Number(t.start) === Number(null === e || void 0 === e ? void 0 : e.start) && t.word === (null === e || void 0 === e ? void 0 : e.word)),
      k = function (e) {
        var i, s;
        let l = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const u = A(e),
          c = "".concat(t, ":").concat(u),
          d = Ur[c] || null,
          p = d && "number" === typeof d.sizeMul && d.sizeMul > 0 ? d.sizeMul : 1,
          h = w(E(null !== (i = null === e || void 0 === e ? void 0 : e.word) && void 0 !== i ? i : e), c, d, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.start)) ? Number(e.start) : n, Number.isFinite(Number(null === e || void 0 === e ? void 0 : e.end)) ? Number(e.end) : o, d && d.transition),
          D = r && (ei === c || oi.includes(c)),
          m = l.style || {},
          x = m.transform,
          C = a(m, uX),
          k = !!l.bold,
          B = Math.max(0, Number(null !== (s = null === e || void 0 === e ? void 0 : e.start) && void 0 !== s ? s : n) - n),
          S = d && "number" === typeof d.scale ? d.scale : 1,
          j = d && "number" === typeof d.dx ? d.dx : 0,
          M = d && "number" === typeof d.dy ? d.dy : 0,
          T = d && d.color || f,
          _ = d && d.fontFamily || F,
          I = Ur[c];
        let z = l.anim || (l.lastLine ? "anim-slide-up" : "anim-slide-left");
        if (I && void 0 !== I.transition) {
          const e = "none" !== I.transition && "default" !== I.transition && I.transition ? Kx(I.transition) : null;
          z = e && e.cssClass ? e.cssClass : "";
        }
        const L = (0, Ky.jsx)("span", {
          className: z ? "word-span" : void 0,
          style: g(g(g({
            display: "inline-block",
            fontFamily: cF("'".concat(_, "', sans-serif"), (null === e || void 0 === e ? void 0 : e.word) || ""),
            fontWeight: k ? 700 : 400,
            fontSize: "".concat((k ? 1 : jx) * p, "em"),
            letterSpacing: k ? Tx : Mx
          }, l.lineHeight ? {
            lineHeight: l.lineHeight
          } : null), {}, {
            color: T,
            WebkitTextFillColor: T,
            whiteSpace: "nowrap",
            animationDelay: "".concat(B, "s")
          }, Rn.current ? {
            filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
          } : {
            textShadow: "0 3px 10px rgba(0,0,0,0.55)"
          }), y(B)),
          children: E(null === e || void 0 === e ? void 0 : e.word)
        });
        return (0, Ky.jsxs)("span", {
          "data-solo-key": c,
          "data-bp-unit": "1",
          "data-bp-main": k ? "1" : void 0,
          onMouseDown: r ? e => Fd(e, c) : void 0,
          onTouchStart: r ? e => Fd(e, c) : void 0,
          style: g(g({}, d && d.textCase ? {
            textTransform: "none" === d.textCase ? "none" : d.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            transform: "".concat(x ? "".concat(x, " ") : "", "translate(").concat(j / 100 * b, "px, ").concat(M / 100 * v, "px) scale(").concat(S, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: D ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }, C),
          children: [h || (z ? (0, Ky.jsx)("span", {
            className: z,
            style: {
              display: "inline-flex"
            },
            children: L
          }) : L), D && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, c),
            onTouchStart: e => yd(e, c),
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
          d = Ur[c] || null,
          p = r && (ei === c || oi.includes(c)),
          h = d && "number" === typeof d.scale ? d.scale : 1,
          D = d && "number" === typeof d.dx ? d.dx : 0,
          m = d && "number" === typeof d.dy ? d.dy : 0,
          F = d && d.color || C.estateLightColor || Cx,
          y = e.slice(1),
          E = w(String((null === l || void 0 === l ? void 0 : l.word) || ""), c, d, Number.isFinite(Number(null === l || void 0 === l ? void 0 : l.start)) ? Number(l.start) : n, Number.isFinite(Number(null === l || void 0 === l ? void 0 : l.end)) ? Number(l.end) : o, d && d.transition),
          k = (() => {
            if (!d || void 0 === d.transition) return null;
            if (!d.transition || "none" === d.transition || "default" === d.transition) return null;
            const e = Kx(d.transition);
            return e && e.cssClass || null;
          })(),
          B = s.style || {},
          S = B.transform,
          j = a(B, cX),
          M = (0, Ky.jsx)(EB, {
            videoRef: Sn,
            mainWord: s.carousel ? String((null === l || void 0 === l ? void 0 : l.word) || "") : e.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" "),
            subWords: s.carousel ? y.map(e => String(e.word || "")) : [],
            subTimings: s.carousel ? y : [],
            blockStart: n,
            blockEnd: o,
            mainStart: s.stableKey ? n : Number(null !== (i = null === l || void 0 === l ? void 0 : l.start) && void 0 !== i ? i : n),
            blockId: s.stableKey || "".concat(t, ":dynmain"),
            lightHex: F,
            darkHex: C.estateDarkColor || vx,
            subColor: f,
            fontFamily: x,
            mainScale: s.mainScale || 1.55,
            overlay: !!s.carousel,
            textCase: (C.textCase || "none").toLowerCase(),
            isCapturing: Rn.current,
            currentTime: zn
          });
        return (0, Ky.jsxs)("span", {
          "data-solo-key": c,
          "data-bp-unit": "1",
          "data-bp-main": "1",
          onMouseDown: r ? e => Fd(e, c) : void 0,
          onTouchStart: r ? e => Fd(e, c) : void 0,
          style: g({
            display: "block",
            position: "relative",
            marginTop: "".concat(-.34, "em"),
            transform: "".concat(S ? "".concat(S, " ") : "", "translate(").concat(D / 100 * b, "px, ").concat(m / 100 * v, "px) scale(").concat(h, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
            transformOrigin: s.origin || "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: p ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }, j),
          children: [E || (k ? (0, Ky.jsx)("span", {
            className: k,
            style: {
              display: "block"
            },
            children: M
          }) : M), p && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, c),
            onTouchStart: e => yd(e, c),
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
        return e && e.length ? (0, Ky.jsx)(y_, {
          videoRef: Sn,
          words: e.map(e => E(e.word)),
          timings: e,
          blockEnd: o,
          isCapturing: Rn.current,
          currentTime: zn,
          fontFamily: F,
          fontWeight: t.bold ? 700 : 400,
          fontSizeEm: t.sizeEm || (t.bold ? 1 : jx),
          letterSpacing: t.bold ? Tx : Mx,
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
    if (3 === s) return (0, Ky.jsx)("span", {
      className: "dyn-estate-caption",
      style: j,
      children: S(M.carousel, {
        align: "center",
        sizeEm: .92,
        outDir: "right",
        clip: !1
      })
    });
    if (1 === s) return (0, Ky.jsxs)("span", {
      className: "dyn-estate-caption",
      style: j,
      children: [(0, Ky.jsxs)("span", {
        style: {
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          fontSize: "".concat(1.14, "em"),
          transform: "translateY(".concat(-1.55, "em)")
        },
        children: [(0, Ky.jsxs)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: [M.line1Thin.map(e => k(e, {
            style: {
              marginRight: "".concat(Ix, "em")
            }
          })), [...M.line1Bold, ...M.line1Extra].map((e, t) => k(e, {
            bold: !0,
            anim: "anim-slide-right",
            style: {
              marginLeft: "".concat(0 === t ? .55 : Ix, "em"),
              transform: "translateY(".concat(.16, "em)")
            }
          }))]
        }), B(h.main)]
      }), M.bottomHero.length > 0 && ((e, i, a, s, l) => {
        const u = A(M.bottomHero[0]),
          c = "".concat(t, ":").concat(u),
          d = Ur[c] || null,
          p = r && ei === c,
          h = d && "number" === typeof d.scale ? d.scale : 1,
          D = d && "number" === typeof d.dx ? d.dx : 0,
          m = d && "number" === typeof d.dy ? d.dy : 0,
          g = w(String((null === (e = M.bottomHero[0]) || void 0 === e ? void 0 : e.word) || ""), c, d, Number.isFinite(Number(null === (i = M.bottomHero[0]) || void 0 === i ? void 0 : i.start)) ? Number(M.bottomHero[0].start) : n, Number.isFinite(Number(null === (a = M.bottomHero[0]) || void 0 === a ? void 0 : a.end)) ? Number(M.bottomHero[0].end) : o, d && d.transition),
          F = (() => {
            if (!d || void 0 === d.transition) return null;
            if (!d.transition || "none" === d.transition || "default" === d.transition) return null;
            const e = Kx(d.transition);
            return e && e.cssClass || null;
          })(),
          y = (0, Ky.jsx)(EB, {
            videoRef: Sn,
            mainWord: M.bottomHero.map(e => String((null === e || void 0 === e ? void 0 : e.word) || "")).join(" "),
            subWords: M.bottomSlide.map(e => String(e.word || "")),
            subTimings: M.bottomSlide,
            blockStart: n,
            blockEnd: o,
            mainStart: Number(null !== (s = null === (l = M.bottomHero[0]) || void 0 === l ? void 0 : l.start) && void 0 !== s ? s : n),
            blockId: "".concat(t, ":dynbottom"),
            bpMain: !1,
            lightHex: C.estateLightColor || Cx,
            darkHex: C.estateDarkColor || vx,
            subColor: f,
            fontFamily: x,
            overlay: !0,
            textCase: (C.textCase || "none").toLowerCase(),
            isCapturing: Rn.current,
            currentTime: zn
          });
        return (0, Ky.jsxs)("span", {
          "data-solo-key": c,
          "data-bp-unit": "1",
          onMouseDown: r ? e => Fd(e, c) : void 0,
          onTouchStart: r ? e => Fd(e, c) : void 0,
          style: {
            display: "block",
            position: "relative",
            marginTop: "".concat(1.25, "em"),
            transform: "translate(".concat(D / 100 * b, "px, ").concat(m / 100 * v, "px) scale(").concat(h, ") rotate(").concat(d && "number" === typeof d.rotation ? d.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: p ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          },
          children: [g || (F ? (0, Ky.jsx)("span", {
            className: F,
            style: {
              display: "block"
            },
            children: y
          }) : y), p && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, c),
            onTouchStart: e => yd(e, c),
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
        n = e.length > 1 ? Nx(Rn.current ? zn : (null === Sn || void 0 === Sn || null === (De = Sn.current) || void 0 === De ? void 0 : De.currentTime) || 0, e, o) : null,
        r = e[n ? n.idx : 0] || e[0];
      return (0, Ky.jsxs)("span", {
        className: "dyn-estate-caption",
        style: g(g({}, j), {}, {
          alignItems: "flex-start",
          textAlign: "left"
        }),
        children: [M.bold.length > 0 && (0, Ky.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: M.bold.map(e => k(e, {
            bold: !0
          }))
        }), (0, Ky.jsxs)("span", {
          "data-estate-line": "1",
          style: {
            display: "block",
            whiteSpace: "nowrap",
            marginTop: "".concat(-.14, "em")
          },
          children: [(0, Ky.jsx)("span", {
            "data-estate-lineprobe": "1",
            "data-export-exclude": "1",
            style: {
              display: "inline-block",
              width: 0,
              height: 0
            }
          }), M.thin.map(e => k(e, {
            lineHeight: Px
          })), r && (0, Ky.jsx)("span", {
            style: {
              display: "inline-block",
              width: "".concat(Lx(e.map(e => E(e.word)), zx, e.some(e => Gy(String(e.word || "")))).toFixed(3), "em"),
              textAlign: "left",
              verticalAlign: "".concat((le = zx, -.3712121212121212 * (Number(le) > 0 ? Number(le) : 1)).toFixed(4), "em"),
              marginLeft: "".concat(.2, "em")
            },
            children: (0, Ky.jsx)(b_, {
              videoRef: Sn,
              timings: e,
              blockEnd: o,
              isCapturing: Rn.current,
              currentTime: zn,
              children: B([r], {
                stableKey: "".concat(t, ":dynmain2"),
                mainScale: zx,
                style: {
                  marginTop: 0
                }
              })
            })
          })]
        })]
      });
    }
    const T = e => g({
      width: 0,
      minWidth: "100%",
      boxSizing: "border-box",
      paddingLeft: "".concat(.25, "em"),
      paddingRight: "".concat(.25, "em"),
      whiteSpace: "nowrap"
    }, e);
    return (0, Ky.jsxs)("span", {
      className: "dyn-estate-caption",
      style: g(g({}, j), {}, {
        display: "inline-grid",
        gridTemplateColumns: "max-content",
        justifyItems: "stretch"
      }),
      children: [(0, Ky.jsxs)("span", {
        style: T({
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "".concat(Ix, "em")
        }),
        children: [(0, Ky.jsx)("span", {
          style: {
            display: "block"
          },
          children: M.l1Left.map(e => k(e, {
            lineHeight: Px
          }))
        }), (0, Ky.jsx)("span", {
          style: {
            display: "block",
            minWidth: 0
          },
          children: M.l1Right.length > 1 ? S(M.l1Right, {
            align: "right",
            inline: !0,
            lineHeight: Px
          }) : M.l1Right.map(e => k(e, {
            lineHeight: Px
          }))
        })]
      }), B(h.main), M.l3.length > 0 && (0, Ky.jsx)("span", {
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
  if (C.estateTri) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = !m && !Tn && !Rn.current,
      i = String(e).split("\n").map(e => e.split(/\s+/).filter(Boolean)).filter(e => e.length);
    if (!i.length) return null;
    const a = i.length - 1,
      u = a >= 1 ? i[0] : [],
      d = a >= 2 ? i[1] : [],
      p = i[a],
      h = C.estateSubColor || fF,
      f = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      D = f[0] || "Inter",
      F = f[1] || D,
      x = f[2] || C.fontFamily || "Montserrat",
      b = (e, t) => {
        const n = String(e),
          o = zX(C, t, "lowercase");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      E = ((s ? s.transitionAssignments : mi) || {})[t],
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
            const t = Kx(e.transition),
              n = t && t.cssClass;
            return {
              cls: n ? t.cssClass : "",
              anim: !!n,
              char: !!n && "char" === t.type,
              step: t && t.delayBase || .04
            };
          },
          r = Ur[e];
        if (r && void 0 !== r.transition) return o(r);
        const i = Ur[t];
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
      _ = Array.isArray(null === l || void 0 === l ? void 0 : l.words) ? l.words : null,
      I = (e, t) => {
        const n = o && o[e] && o[e][t];
        if (n && _) {
          const e = _.findIndex(e => Number(e.start) === Number(n.start));
          if (e >= 0) return e;
        }
        let r = t;
        for (let o = 0; o < e; o += 1) r += i[o].length;
        return r;
      },
      z = Qn.width || 360,
      L = Qn.height || 640,
      P = (e, i, a, s) => {
        var u, c, d;
        const p = I(a, i),
          f = "".concat(t, ":").concat(p),
          m = "".concat(t, ":line").concat(a),
          x = Ur[f] || null,
          E = o && o[a] && o[a][i] || null,
          A = r && ei === f,
          B = 0 === a || 0 === i,
          S = w(e, f, x, null !== (u = E && E.start) && void 0 !== u ? u : n, null !== (c = E && E.end) && void 0 !== c ? c : null !== (d = null === l || void 0 === l ? void 0 : l.end) && void 0 !== d ? d : n, x && x.transition),
          j = T(f, m, k(a)),
          M = j.cls,
          _ = j.anim,
          P = j.char,
          N = j.step,
          W = E ? Math.max(0, Number(E.start) - n) : 0,
          R = x && "number" === typeof x.scale ? x.scale : 1,
          O = x && "number" === typeof x.dx ? x.dx : 0,
          U = x && "number" === typeof x.dy ? x.dy : 0,
          H = x && x.fontFamily || (0 === a ? D : F),
          V = x && x.color || h,
          G = (0, Ky.jsx)("span", {
            className: _ && !P ? "word-span" : void 0,
            style: g(g({
              display: "inline-block",
              fontFamily: cF("'".concat(H, "', sans-serif"), e),
              fontWeight: B ? C.fontWeight || 700 : 400,
              fontSize: Z$(C, a, "".concat(B ? 1 : gF, "em")) || "".concat(B ? 1 : gF, "em"),
              letterSpacing: B ? "-0.035em" : "-0.06em",
              color: V,
              WebkitTextFillColor: V,
              animationDelay: "".concat(W, "s")
            }, Rn.current ? {
              filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.55))"
            } : {
              textShadow: "0 3px 10px rgba(0,0,0,0.55)"
            }), y(W)),
            children: P ? v(b(e, a), W, N, n + W, null) : b(e, a)
          });
        return (0, Ky.jsxs)("span", {
          "data-solo-key": f,
          "data-bp-unit": "1",
          onMouseDown: r ? e => xd(e, f) : void 0,
          onTouchStart: r ? e => Fd(e, f) : void 0,
          style: g(g({}, x && x.textCase ? {
            textTransform: "none" === x.textCase ? "none" : x.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            verticalAlign: "baseline",
            marginRight: i < s.length - 1 ? "".concat(bF, "em") : 0,
            transform: "translate(".concat(O / 100 * z, "px, ").concat(U / 100 * L, "px) scale(").concat(R, ") rotate(").concat(x && "number" === typeof x.rotation ? x.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: A ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }),
          children: [S, !S && (_ ? (0, Ky.jsx)("span", {
            className: M,
            style: {
              display: "inline-flex"
            },
            children: G
          }) : G), A && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, f),
            onTouchStart: e => yd(e, f),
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
      },
      N = "".concat(t, ":").concat(I(a, 0)),
      W = Ur[N] || null,
      R = o && o[a] || [],
      O = R.length ? Number(R[0].start) : NaN,
      U = r && ei === N,
      H = W && "number" === typeof W.scale ? W.scale : 1,
      V = W && "number" === typeof W.dx ? W.dx : 0,
      G = W && "number" === typeof W.dy ? W.dy : 0,
      q = W && W.color || C.estateLightColor || pF;
    return (0, Ky.jsxs)("span", {
      className: "estate-tri-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: .88
      },
      children: [u.length > 0 && (0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: u.map((e, t) => P(e, t, 0, u))
      }), d.length > 0 && (0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginTop: "".concat(xF, "em")
        },
        children: d.map((e, t) => P(e, t, 1, d))
      }), (0, Ky.jsxs)("span", {
        "data-solo-key": N,
        "data-bp-unit": "1",
        onMouseDown: r ? e => xd(e, N) : void 0,
        onTouchStart: r ? e => Fd(e, N) : void 0,
        style: {
          display: "block",
          position: "relative",
          marginTop: "".concat(yF, "em"),
          "--entrance-scale": CF(Number.isFinite(O) ? O : n, null === l || void 0 === l ? void 0 : l.end),
          transform: "translate(".concat(V / 100 * z, "px, ").concat(G / 100 * L, "px) scale(").concat(H, ") rotate(").concat(W && "number" === typeof W.rotation ? W.rotation : 0, "deg)"),
          transformOrigin: "left center",
          cursor: r ? "move" : "default",
          touchAction: "none",
          outline: U ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
          outlineOffset: "2px",
          borderRadius: "3px",
          pointerEvents: r ? "auto" : "none"
        },
        children: [(0, Ky.jsx)(EB, {
          videoRef: Sn,
          mainWord: p.join(" "),
          subWords: [],
          subTimings: [],
          blockStart: n,
          blockEnd: (null === l || void 0 === l ? void 0 : l.end) || 0,
          mainStart: Number.isFinite(O) ? O : n,
          blockId: "".concat(t, ":tri"),
          lightHex: q,
          darkHex: C.estateDarkColor || hF,
          subColor: h,
          fontFamily: x,
          mainScale: FF,
          overlay: !1,
          textCase: (C.textCase || "none").toLowerCase(),
          isCapturing: Rn.current,
          currentTime: zn
        }), U && (0, Ky.jsx)("span", {
          "data-export-exclude": "1",
          onMouseDown: e => yd(e, N),
          onTouchStart: e => yd(e, N),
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
  if (C.estate) {
    const t = String(e).split("\n"),
      n = t[0] || "",
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = o && o[1] || [],
      i = r.length ? r.map(e => String(e.word || "")) : String(t[1] || "").split(/\s+/).filter(Boolean),
      a = o && o[0] || [],
      s = a.length ? Number(a[0].start) : NaN;
    return (0, Ky.jsx)(EB, {
      videoRef: Sn,
      mainWord: n,
      subWords: i,
      subTimings: r,
      blockStart: (null === l || void 0 === l ? void 0 : l.start) || 0,
      blockEnd: (null === l || void 0 === l ? void 0 : l.end) || 0,
      mainStart: Number.isFinite(s) ? s : (null === l || void 0 === l ? void 0 : l.start) || 0,
      blockId: (null === l || void 0 === l ? void 0 : l.blockId) || "estate",
      lightHex: C.estateLightColor || YF,
      darkHex: C.estateDarkColor || QF,
      subColor: C.estateSubColor || KF,
      fontFamily: C.fontFamily || "Montserrat",
      subFontFamily: Array.isArray(C.lineFonts) && C.lineFonts[1] || "Inter",
      overlay: !!C.estateOverlay,
      textCase: (C.textCase || "none").toLowerCase(),
      isCapturing: Rn.current,
      currentTime: zn
    });
  }
  if (C.story) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = !m && !Tn && !Rn.current,
      i = String(e).split("\n"),
      a = C.storyColor || Hk,
      u = C.storyAccentColor || Vk,
      d = (e, t) => {
        const n = String(e),
          o = zX(C, t, "none");
        return "uppercase" === o ? n.toUpperCase() : "lowercase" === o ? n.toLowerCase() : "capitalize" === o ? n.replace(/\b\w/g, e => e.toUpperCase()) : n;
      },
      p = "0.24em",
      h = c && "default" !== c.id && c.cssClass ? c : null,
      f = h ? h.cssClass : "",
      D = !(!h || "char" !== h.type),
      F = h && h.delayBase || .04,
      x = ((s ? s.transitionAssignments : mi) || {})[t],
      b = !x || "default" === x,
      E = (e, t) => b ? t ? "anim-slide-up" : 0 === e ? "anim-slide-left" : "anim-slide-right" : null,
      A = (e, t, n) => {
        const o = e => {
            if ("none" === e.transition || "default" === e.transition || !e.transition) return {
              cls: "",
              anim: !1
            };
            const t = Kx(e.transition),
              n = t && t.cssClass;
            return {
              cls: n ? t.cssClass : "",
              anim: !!n,
              char: !!n && "char" === t.type,
              step: t && t.delayBase || .04
            };
          },
          r = Ur[e];
        if (r && void 0 !== r.transition) return o(r);
        const i = Ur[t];
        return i && void 0 !== i.transition ? o(i) : n ? {
          cls: n,
          anim: !0,
          role: !0
        } : {
          cls: f,
          anim: !!f,
          char: D,
          step: F
        };
      },
      k = String(i[0] || "").split(/\s+/).filter(Boolean),
      B = String(i[1] || "").split(/\s+/).filter(Boolean),
      S = L$(t, Ur, k.length + B.length) || aJ(C, k.length + B.length),
      j = t => ({
        fontFamily: cF("'".concat(C.fontFamily || "Playfair Display", "', serif"), e),
        fontWeight: C.fontWeight || 400,
        fontStyle: t ? "italic" : "normal",
        letterSpacing: "normal"
      }),
      M = (e, s, c, h) => {
        var f, D, m;
        let F = s;
        for (let t = 0; t < c; t += 1) F += String(i[t]).split(/\s+/).filter(Boolean).length;
        const x = S ? S.has(F) : 0 === c && s === h.length - 1,
          b = "".concat(t, ":").concat(F),
          k = "".concat(t, ":line").concat(c),
          B = Ur[b] || null,
          M = o && o[c] && o[c][s] || null,
          T = r && ei === b,
          _ = w(e, b, B, null !== (f = M && M.start) && void 0 !== f ? f : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (D = M && M.end) && void 0 !== D ? D : null !== (m = null === l || void 0 === l ? void 0 : l.end) && void 0 !== m ? m : (null === l || void 0 === l ? void 0 : l.start) || 0, B && B.transition),
          I = A(b, k, E(c, x)),
          z = I.cls,
          L = I.anim,
          P = I.char,
          N = I.step,
          W = M ? Math.max(0, Number(M.start) - n) : 0,
          R = B && "number" === typeof B.scale ? B.scale : 1,
          O = B && "number" === typeof B.dx ? B.dx : 0,
          U = B && "number" === typeof B.dy ? B.dy : 0,
          H = Qn.width || 360,
          V = Qn.height || 640,
          G = B && B.fontFamily || void 0,
          q = B && B.color || (x ? u : a),
          Z = (0, Ky.jsx)("span", {
            className: L && !P ? "word-span" : void 0,
            style: g(g(g(g(g({
              display: "inline-block"
            }, j(x)), G ? {
              fontFamily: cF("'".concat(G, "', sans-serif"), e)
            } : null), Z$(C, c) ? {
              fontSize: Z$(C, c)
            } : null), {}, {
              color: q,
              WebkitTextFillColor: q,
              animationDelay: "".concat(W, "s")
            }, Rn.current ? {
              filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.35))"
            } : {
              textShadow: "0 2px 6px rgba(0,0,0,0.35)"
            }), y(W)),
            children: P ? v(d(e, c), W, N, n + W, null) : d(e, c)
          });
        return (0, Ky.jsxs)("span", {
          "data-solo-key": b,
          "data-bp-main": x ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: r ? e => xd(e, b) : void 0,
          onTouchStart: r ? e => Fd(e, b) : void 0,
          style: g(g({}, B && B.textCase ? {
            textTransform: "none" === B.textCase ? "none" : B.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            marginRight: s < h.length - 1 ? p : 0,
            transform: "translate(".concat(O / 100 * H, "px, ").concat(U / 100 * V, "px) scale(").concat(R, ") rotate(").concat(B && "number" === typeof B.rotation ? B.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: T ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }),
          children: [_, !_ && (0, Ky.jsx)(Ky.Fragment, {
            children: L ? (0, Ky.jsx)("span", {
              className: z,
              style: {
                display: "inline-flex"
              },
              children: Z
            }) : Z
          }), T && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, b),
            onTouchStart: e => yd(e, b),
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
        }, b);
      },
      T = S ? S.has(0) : 1 === k.length;
    return (0, Ky.jsxs)("span", {
      className: "story-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "flex-start",
        textAlign: "left",
        lineHeight: 1.1
      },
      children: [(0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: k.map((e, t) => M(e, t, 0, k))
      }), B.length > 0 && (0, Ky.jsxs)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: [(0, Ky.jsx)("span", {
          "aria-hidden": "true",
          style: g(g({
            display: "inline-block",
            visibility: "hidden",
            marginRight: p
          }, j(T)), Z$(C, 0) ? {
            fontSize: Z$(C, 0)
          } : null),
          children: d(k[0] || "", 0)
        }), B.map((e, t) => M(e, t, 1, B))]
      })]
    });
  }
  if (C.vogue) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = Array.isArray(null === l || void 0 === l ? void 0 : l.lineWords) ? l.lineWords.flat() : null,
      r = !m && !Tn && !Rn.current,
      i = String(e).split(/\s+/).filter(Boolean),
      a = i.map((e, n) => {
        var o;
        return (null === (o = Ur["".concat(t, ":").concat(n)]) || void 0 === o ? void 0 : o.vogueTier) || null;
      }),
      u = k_(i, a.some(Boolean) ? a : null),
      d = [];
    for (let e = u.hero; e >= 0 && e <= u.heroEnd; e += 1) d.push(e);
    const p = C.vogueColor || C_,
      h = C.vogueHeroColor || v_,
      f = C.vogueAccentColor || E_,
      D = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      F = D[0] || "Inter",
      x = D[1] || C.fontFamily || "Anton",
      b = D[2] || "Instrument Serif",
      E = u.kicker.map(e => i[e]),
      A = u.tail.map(e => i[e]),
      k = .5 * (e => {
        const t = e.join(" ").length;
        return Math.min(1, 20 / Math.max(1, t));
      })(E),
      B = 3.1 * (ue = d.map(e => i[e]).join(""), Math.min(1, 6.5 / Math.max(1, A_(ue)))),
      S = 1.7 * (e => {
        const t = e.join(" ").length;
        return Math.min(1, 12 / Math.max(1, t));
      })(A),
      j = c && "default" !== c.id && c.cssClass ? c : null,
      M = j ? j.cssClass : "",
      T = !(!j || "char" !== j.type),
      _ = j && j.delayBase || .04,
      I = ((s ? s.transitionAssignments : mi) || {})[t],
      z = !I || "default" === I,
      L = (e, t) => {
        const n = Ur[e];
        if (n && void 0 !== n.transition) {
          if ("none" === n.transition || "default" === n.transition || !n.transition) return {
            cls: "",
            anim: !1
          };
          const e = Kx(n.transition),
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
          step: _
        };
      },
      P = t => "kicker" === t ? {
        fontFamily: cF("'".concat(F, "', sans-serif"), e),
        fontWeight: 600,
        fontStyle: "normal",
        fontSize: "".concat(k, "em"),
        letterSpacing: "0.32em",
        textTransform: "uppercase",
        lineHeight: 1,
        color: p
      } : "hero" === t ? {
        fontFamily: cF("'".concat(x, "', sans-serif"), e),
        fontWeight: 400,
        fontStyle: "normal",
        fontSize: "".concat(B, "em"),
        letterSpacing: "-0.01em",
        textTransform: "uppercase",
        lineHeight: .86,
        color: h
      } : {
        fontFamily: cF("'".concat(b, "', serif"), e),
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
          D = Ur[f] || null,
          m = o && o[e] || null,
          F = r && ei === f,
          x = w(h, f, D, null !== (c = m && m.start) && void 0 !== c ? c : n, null !== (d = m && m.end) && void 0 !== d ? d : null !== (p = null === l || void 0 === l ? void 0 : l.end) && void 0 !== p ? p : n, D && D.transition),
          b = L(f, "hero" === a ? "vogue-from-right" : "vogue-from-left"),
          C = b.cls,
          E = b.anim,
          A = b.char,
          k = b.step,
          B = "kicker" === a ? u.kicker[0] : "hero" === a ? u.hero : u.tail[0],
          S = o && o[B] || m,
          j = S ? Math.max(0, Number(S.start) - n) : 0,
          M = D && "number" === typeof D.scale ? D.scale : 1,
          T = D && "number" === typeof D.dx ? D.dx : 0,
          _ = D && "number" === typeof D.dy ? D.dy : 0,
          I = Qn.width || 360,
          z = Qn.height || 640,
          N = P(a),
          W = D && D.color || N.color,
          R = "tail" === a ? h : String(h).toUpperCase(),
          O = (0, Ky.jsx)("span", {
            className: E && !A ? "word-span" : void 0,
            style: g(g({
              display: "inline-block",
              fontFamily: D && D.fontFamily ? cF("'".concat(D.fontFamily, "', sans-serif"), h) : N.fontFamily,
              fontWeight: N.fontWeight,
              fontStyle: N.fontStyle,
              letterSpacing: N.letterSpacing,
              lineHeight: N.lineHeight,
              color: W,
              WebkitTextFillColor: W,
              animationDelay: "".concat(j, "s")
            }, Rn.current ? {
              filter: "drop-shadow(0 3px 8px rgba(0,0,0,0.45))"
            } : {
              textShadow: "0 3px 10px rgba(0,0,0,0.45)"
            }), y(j)),
            children: A ? v(R, j, k, n + j, null) : R
          });
        return (0, Ky.jsxs)("span", {
          "data-solo-key": f,
          "data-bp-main": "hero" === a ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: r ? e => xd(e, f) : void 0,
          onTouchStart: r ? e => Fd(e, f) : void 0,
          style: g(g({}, D && D.textCase ? {
            textTransform: "none" === D.textCase ? "none" : D.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            fontSize: N.fontSize,
            lineHeight: N.lineHeight,
            marginRight: s ? "kicker" === a ? "0.3em" : "0.22em" : 0,
            transform: "translate(".concat(T / 100 * I, "px, ").concat(_ / 100 * z, "px) scale(").concat(M, ") rotate(").concat(D && "number" === typeof D.rotation ? D.rotation : 0, "deg)"),
            transformOrigin: "center center",
            cursor: r ? "move" : "default",
            touchAction: "none",
            outline: F ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: r ? "auto" : "none"
          }),
          children: [x, !x && (E ? (0, Ky.jsx)("span", {
            className: C,
            style: {
              display: "inline-flex"
            },
            children: O
          }) : O), F && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, f),
            onTouchStart: e => yd(e, f),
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
    return (0, Ky.jsxs)("span", {
      className: "vogue-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        lineHeight: 1
      },
      children: [u.kicker.length > 0 && (0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          marginBottom: "0.06em",
          paddingLeft: "".concat((.32 * k).toFixed(3), "em")
        },
        children: u.kicker.map((e, t) => N(e, "kicker", t < u.kicker.length - 1))
      }), d.length > 0 && (0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap"
        },
        children: d.map((e, t) => N(e, "hero", t < d.length - 1))
      }), u.tail.length > 0 && (0, Ky.jsx)("span", {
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
  if (C.creator2) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = !m && !Tn && !Rn.current,
      i = String(e).split("\n"),
      a = C.creator2Color || "#1cd0ff",
      s = C.creator2SubColor || tA,
      u = aA(a),
      d = sA(a),
      p = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      h = p[0] || C.fontFamily || "Kanit",
      f = p[1] || "Montserrat",
      D = (e, t, n) => {
        const o = String(e),
          r = zX(C, n, "none");
        return "uppercase" === r ? o.toUpperCase() : "lowercase" === r ? o.toLowerCase() : "capitalize" === r ? o.replace(/\b\w/g, e => e.toUpperCase()) : t ? o.replace(/\S+/g, e => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase()) : o;
      },
      F = c && "default" !== c.id && c.cssClass ? c : null,
      x = F ? F.cssClass : "",
      b = !(!F || "char" !== F.type),
      A = F && F.delayBase || .04,
      k = (e, t) => {
        const n = Ur[e];
        if (n && void 0 !== n.transition) {
          if ("none" === n.transition || "default" === n.transition || !n.transition) return {
            cls: "",
            anim: !1
          };
          const e = Kx(n.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        const o = Ur[t];
        if (o && void 0 !== o.transition) {
          if ("none" === o.transition || "default" === o.transition || !o.transition) return {
            cls: "",
            anim: !1
          };
          const e = Kx(o.transition),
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
          char: b,
          step: A
        };
      },
      B = String(i[0] || "").split(/\s+/).filter(Boolean).some((e, n) => {
        const o = "".concat(t, ":").concat(n),
          r = Ur[o] || null;
        return k(o, "".concat(t, ":line0")).anim || !(!r || !(r.dx || r.dy || "number" === typeof r.scale && 1 !== r.scale));
      }),
      S = (e, a) => {
        const c = String(e).split(/\s+/).filter(Boolean),
          p = o && o[a] || [],
          m = 0 === a;
        return c.map((e, o) => {
          var F, x, b;
          let A = o;
          for (let t = 0; t < a; t += 1) A += String(i[t]).split(/\s+/).filter(Boolean).length;
          const S = "".concat(t, ":").concat(A),
            j = "".concat(t, ":line").concat(a),
            M = Ur[S] || null,
            T = p[o],
            _ = T ? Math.max(0, T.start - n) : 0,
            I = r && ei === S,
            z = w(e, S, M, null !== (F = T && T.start) && void 0 !== F ? F : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (x = T && T.end) && void 0 !== x ? x : null !== (b = null === l || void 0 === l ? void 0 : l.end) && void 0 !== b ? b : (null === l || void 0 === l ? void 0 : l.start) || 0, M && M.transition),
            L = k(S, j),
            P = L.cls,
            N = L.anim,
            W = L.char,
            R = L.step,
            O = M && "number" === typeof M.scale ? M.scale : 1,
            U = M && "number" === typeof M.dx ? M.dx : 0,
            H = M && "number" === typeof M.dy ? M.dy : 0,
            V = Qn.width || 360,
            G = Qn.height || 640,
            q = M && M.fontFamily || void 0;
          if (m && !B) return (0, Ky.jsxs)("span", {
            "data-solo-key": S,
            "data-bp-main": m ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: r ? e => xd(e, S) : void 0,
            onTouchStart: r ? e => Fd(e, S) : void 0,
            style: g(g({}, M && M.textCase ? {
              textTransform: "none" === M.textCase ? "none" : M.textCase
            } : null), {}, {
              display: "inline",
              fontFamily: cF(q, e, h),
              cursor: r ? "move" : "default",
              touchAction: "none",
              textDecoration: I ? "underline dashed rgba(124,58,237,0.95)" : "none",
              textUnderlineOffset: "4px",
              pointerEvents: r ? "auto" : "none"
            }),
            children: [z, !z && (0, Ky.jsxs)(Ky.Fragment, {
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
            } : g({
              color: s,
              WebkitTextFillColor: s,
              fontSize: Z$(C, 1, "0.52em") || "0.52em",
              fontWeight: 300,
              letterSpacing: "0.02em",
              fontFamily: cF("'".concat(q || f, "', 'Montserrat', sans-serif"), e)
            }, Rn.current ? {
              filter: "drop-shadow(1px 2px 3px rgba(0,0,0,0.8))"
            } : {
              textShadow: "1px 2px 3px rgba(0,0,0,0.8)"
            }),
            Y = (0, Ky.jsx)("span", {
              className: N && !W ? "word-span" : void 0,
              style: g(g(g(g({
                display: "inline-block",
                fontFamily: cF(q, e, m ? h : f)
              }, m ? {
                fontSize: Z$(C, 0)
              } : {}), {}, {
                animationDelay: "".concat(_, "s")
              }, Z), UX(M)), y(_)),
              children: W ? v(D(e, m, a), _, R, n + _, E(g(g({}, Z), UX(M)))) : D(e, m, a)
            });
          return (0, Ky.jsxs)("span", {
            "data-solo-key": S,
            "data-bp-main": m ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: r ? e => xd(e, S) : void 0,
            onTouchStart: r ? e => Fd(e, S) : void 0,
            style: g(g({}, M && M.textCase ? {
              textTransform: "none" === M.textCase ? "none" : M.textCase
            } : null), {}, {
              display: "inline-flex",
              alignItems: "baseline",
              position: "relative",
              marginInlineEnd: o < c.length - 1 ? m ? "0.24em" : "0.12em" : 0,
              transform: "translate(".concat(U / 100 * V, "px, ").concat(H / 100 * G, "px) scale(").concat(O, ") rotate(").concat(M && "number" === typeof M.rotation ? M.rotation : 0, "deg)"),
              transformOrigin: "center center",
              cursor: r ? "move" : "default",
              touchAction: "none",
              outline: I ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              pointerEvents: r ? "auto" : "none"
            }),
            children: [z, !z && (0, Ky.jsx)(Ky.Fragment, {
              children: N ? (0, Ky.jsx)("span", {
                className: P,
                style: {
                  display: "inline-flex"
                },
                children: Y
              }) : Y
            }), I && (0, Ky.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => yd(e, S),
              onTouchStart: e => yd(e, S),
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
    return (0, Ky.jsxs)("span", {
      className: "creator2-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: Gy(e) ? 1.12 : .98,
        fontWeight: 600,
        textTransform: Array.isArray(C.lineCases) || "uppercase" !== zX(C, null, "none") ? "none" : "uppercase"
      },
      children: [(0, Ky.jsx)("span", {
        style: g({
          display: "block",
          whiteSpace: "nowrap",
          fontFamily: cF("'".concat(h, "', sans-serif"), e),
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: "1.14em",
          letterSpacing: "2px",
          padding: "0 0.28em 0 0.14em"
        }, B ? null : g({
          backgroundImage: u,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          filter: d
        }, qy(e))),
        children: S(i[0] || "", 0)
      }), void 0 !== i[1] && "" !== i[1] && (0, Ky.jsx)("span", {
        style: {
          display: "flex",
          justifyContent: "center",
          whiteSpace: "nowrap",
          marginTop: Gy(e) ? "0.06em" : "0"
        },
        children: S(i[1], 1)
      })]
    });
  }
  if (C.creator) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = !m && !Tn && !Rn.current,
      i = String(e).split("\n"),
      a = C.creatorColor || "#2baeff",
      s = C.creatorLine1Color || Kw,
      u = Jw(a),
      d = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      h = e => d[e] || C.fontFamily || "Montserrat",
      f = (C.textCase || "uppercase").toLowerCase(),
      D = e => {
        const t = String(e);
        return "uppercase" === f ? t.toUpperCase() : "lowercase" === f ? t.toLowerCase() : t;
      },
      F = c && "default" !== c.id && c.cssClass ? c : null,
      x = F ? F.cssClass : "",
      b = !(!F || "char" !== F.type),
      A = F && F.delayBase || .04,
      k = (e, t) => {
        const n = Ur[e];
        if (n && void 0 !== n.transition) {
          if ("none" === n.transition || "default" === n.transition || !n.transition) return {
            cls: "",
            anim: !1
          };
          const e = Kx(n.transition),
            t = e && e.cssClass;
          return {
            cls: t ? e.cssClass : "",
            anim: !!t,
            char: !!t && "char" === e.type,
            step: e && e.delayBase || .04
          };
        }
        const o = Ur[t];
        if (o && void 0 !== o.transition) {
          if ("none" === o.transition || "default" === o.transition || !o.transition) return {
            cls: "",
            anim: !1
          };
          const e = Kx(o.transition),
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
          char: b,
          step: A
        };
      },
      B = String(i[1] || "").split(/\s+/).filter(Boolean),
      S = String(i[0] || "").split(/\s+/).filter(Boolean).length,
      j = B.some((e, n) => {
        const o = "".concat(t, ":").concat(S + n),
          r = Ur[o] || null,
          i = "".concat(t, ":line1");
        return k(o, i).anim || !(!r || !(r.color || r.dx || r.dy || "number" === typeof r.scale && 1 !== r.scale));
      }),
      M = function (e, c) {
        let d = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const p = String(e).split(/\s+/).filter(Boolean),
          f = o && o[c] || [],
          m = 1 === c,
          F = !!d,
          x = h(c);
        return p.map((e, o) => {
          var h, b, C;
          let A = o;
          for (let t = 0; t < c; t += 1) A += String(i[t]).split(/\s+/).filter(Boolean).length;
          const B = "".concat(t, ":").concat(A),
            S = "".concat(t, ":line").concat(c),
            M = Ur[B] || null,
            T = f[o],
            _ = T ? Math.max(0, T.start - n) : 0,
            I = r && ei === B,
            z = w(e, B, M, null !== (h = T && T.start) && void 0 !== h ? h : (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (b = T && T.end) && void 0 !== b ? b : null !== (C = null === l || void 0 === l ? void 0 : l.end) && void 0 !== C ? C : (null === l || void 0 === l ? void 0 : l.start) || 0, M && M.transition),
            L = k(B, S),
            P = L.cls,
            N = L.anim,
            W = L.char,
            R = L.step,
            O = M && "number" === typeof M.scale ? M.scale : 1,
            U = M && "number" === typeof M.dx ? M.dx : 0,
            H = M && "number" === typeof M.dy ? M.dy : 0,
            V = Qn.width || 360,
            G = Qn.height || 640,
            q = M && M.fontFamily || void 0,
            Z = !!m && j;
          if (F && z) {
            const e = m && !Z;
            return (0, Ky.jsxs)("span", {
              "aria-hidden": "true",
              style: g({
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
            K = m && F ? {
              color: d,
              WebkitTextFillColor: d,
              fontSize: "1.28em",
              letterSpacing: "-0.03em"
            } : m ? g(g({}, Z ? g(g({
              backgroundImage: u,
              WebkitBackgroundClip: "text",
              backgroundClip: "text"
            }, Q), qy(e)) : null), {}, {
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
          if (m && !Z) return F ? (0, Ky.jsxs)("span", {
            "aria-hidden": "true",
            "data-bp-main": "1",
            "data-bp-unit": "1",
            style: {
              display: "inline",
              fontSize: "1.28em",
              letterSpacing: "-0.03em",
              fontFamily: cF(q || x, e, x),
              color: d,
              WebkitTextFillColor: d,
              pointerEvents: "none"
            },
            children: [D(e, c), o < p.length - 1 ? " " : ""]
          }, B) : (0, Ky.jsxs)("span", {
            "data-solo-key": B,
            "data-bp-main": m ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: r ? e => xd(e, B) : void 0,
            onTouchStart: r ? e => Fd(e, B) : void 0,
            style: g(g({}, M && M.textCase ? {
              textTransform: "none" === M.textCase ? "none" : M.textCase
            } : null), {}, {
              display: "inline",
              fontSize: "1.28em",
              letterSpacing: "-0.03em",
              fontFamily: cF(q || x, e, x),
              cursor: r ? "move" : "default",
              touchAction: "none",
              textDecoration: I ? "underline dashed rgba(124,58,237,0.95)" : "none",
              textUnderlineOffset: "4px",
              pointerEvents: r ? "auto" : "none"
            }),
            children: [z, !z && (0, Ky.jsxs)(Ky.Fragment, {
              children: [D(e, c), o < p.length - 1 ? " " : ""]
            })]
          }, B);
          const X = (0, Ky.jsx)("span", {
            className: N && !W ? "word-span" : void 0,
            style: g(g(g({
              display: "inline-block",
              fontFamily: cF(q || x, e, x),
              animationDelay: "".concat(_, "s")
            }, K), UX(M)), y(_)),
            children: W ? v(D(e, c), _, R, n + _, E(g(g({}, K), UX(M)))) : D(e, c)
          });
          return (0, Ky.jsxs)("span", {
            "aria-hidden": F ? "true" : void 0,
            "data-solo-key": F ? void 0 : B,
            "data-bp-main": m ? "1" : void 0,
            "data-bp-unit": "1",
            onMouseDown: r && !F ? e => xd(e, B) : void 0,
            onTouchStart: r && !F ? e => Fd(e, B) : void 0,
            style: g(g({}, M && M.textCase ? {
              textTransform: "none" === M.textCase ? "none" : M.textCase
            } : null), {}, {
              display: "inline-block",
              position: "relative",
              marginInlineEnd: o < p.length - 1 ? "0.24em" : 0,
              transform: "translate(".concat(U / 100 * V, "px, ").concat(H / 100 * G, "px) scale(").concat(O, ") rotate(").concat(M && "number" === typeof M.rotation ? M.rotation : 0, "deg)"),
              transformOrigin: "center center",
              cursor: r ? "move" : "default",
              touchAction: "none",
              outline: I && !F ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
              outlineOffset: "2px",
              borderRadius: "3px",
              pointerEvents: r && !F ? "auto" : "none"
            }),
            children: [z, !z && (0, Ky.jsx)(Ky.Fragment, {
              children: N ? (0, Ky.jsx)("span", {
                className: P,
                style: {
                  display: "inline-flex"
                },
                children: X
              }) : X
            }), I && !F && (0, Ky.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => yd(e, B),
              onTouchStart: e => yd(e, B),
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
    return (0, Ky.jsxs)("span", {
      className: "creator-caption",
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1.02,
        fontFamily: cF(C.fontFamily || "Montserrat", e),
        fontWeight: 900,
        textTransform: "uppercase" === f ? "uppercase" : "none",
        maxWidth: "92%",
        marginLeft: "auto",
        marginRight: "auto"
      },
      children: ["" !== String(i[0] || "").trim() && (0, Ky.jsx)("span", {
        style: {
          display: "block",
          whiteSpace: "nowrap",
          fontSize: "1.12em",
          padding: "0 0.08em"
        },
        children: M(i[0] || "", 0)
      }), void 0 !== i[1] && "" !== i[1] && (() => {
        const e = g(g({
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
          }, j ? null : qy(i[1])),
          t = e => "".concat((1.28 * e / 176).toFixed(4), "em"),
          n = g({}, e);
        return delete n.backgroundImage, delete n.WebkitBackgroundClip, delete n.backgroundClip, delete n.textShadow, delete n.filter, (0, Ky.jsxs)("span", {
          style: {
            display: "block",
            position: "relative",
            marginTop: "-0.06em"
          },
          children: [Dj(a).map((e, o) => {
            let r = p(e, 3),
              a = r[0],
              s = r[1],
              l = r[2];
            return (0, Ky.jsx)("span", {
              "aria-hidden": "true",
              style: g(g({}, n), {}, {
                position: "absolute",
                left: t(a),
                top: t(s),
                color: l,
                WebkitTextFillColor: l,
                pointerEvents: "none"
              }),
              children: M(i[1], 1, l)
            }, "crbv".concat(o));
          }), (0, Ky.jsx)("span", {
            style: g(g({}, e), {}, {
              position: "relative"
            }),
            children: M(i[1], 1)
          })]
        });
      })()]
    });
  }
  if (C.cook) {
    var me;
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || (null === (me = f.current) || void 0 === me ? void 0 : me.blockId) || "none",
      n = !m && !Tn && !Rn.current,
      o = Qn.width || 360,
      r = Qn.height || 640,
      i = (C.fontSize || 120) * (o / 360),
      a = (null === l || void 0 === l ? void 0 : l.start) || 0,
      u = ((null === l || void 0 === l ? void 0 : l.lineWords) && l.lineWords[0] || (null === l || void 0 === l ? void 0 : l.words) || []).map(e => {
        var t;
        return e ? Math.max(0, (null !== (t = e.start) && void 0 !== t ? t : 0) - a) : 0;
      }),
      d = c && c.id && "default" !== c.id && FB[c.id] || gB,
      p = e => {
        const n = Ur["".concat(t, ":").concat(e)];
        return n && void 0 !== n.transition ? "none" !== n.transition && "default" !== n.transition && n.transition ? FB[n.transition] || gB : "cook-in-fade" : d;
      },
      h = Rn.current && !(null !== s && void 0 !== s && s.isOverlay),
      D = h ? Math.max(0, zn - a) : 0,
      g = h ? e => ({
        "--cap-delay": "".concat(e - D, "s")
      }) : null;
    return (0, Ky.jsx)(yB, {
      text: e,
      layout: C.cookLayout || "word",
      frameW: o,
      frameH: r,
      fontFamily: C.fontFamily || "Archivo Black",
      fontSize: i,
      textCase: C.textCase || "uppercase",
      blockId: t,
      wordOverrides: Ur,
      editable: n,
      selectedKey: ei,
      onWordDown: xd,
      onWordTouchDown: Fd,
      onWordResize: yd,
      maskId: "cook-mask-".concat(t),
      wordDelays: u,
      wordAnimClass: p,
      capSeekFor: g
    });
  }
  if (C.podcast) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      o = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      r = l && "number" === typeof l.podcastShape ? l.podcastShape : -1,
      i = r >= 0 && wX[r] || AX,
      a = C.color || "#FFFFFF",
      s = C.podcastGhostColor || "rgba(255,255,255,0.32)",
      u = e => {
        const t = C.textCase;
        return "lowercase" === t ? String(e).toLowerCase() : "none" === t ? String(e) : String(e).toUpperCase();
      },
      d = !m && !Tn && !Rn.current,
      p = Qn.width || 360,
      h = Qn.height || 640,
      f = o && o.length ? o : String(e).split("\n").map(e => e.split(/\s+/).filter(Boolean).map(e => ({
        word: e
      }))),
      D = zn,
      F = c && "default" !== c.id && c.cssClass && "char" !== c.type ? c.cssClass : "";
    let x = 0;
    const b = f.map((e, o) => {
      const r = void 0 !== i[o] ? i[o] : 1,
        c = e.map(e => {
          var o;
          const i = x;
          x += 1;
          const c = "".concat(t, ":").concat(i),
            f = Ur[c] || null,
            m = d && ei === c,
            b = w(e && (e.word || e.text) || "", c, f, (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (o = null === l || void 0 === l ? void 0 : l.end) && void 0 !== o ? o : (null === l || void 0 === l ? void 0 : l.start) || 0, f && f.transition),
            v = e && "number" === typeof e.start ? e.start : null,
            E = null === v || D >= v ? a : s,
            A = f && f.color || E,
            k = f && "number" === typeof f.scale ? f.scale : 1,
            B = f && "number" === typeof f.rotation ? f.rotation : 0,
            S = f && "number" === typeof f.dx ? f.dx : 0,
            j = f && "number" === typeof f.dy ? f.dy : 0,
            M = f && f.fontFamily || void 0,
            T = f && "number" === typeof f.sizeMul ? f.sizeMul : 1;
          let _ = F;
          if (f && void 0 !== f.transition) if ("none" !== f.transition && "default" !== f.transition && f.transition) {
            const e = Kx(f.transition);
            _ = e && e.cssClass && "char" !== e.type ? e.cssClass : "";
          } else _ = "";
          const I = null !== v ? Math.max(0, v - n) : 0,
            z = (0, Ky.jsx)("span", {
              className: _ ? "word-span" : void 0,
              style: g({
                display: "inline-block",
                color: A,
                WebkitTextFillColor: A,
                fontFamily: cF(M, e.word, C.fontFamily),
                fontSize: "".concat(r * T, "em"),
                lineHeight: 1,
                transition: Rn.current ? "none" : "color 0.12s linear"
              }, _ ? g({
                animationDelay: "".concat(I, "s")
              }, y(I)) : null),
              children: u(e.word)
            }),
            L = _ ? (0, Ky.jsx)("span", {
              className: _,
              style: {
                display: "inline-flex"
              },
              children: z
            }) : z;
          return (0, Ky.jsxs)("span", {
            "data-solo-key": c,
            onMouseDown: d ? e => xd(e, c) : void 0,
            onTouchStart: d ? e => Fd(e, c) : void 0,
            style: g(g({}, f && f.textCase ? {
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
            children: [b, !b && (0, Ky.jsx)(Ky.Fragment, {
              children: L
            }), m && (0, Ky.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => yd(e, c),
              onTouchStart: e => yd(e, c),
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
      return (0, Ky.jsx)("span", {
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
    return (0, Ky.jsx)("span", {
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
      children: b
    }, t);
  }
  if (C.typographyDynamic) {
    const t = C.accentColor || "#ff3344",
      n = C.color || "#000000",
      o = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      r = (null === l || void 0 === l ? void 0 : l.start) || 0,
      i = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      a = !m && !Tn && !Rn.current,
      s = Qn.width || 360,
      u = Qn.height || 640,
      d = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      h = (i ? i.flat() : []) || [],
      f = P$(o, r, d.length),
      D = Hj[f] || {
        big: 1,
        base: 1,
        small: 1
      },
      F = Vj[f] || "typo-pop-up",
      x = I$(o, Ur, d.length) || aJ(C, d.length),
      b = ((e, t) => t && e && Array.isArray(e.lines) ? g(g({}, e), {}, {
        lines: e.lines.map(e => e.map(e => {
          const n = t.has(e.idx);
          return g(g({}, e), {}, {
            accent: n,
            size: n ? "big" : "big" === e.size ? "base" : e.size
          });
        }))
      }) : e)(Uj(f, d), x),
      v = 5 === f && !x && Math.round(10 * r) % 2 === 1,
      E = c && "default" !== c.id && c.cssClass && "char" !== c.type ? c.cssClass : "",
      A = e => {
        var i;
        const c = "".concat(o, ":").concat(e.idx),
          d = Ur[c] || null,
          p = h[e.idx],
          m = p ? Math.max(0, p.start - r) : .12 * e.idx,
          x = a && ei === c,
          b = w(e.word, c, d, (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (i = null === l || void 0 === l ? void 0 : l.end) && void 0 !== i ? i : (null === l || void 0 === l ? void 0 : l.start) || 0, d && d.transition);
        let A = E;
        if (d && void 0 !== d.transition) if ("none" !== d.transition && "default" !== d.transition && d.transition) {
          const e = Kx(d.transition);
          A = e && e.cssClass && "char" !== e.type ? e.cssClass : "";
        } else A = "";
        const k = !!A,
          B = v ? !e.accent : e.accent,
          S = d && d.color || (B ? t : n),
          j = (D[e.size] || 1) * (B && z$[f] || 1),
          M = d && "number" === typeof d.scale ? d.scale : 1,
          T = d && "number" === typeof d.rotation ? d.rotation : 0,
          _ = d && "number" === typeof d.dx ? d.dx : 0,
          I = d && "number" === typeof d.dy ? d.dy : 0,
          z = d && d.fontFamily || void 0,
          L = (0, Ky.jsx)("span", {
            className: k ? "word-span" : F,
            style: g({
              display: "inline-block",
              color: S,
              WebkitTextFillColor: S,
              fontFamily: cF(z, e.word, C.fontFamily),
              fontSize: "".concat(j, "em"),
              lineHeight: 1,
              textShadow: "0 2px 6px rgba(0,0,0,0.12)",
              animationDelay: "".concat(m, "s")
            }, y(m)),
            children: e.word
          }),
          P = k ? (0, Ky.jsx)("span", {
            className: A,
            style: {
              display: "inline-flex"
            },
            children: L
          }) : L;
        return (0, Ky.jsxs)("span", {
          "data-solo-key": c,
          onMouseDown: a ? e => xd(e, c) : void 0,
          onTouchStart: a ? e => Fd(e, c) : void 0,
          style: g(g({}, d && d.textCase ? {
            textTransform: "none" === d.textCase ? "none" : d.textCase
          } : null), {}, {
            display: "inline-block",
            position: "relative",
            transform: "translate(".concat(_ / 100 * s, "px, ").concat(I / 100 * u, "px) scale(").concat(M, ") rotate(").concat(T, "deg)"),
            transformOrigin: "center center",
            cursor: a ? "move" : "default",
            touchAction: "none",
            outline: x ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            zIndex: d ? 2 : 1,
            pointerEvents: a ? "auto" : "none"
          }),
          children: [b, !b && (0, Ky.jsx)(Ky.Fragment, {
            children: P
          }), x && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, c),
            onTouchStart: e => yd(e, c),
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
    if ("grid8" === b.layout) {
      const e = p(b.lines, 3),
        t = e[0],
        n = e[1],
        r = e[2],
        i = t.map(e => A(e)),
        a = n.map(e => A(e)),
        s = r.map(e => A(e));
      return (0, Ky.jsxs)("span", {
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
        children: [t.length > 0 && (0, Ky.jsx)("span", {
          style: {
            display: "flex",
            gap: "0.3em",
            whiteSpace: "nowrap",
            justifyContent: "flex-end",
            gridColumn: "1 / 2",
            gridRow: "1 / 2"
          },
          children: i
        }), (0, Ky.jsx)("span", {
          style: {
            display: "flex",
            whiteSpace: "nowrap",
            gridRow: "1 / 2",
            gridColumn: t.length ? "2 / 3" : "1 / 3",
            justifyContent: t.length ? "flex-start" : "center"
          },
          children: a
        }), r.length > 0 && (0, Ky.jsx)("span", {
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
      S = b.lines.map((e, t) => {
        const n = e.map(e => A(e));
        return (0, Ky.jsx)("span", {
          style: g(g({
            display: "flex",
            flexWrap: "nowrap",
            whiteSpace: "nowrap",
            justifyContent: k(b.align[t] || "center"),
            alignItems: B ? "center" : "baseline",
            gap: B ? "0.18em" : "0.28em",
            alignSelf: "start" === b.align[t] ? "flex-start" : "end" === b.align[t] ? "flex-end" : "center"
          }, 7 === f && 0 === t ? {
            marginBottom: "-0.12em"
          } : null), 7 === f && 2 === t ? {
            marginTop: "0.04em"
          } : null),
          children: n
        }, "tl_".concat(t));
      });
    return (0, Ky.jsx)("span", {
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
  if (C.solo) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = (null === l || void 0 === l ? void 0 : l.start) || 0,
      r = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      i = C.color || "#FFFFFF",
      a = C.glowColor || "#8A52BC",
      s = !!C.glowEffect,
      u = !m && !Tn && !Rn.current,
      d = Qn.width || 360,
      p = Qn.height || 640,
      h = String(e).split("\n"),
      f = c && "default" !== c.id && c.cssClass ? c : null,
      D = f ? f.cssClass : "",
      F = (!f || f.type, f && f.delayBase, (e, o) => {
        const c = String(e).split(/\s+/).filter(Boolean),
          f = r && r[o] || [],
          m = [];
        return c.forEach((e, n) => {
          var r;
          let i = n;
          for (let t = 0; t < o; t += 1) i += String(h[t]).split(/\s+/).filter(Boolean).length;
          const a = "".concat(t, ":").concat(i),
            s = null === (r = Ur[a]) || void 0 === r ? void 0 : r.groupId,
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
            F = Ur[c] || null,
            x = e.timings[0],
            b = e.timings[e.timings.length - 1],
            v = x ? Math.max(0, x.start - n) : 0,
            E = u && e.keys.some(e => ei === e || oi.includes(e)),
            w = u && e.keys.includes(ei),
            A = F && F.color || i,
            k = F && void 0 !== F.glow ? !!F.glow : s,
            B = F && F.glowColor || a,
            S = F && "number" === typeof F.scale ? F.scale : 1,
            j = F && "number" === typeof F.rotation ? F.rotation : 0,
            M = F && "number" === typeof F.dx ? F.dx : 0,
            T = F && "number" === typeof F.dy ? F.dy : 0,
            _ = F && F.fontFamily || void 0,
            I = k ? "0 0 6px ".concat(B, ", 0 0 14px ").concat(B, ", 0 0 24px ").concat(B) : "0 2px 6px rgba(0,0,0,0.55)";
          let z = D,
            L = !!D,
            P = null;
          if (F && void 0 !== F.transition) if ("none" !== F.transition && "default" !== F.transition && F.transition) {
            const e = Kx(F.transition);
            if (e && e.cssClass && "char" === e.type) P = e, z = e.cssClass, L = !0;else {
              const t = e && e.cssClass;
              z = t ? e.cssClass : "", L = !!t;
            }
          } else z = "", L = !1;
          const N = {
              color: A,
              WebkitTextFillColor: A,
              fontFamily: cF(_, f, C.fontFamily),
              textShadow: I
            },
            W = P ? (0, Ky.jsx)("span", {
              style: {
                display: "inline-block"
              },
              children: ty(f).map((e, t) => {
                const n = v + t * (P.delayBase || .04);
                return (0, Ky.jsx)("span", {
                  className: "char-span",
                  style: g(g({}, N), {}, {
                    animationDelay: "".concat(n, "s")
                  }, y(n)),
                  children: e
                }, t);
              })
            }) : (0, Ky.jsx)("span", {
              className: L ? "word-span" : "solo-word",
              style: g(g({
                display: "inline-block",
                whiteSpace: "pre"
              }, N), {}, {
                animationDelay: "".concat(v, "s")
              }, y(v)),
              children: f
            }),
            R = F && F.themeId && F.themeId !== C.id ? jE(F.themeId) : null,
            O = R && !Y$(R) ? rJ(iJ(g(g({}, R), F.themeOverrides || {}), null !== (r = null === F || void 0 === F ? void 0 : F.mainWordRange) && void 0 !== r ? r : null === F || void 0 === F ? void 0 : F.mainWordIdx), null === F || void 0 === F ? void 0 : F.textCase) : null;
          let U = L ? (0, Ky.jsx)("span", {
            className: z,
            style: {
              display: "inline-flex"
            },
            children: W
          }) : W;
          if (O) {
            var H, V, G, q, Z, Y;
            const o = null !== (H = x && x.start) && void 0 !== H ? H : n,
              r = null !== (V = b && b.end) && void 0 !== V ? V : null !== (G = null === l || void 0 === l ? void 0 : l.end) && void 0 !== G ? G : n,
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
              u = cJ(O) ? Number(null === (q = i[0]) || void 0 === q ? void 0 : q.start) : NaN,
              c = !(Number.isFinite(u) && Number.isFinite(a) && u > a + .001) || zn + .001 >= u,
              d = {
                block: {
                  blockId: "".concat(t, "_pw").concat(e.keys[0]),
                  start: Number.isFinite(a) ? a : o,
                  end: Number.isFinite(s) ? s : r,
                  lineWords: pJ(O, i, null !== (Z = null === F || void 0 === F ? void 0 : F.mainWordRange) && void 0 !== Z ? Z : null === F || void 0 === F ? void 0 : F.mainWordIdx),
                  captionPos: {
                    x: 50,
                    y: 50
                  },
                  captionScale: 1
                },
                settings: O,
                transition: Kx(L && null !== F && void 0 !== F && F.transition ? F.transition : "pop-in"),
                wordByWord: !0,
                captionScale: 1,
                focused: !1,
                transitionAssignments: {},
                isOverlay: !1
              };
            U = (0, Ky.jsx)("span", {
              className: "pw-crisp",
              style: {
                fontFamily: cF(O.fontFamily, f, C.fontFamily),
                color: O.color || void 0,
                WebkitTextFillColor: "currentcolor",
                textShadow: "none",
                WebkitTextStroke: "0"
              },
              children: (0, Ky.jsx)("span", {
                style: c ? void 0 : {
                  visibility: "hidden"
                },
                children: Pc.current ? Pc.current(dJ(O, i, null !== (Y = null === F || void 0 === F ? void 0 : F.mainWordRange) && void 0 !== Y ? Y : null === F || void 0 === F ? void 0 : F.mainWordIdx), d) : f
              }, c ? "pw-in" : "pw-pre")
            });
          }
          return (0, Ky.jsxs)("span", {
            "data-solo-key": c,
            "data-solo-group": h ? e.gid : void 0,
            onMouseDown: u ? t => xd(t, c, e.keys) : void 0,
            onTouchStart: u ? t => Fd(t, c, e.keys) : void 0,
            style: g(g({}, F && F.textCase ? {
              textTransform: "none" === F.textCase ? "none" : F.textCase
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
              zIndex: F ? 2 : 1,
              pointerEvents: u ? "auto" : "none"
            }),
            children: [U, w && (0, Ky.jsx)("span", {
              "data-export-exclude": "1",
              onMouseDown: e => yd(e, c),
              onTouchStart: e => yd(e, c),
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
    return (0, Ky.jsx)("span", {
      className: "solo-block",
      style: {
        display: "inline-block",
        lineHeight: 1.2,
        textAlign: "center"
      },
      children: h.map((e, t) => (0, Ky.jsx)(o.Fragment, {
        children: (0, Ky.jsx)("span", {
          style: {
            display: "block"
          },
          children: F(e, t)
        })
      }, "so_".concat(t)))
    }, t);
  }
  if (C.focus) {
    const t = C.focusColors || {
        bg: "#FFE600",
        text: "#000000",
        base: "#FFFFFF"
      },
      n = t.base || C.color || "#FFFFFF",
      r = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      i = (null === l || void 0 === l ? void 0 : l.lineWords) || null,
      a = (() => {
        if (!i) return null;
        let e = null;
        return i.forEach((t, n) => (t || []).forEach((t, o) => {
          t && "number" === typeof t.start && zn >= t.start && (e = {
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
            t = rK(s[0]);
          for (let n = 0; n < r.length; n += 1) {
            for (; t <= 0 && e < s.length - 1;) e += 1, t = rK(s[e]);
            l.push(e), t -= 1;
          }
        }
        return r.map((e, i) => {
          const s = !!a && a.li === o && (l.length ? l[i] === a.i : i === a.i);
          return (0, Ky.jsx)("span", {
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
    return (0, Ky.jsx)("span", {
      style: {
        display: "inline-block",
        lineHeight: 1.4
      },
      children: u.map((e, t) => (0, Ky.jsxs)(o.Fragment, {
        children: [s(e, t), t < u.length - 1 && (0, Ky.jsx)("br", {})]
      }, "fc_".concat(t)))
    }, r);
  }
  if (C.perfect) {
    var ge;
    const t = C.perfectColors || {
        hero: "#FFFFFF",
        context: "#FFFFFF",
        scale: 1
      },
      n = t.hero || "#FFFFFF",
      o = t.context || "#FFFFFF",
      r = void 0 !== (null === l || void 0 === l ? void 0 : l.captionScale) ? l.captionScale : h,
      i = QX(Qn.width, Qn.height),
      a = .6 * (C.fontSize || 40) * r * i,
      s = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      u = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean);
    if (0 === u.length) return null;
    const c = new Set(["b", "d", "f", "h", "k", "l", "t", "i"]),
      p = new Set(["g", "j", "p", "q", "y"]),
      f = e => [...e.toLowerCase()].some(e => c.has(e)),
      D = e => [...e.toLowerCase()].some(e => p.has(e));
    let y = 0;
    for (let e = 1; e < u.length; e += 1) u[e].length > u[y].length && (y = e);
    const b = u[y],
      v = b.length,
      E = v - u.reduce((e, t, n) => n === y ? e : Math.max(e, t.length), 0) <= 1 && u.every(e => e.length >= 5);
    let A;
    if (E) {
      const e = Math.ceil(u.length / 2);
      A = [u.slice(0, e), u.slice(e)];
    } else A = [u.slice(0, y), [b], u.slice(y + 1)].filter(e => e.length > 0);
    const k = E ? -1 : A.findIndex(e => 1 === e.length && e[0] === b),
      B = E ? 1.05 : v <= 3 ? 2 : v <= 5 ? 1.75 : v <= 7 ? 1.45 : 1.25,
      S = Math.round(a * B),
      j = Math.round(a * (E ? 1 : .75)),
      M = e => !E && e === b,
      T = e => {
        if (!F) return null;
        const t = $X(Math.max(0, Math.min(1, (x - e) / .28)));
        return {
          animation: "none",
          opacity: Math.max(0, Math.min(1, t)),
          transform: "translateY(".concat((18 * (1 - t)).toFixed(2), "px) scale(").concat((.92 + .08 * t).toFixed(4), ")")
        };
      },
      _ = Array.isArray(C.lineFonts) ? C.lineFonts : [],
      I = _[0] || C.fontFamily || "Montserrat",
      z = _[1] || I,
      L = !m && !Tn && !Rn.current,
      P = Qn.width || 360,
      N = Qn.height || 640,
      W = (null === l || void 0 === l ? void 0 : l.start) || 0,
      R = null !== (ge = null === l || void 0 === l ? void 0 : l.end) && void 0 !== ge ? ge : W,
      O = (Array.isArray(null === l || void 0 === l ? void 0 : l.lineWords) ? l.lineWords : []).flat(),
      U = !(!d || !O.length),
      H = (e, t) => {
        const n = U ? O[e] : null;
        return n && Number.isFinite(Number(n.start)) ? Math.max(0, Number(n.start) - W) : t;
      },
      V = (e, t, r, i) => {
        const a = "".concat(s, ":").concat(i),
          l = Ur[a] || null,
          u = L && ei === a,
          c = l && "number" === typeof l.sizeMul ? l.sizeMul : 1,
          d = l && "number" === typeof l.scale ? l.scale : 1,
          p = l && "number" === typeof l.rotation ? l.rotation : 0,
          h = l && "number" === typeof l.dx ? l.dx : 0,
          f = l && "number" === typeof l.dy ? l.dy : 0,
          D = l && l.color || (M(e) ? n : o),
          m = l && l.fontFamily || null;
        let F = null;
        l && l.transition && "none" !== l.transition && "default" !== l.transition && (F = Kx(l.transition));
        const x = F && F.cssClass && "char" !== F.type ? F.cssClass : "",
          y = O[i] || null,
          b = w(e, a, l, y && Number.isFinite(Number(y.start)) ? Number(y.start) : W, y && Number.isFinite(Number(y.end)) ? Number(y.end) : R, l && l.transition),
          C = (0, Ky.jsx)("span", {
            className: x ? "word-span" : "perfect-word",
            style: g({
              fontSize: "".concat((M(e) ? S : j) * c, "px"),
              fontWeight: M(e) ? 900 : 700,
              color: D,
              WebkitTextFillColor: D,
              letterSpacing: M(e) ? "-0.05em" : "-0.02em",
              lineHeight: M(e) ? .92 : .98,
              textShadow: "2px 4px 12px rgba(0,0,0,0.55)",
              animationDelay: "".concat(t, "s"),
              whiteSpace: "nowrap",
              fontFamily: cF("'".concat(m || (M(e) ? z : I), "', sans-serif"), e)
            }, T(t)),
            children: e
          });
        return (0, Ky.jsxs)("span", {
          "data-solo-key": a,
          onMouseDown: L ? e => Fd(e, a) : void 0,
          onTouchStart: L ? e => Fd(e, a) : void 0,
          style: g(g({}, l && l.textCase ? {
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
          children: [b, !b && (x ? (0, Ky.jsx)("span", {
            className: x,
            style: {
              display: "inline-flex"
            },
            children: C
          }) : C), u && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, a),
            onTouchStart: e => yd(e, a),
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
    let G = 0;
    const q = .06;
    let Z = 0;
    const Y = (e, t) => (0, Ky.jsx)("div", {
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
          const o = V(e, H(Z, G), "pf_".concat(t, "_").concat(n), Z);
          return G += q, Z += 1, o;
        })
      }, t),
      Q = e => {
        if (E) return "-0.05em";
        const t = e - 1 === k,
          n = e === k && f(b) || t && D(b);
        return t ? "".concat(((n ? .12 * B : 0) - (.1 * B + .16)).toFixed(3), "em") : n ? "-0.22em" : "-0.32em";
      },
      K = [];
    return A.forEach((e, t) => {
      t > 0 && K.push((0, Ky.jsx)("div", {
        style: {
          width: "100%",
          height: 0,
          marginTop: Q(t)
        }
      }, "pfsp_".concat(t))), K.push(Y(e, "l".concat(t)));
    }), (0, Ky.jsx)("span", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        textTransform: PX(C.textCase) ? "none" === C.textCase ? "none" : C.textCase : "lowercase",
        fontFamily: cF(I, e),
        lineHeight: 1
      },
      children: K
    }, s);
  }
  if (C.boxed) {
    const t = C.boxedColors || {
        lineColor: "#c4ff4d",
        boxBg: "rgba(0,0,0,0.65)",
        line1Text: "#f0f0f0",
        line2Top: "#ffffff",
        line2Bottom: "#c4ff4d"
      },
      n = sK(e),
      o = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      r = lK(n, (null === l || void 0 === l ? void 0 : l.blockId) || null, Ur),
      i = uK(n, r),
      a = i.small,
      s = i.large,
      u = Array.isArray(C.lineFonts) ? C.lineFonts : ["Inter", "Playfair Display"],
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
    return (0, Ky.jsxs)("span", {
      className: "boxed-wrapper",
      style: g({
        position: "relative",
        display: "inline-block",
        padding: "10px 24px",
        boxSizing: "border-box",
        border: "1px solid ".concat(t.lineColor),
        background: t.boxBg,
        backdropFilter: Rn.current ? "none" : "blur(3px)",
        WebkitBackdropFilter: Rn.current ? "none" : "blur(3px)",
        boxShadow: "inset 0 0 20px rgba(0,0,0,0.8)",
        overflow: "visible",
        textAlign: "left",
        lineHeight: 1.1
      }, y(0)),
      children: [(0, Ky.jsx)("span", {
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
      }), (0, Ky.jsx)("span", {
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
      }), (0, Ky.jsx)("span", {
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
      }), (0, Ky.jsx)("span", {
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
      }), (0, Ky.jsx)("span", {
        style: {
          position: "absolute",
          top: "-2px",
          left: "-2px",
          width: "4px",
          height: "4px",
          background: t.lineColor,
          borderRadius: "50%"
        }
      }), (0, Ky.jsx)("span", {
        style: {
          position: "absolute",
          top: "-2px",
          right: "-2px",
          width: "4px",
          height: "4px",
          background: t.lineColor,
          borderRadius: "50%"
        }
      }), (0, Ky.jsx)("span", {
        style: {
          position: "absolute",
          bottom: "-2px",
          left: "-2px",
          width: "4px",
          height: "4px",
          background: t.lineColor,
          borderRadius: "50%"
        }
      }), (0, Ky.jsx)("span", {
        style: {
          position: "absolute",
          bottom: "-2px",
          right: "-2px",
          width: "4px",
          height: "4px",
          background: t.lineColor,
          borderRadius: "50%"
        }
      }), (0, Ky.jsxs)("span", {
        style: {
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          pointerEvents: "none"
        },
        children: [a.length > 0 && (0, Ky.jsx)("span", {
          className: "boxed-line1",
          style: g({
            fontFamily: c,
            fontSize: "0.24em",
            fontWeight: 300,
            color: t.line1Text,
            letterSpacing: "0.5px",
            marginBottom: Gy(e) ? "0.1em" : "-0.25em",
            whiteSpace: "nowrap"
          }, y(.04)),
          children: a.join(" ")
        }, "".concat(o, "_line1")), (0, Ky.jsx)("span", {
          className: "boxed-line2",
          style: g(g(g({
            fontFamily: d,
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: "1em",
            lineHeight: Gy(e) ? 1.6 : 1.1,
            backgroundImage: "linear-gradient(180deg, ".concat(t.line2Top, " 20%, ").concat(t.line2Bottom, " 100%)"),
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            filter: "drop-shadow(0 0 10px ".concat(p, ") drop-shadow(0 0 20px ").concat(p, ")"),
            whiteSpace: "nowrap",
            display: "inline-block"
          }, qy(e, .45)), Gy(e) ? {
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
  if (C.master) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none";
    return (0, Ky.jsx)(kw, {
      text: e,
      style: {
        color: C.color || "#f3f4f6"
      }
    }, t);
  }
  if (C.scatter) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      r = Number.isFinite(Number(C.scatterLayout)) ? Number(C.scatterLayout) : void 0,
      i = j$(t, Ur, n.length) || sJ(C.miniHighlightPick, n.length),
      a = y$(t, Ur, n.length),
      s = b$(t, Ur),
      u = Array.isArray(null === l || void 0 === l ? void 0 : l.words) ? l.words : null,
      d = u && u.length === n.length ? u.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === l || void 0 === l ? void 0 : l.start) || 0))) : null,
      p = {};
    n.forEach((e, n) => {
      var o;
      const r = null === (o = Ur["".concat(t, ":").concat(n)]) || void 0 === o ? void 0 : o.color;
      r && (p[n] = r);
    });
    const h = c && "default" !== c.id && c.cssClass ? c : null,
      f = e => {
        const n = Ur["".concat(t, ":").concat(e)];
        if (n && void 0 !== n.transition) {
          if (!n.transition || "none" === n.transition || "default" === n.transition) return null;
          const e = Kx(n.transition);
          return e && e.cssClass ? e : null;
        }
        return h;
      },
      D = e => {
        const t = d ? Number(d[e]) : NaN;
        return Number.isFinite(t) && t >= 0 ? t : e * ((null === h || void 0 === h ? void 0 : h.delayBase) || .06);
      };
    let F = 0;
    const x = (e, t, n) => {
        const r = f(t);
        if (!r) return e;
        const i = D(t);
        if ("char" === r.type) {
          const t = r.delayBase || .04;
          return (0, Ky.jsx)("span", {
            className: r.cssClass,
            style: {
              display: "inline-block"
            },
            children: ty(String(n)).map((n, r) => {
              const a = i + F++ * t;
              return (0, Ky.jsx)("span", {
                className: "char-span",
                style: g({
                  animationDelay: "".concat(a, "s")
                }, y(a)),
                children: o.cloneElement(e, {}, n)
              }, r);
            })
          });
        }
        return (0, Ky.jsx)("span", {
          className: r.cssClass,
          style: {
            display: "inline-block"
          },
          children: (0, Ky.jsx)("span", {
            className: "word-span",
            style: g({
              display: "inline-block",
              animationDelay: "".concat(i, "s")
            }, y(i)),
            children: e
          })
        });
      },
      b = !m && !Tn && !Rn.current,
      v = Qn.width || 360,
      E = Qn.height || 640,
      A = (e, n, o, r, i) => {
        var a;
        const s = "".concat(t, ":").concat(n),
          u = Ur[s] || null,
          c = b && (ei === s || oi.includes(s)),
          d = b && ei === s,
          p = w(o, s, u, (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (a = null === l || void 0 === l ? void 0 : l.end) && void 0 !== a ? a : (null === l || void 0 === l ? void 0 : l.start) || 0, u && u.transition),
          h = u && "number" === typeof u.dx ? u.dx : 0,
          f = u && "number" === typeof u.dy ? u.dy : 0,
          D = u && "number" === typeof u.scale && u.scale > 0 ? u.scale : 1,
          m = u && "number" === typeof u.rotation ? u.rotation : 0,
          F = u && "number" === typeof u.sizeMul && u.sizeMul > 0 ? u.sizeMul : 1;
        return (0, Ky.jsxs)("span", {
          "data-solo-key": s,
          "data-bp-main": "huge" === r ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: b ? e => Fd(e, s) : void 0,
          onTouchStart: b ? e => Fd(e, s) : void 0,
          style: g(g(g(g({
            display: "inline-block",
            position: "relative",
            transform: _$(h, f, D, m, v, E),
            transformOrigin: "center center"
          }, 1 !== F ? {
            fontSize: "".concat(F, "em")
          } : null), u && u.fontFamily ? {
            fontFamily: cF("'".concat(u.fontFamily, "', sans-serif"), o)
          } : null), u && u.textCase ? {
            textTransform: "none" === u.textCase ? "none" : u.textCase
          } : null), {}, {
            cursor: b ? "move" : "default",
            touchAction: "none",
            outline: c ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: b ? "auto" : "none"
          }),
          children: [p || x(e, n, o), d && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, s),
            onTouchStart: e => yd(e, s),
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
    return (0, Ky.jsx)(cw, {
      text: e,
      seed: t,
      layoutIndex: r,
      heroRange: i,
      accentSet: a,
      noHero: s,
      animate: e => !f(e),
      fontFamily: C.fontFamily || nw,
      highlightColor: C.color || JE,
      secondaryColor: C.scatterSecondaryColor || ew,
      hugeColor: C.scatterHugeColor || tw,
      wordDelays: d,
      wordColors: p,
      seekStyle: y,
      wrapWord: A
    }, t);
  }
  if (C.spotlight) {
    const t = C.color || dB,
      n = C.spotlightContextColor || pB,
      o = C.spotlightTuckColor || hB,
      r = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      i = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      a = j$(r, Ur, i.length) || sJ(C.miniHighlightPick, i.length) || void 0,
      s = Array.isArray(null === l || void 0 === l ? void 0 : l.words) ? l.words : null,
      u = s && s.length === i.length ? s.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === l || void 0 === l ? void 0 : l.start) || 0))) : null,
      c = !m && !Tn && !Rn.current,
      d = Qn.width || 360,
      p = Qn.height || 640,
      h = (e, t, n, o, i) => {
        var a;
        const s = "".concat(r, ":").concat(t),
          u = Ur[s] || null,
          h = c && ei === s,
          f = w(n, s, u, (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (a = null === l || void 0 === l ? void 0 : l.end) && void 0 !== a ? a : (null === l || void 0 === l ? void 0 : l.start) || 0, u && u.transition),
          D = u && "number" === typeof u.dx ? u.dx : 0,
          m = u && "number" === typeof u.dy ? u.dy : 0,
          F = u && "number" === typeof u.scale && u.scale > 0 ? u.scale : 1,
          x = u && "number" === typeof u.rotation ? u.rotation : 0,
          y = u && "number" === typeof u.sizeMul && u.sizeMul > 0 ? u.sizeMul : 1;
        return (0, Ky.jsxs)("span", {
          "data-solo-key": s,
          "data-bp-main": o ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: c ? e => Fd(e, s) : void 0,
          onTouchStart: c ? e => Fd(e, s) : void 0,
          style: g(g(g(g(g({
            display: "inline-block",
            position: "relative",
            transform: _$(D, m, F, x, d, p),
            transformOrigin: "center center"
          }, 1 !== y ? {
            fontSize: "".concat(y, "em")
          } : null), u && u.color ? {
            color: u.color,
            WebkitTextFillColor: u.color
          } : null), u && u.fontFamily ? {
            fontFamily: cF("'".concat(u.fontFamily, "', sans-serif"), n)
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
          children: [f || e, h && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, s),
            onTouchStart: e => yd(e, s),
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
    return (0, Ky.jsx)(mB, {
      text: e,
      heroColor: t,
      contextColor: n,
      tuckColor: o,
      heroPick: a,
      wordDelays: u,
      wrapWord: h
    }, r);
  }
  if (C.sticker) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      o = j$(t, Ur, n.length) || sJ(C.miniHighlightPick, n.length) || void 0,
      r = Array.isArray(null === l || void 0 === l ? void 0 : l.words) ? l.words : null,
      i = r && r.length === n.length ? r.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === l || void 0 === l ? void 0 : l.start) || 0))) : null,
      a = !m && !Tn && !Rn.current,
      s = Qn.width || 360,
      u = Qn.height || 640,
      c = n.map((e, n) => {
        var o;
        return (null === (o = Ur["".concat(t, ":").concat(n)]) || void 0 === o ? void 0 : o.color) || null;
      }),
      d = (e, n, o, r, i) => {
        var c;
        const d = "".concat(t, ":").concat(n),
          p = Ur[d] || null,
          h = a && ei === d,
          f = w(o, d, p, (null === l || void 0 === l ? void 0 : l.start) || 0, null !== (c = null === l || void 0 === l ? void 0 : l.end) && void 0 !== c ? c : (null === l || void 0 === l ? void 0 : l.start) || 0, p && p.transition),
          D = p && "number" === typeof p.dx ? p.dx : 0,
          m = p && "number" === typeof p.dy ? p.dy : 0,
          F = p && "number" === typeof p.scale && p.scale > 0 ? p.scale : 1,
          x = p && "number" === typeof p.rotation ? p.rotation : 0,
          y = p && "number" === typeof p.sizeMul && p.sizeMul > 0 ? p.sizeMul : 1;
        return (0, Ky.jsxs)("span", {
          "data-solo-key": d,
          "data-bp-main": r ? "1" : void 0,
          "data-bp-unit": "1",
          onMouseDown: a ? e => Fd(e, d) : void 0,
          onTouchStart: a ? e => Fd(e, d) : void 0,
          style: g(g(g({
            display: "inline-block",
            position: "relative",
            transform: _$(D, m, F, x, s, u),
            transformOrigin: "center center"
          }, 1 !== y ? {
            fontSize: "".concat(y, "em")
          } : null), p && p.fontFamily ? {
            fontFamily: cF("'".concat(p.fontFamily, "', sans-serif"), o)
          } : null), {}, {
            cursor: a ? "move" : "default",
            touchAction: "none",
            outline: h ? "1.5px dashed rgba(124,58,237,0.95)" : "none",
            outlineOffset: "2px",
            borderRadius: "3px",
            pointerEvents: a ? "auto" : "none"
          }),
          children: [f || e, h && (0, Ky.jsx)("span", {
            "data-export-exclude": "1",
            onMouseDown: e => yd(e, d),
            onTouchStart: e => yd(e, d),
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
    return (0, Ky.jsx)(yw, {
      text: e,
      fontFamily: C.fontFamily || Dw,
      fillColor: C.color || dw,
      paperColor: C.stickerPaperColor || pw,
      outlineColor: C.stickerOutlineColor || hw,
      shadowColor: C.stickerShadowColor || fw,
      heroPick: o,
      wordDelays: i,
      wordColors: c,
      wrapWord: d
    }, t);
  }
  if (C.ransom) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none";
    return (0, Ky.jsx)(lb, {
      text: e,
      animate: !!C.ransomAnimate,
      seed: C.ransomSeed || 0
    }, t);
  }
  if (C.tornPaper) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = C.fontFamily || "Archivo Black",
      o = C.color || Bw,
      r = C.tornPaperColor || Sw,
      i = C.tornShadowColor || jw,
      a = C.textCase || "none",
      s = e => "uppercase" === a ? e.toUpperCase() : "lowercase" === a ? e.toLowerCase() : "capitalize" === a ? e.replace(/(^|\s+)(\S)/g, (e, t, n) => t + n.toUpperCase()) : e,
      u = (e, t, a, s) => (0, Ky.jsx)("span", {
        className: a,
        style: s,
        children: (0, Ky.jsx)(Iw, {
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
      return (0, Ky.jsx)("span", {
        className: c.cssClass,
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center"
        },
        children: d.map((t, r) => (0, Ky.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: ty(s(t)).map((t, i) => {
            const a = e++ * n;
            return " " === t ? (0, Ky.jsx)("span", {
              className: "char-span",
              style: g({
                display: "inline-block",
                width: "0.25em",
                animationDelay: "".concat(a, "s")
              }, y(a))
            }, "".concat(r, "_").concat(i)) : u(t, "".concat(r, "_").concat(i), "char-span", g({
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
    return M((0, Ky.jsx)(Iw, {
      text: e,
      fontFamily: n,
      fillColor: o,
      paperColor: r,
      shadowColor: i,
      textCase: a
    }, t));
  }
  if (C.girly) {
    const t = C.color || qw,
      n = Array.isArray(C.lineFonts) ? C.lineFonts : Gw,
      o = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      r = C.textCase || "none",
      i = String(e).replace(/\n/g, " ").split(/\s+/).filter(Boolean),
      a = j$(o, Ur, i.length) || sJ(C.miniHighlightPick, i.length) || void 0,
      s = Array.isArray(null === l || void 0 === l ? void 0 : l.words) ? l.words : null,
      u = s && s.length === i.length ? s.map(e => Math.max(0, (Number(e.start) || 0) - (Number(null === l || void 0 === l ? void 0 : l.start) || 0))) : null;
    return (0, Ky.jsx)(Qw, {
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
  if (C.bubble) {
    const t = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      n = C.color || "#ffdaec",
      r = xE(C),
      i = C.textCase || "capitalize",
      a = e => "uppercase" === i ? e.toUpperCase() : "lowercase" === i ? e.toLowerCase() : "capitalize" === i ? e.replace(/(^|\s+)(\S)/g, (e, t, n) => t + n.toUpperCase()) : e,
      s = (e, t, o, i) => (0, Ky.jsx)("span", {
        className: o,
        style: i,
        children: (0, Ky.jsx)($E, {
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
      return (0, Ky.jsx)("span", {
        className: c.cssClass,
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center"
        },
        children: u.map((t, o) => (0, Ky.jsx)("span", {
          style: {
            display: "block",
            whiteSpace: "nowrap"
          },
          children: ty(a(t)).map((t, r) => {
            const i = e++ * n;
            return " " === t ? (0, Ky.jsx)("span", {
              className: "char-span",
              style: g({
                display: "inline-block",
                width: "0.32em",
                animationDelay: "".concat(i, "s")
              }, y(i))
            }, "".concat(o, "_").concat(r)) : s(t, "".concat(o, "_").concat(r), "char-span", g({
              verticalAlign: "baseline",
              animationDelay: "".concat(i, "s")
            }, y(i)));
          })
        }, o))
      }, "".concat(t, "_").concat(c.id));
    }
    if (I) {
      const e = (null === l || void 0 === l ? void 0 : l.start) || 0,
        n = c.delayBase || .06;
      let r = 0;
      return (0, Ky.jsx)("span", {
        className: c.cssClass,
        style: {
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center"
        },
        children: u.map((t, i) => {
          const u = a(t).split(/\s+/).filter(Boolean),
            c = (null === l || void 0 === l ? void 0 : l.lineWords) && l.lineWords[i] || null;
          return (0, Ky.jsx)("span", {
            style: {
              display: "block",
              whiteSpace: "nowrap"
            },
            children: u.map((t, a) => {
              const l = c && c[a] ? Math.max(0, c[a].start - e) : r * n;
              return r += 1, (0, Ky.jsxs)(o.Fragment, {
                children: [s(t, "wu".concat(i, "_").concat(a), "word-span", g({
                  verticalAlign: "baseline",
                  animationDelay: "".concat(l, "s")
                }, y(l))), a < u.length - 1 ? (0, Ky.jsx)("span", {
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
    return M((0, Ky.jsx)($E, {
      text: e,
      fillColor: n,
      outlineColor: r,
      textCase: i
    }, t));
  }
  if (C.popupChat) {
    const t = C.popupChatColor || "#5EE5AC",
      n = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      o = "left" === C.popupChatDirection ? " popup-chat-flipped" : "";
    return (0, Ky.jsx)("span", {
      className: "popup-chat-wrapper".concat(o),
      style: g({
        "--pc-color": t
      }, y(.05)),
      children: e
    }, n);
  }
  if (C.notificationBanner) {
    const t = QE(C.notifAppType || "instagram"),
      n = C.notifSenderName || t.appName,
      o = (null === l || void 0 === l ? void 0 : l.blockId) && D[l.blockId] || C.notifDefaultTransition || "notif-slide-down",
      r = Kx(o),
      i = (null === r || void 0 === r ? void 0 : r.cssClass) || "anim-notif-slide-down",
      a = (null === l || void 0 === l ? void 0 : l.blockId) || "none",
      s = "".concat(a, "_").concat(o),
      u = t.gradient ? {
        background: t.gradient
      } : {
        background: t.bg
      };
    return (0, Ky.jsxs)("div", {
      className: "notif-wrapper ".concat(i),
      style: y(.05) || void 0,
      children: [(0, Ky.jsx)("div", {
        className: "notif-icon-tile",
        style: u,
        children: (0, Ky.jsx)("svg", {
          viewBox: t.viewBox,
          xmlns: "http://www.w3.org/2000/svg",
          fill: t.fg,
          children: (0, Ky.jsx)("path", {
            d: t.path
          })
        })
      }), (0, Ky.jsxs)("div", {
        className: "notif-body",
        children: [(0, Ky.jsxs)("div", {
          className: "notif-row-top",
          children: [(0, Ky.jsx)("span", {
            className: "notif-sender",
            children: n
          }), (0, Ky.jsx)("span", {
            className: "notif-time",
            children: "now"
          })]
        }), (0, Ky.jsx)("span", {
          className: "notif-text",
          children: e
        })]
      })]
    }, s);
  }
  const Fe = (null === l || void 0 === l ? void 0 : l.blockId) || (null === (i = f.current) || void 0 === i ? void 0 : i.blockId) || "none";
  return zc(e, c, Fe, s);
};
return original(text,{block,settings,captionScale:context.scale || 1,transition:context.transition || null,wordByWord:false,transitionAssignments:{},overlayEditable:false,isOverlay:false});
}

export function splitCaptionText(text,theme) {
 const Os=theme,Ur={},Gr={},Xr={},Ze=[];
 const original=function (e, t) {
  var n;
  let o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
    r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
    i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
  if (!e) return [];
  const a = e.trim().split(/\s+/);
  if (!a.length) return [];
  const s = t || Os,
    l = Math.max(1, parseInt((null === s || void 0 === s ? void 0 : s.linesPerBlock) || 1, 10)),
    u = (e, t) => {
      if (null == o) return e;
      return N$(e.flat(), "blk_".concat(o, "_").concat(t + r), Ur) || e;
    },
    c = e => {
      if (l <= 1) return e;
      const t = [];
      for (let n = 0; n < e.length; n += l) t.push(e.slice(n, n + l).join("\n"));
      return t;
    };
  if (null !== s && void 0 !== s && s.gamer) {
    if ("word" === (s.gamerMode || "word")) return a;
    const t = [];
    let n = [],
      o = 0;
    for (const e of a) {
      if (0 === n.length) {
        n = [e], o = e.length;
        continue;
      }
      const r = e.length + 1;
      n.length < 3 && o + r <= 15 ? (n.push(e), o += r) : (t.push(n.join(" ")), n = [e], o = e.length);
    }
    return n.length && t.push(n.join(" ")), t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.spark) {
    const t = MX(a, e => e),
      n = [];
    for (let e = 0; e < t.length; e += 3) {
      const o = p(TX(t.slice(e, e + 3)), 3),
        r = o[0],
        i = o[1],
        a = o[2],
        s = u([r, i, a], n.length);
      n.push(s.map(e => e.join(" ")).join("\n"));
    }
    return n.length ? n : [e];
  }
  if (null !== s && void 0 !== s && s.crazy2) {
    const t = hk(a, e => e).map((e, t) => u(e, t).map(e => e.join(" ")).join("\n"));
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.crazy) {
    const t = [];
    for (let e = 0; e < a.length; e += 3) {
      const n = a.slice(e, e + 3);
      let o = "",
        r = "",
        i = "";
      1 === n.length ? r = n[0] : 2 === n.length ? (o = n[0], r = n[1]) : (o = n[0], r = n[1], i = n[2]);
      const s = u([o ? [o] : [], r ? [r] : [], i ? [i] : []], t.length);
      t.push(s.map(e => e.join(" ")).join("\n"));
    }
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.podcast) {
    const t = jX(a, e => e, "ov_podcast_".concat(o || "x")).map(e => e.lines.map(e => e.join(" ")).join("\n"));
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.discipline) return ZX(a, e => e).map(e => YX(e).map(e => e.join(" ")).join("\n"));
  if (null !== s && void 0 !== s && s.slam) return Pj(a, e => e).map(e => Nj(e).map(e => e.join(" ")).join("\n"));
  if (null !== s && void 0 !== s && s.kinetic) return yj(a, e => e).map(e => bj(e).map(e => e.join(" ")).join("\n"));
  if (null !== s && void 0 !== s && s.punch) {
    const e = null != o ? Gr[o] : null;
    return NB(a, s.punchSeed || 0, e || null).map((e, t) => {
      const n = WB(e).flat();
      return ((null != o ? HB(n, Xr["blk_".concat(o, "_").concat(t + r)]) : null) || WB(e)).map(e => e.join(" ")).join("\n");
    });
  }
  if (null !== s && void 0 !== s && s.redWipe) return ZS(a, s.redWipeSeed || 0).map(e => YS(e).map(e => e.join(" ")).join("\n"));
  if (null !== s && void 0 !== s && s.impactGlow) return BS(a, s).map(e => SS(e).map(e => e.join(" ")).join("\n"));
  if (null !== s && void 0 !== s && s.creator4) {
    const t = [];
    for (const e of Kb(a)) {
      const n = [...e.line1, ...e.line2];
      if (!n.length) continue;
      i && i.push(n);
      const a = null != o ? j$("blk_".concat(o, "_").concat(t.length + r), Ur, n.length) : null,
        s = a ? n.slice(a[0], a[1] + 1) : e.line1,
        l = a ? n.filter((e, t) => t < a[0] || t > a[1]) : e.line2;
      t.push(l.length ? "".concat(s.join(" "), "\n").concat(l.join(" ")) : s.join(" "));
    }
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.creator3) {
    const t = e => String(e).replace(/[^a-zA-Z0-9]/g, "").length,
      n = [];
    let s = 0;
    for (; s < a.length;) {
      let e = s;
      for (; e < a.length && t(a[e]) < 4 && e - s < 2;) e += 1;
      (e >= a.length || t(a[e]) < 4) && (e = s);
      const l = a.slice(s, e),
        u = a[e],
        c = a.slice(e + 1, e + 1 + Math.max(0, 2 - l.length)),
        d = s;
      s = e + 1 + c.length;
      const h = a.slice(d, s);
      i && i.push(h);
      const f = null != o ? j$("blk_".concat(o, "_").concat(n.length + r), Ur, h.length) : null;
      if (f) {
        const e = p(f, 2),
          t = e[0],
          o = e[1],
          r = h.slice(t, o + 1),
          i = h.filter((e, n) => n < t || n > o);
        n.push(i.length ? "".concat(r.join(" "), "\n").concat(i.join(" ")) : r.join(" "));
        continue;
      }
      const D = [...l, ...c];
      n.push(D.length ? "".concat(u, "\n").concat(D.join(" ")) : u);
    }
    return n.length ? n : [e];
  }
  if (null !== s && void 0 !== s && s.cyber || null !== s && void 0 !== s && s.editor) {
    const t = null !== s && void 0 !== s && s.editor ? 4 : 3,
      n = (e, t, n) => {
        const o = [];
        let r = 0,
          i = e;
        for (; i < a.length && o.length < t;) {
          const e = a[i],
            t = r + e.length + (o.length > 0 ? 1 : 0);
          if (o.length > 0 && t > n) break;
          o.push(e), r = t, i += 1;
        }
        return {
          take: o,
          nextIdx: i
        };
      },
      o = [];
    let r = 0;
    for (; r < a.length;) {
      const e = n(r, t, 15);
      r = e.nextIdx;
      const i = n(r, t, 15);
      r = i.nextIdx;
      const a = e.take.join(" "),
        s = i.take.join(" ");
      o.push(s ? "".concat(a, "\n").concat(s) : a);
    }
    return o.length ? o : [e];
  }
  if (null !== s && void 0 !== s && s.scriptMix) {
    const t = [];
    for (const e of yv(a, e => e, s)) e.words.length && (i && i.push(e.words.slice()), t.push(e.words.join(" ")));
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.gilded) {
    const t = [];
    for (const e of Sv(a, e => e)) e.words.length && (i && i.push(e.words.slice()), t.push(e.words.join(" ")));
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.dynLuxe) {
    const t = [];
    for (const e of QC(a, e => e)) e.words.length && (i && i.push(e.words.slice()), t.push(e.words.join(" ")));
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.dynDoctor) {
    const t = [];
    for (const e of SC(a, e => e)) e.words.length && (i && i.push(e.words.slice()), t.push(e.words.join(" ")));
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.dynClassic) {
    const t = [];
    for (const e of pC(a, e => e)) e.words.length && (i && i.push(e.words.slice()), t.push(e.words.join(" ")));
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.dynCreator) {
    const t = [];
    for (const e of Vv(a, e => e)) e.words.length && (i && i.push(e.words.slice()), t.push(e.words.join(" ")));
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.dynPoster) {
    const t = [];
    for (const e of cE(a, e => e)) e.words.length && (i && i.push(e.words.slice()), t.push(e.words.join(" ")));
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.dynSimple) {
    const t = [];
    for (const e of VF(a, e => e)) e.words.length && (i && i.push(e.words.slice()), t.push(e.words.join(" ")));
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.dynEstate) {
    const t = [];
    for (const e of Ox(a, e => e)) e.words.length && (i && i.push(e.words.slice()), t.push(e.words.join(" ")));
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.estateTri) {
    const t = [];
    let n = 0;
    for (const e of AF(a, e => e)) {
      const a = [...e.line1, ...e.line2, ...e.main];
      i && i.push(a);
      const s = null != o ? j$("blk_".concat(o, "_").concat(n + r), Ur, a.length) : null,
        l = s ? wF(a, s[0], e => e) : e;
      t.push(kF(l).map(e => e.join(" ")).join("\n")), n += 1;
    }
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.estate) {
    if (Math.max(1, parseInt((null === s || void 0 === s ? void 0 : s.linesPerBlock) || 2, 10)) <= 1) {
      const t = DJ(s),
        n = [];
      for (let e = 0; e < a.length; e += t) n.push(a.slice(e, e + t).join(" "));
      return n.length ? n : [e];
    }
    const t = 4,
      n = 5,
      l = e => String(e).replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u0890-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDB\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7DD-\uA7F0\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD3F\uDD5A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC8-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDDAF\uDDDC-\uDDDF\uDDEA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD88E-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDE9F\uDEB9\uDEBA\uDED4-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFF1\uDFF7-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD1F-\uDD7F\uDDF3-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDEBF\uDEDF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5-\uDEFD\uDF00-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEAE\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD88D[\uDC7A-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "").length,
      u = [];
    let c = 0;
    for (; c < a.length;) {
      const e = a.slice(c, c + (1 + n));
      c += e.length;
      let s = e.findIndex(e => l(e) >= t);
      s < 0 && (s = 0, e.forEach((t, n) => {
        l(t) > l(e[s]) && (s = n);
      })), i && i.push(e.slice());
      const d = p((null != o ? j$("blk_".concat(o, "_").concat(u.length + r), Ur, e.length) : null) || [s, s], 2),
        h = d[0],
        f = d[1],
        D = e.slice(h, f + 1),
        m = e.filter((e, t) => t < h || t > f);
      u.push(m.length ? "".concat(D.join(" "), "\n").concat(m.join(" ")) : D.join(" "));
    }
    return u.length ? u : [e];
  }
  if (null !== s && void 0 !== s && s.story) {
    const t = Yk(a, e => e, s.maxWordsPerChunk).map(e => [e.line1.join(" "), e.line2.join(" ")].filter(Boolean).join("\n"));
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.vogue) {
    const t = B_(a, e => e, s.maxWordsPerChunk).map(e => S_(e).map(e => e.join(" ")).join("\n"));
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.creator2) {
    const t = (e, t, n) => {
        const o = [];
        let r = 0,
          i = e;
        for (; i < a.length && o.length < t;) {
          const e = a[i],
            t = r + e.length + (o.length > 0 ? 1 : 0);
          if (o.length > 0 && t > n) break;
          o.push(e), r = t, i += 1;
        }
        return {
          take: o,
          nextIdx: i
        };
      },
      n = [];
    let o = 0;
    for (; o < a.length;) {
      const e = t(o, 2, 12);
      o = e.nextIdx;
      const r = t(o, 4, 22);
      o = r.nextIdx;
      const i = e.take.join(" "),
        a = r.take.join(" ");
      n.push(a ? "".concat(i, "\n").concat(a) : i);
    }
    return n.length ? n : [e];
  }
  if (null !== s && void 0 !== s && s.creator) {
    const t = 13,
      n = [];
    let o = 0;
    for (; o < a.length;) {
      const e = [];
      let r = 0;
      for (; o < a.length && e.length < 3;) {
        const n = a[o],
          i = r + n.length + (e.length > 0 ? 1 : 0);
        if (e.length > 0 && i > t) break;
        e.push(n), r = i, o += 1;
      }
      e.length && n.push(e.join(" "));
    }
    return c(n.length ? n : [e]);
  }
  if (null !== s && void 0 !== s && s.cook) {
    const t = "word" === (s.cookLayout || "word") ? 1 : 3,
      n = [];
    let o = 0;
    for (; o < a.length;) {
      const e = [];
      for (; o < a.length && e.length < t;) e.push(a[o]), o += 1;
      e.length && n.push(e.join(" "));
    }
    return n.length ? n : [e];
  }
  if (null !== s && void 0 !== s && s.hind) {
    const t = [];
    let n = 0,
      o = 0;
    const r = 20;
    for (; n < a.length;) {
      const e = Nw(o, 7) % 2 === 0,
        i = 3 + Nw(o, 11) % 2,
        s = 2 + Nw(o, 13) % 2,
        l = e ? s : i,
        u = e => {
          const t = [];
          let o = 0;
          for (; n < a.length && t.length < e && !(t.length > 0 && o + a[n].length > r);) t.push(a[n]), o += a[n].length, n += 1;
          return t;
        },
        c = u(e ? i : s),
        d = u(l),
        p = [c.join(" "), d.join(" ")].filter(e => e.length > 0);
      if (0 === p.length) break;
      t.push(p.join("\n")), o += 1;
    }
    return t.length ? t : [e];
  }
  if (null !== s && void 0 !== s && s.boxed) {
    const t = Math.max(1, parseInt(s.minWordsPerChunk || 2, 10)),
      n = Math.max(t, parseInt(s.maxWordsPerChunk || 3, 10)),
      o = 5,
      r = [];
    let i = 0;
    for (; i < a.length;) {
      const e = a.length - i;
      let s = Math.min(n, e);
      e > n && e - s === 1 && t < n && (s = Math.max(t, n - 1));
      let l = s;
      for (; l > t && a[i + l - 1].length < o;) l -= 1;
      if (l < t && (l = t), a[i + l - 1] && a[i + l - 1].length < o && l < e) {
        let t = l;
        for (; t < Math.min(n, e) && a[i + t - 1].length < o;) t += 1;
        l = t;
      }
      s = Math.max(1, Math.min(l, e)), r.push(a.slice(i, i + s).join(" ")), i += s;
    }
    return c(r.length ? r : [e]);
  }
  if (null !== s && void 0 !== s && s.fixedChunking) {
    const t = Math.max(1, parseInt(s.minWordsPerChunk || 2, 10)),
      n = Math.max(t, parseInt(s.maxWordsPerChunk || 3, 10)),
      o = [];
    let r = 0;
    for (; r < a.length;) {
      const e = a.length - r;
      let i = e <= n ? e : n;
      e > n && e - i === 1 && t < n && (i = Math.max(t, n - 1)), o.push(a.slice(r, r + i).join(" ")), r += i;
    }
    return c(o.length ? o : [e]);
  }
  const d = (null === (n = Ze.current) || void 0 === n ? void 0 : n.clientWidth) || 360,
    h = t || Os || {},
    f = Math.round(h.fontSize || 36),
    D = Math.round(1.15 * f),
    m = {
      Impact: .55,
      Arial: .5,
      Helvetica: .5
    }[h.fontFamily] || .5,
    g = .9 * d,
    F = [];
  let x = [],
    y = 0;
  for (const p of a) {
    const e = x.length > 0 ? D * m : 0,
      t = p.length * D * m;
    y + e + t <= g ? (x.push(p), y += e + t) : (x.length > 0 && F.push(x.join(" ")), x = [p], y = t);
  }
  return x.length > 0 && F.push(x.join(" ")), c(F.length ? F : [e]);
};
 return original(text,theme);
}
export function drawEstateLayer(canvas, video, backdrop='#15222b') {
 const text=canvas.getAttribute('data-estate-text');if(!text)return;
 const css=getComputedStyle(canvas),em=parseFloat(css.fontSize)||40;
 const width=Math.max(1,Math.round(parseFloat(css.width)||canvas.getBoundingClientRect().width));
 const height=Math.max(1,Math.round(parseFloat(css.height)||em*1.75));
 canvas.width=width*2;canvas.height=height*2;
 const ctx=canvas.getContext('2d');if(!ctx)return;
 let fontSize=Math.round(em*1.32*2);const family=canvas.getAttribute('data-estate-fontfam')||css.fontFamily||'Montserrat';
 ctx.font='900 '+fontSize+'px '+family;
 const measured=ctx.measureText(text);if(measured.width>width*1.9)fontSize=Math.max(2,Math.floor(fontSize*(width*1.9/measured.width)));
 const light=ex(canvas.getAttribute('data-estate-light')||'#ebebeb'),dark=ex(canvas.getAttribute('data-estate-dark')||'#3a88fe');
 const rect=canvas.getBoundingClientRect(),vr=video?.getBoundingClientRect();
 bx(ctx,{text,cx:width,baselineY:Math.round(height*2*.72),font:'900 '+fontSize+'px '+family,light,dark,width:width*2,height:height*2,
 drawBackground:c=>{if(video&&video.readyState>=2&&vr?.width&&vr?.height){const ratio=Math.max(vr.width/video.videoWidth,vr.height/video.videoHeight),ox=(vr.width-video.videoWidth*ratio)/2,oy=(vr.height-video.videoHeight*ratio)/2;c.drawImage(video,(rect.left-vr.left-ox)/ratio,(rect.top-vr.top-oy)/ratio,rect.width/ratio,rect.height/ratio,0,0,width*2,height*2);}else{c.fillStyle=backdrop;c.fillRect(0,0,width*2,height*2);}}});
}
export function buildCaptionBlocks(input, theme) {
 const words=input.map(w=>({word:w.word ?? w.text,start:w.start,end:w.end}));
 let groups;
 const take=w=>w.word;
 if(theme.dynLuxe)groups=QC(words,take);
 else if(theme.dynDoctor)groups=SC(words,take);
 else if(theme.dynClassic)groups=pC(words,take);
 else if(theme.dynCreator)groups=Vv(words,take);
 else if(theme.dynPoster)groups=cE(words,take);
 else if(theme.dynSimple)groups=VF(words,take);
 else if(theme.dynEstate)groups=Ox(words,take);
 else if(theme.scriptMix)groups=yv(words,take,theme);
 else if(theme.gilded)groups=Sv(words,take);
 else {
   let cursor=0;
   return splitCaptionText(words.map(w=>w.word).join(' '),theme).map((text,i)=>{
    const lines=String(text).split('\n');const count=lines.join(' ').split(/\s+/).filter(Boolean).length;
    const group=words.slice(cursor,cursor+count);cursor+=count;let offset=0;
    const lineWords=lines.map(line=>{const n=line.split(/\s+/).filter(Boolean).length;const row=group.slice(offset,offset+n);offset+=n;return row;});
    return {text,words:group,lineWords,blockId:'caption-'+i,theme,themeId:theme.id,start:group[0]?.start??0,end:group[group.length-1]?.end??0};
   }).filter(b=>b.words.length);
 }
 return groups.filter(g=>g.words?.length).map((g,i)=>({blockId:'caption-'+i,theme,themeId:theme.id,dynLayout:g.layout,smLayout:g.layout,layoutIndex:g.layout,words:g.words,lineWords:[g.words],start:g.words[0].start,end:g.words[g.words.length-1].end,text:g.words.map(w=>w.word).join(' ')}));
}
