import { THREE } from './lib.js';

const { Line3: Bn, Mesh: Ce, Matrix4: De, Vector2: H, Ray: Vo, Box3: Vt, BufferAttribute: We, Plane: Zs, Vector3: b, Sphere: bi, BackSide: ei, FrontSide: es, Triangle: wi, DoubleSide: xi } = THREE;

const _E = 0, Q3 = 1, G3 = 2, Nx = 2, hp = 1.25, Ox = 1, dc = 6 * 4 + 4 + 4, Nd = 65535, H3 = Math.pow(2, -24), up = Symbol("SKIP_GENERATION");
function V3(i) {
	return i.index ? i.index.count : i.attributes.position.count;
}
function $o(i) {
	return V3(i) / 3;
}
function W3(i, e = ArrayBuffer) {
	return i > 65535 ? new Uint32Array(new e(4 * i)) : new Uint16Array(new e(2 * i));
}
function Y3(i, e) {
	if (!i.index) {
		const t = i.attributes.position.count, s = e.useSharedArrayBuffer ? SharedArrayBuffer : ArrayBuffer, n = W3(t, s);
		i.setIndex(new We(n, 1));
		for (let r = 0; r < t; r++) n[r] = r;
	}
}
function wE(i) {
	const e = $o(i), t = i.drawRange, s = t.start / 3, n = (t.start + t.count) / 3, r = Math.max(0, s), a = Math.min(e, n) - r;
	return [{
		offset: Math.floor(r),
		count: Math.floor(a)
	}];
}
function EE(i) {
	if (!i.groups || !i.groups.length) return wE(i);
	const e = [], t = new Set(), s = i.drawRange, n = s.start / 3, r = (s.start + s.count) / 3;
	for (const o of i.groups) {
		const l = o.start / 3, c = (o.start + o.count) / 3;
		t.add(Math.max(n, l));
		t.add(Math.min(r, c));
	}
	const a = Array.from(t.values()).sort((o, l) => o - l);
	for (let o = 0; o < a.length - 1; o++) {
		const l = a[o], c = a[o + 1];
		e.push({
			offset: Math.floor(l),
			count: Math.floor(c - l)
		});
	}
	return e;
}
function q3(i) {
	if (i.groups.length === 0) return false;
	const e = $o(i), t = EE(i).sort((r, a) => r.offset - a.offset), s = t[t.length - 1];
	s.count = Math.min(e - s.offset, s.count);
	let n = 0;
	return t.forEach(({ count: r }) => n += r), e !== n;
}
function dp(i, e, t, s, n) {
	let r = 1 / 0, a = 1 / 0, o = 1 / 0, l = -1 / 0, c = -1 / 0, h = -1 / 0, d = 1 / 0, u = 1 / 0, f = 1 / 0, p = -1 / 0, A = -1 / 0, m = -1 / 0;
	for (let g = e * 6, x = (e + t) * 6; g < x; g += 6) {
		const v = i[g + 0], y = i[g + 1], S = v - y, w = v + y;
		S < r && (r = S);
		w > l && (l = w);
		v < d && (d = v);
		v > p && (p = v);
		const C = i[g + 2], M = i[g + 3], E = C - M, _ = C + M;
		E < a && (a = E);
		_ > c && (c = _);
		C < u && (u = C);
		C > A && (A = C);
		const I = i[g + 4], P = i[g + 5], D = I - P, L = I + P;
		D < o && (o = D);
		L > h && (h = L);
		I < f && (f = I);
		I > m && (m = I);
	}
	s[0] = r;
	s[1] = a;
	s[2] = o;
	s[3] = l;
	s[4] = c;
	s[5] = h;
	n[0] = d;
	n[1] = u;
	n[2] = f;
	n[3] = p;
	n[4] = A;
	n[5] = m;
}
function X3(i, e = null, t = null, s = null) {
	const n = i.attributes.position, r = i.index ? i.index.array : null, a = $o(i), o = n.normalized;
	let l;
	e === null ? (l = new Float32Array(a * 6 * 4), t = 0, s = a) : (l = e, t = t || 0, s = s || a);
	const c = n.array, h = n.offset || 0;
	let d = 3;
	n.isInterleavedBufferAttribute && (d = n.data.stride);
	const u = [
		"getX",
		"getY",
		"getZ"
	];
	for (let f = t; f < t + s; f++) {
		const p = f * 3, A = f * 6;
		let m = p + 0, g = p + 1, x = p + 2;
		r && (m = r[m], g = r[g], x = r[x]);
		o || (m = m * d + h, g = g * d + h, x = x * d + h);
		for (let v = 0; v < 3; v++) {
			let y, S, w;
			o ? (y = n[u[v]](m), S = n[u[v]](g), w = n[u[v]](x)) : (y = c[m + v], S = c[g + v], w = c[x + v]);
			let C = y;
			S < C && (C = S);
			w < C && (C = w);
			let M = y;
			S > M && (M = S);
			w > M && (M = w);
			const E = (M - C) / 2, _ = v * 2;
			l[A + _ + 0] = C + E;
			l[A + _ + 1] = E + (Math.abs(C) + E) * H3;
		}
	}
	return l;
}
function Zt(i, e, t) {
	return t.min.x = e[i], t.min.y = e[i + 1], t.min.z = e[i + 2], t.max.x = e[i + 3], t.max.y = e[i + 4], t.max.z = e[i + 5], t;
}
function kx(i) {
	let e = -1, t = -1 / 0;
	for (let s = 0; s < 3; s++) {
		const n = i[s + 3] - i[s];
		n > t && (t = n, e = s);
	}
	return e;
}
function zx(i, e) {
	e.set(i);
}
function Qx(i, e, t) {
	let s, n;
	for (let r = 0; r < 3; r++) {
		const a = r + 3;
		s = i[r];
		n = e[r];
		t[r] = s < n ? s : n;
		s = i[a];
		n = e[a];
		t[a] = s > n ? s : n;
	}
}
function Ph(i, e, t) {
	for (let s = 0; s < 3; s++) {
		const n = e[i + 2 * s], r = e[i + 2 * s + 1], a = n - r, o = n + r;
		a < t[s] && (t[s] = a);
		o > t[s + 3] && (t[s + 3] = o);
	}
}
function gl(i) {
	const e = i[3] - i[0], t = i[4] - i[1], s = i[5] - i[2];
	return 2 * (e * t + t * s + s * e);
}
const En = 32, K3 = (i, e) => i.candidate - e.candidate, jn = new Array(En).fill().map(() => ({
	count: 0,
	bounds: new Float32Array(6),
	rightCacheBounds: new Float32Array(6),
	leftCacheBounds: new Float32Array(6),
	candidate: 0
})), Dh = new Float32Array(6);
function J3(i, e, t, s, n, r) {
	let a = -1, o = 0;
	if (r === _E) a = kx(e), a !== -1 && (o = (e[a] + e[a + 3]) / 2);
	else if (r === Q3) a = kx(i), a !== -1 && (o = j3(t, s, n, a));
	else if (r === G3) {
		const l = gl(i);
		let c = hp * n;
		const h = s * 6, d = (s + n) * 6;
		for (let u = 0; u < 3; u++) {
			const f = e[u], m = (e[u + 3] - f) / En;
			if (n < En / 4) {
				const g = [...jn];
				g.length = n;
				let x = 0;
				for (let y = h; y < d; y += 6, x++) {
					const S = g[x];
					S.candidate = t[y + 2 * u];
					S.count = 0;
					const { bounds: w, leftCacheBounds: C, rightCacheBounds: M } = S;
					for (let E = 0; E < 3; E++) M[E] = 1 / 0, M[E + 3] = -1 / 0, C[E] = 1 / 0, C[E + 3] = -1 / 0, w[E] = 1 / 0, w[E + 3] = -1 / 0;
					Ph(y, t, w);
				}
				g.sort(K3);
				let v = n;
				for (let y = 0; y < v; y++) {
					const S = g[y];
					for (; y + 1 < v && g[y + 1].candidate === S.candidate;) g.splice(y + 1, 1), v--;
				}
				for (let y = h; y < d; y += 6) {
					const S = t[y + 2 * u];
					for (let w = 0; w < v; w++) {
						const C = g[w];
						S >= C.candidate ? Ph(y, t, C.rightCacheBounds) : (Ph(y, t, C.leftCacheBounds), C.count++);
					}
				}
				for (let y = 0; y < v; y++) {
					const S = g[y], w = S.count, C = n - S.count, M = S.leftCacheBounds, E = S.rightCacheBounds;
					let _ = 0;
					w !== 0 && (_ = gl(M) / l);
					let I = 0;
					C !== 0 && (I = gl(E) / l);
					const P = Ox + hp * (_ * w + I * C);
					P < c && (a = u, c = P, o = S.candidate);
				}
			} else {
				for (let v = 0; v < En; v++) {
					const y = jn[v];
					y.count = 0;
					y.candidate = f + m + v * m;
					const S = y.bounds;
					for (let w = 0; w < 3; w++) S[w] = 1 / 0, S[w + 3] = -1 / 0;
				}
				for (let v = h; v < d; v += 6) {
					let w = ~~((t[v + 2 * u] - f) / m);
					w >= En && (w = En - 1);
					const C = jn[w];
					C.count++;
					Ph(v, t, C.bounds);
				}
				const g = jn[En - 1];
				zx(g.bounds, g.rightCacheBounds);
				for (let v = En - 2; v >= 0; v--) {
					const y = jn[v], S = jn[v + 1];
					Qx(y.bounds, S.rightCacheBounds, y.rightCacheBounds);
				}
				let x = 0;
				for (let v = 0; v < En - 1; v++) {
					const y = jn[v], S = y.count, w = y.bounds, M = jn[v + 1].rightCacheBounds;
					S !== 0 && (x === 0 ? zx(w, Dh) : Qx(w, Dh, Dh));
					x += S;
					let E = 0, _ = 0;
					x !== 0 && (E = gl(Dh) / l);
					const I = n - x;
					I !== 0 && (_ = gl(M) / l);
					const P = Ox + hp * (E * x + _ * I);
					P < c && (a = u, c = P, o = y.candidate);
				}
			}
		}
	} else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);
	return {
		axis: a,
		pos: o
	};
}
function j3(i, e, t, s) {
	let n = 0;
	for (let r = e, a = e + t; r < a; r++) n += i[r * 6 + s * 2];
	return n / t;
}
class fp {
	constructor() {
		this.boundingData = new Float32Array(6);
	}
}
function Z3(i, e, t, s, n, r) {
	let a = s, o = s + n - 1;
	const l = r.pos, c = r.axis * 2;
	for (;;) {
		for (; a <= o && t[a * 6 + c] < l;) a++;
		for (; a <= o && t[o * 6 + c] >= l;) o--;
		if (a < o) {
			for (let h = 0; h < 3; h++) {
				let d = e[a * 3 + h];
				e[a * 3 + h] = e[o * 3 + h];
				e[o * 3 + h] = d;
			}
			for (let h = 0; h < 6; h++) {
				let d = t[a * 6 + h];
				t[a * 6 + h] = t[o * 6 + h];
				t[o * 6 + h] = d;
			}
			a++;
			o--;
		} else return a;
	}
}
function $3(i, e, t, s, n, r) {
	let a = s, o = s + n - 1;
	const l = r.pos, c = r.axis * 2;
	for (;;) {
		for (; a <= o && t[a * 6 + c] < l;) a++;
		for (; a <= o && t[o * 6 + c] >= l;) o--;
		if (a < o) {
			let h = i[a];
			i[a] = i[o];
			i[o] = h;
			for (let d = 0; d < 6; d++) {
				let u = t[a * 6 + d];
				t[a * 6 + d] = t[o * 6 + d];
				t[o * 6 + d] = u;
			}
			a++;
			o--;
		} else return a;
	}
}
function Ki(i, e) {
	return e[i + 15] === 65535;
}
function ds(i, e) {
	return e[i + 6];
}
function Cs(i, e) {
	return e[i + 14];
}
function Ss(i) {
	return i + 8;
}
function Ms(i, e) {
	return e[i + 6];
}
function CE(i, e) {
	return e[i + 7];
}
let SE, zl, Nu, ME;
const eL = Math.pow(2, 32);
function mA(i) {
	return "count" in i ? 1 : 1 + mA(i.left) + mA(i.right);
}
function tL(i, e, t) {
	return SE = new Float32Array(t), zl = new Uint32Array(t), Nu = new Uint16Array(t), ME = new Uint8Array(t), AA(i, e);
}
function AA(i, e) {
	const t = i / 4, s = i / 2, n = "count" in e, r = e.boundingData;
	for (let a = 0; a < 6; a++) SE[t + a] = r[a];
	if (n) if (e.buffer) {
		const a = e.buffer;
		ME.set(new Uint8Array(a), i);
		for (let o = i, l = i + a.byteLength; o < l; o += dc) {
			const c = o / 2;
			Ki(c, Nu) || (zl[o / 4 + 6] += t);
		}
		return i + a.byteLength;
	} else {
		const a = e.offset, o = e.count;
		return zl[t + 6] = a, Nu[s + 14] = o, Nu[s + 15] = Nd, i + dc;
	}
	else {
		const a = e.left, o = e.right, l = e.splitAxis;
		let c;
		if (c = AA(i + dc, a), c / 4 > eL) throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");
		return zl[t + 6] = c / 4, c = AA(c, o), zl[t + 7] = l, c;
	}
}
function iL(i, e) {
	const t = (i.index ? i.index.count : i.attributes.position.count) / 3, s = t > 2 ** 16, n = s ? 4 : 2, r = e ? new SharedArrayBuffer(t * n) : new ArrayBuffer(t * n), a = s ? new Uint32Array(r) : new Uint16Array(r);
	for (let o = 0, l = a.length; o < l; o++) a[o] = o;
	return a;
}
function sL(i, e, t, s, n) {
	const { maxDepth: r, verbose: a, maxLeafTris: o, strategy: l, onProgress: c, indirect: h } = n, d = i._indirectBuffer, u = i.geometry, f = u.index ? u.index.array : null, p = h ? $3 : Z3, A = $o(u), m = new Float32Array(6);
	let g = false;
	const x = new fp();
	return dp(e, t, s, x.boundingData, m), y(x, t, s, m), x;
	function v(S) {
		c && c(S / A);
	}
	function y(S, w, C, M = null, E = 0) {
		if (!g && E >= r && (g = true, a && (console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`), console.warn(u))), C <= o || E >= r) return v(w + C), S.offset = w, S.count = C, S;
		const _ = J3(S.boundingData, M, e, w, C, l);
		if (_.axis === -1) return v(w + C), S.offset = w, S.count = C, S;
		const I = p(d, f, e, w, C, _);
		if (I === w || I === w + C) v(w + C), S.offset = w, S.count = C;
		else {
			S.splitAxis = _.axis;
			const P = new fp(), D = w, L = I - w;
			S.left = P;
			dp(e, D, L, P.boundingData, m);
			y(P, D, L, m, E + 1);
			const z = new fp(), O = I, K = C - L;
			S.right = z;
			dp(e, O, K, z.boundingData, m);
			y(z, O, K, m, E + 1);
		}
		return S;
	}
}
function nL(i, e) {
	const t = i.geometry;
	e.indirect && (i._indirectBuffer = iL(t, e.useSharedArrayBuffer), q3(t) && !e.verbose && console.warn("MeshBVH: Provided geometry contains groups that do not fully span the vertex contents while using the \"indirect\" option. BVH may incorrectly report intersections on unrendered portions of the geometry."));
	i._indirectBuffer || Y3(t, e);
	const s = e.useSharedArrayBuffer ? SharedArrayBuffer : ArrayBuffer, n = X3(t), r = e.indirect ? wE(t) : EE(t);
	i._roots = r.map((a) => {
		const o = sL(i, n, a.offset, a.count, e), l = mA(o), c = new s(dc * l);
		return tL(0, o, c), c;
	});
}
class Un {
	constructor() {
		this.min = 1 / 0;
		this.max = -1 / 0;
	}
	setFromPointsField(e, t) {
		let s = 1 / 0, n = -1 / 0;
		for (let r = 0, a = e.length; r < a; r++) {
			const l = e[r][t];
			s = l < s ? l : s;
			n = l > n ? l : n;
		}
		this.min = s;
		this.max = n;
	}
	setFromPoints(e, t) {
		let s = 1 / 0, n = -1 / 0;
		for (let r = 0, a = t.length; r < a; r++) {
			const o = t[r], l = e.dot(o);
			s = l < s ? l : s;
			n = l > n ? l : n;
		}
		this.min = s;
		this.max = n;
	}
	isSeparated(e) {
		return this.min > e.max || e.min > this.max;
	}
}
Un.prototype.setFromBox = function() {
	const i = new b();
	return function(t, s) {
		const n = s.min, r = s.max;
		let a = 1 / 0, o = -1 / 0;
		for (let l = 0; l <= 1; l++) for (let c = 0; c <= 1; c++) for (let h = 0; h <= 1; h++) {
			i.x = n.x * l + r.x * (1 - l);
			i.y = n.y * c + r.y * (1 - c);
			i.z = n.z * h + r.z * (1 - h);
			const d = t.dot(i);
			a = Math.min(d, a);
			o = Math.max(d, o);
		}
		this.min = a;
		this.max = o;
	};
}();
const rL = function() {
	const i = new b(), e = new b(), t = new b();
	return function(n, r, a) {
		const o = n.start, l = i, c = r.start, h = e;
		t.subVectors(o, c);
		i.subVectors(n.end, n.start);
		e.subVectors(r.end, r.start);
		const d = t.dot(h), u = h.dot(l), f = h.dot(h), p = t.dot(l), m = l.dot(l) * f - u * u;
		let g, x;
		m !== 0 ? g = (d * u - p * f) / m : g = 0;
		x = (d + g * u) / f;
		a.x = g;
		a.y = x;
	};
}(), Sg = function() {
	const i = new H(), e = new b(), t = new b();
	return function(n, r, a, o) {
		rL(n, r, i);
		let l = i.x, c = i.y;
		if (l >= 0 && l <= 1 && c >= 0 && c <= 1) {
			n.at(l, a);
			r.at(c, o);
			return;
		} else if (l >= 0 && l <= 1) {
			c < 0 ? r.at(0, o) : r.at(1, o);
			n.closestPointToPoint(o, true, a);
			return;
		} else if (c >= 0 && c <= 1) {
			l < 0 ? n.at(0, a) : n.at(1, a);
			r.closestPointToPoint(a, true, o);
			return;
		} else {
			let h;
			l < 0 ? h = n.start : h = n.end;
			let d;
			c < 0 ? d = r.start : d = r.end;
			const u = e, f = t;
			if (n.closestPointToPoint(d, true, e), r.closestPointToPoint(h, true, t), u.distanceToSquared(d) <= f.distanceToSquared(h)) {
				a.copy(u);
				o.copy(d);
				return;
			} else {
				a.copy(h);
				o.copy(f);
				return;
			}
		}
	};
}(), aL = function() {
	const i = new b(), e = new b(), t = new Zs(), s = new Bn();
	return function(r, a) {
		const { radius: o, center: l } = r, { a: c, b: h, c: d } = a;
		if (s.start = c, s.end = h, s.closestPointToPoint(l, true, i).distanceTo(l) <= o || (s.start = c, s.end = d, s.closestPointToPoint(l, true, i).distanceTo(l) <= o) || (s.start = h, s.end = d, s.closestPointToPoint(l, true, i).distanceTo(l) <= o)) return true;
		const A = a.getPlane(t);
		if (Math.abs(A.distanceToPoint(l)) <= o) {
			const g = A.projectPoint(l, e);
			if (a.containsPoint(g)) return true;
		}
		return false;
	};
}(), oL = 1e-15;
function pp(i) {
	return Math.abs(i) < oL;
}
class Ws extends wi {
	constructor(...e) {
		super(...e);
		this.isExtendedTriangle = true;
		this.satAxes = new Array(4).fill().map(() => new b());
		this.satBounds = new Array(4).fill().map(() => new Un());
		this.points = [
			this.a,
			this.b,
			this.c
		];
		this.sphere = new bi();
		this.plane = new Zs();
		this.needsUpdate = true;
	}
	intersectsSphere(e) {
		return aL(e, this);
	}
	update() {
		const e = this.a, t = this.b, s = this.c, n = this.points, r = this.satAxes, a = this.satBounds, o = r[0], l = a[0];
		this.getNormal(o);
		l.setFromPoints(o, n);
		const c = r[1], h = a[1];
		c.subVectors(e, t);
		h.setFromPoints(c, n);
		const d = r[2], u = a[2];
		d.subVectors(t, s);
		u.setFromPoints(d, n);
		const f = r[3], p = a[3];
		f.subVectors(s, e);
		p.setFromPoints(f, n);
		this.sphere.setFromPoints(this.points);
		this.plane.setFromNormalAndCoplanarPoint(o, e);
		this.needsUpdate = false;
	}
}
Ws.prototype.closestPointToSegment = function() {
	const i = new b(), e = new b(), t = new Bn();
	return function(n, r = null, a = null) {
		const { start: o, end: l } = n, c = this.points;
		let h, d = 1 / 0;
		for (let u = 0; u < 3; u++) {
			const f = (u + 1) % 3;
			t.start.copy(c[u]);
			t.end.copy(c[f]);
			Sg(t, n, i, e);
			h = i.distanceToSquared(e);
			h < d && (d = h, r && r.copy(i), a && a.copy(e));
		}
		return this.closestPointToPoint(o, i), h = o.distanceToSquared(i), h < d && (d = h, r && r.copy(i), a && a.copy(o)), this.closestPointToPoint(l, i), h = l.distanceToSquared(i), h < d && (d = h, r && r.copy(i), a && a.copy(l)), Math.sqrt(d);
	};
}();
Ws.prototype.intersectsTriangle = function() {
	const i = new Ws(), e = new Array(3), t = new Array(3), s = new Un(), n = new Un(), r = new b(), a = new b(), o = new b(), l = new b(), c = new b(), h = new Bn(), d = new Bn(), u = new Bn(), f = new b();
	function p(A, m, g) {
		const x = A.points;
		let v = 0, y = -1;
		for (let S = 0; S < 3; S++) {
			const { start: w, end: C } = h;
			w.copy(x[S]);
			C.copy(x[(S + 1) % 3]);
			h.delta(a);
			const M = pp(m.distanceToPoint(w));
			if (pp(m.normal.dot(a)) && M) {
				g.copy(h);
				v = 2;
				break;
			}
			const E = m.intersectLine(h, f);
			if (!E && M && f.copy(w), (E || M) && !pp(f.distanceTo(C))) {
				if (v <= 1) (v === 1 ? g.start : g.end).copy(f), M && (y = v);
				else if (v >= 2) {
					(y === 1 ? g.start : g.end).copy(f);
					v = 2;
					break;
				}
				if (v++, v === 2 && y === -1) break;
			}
		}
		return v;
	}
	return function(m, g = null, x = false) {
		this.needsUpdate && this.update();
		m.isExtendedTriangle ? m.needsUpdate && m.update() : (i.copy(m), i.update(), m = i);
		const v = this.plane, y = m.plane;
		if (Math.abs(v.normal.dot(y.normal)) > 1 - 1e-10) {
			const S = this.satBounds, w = this.satAxes;
			t[0] = m.a;
			t[1] = m.b;
			t[2] = m.c;
			for (let E = 0; E < 4; E++) {
				const _ = S[E], I = w[E];
				if (s.setFromPoints(I, t), _.isSeparated(s)) return false;
			}
			const C = m.satBounds, M = m.satAxes;
			e[0] = this.a;
			e[1] = this.b;
			e[2] = this.c;
			for (let E = 0; E < 4; E++) {
				const _ = C[E], I = M[E];
				if (s.setFromPoints(I, e), _.isSeparated(s)) return false;
			}
			for (let E = 0; E < 4; E++) {
				const _ = w[E];
				for (let I = 0; I < 4; I++) {
					const P = M[I];
					if (r.crossVectors(_, P), s.setFromPoints(r, e), n.setFromPoints(r, t), s.isSeparated(n)) return false;
				}
			}
			return g && (x || console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."), g.start.set(0, 0, 0), g.end.set(0, 0, 0)), true;
		} else {
			const S = p(this, y, d);
			if (S === 1 && m.containsPoint(d.end)) return g && (g.start.copy(d.end), g.end.copy(d.end)), true;
			if (S !== 2) return false;
			const w = p(m, v, u);
			if (w === 1 && this.containsPoint(u.end)) return g && (g.start.copy(u.end), g.end.copy(u.end)), true;
			if (w !== 2) return false;
			if (d.delta(o), u.delta(l), o.dot(l) < 0) {
				let D = u.start;
				u.start = u.end;
				u.end = D;
			}
			const C = d.start.dot(o), M = d.end.dot(o), E = u.start.dot(o), _ = u.end.dot(o), I = M < E, P = C < _;
			return C !== _ && E !== M && I === P ? false : (g && (c.subVectors(d.start, u.start), c.dot(o) > 0 ? g.start.copy(d.start) : g.start.copy(u.start), c.subVectors(d.end, u.end), c.dot(o) < 0 ? g.end.copy(d.end) : g.end.copy(u.end)), true);
		}
	};
}();
Ws.prototype.distanceToPoint = function() {
	const i = new b();
	return function(t) {
		return this.closestPointToPoint(t, i), t.distanceTo(i);
	};
}();
Ws.prototype.distanceToTriangle = function() {
	const i = new b(), e = new b(), t = [
		"a",
		"b",
		"c"
	], s = new Bn(), n = new Bn();
	return function(a, o = null, l = null) {
		const c = o || l ? s : null;
		if (this.intersectsTriangle(a, c)) return (o || l) && (o && c.getCenter(o), l && c.getCenter(l)), 0;
		let h = 1 / 0;
		for (let d = 0; d < 3; d++) {
			let u;
			const f = t[d], p = a[f];
			this.closestPointToPoint(p, i);
			u = p.distanceToSquared(i);
			u < h && (h = u, o && o.copy(i), l && l.copy(p));
			const A = this[f];
			a.closestPointToPoint(A, i);
			u = A.distanceToSquared(i);
			u < h && (h = u, o && o.copy(A), l && l.copy(i));
		}
		for (let d = 0; d < 3; d++) {
			const u = t[d], f = t[(d + 1) % 3];
			s.set(this[u], this[f]);
			for (let p = 0; p < 3; p++) {
				const A = t[p], m = t[(p + 1) % 3];
				n.set(a[A], a[m]);
				Sg(s, n, i, e);
				const g = i.distanceToSquared(e);
				g < h && (h = g, o && o.copy(i), l && l.copy(e));
			}
		}
		return Math.sqrt(h);
	};
}();
class Wi {
	constructor(e, t, s) {
		this.isOrientedBox = true;
		this.min = new b();
		this.max = new b();
		this.matrix = new De();
		this.invMatrix = new De();
		this.points = new Array(8).fill().map(() => new b());
		this.satAxes = new Array(3).fill().map(() => new b());
		this.satBounds = new Array(3).fill().map(() => new Un());
		this.alignedSatBounds = new Array(3).fill().map(() => new Un());
		this.needsUpdate = false;
		e && this.min.copy(e);
		t && this.max.copy(t);
		s && this.matrix.copy(s);
	}
	set(e, t, s) {
		this.min.copy(e);
		this.max.copy(t);
		this.matrix.copy(s);
		this.needsUpdate = true;
	}
	copy(e) {
		this.min.copy(e.min);
		this.max.copy(e.max);
		this.matrix.copy(e.matrix);
		this.needsUpdate = true;
	}
}
Wi.prototype.update = function() {
	return function() {
		const e = this.matrix, t = this.min, s = this.max, n = this.points;
		for (let c = 0; c <= 1; c++) for (let h = 0; h <= 1; h++) for (let d = 0; d <= 1; d++) {
			const u = 1 * c | 2 * h | 4 * d, f = n[u];
			f.x = c ? s.x : t.x;
			f.y = h ? s.y : t.y;
			f.z = d ? s.z : t.z;
			f.applyMatrix4(e);
		}
		const r = this.satBounds, a = this.satAxes, o = n[0];
		for (let c = 0; c < 3; c++) {
			const h = a[c], d = r[c], u = 1 << c, f = n[u];
			h.subVectors(o, f);
			d.setFromPoints(h, n);
		}
		const l = this.alignedSatBounds;
		l[0].setFromPointsField(n, "x");
		l[1].setFromPointsField(n, "y");
		l[2].setFromPointsField(n, "z");
		this.invMatrix.copy(this.matrix).invert();
		this.needsUpdate = false;
	};
}();
Wi.prototype.intersectsBox = function() {
	const i = new Un();
	return function(t) {
		this.needsUpdate && this.update();
		const s = t.min, n = t.max, r = this.satBounds, a = this.satAxes, o = this.alignedSatBounds;
		if (i.min = s.x, i.max = n.x, o[0].isSeparated(i) || (i.min = s.y, i.max = n.y, o[1].isSeparated(i)) || (i.min = s.z, i.max = n.z, o[2].isSeparated(i))) return false;
		for (let l = 0; l < 3; l++) {
			const c = a[l], h = r[l];
			if (i.setFromBox(c, t), h.isSeparated(i)) return false;
		}
		return true;
	};
}();
Wi.prototype.intersectsTriangle = function() {
	const i = new Ws(), e = new Array(3), t = new Un(), s = new Un(), n = new b();
	return function(a) {
		this.needsUpdate && this.update();
		a.isExtendedTriangle ? a.needsUpdate && a.update() : (i.copy(a), i.update(), a = i);
		const o = this.satBounds, l = this.satAxes;
		e[0] = a.a;
		e[1] = a.b;
		e[2] = a.c;
		for (let u = 0; u < 3; u++) {
			const f = o[u], p = l[u];
			if (t.setFromPoints(p, e), f.isSeparated(t)) return false;
		}
		const c = a.satBounds, h = a.satAxes, d = this.points;
		for (let u = 0; u < 3; u++) {
			const f = c[u], p = h[u];
			if (t.setFromPoints(p, d), f.isSeparated(t)) return false;
		}
		for (let u = 0; u < 3; u++) {
			const f = l[u];
			for (let p = 0; p < 4; p++) {
				const A = h[p];
				if (n.crossVectors(f, A), t.setFromPoints(n, e), s.setFromPoints(n, d), t.isSeparated(s)) return false;
			}
		}
		return true;
	};
}();
Wi.prototype.closestPointToPoint = function() {
	return function(e, t) {
		return this.needsUpdate && this.update(), t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min, this.max).applyMatrix4(this.matrix), t;
	};
}();
Wi.prototype.distanceToPoint = function() {
	const i = new b();
	return function(t) {
		return this.closestPointToPoint(t, i), t.distanceTo(i);
	};
}();
Wi.prototype.distanceToBox = function() {
	const i = [
		"x",
		"y",
		"z"
	], e = new Array(12).fill().map(() => new Bn()), t = new Array(12).fill().map(() => new Bn()), s = new b(), n = new b();
	return function(a, o = 0, l = null, c = null) {
		if (this.needsUpdate && this.update(), this.intersectsBox(a)) return (l || c) && (a.getCenter(n), this.closestPointToPoint(n, s), a.closestPointToPoint(s, n), l && l.copy(s), c && c.copy(n)), 0;
		const h = o * o, d = a.min, u = a.max, f = this.points;
		let p = 1 / 0;
		for (let m = 0; m < 8; m++) {
			const g = f[m];
			n.copy(g).clamp(d, u);
			const x = g.distanceToSquared(n);
			if (x < p && (p = x, l && l.copy(g), c && c.copy(n), x < h)) return Math.sqrt(x);
		}
		let A = 0;
		for (let m = 0; m < 3; m++) for (let g = 0; g <= 1; g++) for (let x = 0; x <= 1; x++) {
			const v = (m + 1) % 3, y = (m + 2) % 3, S = g << v | x << y, w = 1 << m | g << v | x << y, C = f[S], M = f[w];
			e[A].set(C, M);
			const _ = i[m], I = i[v], P = i[y], D = t[A], L = D.start, z = D.end;
			L[_] = d[_];
			L[I] = g ? d[I] : u[I];
			L[P] = x ? d[P] : u[I];
			z[_] = u[_];
			z[I] = g ? d[I] : u[I];
			z[P] = x ? d[P] : u[I];
			A++;
		}
		for (let m = 0; m <= 1; m++) for (let g = 0; g <= 1; g++) for (let x = 0; x <= 1; x++) {
			n.x = m ? u.x : d.x;
			n.y = g ? u.y : d.y;
			n.z = x ? u.z : d.z;
			this.closestPointToPoint(n, s);
			const v = n.distanceToSquared(s);
			if (v < p && (p = v, l && l.copy(s), c && c.copy(n), v < h)) return Math.sqrt(v);
		}
		for (let m = 0; m < 12; m++) {
			const g = e[m];
			for (let x = 0; x < 12; x++) {
				const v = t[x];
				Sg(g, v, s, n);
				const y = s.distanceToSquared(n);
				if (y < p && (p = y, l && l.copy(s), c && c.copy(n), y < h)) return Math.sqrt(y);
			}
		}
		return Math.sqrt(p);
	};
}();
class Mg {
	constructor(e) {
		this._getNewPrimitive = e;
		this._primitives = [];
	}
	getPrimitive() {
		const e = this._primitives;
		return e.length === 0 ? this._getNewPrimitive() : e.pop();
	}
	releasePrimitive(e) {
		this._primitives.push(e);
	}
}
class lL extends Mg {
	constructor() {
		super(() => new Ws());
	}
}
const bs = new lL();
class cL {
	constructor() {
		this.float32Array = null;
		this.uint16Array = null;
		this.uint32Array = null;
		const e = [];
		let t = null;
		this.setBuffer = (s) => {
			t && e.push(t);
			t = s;
			this.float32Array = new Float32Array(s);
			this.uint16Array = new Uint16Array(s);
			this.uint32Array = new Uint32Array(s);
		};
		this.clearBuffer = () => {
			t = null;
			this.float32Array = null;
			this.uint16Array = null;
			this.uint32Array = null;
			e.length !== 0 && this.setBuffer(e.pop());
		};
	}
}
const Ot = new cL();
let ur, yo;
const qa = [], Rh = new Mg(() => new Vt());
function hL(i, e, t, s, n, r) {
	ur = Rh.getPrimitive();
	yo = Rh.getPrimitive();
	qa.push(ur, yo);
	Ot.setBuffer(i._roots[e]);
	const a = gA(0, i.geometry, t, s, n, r);
	Ot.clearBuffer();
	Rh.releasePrimitive(ur);
	Rh.releasePrimitive(yo);
	qa.pop();
	qa.pop();
	const o = qa.length;
	return o > 0 && (yo = qa[o - 1], ur = qa[o - 2]), a;
}
function gA(i, e, t, s, n = null, r = 0, a = 0) {
	const { float32Array: o, uint16Array: l, uint32Array: c } = Ot;
	let h = i * 2;
	if (Ki(h, l)) {
		const u = ds(i, c), f = Cs(h, l);
		return Zt(i, o, ur), s(u, f, false, a, r + i, ur);
	} else {
		let _ = function(P) {
			const { uint16Array: D, uint32Array: L } = Ot;
			let z = P * 2;
			for (; !Ki(z, D);) P = Ss(P), z = P * 2;
			return ds(P, L);
		}, I = function(P) {
			const { uint16Array: D, uint32Array: L } = Ot;
			let z = P * 2;
			for (; !Ki(z, D);) P = Ms(P, L), z = P * 2;
			return ds(P, L) + Cs(z, D);
		};
		const u = Ss(i), f = Ms(i, c);
		let p = u, A = f, m, g, x, v;
		if (n && (x = ur, v = yo, Zt(p, o, x), Zt(A, o, v), m = n(x), g = n(v), g < m)) {
			p = f;
			A = u;
			const P = m;
			m = g;
			g = P;
			x = v;
		}
		x || (x = ur, Zt(p, o, x));
		const y = Ki(p * 2, l), S = t(x, y, m, a + 1, r + p);
		let w;
		if (S === Nx) {
			const P = _(p), L = I(p) - P;
			w = s(P, L, true, a + 1, r + p, x);
		} else w = S && gA(p, e, t, s, n, r, a + 1);
		if (w) return true;
		v = yo;
		Zt(A, o, v);
		const C = Ki(A * 2, l), M = t(v, C, g, a + 1, r + A);
		let E;
		if (M === Nx) {
			const P = _(A), L = I(A) - P;
			E = s(P, L, true, a + 1, r + A, v);
		} else E = M && gA(A, e, t, s, n, r, a + 1);
		return !!E;
	}
}
const vl = new b(), mp = new b();
function uL(i, e, t = {}, s = 0, n = 1 / 0) {
	const r = s * s, a = n * n;
	let o = 1 / 0, l = null;
	if (i.shapecast({
		boundsTraverseOrder: (h) => (vl.copy(e).clamp(h.min, h.max), vl.distanceToSquared(e)),
		intersectsBounds: (h, d, u) => u < o && u < a,
		intersectsTriangle: (h, d) => {
			h.closestPointToPoint(e, vl);
			const u = e.distanceToSquared(vl);
			return u < o && (mp.copy(vl), o = u, l = d), u < r;
		}
	}), o === 1 / 0) return null;
	const c = Math.sqrt(o);
	return t.point ? t.point.copy(mp) : t.point = mp.clone(), t.distance = c, t.faceIndex = l, t;
}
const Xa = new b(), Ka = new b(), Ja = new b(), Uh = new H(), Lh = new H(), Fh = new H(), Gx = new b(), Hx = new b(), Vx = new b(), Nh = new b();
function dL(i, e, t, s, n, r) {
	let a;
	return r === ei ? a = i.intersectTriangle(s, t, e, true, n) : a = i.intersectTriangle(e, t, s, r !== xi, n), a === null ? null : {
		distance: i.origin.distanceTo(n),
		point: n.clone()
	};
}
function fL(i, e, t, s, n, r, a, o, l) {
	Xa.fromBufferAttribute(e, r);
	Ka.fromBufferAttribute(e, a);
	Ja.fromBufferAttribute(e, o);
	const c = dL(i, Xa, Ka, Ja, Nh, l);
	if (c) {
		s && (Uh.fromBufferAttribute(s, r), Lh.fromBufferAttribute(s, a), Fh.fromBufferAttribute(s, o), c.uv = wi.getInterpolation(Nh, Xa, Ka, Ja, Uh, Lh, Fh, new H()));
		n && (Uh.fromBufferAttribute(n, r), Lh.fromBufferAttribute(n, a), Fh.fromBufferAttribute(n, o), c.uv1 = wi.getInterpolation(Nh, Xa, Ka, Ja, Uh, Lh, Fh, new H()));
		t && (Gx.fromBufferAttribute(t, r), Hx.fromBufferAttribute(t, a), Vx.fromBufferAttribute(t, o), c.normal = wi.getInterpolation(Nh, Xa, Ka, Ja, Gx, Hx, Vx, new b()), c.normal.dot(i.direction) > 0 && c.normal.multiplyScalar(-1));
		const h = {
			a: r,
			b: a,
			c: o,
			normal: new b(),
			materialIndex: 0
		};
		wi.getNormal(Xa, Ka, Ja, h.normal);
		c.face = h;
		c.faceIndex = r;
	}
	return c;
}
function Od(i, e, t, s, n) {
	const r = s * 3;
	let a = r + 0, o = r + 1, l = r + 2;
	const c = i.index;
	i.index && (a = c.getX(a), o = c.getX(o), l = c.getX(l));
	const { position: h, normal: d, uv: u, uv1: f } = i.attributes, p = fL(t, h, d, u, f, a, o, l, e);
	return p ? (p.faceIndex = s, n && n.push(p), p) : null;
}
function ui(i, e, t, s) {
	const n = i.a, r = i.b, a = i.c;
	let o = e, l = e + 1, c = e + 2;
	t && (o = t.getX(o), l = t.getX(l), c = t.getX(c));
	n.x = s.getX(o);
	n.y = s.getY(o);
	n.z = s.getZ(o);
	r.x = s.getX(l);
	r.y = s.getY(l);
	r.z = s.getZ(l);
	a.x = s.getX(c);
	a.y = s.getY(c);
	a.z = s.getZ(c);
}
function pL(i, e, t, s, n, r) {
	const { geometry: a, _indirectBuffer: o } = i;
	for (let l = s, c = s + n; l < c; l++) Od(a, e, t, l, r);
}
function mL(i, e, t, s, n) {
	const { geometry: r, _indirectBuffer: a } = i;
	let o = 1 / 0, l = null;
	for (let c = s, h = s + n; c < h; c++) {
		let d;
		d = Od(r, e, t, c);
		d && d.distance < o && (l = d, o = d.distance);
	}
	return l;
}
function AL(i, e, t, s, n, r, a) {
	const { geometry: o } = t, { index: l } = o, c = o.attributes.position;
	for (let h = i, d = e + i; h < d; h++) {
		let u;
		if (u = h, ui(a, u * 3, l, c), a.needsUpdate = true, s(a, u, n, r)) return true;
	}
	return false;
}
function gL(i, e = null) {
	e && Array.isArray(e) && (e = new Set(e));
	const t = i.geometry, s = t.index ? t.index.array : null, n = t.attributes.position;
	let r, a, o, l, c = 0;
	const h = i._roots;
	for (let u = 0, f = h.length; u < f; u++) r = h[u], a = new Uint32Array(r), o = new Uint16Array(r), l = new Float32Array(r), d(0, c), c += r.byteLength;
	function d(u, f, p = false) {
		const A = u * 2;
		if (o[A + 15] === Nd) {
			const g = a[u + 6], x = o[A + 14];
			let v = 1 / 0, y = 1 / 0, S = 1 / 0, w = -1 / 0, C = -1 / 0, M = -1 / 0;
			for (let E = 3 * g, _ = 3 * (g + x); E < _; E++) {
				let I = s[E];
				const P = n.getX(I), D = n.getY(I), L = n.getZ(I);
				P < v && (v = P);
				P > w && (w = P);
				D < y && (y = D);
				D > C && (C = D);
				L < S && (S = L);
				L > M && (M = L);
			}
			return l[u + 0] !== v || l[u + 1] !== y || l[u + 2] !== S || l[u + 3] !== w || l[u + 4] !== C || l[u + 5] !== M ? (l[u + 0] = v, l[u + 1] = y, l[u + 2] = S, l[u + 3] = w, l[u + 4] = C, l[u + 5] = M, true) : false;
		} else {
			const g = u + 8, x = a[u + 6], v = g + f, y = x + f;
			let S = p, w = false, C = false;
			e ? S || (w = e.has(v), C = e.has(y), S = !w && !C) : (w = true, C = true);
			const M = S || w, E = S || C;
			let _ = false;
			M && (_ = d(g, f, S));
			let I = false;
			E && (I = d(x, f, S));
			const P = _ || I;
			if (P) for (let D = 0; D < 3; D++) {
				const L = g + D, z = x + D, O = l[L], K = l[L + 3], V = l[z], pe = l[z + 3];
				l[u + D] = O < V ? O : V;
				l[u + D + 3] = K > pe ? K : pe;
			}
			return P;
		}
	}
}
function xr(i, e, t) {
	let s, n, r, a, o, l;
	const c = 1 / t.direction.x, h = 1 / t.direction.y, d = 1 / t.direction.z, u = t.origin.x, f = t.origin.y, p = t.origin.z;
	let A = e[i], m = e[i + 3], g = e[i + 1], x = e[i + 3 + 1], v = e[i + 2], y = e[i + 3 + 2];
	return c >= 0 ? (s = (A - u) * c, n = (m - u) * c) : (s = (m - u) * c, n = (A - u) * c), h >= 0 ? (r = (g - f) * h, a = (x - f) * h) : (r = (x - f) * h, a = (g - f) * h), !(s > a || r > n || ((r > s || isNaN(s)) && (s = r), (a < n || isNaN(n)) && (n = a), d >= 0 ? (o = (v - p) * d, l = (y - p) * d) : (o = (y - p) * d, l = (v - p) * d), s > l || o > n) || ((l < n || n !== n) && (n = l), n < 0));
}
function vL(i, e, t, s, n, r) {
	const { geometry: a, _indirectBuffer: o } = i;
	for (let l = s, c = s + n; l < c; l++) {
		let h = o ? o[l] : l;
		Od(a, e, t, h, r);
	}
}
function xL(i, e, t, s, n) {
	const { geometry: r, _indirectBuffer: a } = i;
	let o = 1 / 0, l = null;
	for (let c = s, h = s + n; c < h; c++) {
		let d;
		d = Od(r, e, t, a ? a[c] : c);
		d && d.distance < o && (l = d, o = d.distance);
	}
	return l;
}
function yL(i, e, t, s, n, r, a) {
	const { geometry: o } = t, { index: l } = o, c = o.attributes.position;
	for (let h = i, d = e + i; h < d; h++) {
		let u;
		if (u = t.resolveTriangleIndex(h), ui(a, u * 3, l, c), a.needsUpdate = true, s(a, u, n, r)) return true;
	}
	return false;
}
function _L(i, e, t, s, n) {
	Ot.setBuffer(i._roots[e]);
	vA(0, i, t, s, n);
	Ot.clearBuffer();
}
function vA(i, e, t, s, n) {
	const { float32Array: r, uint16Array: a, uint32Array: o } = Ot, l = i * 2;
	if (Ki(l, a)) {
		const h = ds(i, o), d = Cs(l, a);
		pL(e, t, s, h, d, n);
	} else {
		const h = Ss(i);
		xr(h, r, s) && vA(h, e, t, s, n);
		const d = Ms(i, o);
		xr(d, r, s) && vA(d, e, t, s, n);
	}
}
const wL = [
	"x",
	"y",
	"z"
];
function EL(i, e, t, s) {
	Ot.setBuffer(i._roots[e]);
	const n = xA(0, i, t, s);
	return Ot.clearBuffer(), n;
}
function xA(i, e, t, s) {
	const { float32Array: n, uint16Array: r, uint32Array: a } = Ot;
	let o = i * 2;
	if (Ki(o, r)) {
		const c = ds(i, a), h = Cs(o, r);
		return mL(e, t, s, c, h);
	} else {
		const c = CE(i, a), h = wL[c], u = s.direction[h] >= 0;
		let f, p;
		u ? (f = Ss(i), p = Ms(i, a)) : (f = Ms(i, a), p = Ss(i));
		const m = xr(f, n, s) ? xA(f, e, t, s) : null;
		if (m) {
			const v = m.point[h];
			if (u ? v <= n[p + c] : v >= n[p + c + 3]) return m;
		}
		const x = xr(p, n, s) ? xA(p, e, t, s) : null;
		return m && x ? m.distance <= x.distance ? m : x : m || x || null;
	}
}
const Oh = new Vt(), ja = new Ws(), Za = new Ws(), xl = new De(), Wx = new Wi(), kh = new Wi();
function CL(i, e, t, s) {
	Ot.setBuffer(i._roots[e]);
	const n = yA(0, i, t, s);
	return Ot.clearBuffer(), n;
}
function yA(i, e, t, s, n = null) {
	const { float32Array: r, uint16Array: a, uint32Array: o } = Ot;
	let l = i * 2;
	if (n === null && (t.boundingBox || t.computeBoundingBox(), Wx.set(t.boundingBox.min, t.boundingBox.max, s), n = Wx), Ki(l, a)) {
		const h = e.geometry, d = h.index, u = h.attributes.position, f = t.index, p = t.attributes.position, A = ds(i, o), m = Cs(l, a);
		if (xl.copy(s).invert(), t.boundsTree) return Zt(i, r, kh), kh.matrix.copy(xl), kh.needsUpdate = true, t.boundsTree.shapecast({
			intersectsBounds: (x) => kh.intersectsBox(x),
			intersectsTriangle: (x) => {
				x.a.applyMatrix4(s);
				x.b.applyMatrix4(s);
				x.c.applyMatrix4(s);
				x.needsUpdate = true;
				for (let v = A * 3, y = (m + A) * 3; v < y; v += 3) if (ui(Za, v, d, u), Za.needsUpdate = true, x.intersectsTriangle(Za)) return true;
				return false;
			}
		});
		for (let g = A * 3, x = (m + A) * 3; g < x; g += 3) {
			ui(ja, g, d, u);
			ja.a.applyMatrix4(xl);
			ja.b.applyMatrix4(xl);
			ja.c.applyMatrix4(xl);
			ja.needsUpdate = true;
			for (let v = 0, y = f.count; v < y; v += 3) if (ui(Za, v, f, p), Za.needsUpdate = true, ja.intersectsTriangle(Za)) return true;
		}
	} else {
		const h = i + 8, d = o[i + 6];
		return Zt(h, r, Oh), !!(n.intersectsBox(Oh) && yA(h, e, t, s, n) || (Zt(d, r, Oh), n.intersectsBox(Oh) && yA(d, e, t, s, n)));
	}
}
const zh = new De(), Ap = new Wi(), yl = new Wi(), SL = new b(), ML = new b(), bL = new b(), TL = new b();
function IL(i, e, t, s = {}, n = {}, r = 0, a = 1 / 0) {
	e.boundingBox || e.computeBoundingBox();
	Ap.set(e.boundingBox.min, e.boundingBox.max, t);
	Ap.needsUpdate = true;
	const o = i.geometry, l = o.attributes.position, c = o.index, h = e.attributes.position, d = e.index, u = bs.getPrimitive(), f = bs.getPrimitive();
	let p = SL, A = ML, m = null, g = null;
	n && (m = bL, g = TL);
	let x = 1 / 0, v = null, y = null;
	return zh.copy(t).invert(), yl.matrix.copy(zh), i.shapecast({
		boundsTraverseOrder: (S) => Ap.distanceToBox(S),
		intersectsBounds: (S, w, C) => C < x && C < a ? (w && (yl.min.copy(S.min), yl.max.copy(S.max), yl.needsUpdate = true), true) : false,
		intersectsRange: (S, w) => {
			if (e.boundsTree) return e.boundsTree.shapecast({
				boundsTraverseOrder: (M) => yl.distanceToBox(M),
				intersectsBounds: (M, E, _) => _ < x && _ < a,
				intersectsRange: (M, E) => {
					for (let _ = M, I = M + E; _ < I; _++) {
						ui(f, 3 * _, d, h);
						f.a.applyMatrix4(t);
						f.b.applyMatrix4(t);
						f.c.applyMatrix4(t);
						f.needsUpdate = true;
						for (let P = S, D = S + w; P < D; P++) {
							ui(u, 3 * P, c, l);
							u.needsUpdate = true;
							const L = u.distanceToTriangle(f, p, m);
							if (L < x && (A.copy(p), g && g.copy(m), x = L, v = P, y = _), L < r) return true;
						}
					}
				}
			});
			{
				const C = $o(e);
				for (let M = 0, E = C; M < E; M++) {
					ui(f, 3 * M, d, h);
					f.a.applyMatrix4(t);
					f.b.applyMatrix4(t);
					f.c.applyMatrix4(t);
					f.needsUpdate = true;
					for (let _ = S, I = S + w; _ < I; _++) {
						ui(u, 3 * _, c, l);
						u.needsUpdate = true;
						const P = u.distanceToTriangle(f, p, m);
						if (P < x && (A.copy(p), g && g.copy(m), x = P, v = _, y = M), P < r) return true;
					}
				}
			}
		}
	}), bs.releasePrimitive(u), bs.releasePrimitive(f), x === 1 / 0 ? null : (s.point ? s.point.copy(A) : s.point = A.clone(), s.distance = x, s.faceIndex = v, n && (n.point ? n.point.copy(g) : n.point = g.clone(), n.point.applyMatrix4(zh), A.applyMatrix4(zh), n.distance = A.sub(n.point).length(), n.faceIndex = y), s);
}
function BL(i, e = null) {
	e && Array.isArray(e) && (e = new Set(e));
	const t = i.geometry, s = t.index ? t.index.array : null, n = t.attributes.position;
	let r, a, o, l, c = 0;
	const h = i._roots;
	for (let u = 0, f = h.length; u < f; u++) r = h[u], a = new Uint32Array(r), o = new Uint16Array(r), l = new Float32Array(r), d(0, c), c += r.byteLength;
	function d(u, f, p = false) {
		const A = u * 2;
		if (o[A + 15] === Nd) {
			const g = a[u + 6], x = o[A + 14];
			let v = 1 / 0, y = 1 / 0, S = 1 / 0, w = -1 / 0, C = -1 / 0, M = -1 / 0;
			for (let E = g, _ = g + x; E < _; E++) {
				const I = 3 * i.resolveTriangleIndex(E);
				for (let P = 0; P < 3; P++) {
					let D = I + P;
					D = s ? s[D] : D;
					const L = n.getX(D), z = n.getY(D), O = n.getZ(D);
					L < v && (v = L);
					L > w && (w = L);
					z < y && (y = z);
					z > C && (C = z);
					O < S && (S = O);
					O > M && (M = O);
				}
			}
			return l[u + 0] !== v || l[u + 1] !== y || l[u + 2] !== S || l[u + 3] !== w || l[u + 4] !== C || l[u + 5] !== M ? (l[u + 0] = v, l[u + 1] = y, l[u + 2] = S, l[u + 3] = w, l[u + 4] = C, l[u + 5] = M, true) : false;
		} else {
			const g = u + 8, x = a[u + 6], v = g + f, y = x + f;
			let S = p, w = false, C = false;
			e ? S || (w = e.has(v), C = e.has(y), S = !w && !C) : (w = true, C = true);
			const M = S || w, E = S || C;
			let _ = false;
			M && (_ = d(g, f, S));
			let I = false;
			E && (I = d(x, f, S));
			const P = _ || I;
			if (P) for (let D = 0; D < 3; D++) {
				const L = g + D, z = x + D, O = l[L], K = l[L + 3], V = l[z], pe = l[z + 3];
				l[u + D] = O < V ? O : V;
				l[u + D + 3] = K > pe ? K : pe;
			}
			return P;
		}
	}
}
function PL(i, e, t, s, n) {
	Ot.setBuffer(i._roots[e]);
	_A(0, i, t, s, n);
	Ot.clearBuffer();
}
function _A(i, e, t, s, n) {
	const { float32Array: r, uint16Array: a, uint32Array: o } = Ot, l = i * 2;
	if (Ki(l, a)) {
		const h = ds(i, o), d = Cs(l, a);
		vL(e, t, s, h, d, n);
	} else {
		const h = Ss(i);
		xr(h, r, s) && _A(h, e, t, s, n);
		const d = Ms(i, o);
		xr(d, r, s) && _A(d, e, t, s, n);
	}
}
const DL = [
	"x",
	"y",
	"z"
];
function RL(i, e, t, s) {
	Ot.setBuffer(i._roots[e]);
	const n = wA(0, i, t, s);
	return Ot.clearBuffer(), n;
}
function wA(i, e, t, s) {
	const { float32Array: n, uint16Array: r, uint32Array: a } = Ot;
	let o = i * 2;
	if (Ki(o, r)) {
		const c = ds(i, a), h = Cs(o, r);
		return xL(e, t, s, c, h);
	} else {
		const c = CE(i, a), h = DL[c], u = s.direction[h] >= 0;
		let f, p;
		u ? (f = Ss(i), p = Ms(i, a)) : (f = Ms(i, a), p = Ss(i));
		const m = xr(f, n, s) ? wA(f, e, t, s) : null;
		if (m) {
			const v = m.point[h];
			if (u ? v <= n[p + c] : v >= n[p + c + 3]) return m;
		}
		const x = xr(p, n, s) ? wA(p, e, t, s) : null;
		return m && x ? m.distance <= x.distance ? m : x : m || x || null;
	}
}
const Qh = new Vt(), $a = new Ws(), eo = new Ws(), _l = new De(), Yx = new Wi(), Gh = new Wi();
function UL(i, e, t, s) {
	Ot.setBuffer(i._roots[e]);
	const n = EA(0, i, t, s);
	return Ot.clearBuffer(), n;
}
function EA(i, e, t, s, n = null) {
	const { float32Array: r, uint16Array: a, uint32Array: o } = Ot;
	let l = i * 2;
	if (n === null && (t.boundingBox || t.computeBoundingBox(), Yx.set(t.boundingBox.min, t.boundingBox.max, s), n = Yx), Ki(l, a)) {
		const h = e.geometry, d = h.index, u = h.attributes.position, f = t.index, p = t.attributes.position, A = ds(i, o), m = Cs(l, a);
		if (_l.copy(s).invert(), t.boundsTree) return Zt(i, r, Gh), Gh.matrix.copy(_l), Gh.needsUpdate = true, t.boundsTree.shapecast({
			intersectsBounds: (x) => Gh.intersectsBox(x),
			intersectsTriangle: (x) => {
				x.a.applyMatrix4(s);
				x.b.applyMatrix4(s);
				x.c.applyMatrix4(s);
				x.needsUpdate = true;
				for (let v = A, y = m + A; v < y; v++) if (ui(eo, 3 * e.resolveTriangleIndex(v), d, u), eo.needsUpdate = true, x.intersectsTriangle(eo)) return true;
				return false;
			}
		});
		for (let g = A, x = m + A; g < x; g++) {
			const v = e.resolveTriangleIndex(g);
			ui($a, 3 * v, d, u);
			$a.a.applyMatrix4(_l);
			$a.b.applyMatrix4(_l);
			$a.c.applyMatrix4(_l);
			$a.needsUpdate = true;
			for (let y = 0, S = f.count; y < S; y += 3) if (ui(eo, y, f, p), eo.needsUpdate = true, $a.intersectsTriangle(eo)) return true;
		}
	} else {
		const h = i + 8, d = o[i + 6];
		return Zt(h, r, Qh), !!(n.intersectsBox(Qh) && EA(h, e, t, s, n) || (Zt(d, r, Qh), n.intersectsBox(Qh) && EA(d, e, t, s, n)));
	}
}
const Hh = new De(), gp = new Wi(), wl = new Wi(), LL = new b(), FL = new b(), NL = new b(), OL = new b();
function kL(i, e, t, s = {}, n = {}, r = 0, a = 1 / 0) {
	e.boundingBox || e.computeBoundingBox();
	gp.set(e.boundingBox.min, e.boundingBox.max, t);
	gp.needsUpdate = true;
	const o = i.geometry, l = o.attributes.position, c = o.index, h = e.attributes.position, d = e.index, u = bs.getPrimitive(), f = bs.getPrimitive();
	let p = LL, A = FL, m = null, g = null;
	n && (m = NL, g = OL);
	let x = 1 / 0, v = null, y = null;
	return Hh.copy(t).invert(), wl.matrix.copy(Hh), i.shapecast({
		boundsTraverseOrder: (S) => gp.distanceToBox(S),
		intersectsBounds: (S, w, C) => C < x && C < a ? (w && (wl.min.copy(S.min), wl.max.copy(S.max), wl.needsUpdate = true), true) : false,
		intersectsRange: (S, w) => {
			if (e.boundsTree) {
				const C = e.boundsTree;
				return C.shapecast({
					boundsTraverseOrder: (M) => wl.distanceToBox(M),
					intersectsBounds: (M, E, _) => _ < x && _ < a,
					intersectsRange: (M, E) => {
						for (let _ = M, I = M + E; _ < I; _++) {
							const P = C.resolveTriangleIndex(_);
							ui(f, 3 * P, d, h);
							f.a.applyMatrix4(t);
							f.b.applyMatrix4(t);
							f.c.applyMatrix4(t);
							f.needsUpdate = true;
							for (let D = S, L = S + w; D < L; D++) {
								const z = i.resolveTriangleIndex(D);
								ui(u, 3 * z, c, l);
								u.needsUpdate = true;
								const O = u.distanceToTriangle(f, p, m);
								if (O < x && (A.copy(p), g && g.copy(m), x = O, v = D, y = _), O < r) return true;
							}
						}
					}
				});
			} else {
				const C = $o(e);
				for (let M = 0, E = C; M < E; M++) {
					ui(f, 3 * M, d, h);
					f.a.applyMatrix4(t);
					f.b.applyMatrix4(t);
					f.c.applyMatrix4(t);
					f.needsUpdate = true;
					for (let _ = S, I = S + w; _ < I; _++) {
						const P = i.resolveTriangleIndex(_);
						ui(u, 3 * P, c, l);
						u.needsUpdate = true;
						const D = u.distanceToTriangle(f, p, m);
						if (D < x && (A.copy(p), g && g.copy(m), x = D, v = _, y = M), D < r) return true;
					}
				}
			}
		}
	}), bs.releasePrimitive(u), bs.releasePrimitive(f), x === 1 / 0 ? null : (s.point ? s.point.copy(A) : s.point = A.clone(), s.distance = x, s.faceIndex = v, n && (n.point ? n.point.copy(g) : n.point = g.clone(), n.point.applyMatrix4(Hh), A.applyMatrix4(Hh), n.distance = A.sub(n.point).length(), n.faceIndex = y), s);
}
function zL() {
	return typeof SharedArrayBuffer < "u";
}
const fc = new Ot.constructor(), xd = new Ot.constructor(), rr = new Mg(() => new Vt()), to = new Vt(), io = new Vt(), vp = new Vt(), xp = new Vt();
let yp = false;
function QL(i, e, t, s) {
	if (yp) throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");
	yp = true;
	const n = i._roots, r = e._roots;
	let a, o = 0, l = 0;
	const c = new De().copy(t).invert();
	for (let h = 0, d = n.length; h < d; h++) {
		fc.setBuffer(n[h]);
		l = 0;
		const u = rr.getPrimitive();
		Zt(0, fc.float32Array, u);
		u.applyMatrix4(c);
		for (let f = 0, p = r.length; f < p && (xd.setBuffer(r[h]), a = Fs(0, 0, t, c, s, o, l, 0, 0, u), xd.clearBuffer(), l += r[f].length, !a); f++);
		if (rr.releasePrimitive(u), fc.clearBuffer(), o += n[h].length, a) break;
	}
	return yp = false, a;
}
function Fs(i, e, t, s, n, r = 0, a = 0, o = 0, l = 0, c = null, h = false) {
	let d, u;
	h ? (d = xd, u = fc) : (d = fc, u = xd);
	const f = d.float32Array, p = d.uint32Array, A = d.uint16Array, m = u.float32Array, g = u.uint32Array, x = u.uint16Array, v = i * 2, y = e * 2, S = Ki(v, A), w = Ki(y, x);
	let C = false;
	if (w && S) h ? C = n(ds(e, g), Cs(e * 2, x), ds(i, p), Cs(i * 2, A), l, a + e, o, r + i) : C = n(ds(i, p), Cs(i * 2, A), ds(e, g), Cs(e * 2, x), o, r + i, l, a + e);
	else if (w) {
		const M = rr.getPrimitive();
		Zt(e, m, M);
		M.applyMatrix4(t);
		const E = Ss(i), _ = Ms(i, p);
		Zt(E, f, to);
		Zt(_, f, io);
		const I = M.intersectsBox(to), P = M.intersectsBox(io);
		C = I && Fs(e, E, s, t, n, a, r, l, o + 1, M, !h) || P && Fs(e, _, s, t, n, a, r, l, o + 1, M, !h);
		rr.releasePrimitive(M);
	} else {
		const M = Ss(e), E = Ms(e, g);
		Zt(M, m, vp);
		Zt(E, m, xp);
		const _ = c.intersectsBox(vp), I = c.intersectsBox(xp);
		if (_ && I) C = Fs(i, M, t, s, n, r, a, o, l + 1, c, h) || Fs(i, E, t, s, n, r, a, o, l + 1, c, h);
		else if (_) if (S) C = Fs(i, M, t, s, n, r, a, o, l + 1, c, h);
		else {
			const P = rr.getPrimitive();
			P.copy(vp).applyMatrix4(t);
			const D = Ss(i), L = Ms(i, p);
			Zt(D, f, to);
			Zt(L, f, io);
			const z = P.intersectsBox(to), O = P.intersectsBox(io);
			C = z && Fs(M, D, s, t, n, a, r, l, o + 1, P, !h) || O && Fs(M, L, s, t, n, a, r, l, o + 1, P, !h);
			rr.releasePrimitive(P);
		}
		else if (I) if (S) C = Fs(i, E, t, s, n, r, a, o, l + 1, c, h);
		else {
			const P = rr.getPrimitive();
			P.copy(xp).applyMatrix4(t);
			const D = Ss(i), L = Ms(i, p);
			Zt(D, f, to);
			Zt(L, f, io);
			const z = P.intersectsBox(to), O = P.intersectsBox(io);
			C = z && Fs(E, D, s, t, n, a, r, l, o + 1, P, !h) || O && Fs(E, L, s, t, n, a, r, l, o + 1, P, !h);
			rr.releasePrimitive(P);
		}
	}
	return C;
}
const Vh = new Wi(), qx = new Vt(), GL = {
	strategy: _E,
	maxDepth: 40,
	maxLeafTris: 10,
	useSharedArrayBuffer: false,
	setBoundingBox: true,
	onProgress: null,
	indirect: false,
	verbose: true
};
class bg {
	static serialize(e, t = {}) {
		t = {
			cloneBuffers: true,
			...t
		};
		const s = e.geometry, n = e._roots, r = e._indirectBuffer, a = s.getIndex();
		let o;
		return t.cloneBuffers ? o = {
			roots: n.map((l) => l.slice()),
			index: a ? a.array.slice() : null,
			indirectBuffer: r ? r.slice() : null
		} : o = {
			roots: n,
			index: a ? a.array : null,
			indirectBuffer: r
		}, o;
	}
	static deserialize(e, t, s = {}) {
		s = {
			setIndex: true,
			indirect: !!e.indirectBuffer,
			...s
		};
		const { index: n, roots: r, indirectBuffer: a } = e, o = new bg(t, {
			...s,
			[up]: true
		});
		if (o._roots = r, o._indirectBuffer = a || null, s.setIndex) {
			const l = t.getIndex();
			if (l === null) {
				const c = new We(e.index, 1, false);
				t.setIndex(c);
			} else l.array !== n && (l.array.set(n), l.needsUpdate = true);
		}
		return o;
	}
	get indirect() {
		return !!this._indirectBuffer;
	}
	constructor(e, t = {}) {
		if (e.isBufferGeometry) {
			if (e.index && e.index.isInterleavedBufferAttribute) throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.");
		} else throw new Error("MeshBVH: Only BufferGeometries are supported.");
		if (t = Object.assign({
			...GL,
			[up]: false
		}, t), t.useSharedArrayBuffer && !zL()) throw new Error("MeshBVH: SharedArrayBuffer is not available.");
		this.geometry = e;
		this._roots = null;
		this._indirectBuffer = null;
		t[up] || (nL(this, t), !e.boundingBox && t.setBoundingBox && (e.boundingBox = this.getBoundingBox(new Vt())));
		const { _indirectBuffer: s } = this;
		this.resolveTriangleIndex = t.indirect ? (n) => s[n] : (n) => n;
	}
	refit(e = null) {
		return (this.indirect ? BL : gL)(this, e);
	}
	traverse(e, t = 0) {
		const s = this._roots[t], n = new Uint32Array(s), r = new Uint16Array(s);
		a(0);
		function a(o, l = 0) {
			const c = o * 2, h = r[c + 15] === Nd;
			if (h) {
				const d = n[o + 6], u = r[c + 14];
				e(l, h, new Float32Array(s, o * 4, 6), d, u);
			} else {
				const d = o + dc / 4, u = n[o + 6], f = n[o + 7];
				e(l, h, new Float32Array(s, o * 4, 6), f) || (a(d, l + 1), a(u, l + 1));
			}
		}
	}
	raycast(e, t = es) {
		const s = this._roots, n = this.geometry, r = [], a = t.isMaterial, o = Array.isArray(t), l = n.groups, c = a ? t.side : t, h = this.indirect ? PL : _L;
		for (let d = 0, u = s.length; d < u; d++) {
			const f = o ? t[l[d].materialIndex].side : c, p = r.length;
			if (h(this, d, f, e, r), o) {
				const A = l[d].materialIndex;
				for (let m = p, g = r.length; m < g; m++) r[m].face.materialIndex = A;
			}
		}
		return r;
	}
	raycastFirst(e, t = es) {
		const s = this._roots, n = this.geometry, r = t.isMaterial, a = Array.isArray(t);
		let o = null;
		const l = n.groups, c = r ? t.side : t, h = this.indirect ? RL : EL;
		for (let d = 0, u = s.length; d < u; d++) {
			const f = a ? t[l[d].materialIndex].side : c, p = h(this, d, f, e);
			p != null && (o == null || p.distance < o.distance) && (o = p, a && (p.face.materialIndex = l[d].materialIndex));
		}
		return o;
	}
	intersectsGeometry(e, t) {
		let s = false;
		const n = this._roots, r = this.indirect ? UL : CL;
		for (let a = 0, o = n.length; a < o && (s = r(this, a, e, t), !s); a++);
		return s;
	}
	shapecast(e) {
		const t = bs.getPrimitive(), s = this.indirect ? yL : AL;
		let { boundsTraverseOrder: n, intersectsBounds: r, intersectsRange: a, intersectsTriangle: o } = e;
		if (a && o) {
			const d = a;
			a = (u, f, p, A, m) => d(u, f, p, A, m) ? true : s(u, f, this, o, p, A, t);
		} else a || (o ? a = (d, u, f, p) => s(d, u, this, o, f, p, t) : a = (d, u, f) => f);
		let l = false, c = 0;
		const h = this._roots;
		for (let d = 0, u = h.length; d < u; d++) {
			const f = h[d];
			if (l = hL(this, d, r, a, n, c), l) break;
			c += f.byteLength;
		}
		return bs.releasePrimitive(t), l;
	}
	bvhcast(e, t, s) {
		let { intersectsRanges: n, intersectsTriangles: r } = s;
		const a = bs.getPrimitive(), o = this.geometry.index, l = this.geometry.attributes.position, c = this.indirect ? (p) => {
			const A = this.resolveTriangleIndex(p);
			ui(a, A * 3, o, l);
		} : (p) => {
			ui(a, p * 3, o, l);
		}, h = bs.getPrimitive(), d = e.geometry.index, u = e.geometry.attributes.position, f = e.indirect ? (p) => {
			const A = e.resolveTriangleIndex(p);
			ui(h, A * 3, d, u);
		} : (p) => {
			ui(h, p * 3, d, u);
		};
		if (r) {
			const p = (A, m, g, x, v, y, S, w) => {
				for (let C = g, M = g + x; C < M; C++) {
					f(C);
					h.a.applyMatrix4(t);
					h.b.applyMatrix4(t);
					h.c.applyMatrix4(t);
					h.needsUpdate = true;
					for (let E = A, _ = A + m; E < _; E++) if (c(E), a.needsUpdate = true, r(a, h, E, C, v, y, S, w)) return true;
				}
				return false;
			};
			if (n) {
				const A = n;
				n = function(m, g, x, v, y, S, w, C) {
					return A(m, g, x, v, y, S, w, C) ? true : p(m, g, x, v, y, S, w, C);
				};
			} else n = p;
		}
		return QL(this, e, t, n);
	}
	intersectsBox(e, t) {
		return Vh.set(e.min, e.max, t), Vh.needsUpdate = true, this.shapecast({
			intersectsBounds: (s) => Vh.intersectsBox(s),
			intersectsTriangle: (s) => Vh.intersectsTriangle(s)
		});
	}
	intersectsSphere(e) {
		return this.shapecast({
			intersectsBounds: (t) => e.intersectsBox(t),
			intersectsTriangle: (t) => t.intersectsSphere(e)
		});
	}
	closestPointToGeometry(e, t, s = {}, n = {}, r = 0, a = 1 / 0) {
		return (this.indirect ? kL : IL)(this, e, t, s, n, r, a);
	}
	closestPointToPoint(e, t = {}, s = 0, n = 1 / 0) {
		return uL(this, e, t, s, n);
	}
	getBoundingBox(e) {
		return e.makeEmpty(), this._roots.forEach((s) => {
			Zt(0, new Float32Array(s), qx);
			e.union(qx);
		}), e;
	}
}
function Xx(i, e, t) {
	return i === null || (i.point.applyMatrix4(e.matrixWorld), i.distance = i.point.distanceTo(t.ray.origin), i.object = e, i.distance < t.near || i.distance > t.far) ? null : i;
}
const _p = new Vo(), Kx = new De(), HL = Ce.prototype.raycast;
function VL(i, e) {
	if (this.geometry.boundsTree) {
		if (this.material === undefined) return;
		Kx.copy(this.matrixWorld).invert();
		_p.copy(i.ray).applyMatrix4(Kx);
		const t = this.geometry.boundsTree;
		if (i.firstHitOnly === true) {
			const s = Xx(t.raycastFirst(_p, this.material), this, i);
			s && e.push(s);
		} else {
			const s = t.raycast(_p, this.material);
			for (let n = 0, r = s.length; n < r; n++) {
				const a = Xx(s[n], this, i);
				a && e.push(a);
			}
		}
	} else HL.call(this, i, e);
}


export { VL, bg };
