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
    path: (pts, r, m, col, o) => { for (let i = 1; i < pts.length; i++) K.cap(pts[i - 1], pts[i], r, m, col, o); },
  };
  let s = 7; K.rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  K.plant = (x, y, z, h, w, n, col = [.10, .17, .06]) => { for (let i = 0; i < n; i++) { const a = K.rnd() * 6.28, t = K.rnd(), r = w * Math.sqrt(K.rnd()) * (.4 + .6 * Math.sin(t * 3)), q = .6 + K.rnd() * .8; K.ell(x + Math.cos(a) * r, y + h * (.15 + .85 * t), z + Math.sin(a) * r, .035 * q * (h + .5), .012 * (h + .5), .075 * q * (h + .5), 2, col.map((v) => v * (.6 + K.rnd() * .9)), { yaw: a / rad, e: [.5, 0, 0, 0] }); } };
  return K;
};
// a soft area light at c, pointed at t
window.aim = (c, t, w, h, e) => { const n = t.map((v, i) => v - c[i]), l = Math.hypot(...n), f = n.map((v) => v / l), a = Math.abs(f[1]) > .95 ? [0, 0, 1] : [0, 1, 0], X = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], u = X(a, f), m = Math.hypot(...u), U = u.map((v) => v / m), V = X(f, U); return [c, U.map((v) => v * w), V.map((v) => v * h), e]; };
window.OAK = [.60, .42, .25]; window.WAL = [.27, .155, .085]; window.BRASS = [.83, .60, .27]; window.INK = [.035, .035, .036]; window.LINEN = [.68, .63, .55]; window.WHITE = [.80, .78, .74];
