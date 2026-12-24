// Building blocks for the scenes. Units are metres, y is up.
const rad = Math.PI / 180;
window.Kit = () => {
  const p = [], push = (ty, m, yaw, c, r, h, col, e, a, b) => { p.push({ d: [ty, m, Math.cos(yaw * rad), Math.sin(yaw * rad), ...c, r, ...h, 0, ...col.slice(0, 3), col[3] ?? 0, ...(e || [0, 0, 0, 0])], a, b }); };
  const ext = (c, h, yaw) => { const k = yaw ? Math.hypot(h[0], h[2]) : 0, e = [k || h[0], h[1], k || h[2]]; return [c.map((v, i) => v - e[i]), c.map((v, i) => v + e[i])]; };
  const K = {
    p,
    box: (x0, y0, z0, x1, y1, z1, m, col, o = {}) => { const c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], h = [Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2, Math.abs(z1 - z0) / 2]; push(0, m, o.yaw || 0, c, Math.min(o.bev ?? .006, ...h), h, col, o.e, ...ext(c, h, o.yaw)); },
    rbox: (x0, y0, z0, x1, y1, z1, r, m, col, o = {}) => { const c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], h = [Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2, Math.abs(z1 - z0) / 2]; push(1, m, o.yaw || 0, c, Math.min(r, ...h.map((v) => v * .98)), h, col, o.e, ...ext(c, h, o.yaw)); },
    cyl: (x, y0, z, r, y1, m, col, o = {}) => { const c = [x, (y0 + y1) / 2, z], h = [r, (y1 - y0) / 2, r]; push(5, m, 0, c, 0, h, col, o.e, ...ext(c, h)); },
    cap: (a, b, r, m, col, o = {}) => push(3, m, 0, a, r, b, col, o.e, a.map((v, i) => Math.min(v, b[i]) - r), a.map((v, i) => Math.max(v, b[i]) + r)),
    ell: (x, y, z, rx, ry, rz, m, col, o = {}) => push(4, m, o.yaw || 0, [x, y, z], 0, [rx, ry, rz], col, o.e, ...ext([x, y, z], [rx, ry, rz], o.yaw)),
    // a flat slab that slopes along z (slabX: long side on x) or along x (slabZ), from A up or down to B; thickness t sits on top
    slabX: (x0, x1, zA, yA, zB, yB, t, m, col, o = {}) => { const L = Math.hypot(zB - zA, yB - yA), sn = (yB - yA) / L, cs = (zB - zA) / L, c = [(x0 + x1) / 2, (yA + yB) / 2 + cs * t / 2, (zA + zB) / 2 - sn * t / 2], h = [(x1 - x0) / 2, t / 2, L / 2], e = [h[0], Math.abs(cs) * h[1] + Math.abs(sn) * h[2], Math.abs(sn) * h[1] + Math.abs(cs) * h[2]]; p.push({ d: [6, m, cs, sn, ...c, Math.min(o.bev ?? .006, h[1]), ...h, 0, ...col.slice(0, 3), col[3] ?? 0, ...(o.e || [0, 0, 0, 0])], a: c.map((v, i) => v - e[i]), b: c.map((v, i) => v + e[i]) }); },
    slabZ: (z0, z1, xA, yA, xB, yB, t, m, col, o = {}) => { const L = Math.hypot(xB - xA, yB - yA), sn = (yB - yA) / L, cs = (xB - xA) / L, c = [(xA + xB) / 2 - sn * t / 2, (yA + yB) / 2 + cs * t / 2, (z0 + z1) / 2], h = [L / 2, t / 2, (z1 - z0) / 2], e = [Math.abs(cs) * h[0] + Math.abs(sn) * h[1], Math.abs(sn) * h[0] + Math.abs(cs) * h[1], h[2]]; p.push({ d: [7, m, cs, sn, ...c, Math.min(o.bev ?? .006, h[1]), ...h, 0, ...col.slice(0, 3), col[3] ?? 0, ...(o.e || [0, 0, 0, 0])], a: c.map((v, i) => v - e[i]), b: c.map((v, i) => v + e[i]) }); },
    path: (pts, r, m, col, o) => { for (let i = 1; i < pts.length; i++) K.cap(pts[i - 1], pts[i], r, m, col, o); },
  };
  let s = 7; K.rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  // a small olive tree or a few sprigs in a vase: curved branches off the stem, slim leaves in pairs along each, every leaf tilted its own way
  K.leaf = (x, y, z, l, yaw, pitch, col) => { const R = l / 2; push(4, 2, yaw / rad, [x, y, z], pitch, [l * .165, l * .022, R], col, [.45, 0, 0, 0], [x - R, y - R, z - R], [x + R, y + R, z + R]); };
  K.plant = (x, y, z, h, w, n, col = [.10, .17, .06]) => {
    const B = Math.max(7, Math.round(n / 4.6)), L = .066 + .062 * Math.min(h, 1), th = .0022 + .0028 * h;
    for (let b = 0; b < B; b++) {
      const a = b * 2.4 + K.rnd() * .7, t = (b + .5) / B, y0 = y + h * .62 * t, out = w * (.62 + .5 * K.rnd()) * (1 - .55 * t * t), up = h * (.20 + .24 * K.rnd() + .1 * t);
      const at = (s) => [x + Math.cos(a) * out * s, y0 + up * (1.35 * s - .35 * s * s), z + Math.sin(a) * out * s];
      K.path([at(0), at(.35), at(.7), at(1)], th, 1, [.23, .185, .12, 1]);
      const m = Math.round(13 + 6 * K.rnd());
      for (let i = 0; i < m; i++) { const s = .22 + .8 * i / (m - 1), [px, py, pz] = at(s), l = L * (.75 + .45 * K.rnd()), g = a + (i % 2 ? 1 : -1) * (.45 + .6 * K.rnd()) * (i === m - 1 ? .1 : 1), pi = .55 - 1.1 * K.rnd(), c = Math.cos(pi) * l * .5, q = .7 + .75 * K.rnd(), pale = K.rnd() < .22 ? 1.5 : 1; K.leaf(px + Math.cos(g) * c, py + Math.sin(pi) * l * .5, pz + Math.sin(g) * c, l, Math.PI / 2 - g, pi, [col[0] * q * pale, col[1] * q * (pale > 1 ? 1.35 : 1), col[2] * q * (pale > 1 ? 1.9 : 1)]); }
    }
  };
  return K;
};
// a soft area light at c, pointed at t
window.aim = (c, t, w, h, e) => { const n = t.map((v, i) => v - c[i]), l = Math.hypot(...n), f = n.map((v) => v / l), a = Math.abs(f[1]) > .95 ? [0, 0, 1] : [0, 1, 0], X = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], u = X(a, f), m = Math.hypot(...u), U = u.map((v) => v / m), V = X(f, U); return [c, U.map((v) => v * w), V.map((v) => v * h), e]; };
window.OAK = [.60, .42, .25]; window.WAL = [.27, .155, .085]; window.BRASS = [.83, .60, .27]; window.INK = [.035, .035, .036]; window.LINEN = [.68, .63, .55]; window.WHITE = [.80, .78, .74];
