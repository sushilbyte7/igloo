import { THREE } from './lib.js';
import { EffectComposer as E2, CustomEase as Ei, GodRaysEffect as FB, KawaseBlurPass as Id, _privateUpdate as L0, _publicField as Oe, EffectPass as Or, FXAAEffect as PB, DepthOfFieldEffect as TB, _privateGet as U, SMAAEffect as XB, _privateSet as et, UAParser as f2, KernelSize as fr, GaussianBlurPass as iP, SelectiveBloomEffect as kB, BloomEffect as n_, gsap as re, SMAAPreset as so, _privateAdd as te, EventEmitter as u2, _privateMethod as ve } from './lib.js';

const { AudioContext: $h, Audio: $y, RepeatWrapping: Ar, Mesh: Ce, UnsignedByteType: Ct, TriangleStripDrawMode: Cy, Data3DTexture: DA, Matrix4: De, MirroredRepeatWrapping: Do, RGB_PVRTC_4BPPV1_Format: Dp, Points: Fn, DepthTexture: Fo, RGBA_ETC2_EAC_Format: Fp, Group: Gi, AnimationClip: Gp, SkinnedMesh: Gy, Vector2: H, MeshStandardMaterial: HA, PointLight: HI, DataTexture: Hi, RGBA_ASTC_6x6_Format: Hu, PointsMaterial: Hy, Object3D: It, RGBA_S3TC_DXT5_Format: Jh, AudioListener: KI, RGBA_S3TC_DXT1_Format: Kh, OrthographicCamera: Ln, RGB_ETC2_Format: Lp, FloatType: Lt, LinearDisplayP3ColorSpace: Mc, HalfFloatType: Mi, Bone: NA, Loader: Nn, Scene: No, RGBA_ASTC_4x4_Format: Np, InstancedMesh: OA, NumberKeyframeTrack: Oo, TriangleFanDrawMode: Op, SpotLight: QI, LinearMipmapLinearFilter: Qs, EquirectangularRefractionMapping: Qu, InterleavedBuffer: Qy, InterpolateLinear: Ro, RGBA_PVRTC_4BPPV1_Format: Rp, Texture: Rt, Skeleton: Sd, CurvePath: TI, Interpolant: Tc, InstancedBufferGeometry: Td, FileLoader: Ts, PropertyBinding: Tt, UniformsUtils: UA, RGB_ETC1_Format: Up, SRGBColorSpace: Ve, Quaternion: Vi, Box3: Vt, CompressedCubeTexture: Vy, MathUtils: WC, DirectionalLight: WI, BufferAttribute: We, LoaderUtils: Wl, BoxGeometry: Wo, LinearMipmapNearestFilter: Xh, ImageLoader: YI, Spherical: Yl, MeshPhysicalMaterial: Ys, LineCurve3: Yy, Color: Z, WebGLRenderer: ZT, Plane: Zs, Clock: Zy, RawShaderMaterial: _r, NoColorSpace: _s, LinearFilter: _t, Vector3: b, CompressedTexture: bc, Sphere: bi, NearestMipmapLinearFilter: bl, CompressedArrayTexture: dI, QuaternionKeyframeTrack: da, Raycaster: e_, FrontSide: es, VectorKeyframeTrack: fa, ShaderMaterial: fe, Material: fs, LineBasicMaterial: ga, InterleavedBufferAttribute: gc, PerspectiveCamera: gi, InstancedBufferAttribute: gr, NearestFilter: gt, NearestMipmapNearestFilter: gy, LineLoop: hI, PositionalAudio: jI, RGBA_BPTC_Format: jh, TextureLoader: jy, Line: kA, PlaneGeometry: kt, UniformsGroup: l2, InterpolateDiscrete: mc, ColorManagement: mt, Cache: nn, Float32BufferAttribute: nt, LinearSRGBColorSpace: oi, MeshBasicMaterial: or, BufferGeometry: ot, ImageBitmapLoader: qI, NoBlending: qt, MeshNormalMaterial: qy, RedFormat: ta, VideoTexture: uI, RGFormat: uo, WebGLRenderTarget: vt, DisplayP3ColorSpace: wd, Triangle: wi, RGBAFormat: wt, DoubleSide: xi, TrianglesDrawMode: yC, LineSegments: yr, Vector4: yt, ClampToEdgeWrapping: zs, EquirectangularReflectionMapping: zu } = THREE;

const h_ = "float parabola(float x,float k){return pow(4.0*x*(1.0-x),k);}float pcurve(float x,float a,float b){float k=pow(a+b,a+b)/(pow(a,a)*pow(b,b));return k*pow(x,a)*pow(1.0-x,b);}", ae = "uniform Global{vec2 resolution;vec2 resolutionUI;float aspect;float time;float dtRatio;};", ii = "float median(sampler2D tMap,vec2 uv){vec3 tex=texture2D(tMap,uv).rgb;return max(min(tex.r,tex.g),min(max(tex.r,tex.g),tex.b))-0.5;}float msdf(sampler2D tMap,vec2 uv){float signedDist=median(tMap,uv);float d=fwidth(signedDist);return smoothstep(-d,d,signedDist);}float msdfOpaque(sampler2D tMap,vec2 uv){return step(0.0,median(tMap,uv));}float msdf(sampler2D tMap,vec2 uv,float outlineWidth){float signedDist=median(tMap,uv);float d=max(10e-6,fwidth(signedDist));return smoothstep(-d-outlineWidth,d-outlineWidth,signedDist)*smoothstep(outlineWidth+d,outlineWidth-d,signedDist);}float msdfOpaque(sampler2D tMap,vec2 uv,float outlineWidth){float signedDist=median(tMap,uv);return step(-outlineWidth,signedDist)*step(signedDist,outlineWidth);}", Ue = "float _linstep(float begin,float end,float t){return clamp((t-begin)/(end-begin),0.0,1.0);}float _pl(vec2 _input,vec2 start,vec2 end,float margin,float progress){vec2 v=end-start;float dist=length(v);vec2 dir=v/dist;return dot(dir,_input-start-dir*(dist+margin)*progress);}float _pl(vec3 _input,vec3 start,vec3 end,float margin,float progress){vec3 v=end-start;float dist=length(v);vec3 dir=v/dist;return dot(dir,_input-start-dir*(dist+margin)*progress);}float falloff(float _input,float start,float end,float margin,float progress){float m=margin*sign(end-start);float p=mix(start-m,end,progress);return _linstep(p+m,p,_input);}float falloffsmooth(float _input,float start,float end,float margin,float progress){float m=margin*sign(end-start);float p=mix(start-m,end,progress);return smoothstep(p+m,p,_input);}float falloff(vec2 _input,vec2 start,vec2 end,float margin,float progress){return _linstep(0.0,-margin,_pl(_input,start,end,margin,progress));}float falloffsmooth(vec2 _input,vec2 start,vec2 end,float margin,float progress){return smoothstep(0.0,-margin,_pl(_input,start,end,margin,progress));}float falloff(vec3 _input,vec3 start,vec3 end,float margin,float progress){return _linstep(0.0,-margin,_pl(_input,start,end,margin,progress));}float falloffsmooth(vec3 _input,vec3 start,vec3 end,float margin,float progress){return smoothstep(0.0,-margin,_pl(_input,start,end,margin,progress));}";
function sP(i, e) {
	if (i instanceof RegExp) return {
		keys: false,
		pattern: i
	};
	var t, s, n, r, a = [], o = "", l = i.split("/");
	for (l[0] || l.shift(); n = l.shift();) t = n[0], t === "*" ? (a.push("wild"), o += "/(.*)") : t === ":" ? (s = n.indexOf("?", 1), r = n.indexOf(".", 1), a.push(n.substring(1, ~s ? s : ~r ? r : n.length)), o += ~s && !~r ? "(?:/([^/]+?))?" : "/([^/]+?)", ~r && (o += (~s ? "?" : "") + "\\" + n.substring(r))) : o += "/" + n;
	return {
		keys: a,
		pattern: new RegExp("^" + o + (e ? "(?=$|/)" : "/?$"), "i")
	};
}
function nP(i, e) {
	var t, s, n = [], r = {}, a = r.format = function(o) {
		return o && (o = "/" + o.replace(/^\/|\/$/g, ""), t.test(o) && o.replace(t, "/"));
	};
	return i = "/" + (i || "").replace(/^\/|\/$/g, ""), t = i == "/" ? /^\/+/ : new RegExp("^\\" + i + "(?=\\/|$)\\/?", "i"), r.route = function(o, l) {
		o[0] == "/" && !t.test(o) && (o = i + o);
		history[(o === s || l ? "replace" : "push") + "State"](o, null, o);
	}, r.on = function(o, l) {
		return (o = sP(o)).fn = l, n.push(o), r;
	}, r.run = function(o) {
		var l = 0, c = {}, h, d;
		if (o = a(o || location.pathname)) {
			for (o = o.match(/[^\?#]*/)[0], s = o; l < n.length; l++) if (h = (d = n[l]).pattern.exec(o)) {
				for (l = 0; l < d.keys.length;) c[d.keys[l]] = h[++l] || null;
				return d.fn(c), r;
			}
			e && e(o);
		}
		return r;
	}, r.listen = function(o) {
		U0("push");
		U0("replace");
		function l(h) {
			r.run();
		}
		function c(h) {
			var d = h.target.closest("a"), u = d && d.getAttribute("href");
			h.ctrlKey || h.metaKey || h.altKey || h.shiftKey || h.button || h.defaultPrevented || !u || d.target || d.host !== location.host || u[0] == "#" || (u[0] != "/" || t.test(u)) && (h.preventDefault(), r.route(u));
		}
		return addEventListener("popstate", l), addEventListener("replacestate", l), addEventListener("pushstate", l), addEventListener("click", c), r.unlisten = function() {
			removeEventListener("popstate", l);
			removeEventListener("replacestate", l);
			removeEventListener("pushstate", l);
			removeEventListener("click", c);
		}, r.run(o);
	}, r;
}
function U0(i, e) {
	history[i] || (history[i] = i, e = history[i += "State"], history[i] = function(t) {
		var s = new Event(i.toLowerCase());
		return s.uri = t, e.apply(this, arguments), dispatchEvent(s);
	});
}
var Yp, eu, u_;
class oP {
	constructor() {
		te(this, Yp, null);
		te(this, eu, null);
		te(this, u_, false);
	}
	async init() {}
	addToGui(e, t, s) {
		var n;
		(n = U(this, Yp)) == null || n.add(e, t, s);
	}
	showRenderInfo(e) {
		var t;
		(t = U(this, eu)) == null || t.add(e);
	}
	hideRenderInfo() {
		var e;
		(e = U(this, eu)) == null || e.remove();
	}
}
Yp = new WeakMap();
eu = new WeakMap();
u_ = new WeakMap();
const tu = new oP();
const Q = new u2();
re.registerPlugin(Ei);
re.config({ force3D: true });
re.defaults({
	ease: "power2.inOut",
	duration: .6,
	overwrite: "auto"
});
Ei.create("inOut1", "M0,0 C0.5,0 0.1,1 1,1", { precision: 2 });
Ei.create("inOut2", "M0,0 C0.56,0 0,1 1,1", { precision: 2 });
Ei.create("inOut3", "M0,0 C0.6,0 0,1 1,1", { precision: 2 });
Ei.create("inOut4", "M0,0 C0.4,0 -0.06,1 1,1", { precision: 2 });
const tx = re.parseEase(), pg = 60, BD = .2, PD = pg * BD;
let DD = pg / PD, um = 0, dm = 16, _w = 0, fm = 60, pm = 0;
const Fe = {
	get time() {
		return um;
	},
	get delta() {
		return dm;
	},
	get frame() {
		return _w;
	},
	get averageFPS() {
		return fm;
	},
	get maxFPS() {
		return pm;
	},
	get ratio() {
		return Math.min(DD, dm / (1e3 / pg));
	}
};
let ix = 0;
const RD = .5, UD = 5, ul = [], LD = [
	"webgl_prerender",
	"webgl_render",
	"webgl_postrender"
];
re.ticker.add((i, e, t) => {
	const s = Math.round((i - um) * 1e3);
	{
		if (ul.push(s), i - ix >= RD && ul.length >= UD) {
			const n = Math.round(1e3 / (ul.reduce((r, a) => r + a, 0) / ul.length));
			pm = Math.max(pm, n);
			fm = n;
			ul.length = 0;
			ix = i;
			Q.emit("webgl_average_fps_update", fm);
		}
		um = i;
		dm = s;
		_w++;
		LD.forEach((n) => Q.emit(n, i, s));
	}
});
class FD {
	static isWebGLAvailable() {
		try {
			const e = document.createElement("canvas");
			return !!(window.WebGLRenderingContext && (e.getContext("webgl") || e.getContext("experimental-webgl")));
		} catch {
			return false;
		}
	}
	static isWebGL2Available() {
		try {
			const e = document.createElement("canvas");
			return !!(window.WebGL2RenderingContext && e.getContext("webgl2"));
		} catch {
			return false;
		}
	}
	static isColorSpaceAvailable(e) {
		try {
			const t = document.createElement("canvas"), s = window.WebGL2RenderingContext && t.getContext("webgl2");
			return s.drawingBufferColorSpace = e, s.drawingBufferColorSpace === e;
		} catch {
			return false;
		}
	}
	static getWebGLErrorMessage() {
		return this.getErrorMessage(1);
	}
	static getWebGL2ErrorMessage() {
		return this.getErrorMessage(2);
	}
	static getErrorMessage(e) {
		const t = {
			1: "WebGL",
			2: "WebGL 2"
		}, s = {
			1: window.WebGLRenderingContext,
			2: window.WebGL2RenderingContext
		};
		let n = "Your $0 does not seem to support <a href=\"http://khronos.org/webgl/wiki/Getting_a_WebGL_Implementation\" style=\"color:#000\">$1</a>";
		const r = document.createElement("div");
		return r.id = "webglmessage", r.style.fontFamily = "monospace", r.style.fontSize = "13px", r.style.fontWeight = "normal", r.style.textAlign = "center", r.style.background = "#fff", r.style.color = "#000", r.style.padding = "1.5em", r.style.width = "400px", r.style.margin = "5em auto 0", s[e] ? n = n.replace("$0", "graphics card") : n = n.replace("$0", "browser"), n = n.replace("$1", t[e]), r.innerHTML = n, r;
	}
}
const ND = FD;
window.requestIdleCallback || (window.requestIdleCallback = function(i) {
	return setTimeout(() => {
		const e = Date.now();
		i({
			didTimeout: false,
			timeRemaining: () => Math.max(0, 5 - (Date.now() - e))
		});
	}, 16);
}, window.cancelIdleCallback = function(i) {
	clearTimeout(i);
});
let od = null;
const To = [], ww = (i) => {
	To.length > 0 ? od = requestIdleCallback(ww) : od = null;
	for (let e = To.length - 1; e > -1 && i.timeRemaining() > 0; e--) To[e](i);
};
function sx(i) {
	To.push(i);
	od === null && (od = requestIdleCallback(ww));
}
function nx(i) {
	const e = To.indexOf(i);
	e > -1 && To.splice(e, 1);
}
const Sc = {
	debounce(i, e) {
		let t = null;
		return () => {
			clearTimeout(t);
			t = setTimeout(i, e);
		};
	},
	wait(i, e = false) {
		return new Promise((t) => {
			const s = "webgl_prerender";
			if (typeof i == "number") if (e === true) {
				const n = Fe.frame, r = () => {
					Fe.frame - n >= i && (Q.off(s, r), t());
				};
				Q.on(s, r);
			} else re.delayedCall(i, t);
			else if (i && typeof e == "string") {
				const n = () => {
					i[e] !== undefined && (Q.off(s, n), t());
				};
				Q.on(s, n);
			} else console.warn("invalid wait"), t();
		});
	},
	nextFrame(i) {
		return new Promise((e) => {
			re.delayedCall(0, () => {
				e(i == null ? undefined : i());
			});
		});
	},
	nextIdle(i) {
		return new Promise((e) => {
			const t = () => {
				nx(t);
				e(i == null ? undefined : i());
			};
			sx(t);
		});
	},
	taskIdle(i, e = 2, t = 10) {
		return new Promise((s) => {
			const n = Date.now();
			let r = false;
			const a = () => {
				nx(o);
				r = true;
				s();
			}, o = (l) => {
				const c = Date.now();
				let h = c, d = -1;
				for (; !r && d < e && l.timeRemaining() > 0;) i == null || i(a), h = Date.now(), d = h - c;
				!r && h - n > t * 1e3 && (console.warn("An idle task took too long to complete, aborting."), a());
			};
			sx(o);
		});
	},
	hasRunThisFrame(i) {
		if (!i) throw new Error("hasRunThisFrame requires an object");
		const e = i.___lastTimeFired;
		return i.___lastTimeFired = Fe.time, e ? e === Fe.time : false;
	},
	loadJson(i) {
		return fetch(i).then((e) => e.json()).catch(() => console.log(`Load of ${i} failed.`));
	},
	preload(i = [], e) {
		if (!(i && i.length)) return e == null || e(1), Promise.resolve();
		const t = [...new Set(i)], s = t.length;
		let n = 0;
		const r = async (a) => {
			try {
				const l = await fetch(a);
				l.ok && await l.blob();
			} catch (l) {
				console.warn(`${l} ${a}`);
			}
			const o = ++n / s;
			e == null || e(o);
		};
		return Promise.all(t.map((a) => r(a)));
	}
};
var ld, mm, Am, Ew, gm, Zr, ec, lu, vm, cu, xm, hu, ym;
const _m = class uu {
	constructor() {
		te(this, lu);
		te(this, cu);
		te(this, hu);
		te(this, gm, new f2());
		te(this, Zr, document.querySelector("html"));
		te(this, ec, false);
		Oe(this, "boundDebouncedResize", null);
		Oe(this, "boundVisibilityChange", ve(this, cu, xm).bind(this));
		Oe(this, "boundFocusChange", ve(this, hu, ym).bind(this));
		Oe(this, "relativePath", "");
		Oe(this, "absolutePath", window.location.origin);
		Oe(this, "UAInfo", U(this, gm).getResult());
		Oe(this, "query", new Proxy(new URLSearchParams(window.location.search), { get: (a, o) => a.get(o) }));
		Oe(this, "language", (navigator.language || navigator.userLanguage).substr(0, 2));
		Oe(this, "device", "desktop");
		Oe(this, "visible", true);
		Oe(this, "focused", true);
		Oe(this, "electron", this.UAInfo.ua.toLowerCase().indexOf(" electron/") > -1);
		Oe(this, "oldIphone", false);
		Oe(this, "devScene", false);
		Oe(this, "os", {
			name: "unknown",
			fullVersion: "0",
			version: 0
		});
		Oe(this, "browser", {
			name: "unknown",
			fullVersion: "0",
			version: 0
		});
		Oe(this, "screen", {
			dpr: window.devicePixelRatio || 1,
			aspectRatio: 1,
			width: 0,
			height: 0,
			w: 0,
			h: 0
		});
		Oe(this, "capabilities", {
			webgl2: ND.isWebGL2Available(),
			touch: "ontouchstart" in window || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0,
			offscreenCanvas: !!HTMLCanvasElement.prototype.transferControlToOffscreen,
			userMedia: !!(navigator.getUserMedia || navigator.webkitGetUserMedia || navigator.mozGetUserMedia || navigator.msGetUserMedia),
			fullScreen: document.fullscreenEnabled || document.mozFullscreenEnabled || document.webkitFullscreenEnabled || document.msFullscreenEnabled,
			geo: typeof navigator.geolocation < "u",
			imageBitmap: true
		});
		var e, t;
		const s = (this.UAInfo.device.type || "").toLowerCase();
		switch (s) {
			case "mobile":
			case "tablet":
				this.device = s;
				break;
		}
		const n = (this.UAInfo.os.name || "").toLowerCase().replace(/(mobile|phone)+/g, "").trim();
		switch (n) {
			case "mac os":
			case "ios":
			case "windows":
			case "android":
				this.os.name = n === "mac os" ? "mac" : n;
				this.os.fullVersion = this.UAInfo.os.version || this.os.fullVersion;
				this.os.version = ve(e = uu, ld, mm).call(e, this.os.fullVersion);
				break;
			case "linux":
			case "mint":
			case "ubuntu":
			case "debian":
			case "suse":
			case "fedora":
				this.os.name = "linux";
				break;
		}
		this.os.name === "mac" && this.capabilities.touch && (this.device = "tablet", this.os.name = "ios");
		this.device === "mobile" && this.os.name === "ios" && window.devicePixelRatio < 3 && (this.oldIphone = true);
		const r = (this.UAInfo.browser.name || "").toLowerCase().replace(/(mobile|phone)+/g, "").trim();
		switch (r) {
			case "chrome":
			case "firefox":
			case "safari":
			case "edge":
			case "opera":
			case "ie":
			case "facebook":
				this.browser.name = r;
				this.browser.fullVersion = this.UAInfo.browser.version || this.browser.fullVersion;
				this.browser.version = ve(t = uu, ld, mm).call(t, this.browser.fullVersion);
				break;
		}
		(this.browser.name === "safari" && this.browser.version < 17.5 || this.browser.name === "firefox" && this.browser.version < 100 || this.os.name === "ios" && this.browser.name !== "safari") && (this.capabilities.imageBitmap = false);
		U(this, Zr).classList.add(this.language);
		U(this, Zr).classList.add(this.device);
		this.os.name !== "unknown" && U(this, Zr).classList.add(this.os.name);
		this.browser.name !== "unknown" && U(this, Zr).classList.add(this.browser.name);
		et(this, ec, this.os.name === "ios");
		this.boundDebouncedResize = Sc.debounce(ve(this, lu, vm).bind(this), U(this, ec) ? 500 : 50);
		this.init();
	}
	init() {
		window.addEventListener("resize", this.boundDebouncedResize);
		window.addEventListener("orientationchange", this.boundDebouncedResize);
		ve(this, lu, vm).call(this);
		this.boundDebouncedResize();
		document.addEventListener("visibilitychange", this.boundVisibilityChange);
		window.addEventListener("focus", this.boundFocusChange);
		window.addEventListener("blur", this.boundFocusChange);
		ve(this, cu, xm).call(this);
		ve(this, hu, ym).call(this);
	}
	setRelativePath(e) {
		var t;
		this.relativePath = ve(t = uu, Am, Ew).call(t, e);
		this.absolutePath = `${window.location.origin}${this.relativePath !== "" ? `/${this.relativePath}` : ""}`;
	}
	dispose() {
		window.removeEventListener("resize", this.boundDebouncedResize);
		window.removeEventListener("orientationchange", this.boundDebouncedResize);
		document.removeEventListener("visibilitychange", this.boundVisibilityChange);
		window.removeEventListener("focus", this.boundFocusChange);
		window.removeEventListener("blur", this.boundFocusChange);
	}
};
ld = new WeakSet();
mm = function(i) {
	const e = i.split(".");
	return +`${e[0]}.${e[1] || ""}`;
};
Am = new WeakSet();
Ew = function(i) {
	return i.replace(/^\/+|\/+$/g, "");
};
gm = new WeakMap();
Zr = new WeakMap();
ec = new WeakMap();
lu = new WeakSet();
vm = function() {
	const i = window.innerWidth, e = window.innerHeight;
	this.screen.width = i;
	this.screen.height = e;
	this.screen.w = i;
	this.screen.h = e;
	this.screen.aspectRatio = i / e;
	U(this, ec) && Math.min(window.screen.width, window.screen.height) !== e && (U(this, Zr).scrollTop = -1);
	Q.emit("resize", i, e);
};
cu = new WeakSet();
xm = function() {
	this.visible = document.visibilityState === "visible";
	Q.emit("visibility_change", this.visible);
};
hu = new WeakSet();
ym = function() {
	this.focused = document.hasFocus();
	Q.emit("focus_change", this.focused);
};
te(_m, ld);
te(_m, Am);
let OD = _m;
const q = new OD(), ie = {
	TWO_PI: Math.PI * 2,
	HALF_PI: Math.PI * .5,
	DEG2RAD: Math.PI / 180,
	RAD2DEG: 180 / Math.PI,
	degrees(i) {
		return i * this.RAD2DEG;
	},
	radians(i) {
		return i * this.DEG2RAD;
	},
	clamp(i, e = 0, t = 1) {
		return Math.max(e, Math.min(t, i));
	},
	lerp(i, e, t) {
		return (1 - t) * i + t * e;
	},
	mix(i, e, t) {
		return this.lerp(i, e, t);
	},
	deltaRatio() {
		return Fe.ratio;
	},
	lerpCoefFPS(i) {
		return this.damp(i, Fe.ratio);
	},
	lerpFPS(i, e, t) {
		return this.lerp(i, e, this.lerpCoefFPS(t));
	},
	lerpFPSLimited(i, e, t, s = 1 / 0) {
		const n = this.lerpFPS(i, e, t), r = s * Fe.ratio, a = this.clamp(n - i, -r, r);
		return i + a;
	},
	damp(i, e) {
		return 1 - Math.exp(Math.log(1 - i) * e);
	},
	frictionFPS(i) {
		return this.friction(i, Fe.ratio);
	},
	friction(i, e) {
		return Math.exp(Math.log(i) * e);
	},
	efit(i, e, t, s, n) {
		return s + (i - e) * (n - s) / (t - e);
	},
	fit(i, e, t, s, n) {
		return this.efit(this.clamp(i, Math.min(e, t), Math.max(e, t)), e, t, s, n);
	},
	fit01(i, e, t) {
		return this.fit(i, 0, 1, e, t);
	},
	fit10(i, e, t) {
		return this.fit(i, 1, 0, e, t);
	},
	fit11(i, e, t) {
		return this.fit(i, -1, 1, e, t);
	},
	step(i, e) {
		return e < i ? 0 : 1;
	},
	linearstep(i, e, t) {
		return this.clamp((t - i) / (e - i), 0, 1);
	},
	smoothstep(i, e, t) {
		const s = this.linearstep(i, e, t);
		return s * s * (3 - 2 * s);
	},
	smootherstep(i, e, t) {
		const s = this.linearstep(i, e, t);
		return s * s * s * (s * (s * 6 - 15) + 10);
	},
	parabola(i, e) {
		return Math.pow(4 * i * (1 - i), e);
	},
	pcurve(i, e, t) {
		return Math.pow(e + t, e + t) / (Math.pow(e, e) * Math.pow(t, t)) * Math.pow(i, e) * Math.pow(1 - i, t);
	},
	falloff(i, e, t, s, n) {
		const r = s * Math.sign(t - e), a = this.mix(e - r, t, n);
		return this.linearstep(a + r, a, i);
	},
	falloffsmooth(i, e, t, s, n) {
		const r = s * Math.sign(t - e), a = this.mix(e - r, t, n);
		return this.smoothstep(a + r, a, i);
	},
	ease(i, e = "linear") {
		return (tx[e] || tx.none)(i);
	},
	round(i, e = 0) {
		const t = Math.pow(10, e);
		return Math.round(i * t) / t;
	},
	isPowerOfTwo(i) {
		return (i & i - 1) === 0 && i !== 0;
	},
	ceilPowerOfTwo(i) {
		return Math.pow(2, Math.ceil(Math.log(i) / Math.LN2));
	},
	floorPowerOfTwo(i) {
		return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
	},
	makeAnglePositive(i) {
		const e = i % this.TWO_PI;
		return e < 0 ? this.TWO_PI + e : e;
	},
	getShortestRotationAngle(i, e) {
		const t = this.makeAnglePositive(i);
		let s = this.makeAnglePositive(e);
		return Math.abs(s - t) > Math.PI && (s > t ? s -= this.TWO_PI : s += this.TWO_PI), i + s - t;
	},
	latLonTo3D(i, e, t) {
		const s = this.HALF_PI - this.radians(i), n = this.radians(e);
		return {
			x: t * Math.sin(s) * Math.sin(n),
			y: t * Math.cos(s),
			z: t * Math.sin(s) * Math.cos(n)
		};
	},
	getTextureSizeParticles(i = 4, e = 1) {
		return Math.max(Math.ceil(Math.sqrt(i * e) / 4) * 4, 4);
	},
	uidAlphabet: "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",
	uid(i = 21) {
		let e = "", t = i;
		for (; t--;) e += this.uidAlphabet[Math.random() * 64 | 0];
		return e;
	}
}, Qr = new b(), Ga = new b();
function kD(i, e, t) {
	Qr.set(i, e, t);
	let s = 0;
	return s += Math.sin(Qr.dot(Ga.set(1.5, 3.4598, 1.234))), s += Math.sin(Qr.dot(Ga.set(3.12, -3.234, 4.221))), s += Math.sin(Qr.dot(Ga.set(.355, 2.3, -1.375))), s += Math.sin(Qr.dot(Ga.set(-.156, -3.34, -.4566))), s += Math.sin(Qr.dot(Ga.set(-4.1235, -.485, -1.45))), s += Math.sin(Qr.dot(Ga.set(2.54, -.879, -2.123))), s / 6;
}
const Of = { sineNoise1: kD };
var wm, Em, kf, du, tc, ic, sc, nc, fu, Pl, pu, cd, Cm, Dl, mu, Sm, Cw, Rl, Au, gu, Mm;
const Ul = class bm {
	constructor(e = 0) {
		te(this, Pl);
		te(this, cd);
		te(this, Dl);
		te(this, Sm);
		te(this, Rl);
		te(this, gu);
		te(this, du, new H());
		te(this, tc, new H());
		te(this, ic, new H());
		te(this, sc, new H());
		te(this, nc, new H());
		te(this, fu, 0);
		this.finger = e;
		this.touchID = false;
		this.eventID = this.finger === 0 ? "touch" : `touch${this.finger + 1}`;
		this.currentInput = this.finger === 0 ? "mouse" : "touch";
		this.button = 0;
		this.touching = false;
		this.position = new H(q.screen.w * .5, q.screen.h * .5);
		this.position01 = new H(.5, .5);
		this.position11 = new H();
		this.delta = new H();
		this.delta11 = new H();
		this.dragged = new H();
		this.dragged11 = new H();
		this.velocity = new H();
		this.swipeVelocity = new H();
		U(this, tc).copy(this.position);
		U(this, ic).copy(this.position01);
		U(this, sc).copy(this.position);
		U(this, nc).copy(this.position01);
		Q.on("webgl_prerender", ve(this, gu, Mm), this);
	}
	onTouchStart(e) {
		this.touching = true;
		et(this, fu, Fe.time);
		ve(this, Pl, pu).call(this, e);
		ve(this, cd, Cm).call(this);
		ve(this, Dl, mu).call(this);
		ve(this, Sm, Cw).call(this);
		ve(this, Rl, Au).call(this);
		Q.emit(`${this.eventID}_start`, this);
	}
	onTouchMove(e) {
		ve(this, Pl, pu).call(this, e);
		ve(this, Dl, mu).call(this);
		Q.emit(`${this.eventID}_move`, this);
		this.touching && (ve(this, Rl, Au).call(this), Q.emit(`${this.eventID}_drag`, this));
	}
	onTouchEnd(e) {
		ve(this, Pl, pu).call(this, e);
		ve(this, Dl, mu).call(this);
		ve(this, Rl, Au).call(this);
		const t = this.touching;
		if (this.touching = false, !t) return;
		const s = Math.max(.001, Fe.time - U(this, fu));
		this.swipeVelocity.copy(this.dragged).divideScalar(s);
		Q.emit(`${this.eventID}_end`, this);
		this.dragged.length() < U(bm, wm) && s < U(bm, Em) && e.type !== "pointerout" && Q.emit(`${this.eventID}_click`, this);
	}
	dispose() {
		Q.off("webgl_prerender", ve(this, gu, Mm), this);
	}
};
wm = new WeakMap();
Em = new WeakMap();
kf = new WeakMap();
du = new WeakMap();
tc = new WeakMap();
ic = new WeakMap();
sc = new WeakMap();
nc = new WeakMap();
fu = new WeakMap();
Pl = new WeakSet();
pu = function(i) {
	const e = i, t = e.clientX, s = e.clientY;
	this.position.set(t, s);
	this.position01.set(t / q.screen.w, 1 - s / q.screen.h);
	this.position11.copy(this.position01).multiplyScalar(2).subScalar(1);
	this.currentInput = i.pointerType === "mouse" ? "mouse" : "touch";
	this.button = i.button;
};
cd = new WeakSet();
Cm = function() {
	U(this, sc).copy(this.position);
	U(this, nc).copy(this.position01);
};
Dl = new WeakSet();
mu = function() {
	this.delta.copy(this.position).sub(U(this, sc));
	this.delta11.copy(this.position01).sub(U(this, nc));
	ve(this, cd, Cm).call(this);
	U(this, du).copy(this.delta11).multiplyScalar(2);
	this.velocity.add(U(this, du));
};
Sm = new WeakSet();
Cw = function() {
	U(this, tc).copy(this.position);
	U(this, ic).copy(this.position01);
};
Rl = new WeakSet();
Au = function() {
	this.dragged.copy(this.position).sub(U(this, tc));
	this.dragged11.copy(this.position01).sub(U(this, ic));
};
gu = new WeakSet();
Mm = function() {
	this.velocity.multiplyScalar(ie.frictionFPS(U(Ul, kf)));
	this.velocity.clampScalar(-1, 1);
	this.velocity.length() < .001 && this.velocity.setScalar(0);
};
te(Ul, wm, 15);
te(Ul, Em, .5);
te(Ul, kf, .95);
let zD = Ul;
var ls, ci, sa, Tm, rx, vu, zf, Im, Sw, Bm, Mw, Pm, bw, Dm, Tw, Rm, Iw;
class QD {
	constructor() {
		te(this, Tm);
		te(this, vu);
		te(this, Im);
		te(this, Bm);
		te(this, Pm);
		te(this, Dm);
		te(this, Rm);
		te(this, ls, []);
		te(this, ci, null);
		te(this, sa, true);
		Oe(this, "allowTouchStart", false);
		Oe(this, "boundTouchesStart", ve(this, Im, Sw).bind(this));
		Oe(this, "boundTouchesMove", ve(this, Bm, Mw).bind(this));
		Oe(this, "boundTouchesEnd", ve(this, Pm, bw).bind(this));
		Oe(this, "boundPreventTouchesStart", ve(this, Dm, Tw).bind(this));
		Oe(this, "boundPreventDefault", ve(this, Rm, Iw).bind(this));
	}
	get(e) {
		return U(this, ls)[e];
	}
	getActive() {
		return U(this, ls).filter((e) => e.touching);
	}
	init({ element: e = window, fingers: t = 2, contextMenu: s = false } = {}) {
		et(this, ci, e);
		et(this, sa, U(this, ci) instanceof HTMLCanvasElement);
		for (let n = 0; n < t; n++) U(this, ls).push(new zD(n, U(this, ls)));
		e.style.touchAction = "none";
		U(this, sa) && (e.style.userSelect = "none");
		U(this, ci).addEventListener("pointerdown", this.boundTouchesStart);
		U(this, ci).addEventListener("pointermove", this.boundTouchesMove);
		U(this, ci).addEventListener("pointerup", this.boundTouchesEnd);
		U(this, ci).addEventListener("pointerout", this.boundTouchesEnd);
		U(this, ci).addEventListener("pointercancel", this.boundTouchesEnd);
		s || U(this, ci).addEventListener("contextmenu", this.boundPreventDefault);
		e.addEventListener("touchstart", this.boundPreventTouchesStart, { passive: false });
		document.addEventListener("dblclick", this.boundPreventDefault);
	}
	dispose() {
		U(this, ci).removeEventListener("pointerdown", this.boundTouchesStart);
		U(this, ci).removeEventListener("pointermove", this.boundTouchesMove);
		U(this, ci).removeEventListener("pointerup", this.boundTouchesEnd);
		U(this, ci).removeEventListener("pointerout", this.boundTouchesEnd);
		U(this, ci).removeEventListener("pointercancel", this.boundTouchesEnd);
		U(this, ci).removeEventListener("contextmenu", this.boundPreventDefault);
		U(this, ci).removeEventListener("touchstart", this.boundPreventTouchStart);
		document.removeEventListener("dblclick", this.boundPreventDefault);
		U(this, ls).forEach((e) => {
			U(this, ls).indexOf(e) > -1 && U(this, ls).splice(U(this, ls).indexOf(e), 1);
			e.dispose();
		});
		et(this, ci, null);
		et(this, sa, true);
	}
}
ls = new WeakMap();
ci = new WeakMap();
sa = new WeakMap();
Tm = new WeakSet();
rx = function() {
	return U(this, ls).find((i) => i.touchID === false);
};
vu = new WeakSet();
zf = function(i) {
	return U(this, ls).find((e) => e.touchID === i.pointerId);
};
Im = new WeakSet();
Sw = function(i) {
	const e = ve(this, Tm, rx).call(this);
	e && (U(this, sa) && this.getActive().length === 0 && U(this, ci).setPointerCapture(i.pointerId), e.touchID = i.pointerId, e.onTouchStart(i));
};
Bm = new WeakSet();
Mw = function(i) {
	const e = ve(this, vu, zf).call(this, i);
	e ? e.onTouchMove(i) : i.pointerType === "mouse" && this.getActive().length === 0 && U(this, ls)[0].onTouchMove(i);
};
Pm = new WeakSet();
bw = function(i) {
	const e = ve(this, vu, zf).call(this, i);
	e && (e.onTouchEnd(i), e.touchID = false, U(this, sa) && this.getActive().length === 0 && U(this, ci).releasePointerCapture(i.pointerId));
};
Dm = new WeakSet();
Tw = function(i) {
	this.allowTouchStart || i.preventDefault();
};
Rm = new WeakSet();
Iw = function(i) {
	i.preventDefault();
};
const $t = new QD(), Ks = new b(), Gr = new b(), Qf = new b(), Kn = new b(), GD = new De(), Ch = Math.PI * .5, ax = new H(), Gf = {
	PERSPECTIVE: 1,
	ORTHOGRAPHIC: 2
}, Hf = {
	SCREEN: 1,
	CUSTOM: 2
}, ox = .1, lx = 1e3, HD = 6;
function Bw(i) {
	const e = Gf[i.toUpperCase()], t = e === Gf.PERSPECTIVE ? gi : Ln;
	return class extends t {
		constructor() {
			e === Gf.PERSPECTIVE ? super(45, q.screen.w / q.screen.h, ox, lx) : super(q.screen.w * -.5, q.screen.w * .5, q.screen.h * .5, q.screen.h * -.5, ox, lx);
			this.isBaseCamera = true;
			this._sizing = Hf.SCREEN;
			this._size = new H(q.screen.w, q.screen.h);
			this._firstUpdate = true;
			this._prevSize = this._size.clone();
			this._prevPosition = new b();
			this._prevTarget = new b();
			this._prevUp = new b();
			this._additionalSphericalPosition = new Yl();
			this._additionalSphericalTarget = new Yl();
			this._additionalRotationUp = 0;
			this.target = new b();
			this.basePosition = new b(0, 0, HD);
			this.baseTarget = new b();
			this.baseUp = new b(0, 1, 0);
			this.displacement = {
				position: new H(),
				target: new H(),
				rotation: 0
			};
			this.lerpPosition = .035;
			this.lerpTarget = .035;
			this.lerpRotation = .035;
			this.shake = new b();
			this.shakeSpeed = new b(1, 1, 1);
			this.touchAmount = 1;
			this.resetOnTouch = true;
		}
		_update() {
			this._firstUpdate && (this._firstUpdate = false);
			const s = this.resetOnTouch && $t.get(0).currentInput === "touch" && !$t.get(0).touching, n = s ? .5 : 1, r = ie.fit(s ? 0 : $t.get(0).position11.x, -1, 1, -Ch, Ch) * this.touchAmount, a = ie.fit(s ? 0 : $t.get(0).position11.y, 1, -1, -Ch, Ch) * this.touchAmount;
			if (Ks.subVectors(this.basePosition, this.baseTarget), Ks.lengthSq() === 0 && (Ks.z = 1), Ks.normalize(), Gr.crossVectors(this.baseUp, Ks), Gr.lengthSq() === 0 && (Math.abs(this.baseUp.z) === 1 ? Ks.x += 1e-4 : Ks.z += 1e-4, Ks.normalize(), Gr.crossVectors(this.baseUp, Ks)), Gr.normalize(), Qf.crossVectors(Ks, Gr), this.displacement.position.equals(ax) ? (this.position.copy(this.basePosition), this._additionalSphericalPosition.set(1, 0, 0)) : (this._additionalSphericalPosition.theta = ie.lerpFPS(this._additionalSphericalPosition.theta, r * this.displacement.position.x, this.lerpPosition * n), this._additionalSphericalPosition.phi = ie.lerpFPS(this._additionalSphericalPosition.phi, a * this.displacement.position.y, this.lerpPosition * n), Kn.subVectors(this.basePosition, this.baseTarget), Kn.applyAxisAngle(Gr, this._additionalSphericalPosition.phi).applyAxisAngle(Qf, this._additionalSphericalPosition.theta), this.position.copy(this.baseTarget).add(Kn)), this.displacement.target.equals(ax) && this.shake.x === 0 && this.shake.y === 0) this.target.copy(this.baseTarget), this._additionalSphericalTarget.set(1, 0, 0);
			else {
				this._additionalSphericalTarget.theta = ie.lerpFPS(this._additionalSphericalTarget.theta, r * this.displacement.target.x, this.lerpTarget * n);
				this._additionalSphericalTarget.phi = ie.lerpFPS(this._additionalSphericalTarget.phi, a * this.displacement.target.y, this.lerpTarget * n);
				const o = this.shake.x === 0 ? 0 : Of.sineNoise1(12.23, 3.44, -3.234 + Fe.time * this.shakeSpeed.x) * this.shake.x * this.touchAmount, l = this.shake.y === 0 ? 0 : Of.sineNoise1(-2.45, 4.789, 7.343 + Fe.time * this.shakeSpeed.y) * this.shake.y * this.touchAmount;
				Kn.subVectors(this.baseTarget, this.basePosition);
				Kn.applyAxisAngle(Gr, this._additionalSphericalTarget.phi + l).applyAxisAngle(Qf, this._additionalSphericalTarget.theta + o);
				this.target.copy(this.basePosition).add(Kn);
			}
			if (this.displacement.rotation === 0 && this.shake.z === 0) this.up.copy(this.baseUp), this._additionalRotationUp = 0;
			else {
				this._additionalRotationUp = ie.lerpFPS(this._additionalRotationUp, $t.get(0).velocity.x * this.displacement.rotation * this.touchAmount, this.lerpRotation * n);
				const o = this.shake.z === 0 ? 0 : Of.sineNoise1(23.434, -1.565, 8.454 + Fe.time * this.shakeSpeed.z) * this.shake.z * this.touchAmount;
				Kn.subVectors(this.position, this.target).normalize();
				this.up.copy(this.baseUp).applyAxisAngle(Kn, this._additionalRotationUp + o);
			}
			(!this.position.equals(this._prevPosition) || !this.target.equals(this._prevTarget) || !this.up.equals(this._prevUp)) && (this._prevPosition.copy(this.position), this._prevTarget.copy(this.target), this._prevUp.copy(this.up), this.quaternion.setFromRotationMatrix(GD.lookAt(this.position, this.target, this.up)));
		}
		_resize() {
			if (this._sizing === Hf.SCREEN && this._size.set(q.screen.w, q.screen.h), !this._prevSize.equals(this._size)) {
				if (this._prevSize.copy(this._size), this.isPerspectiveCamera) this.aspect = this._size.x / this._size.y;
				else {
					const s = this._size.x * .5, n = this._size.y * .5;
					this.left = -s;
					this.right = s;
					this.top = n;
					this.bottom = -n;
				}
				this.updateProjectionMatrix();
			}
		}
		setCustomSize(s, n) {
			this._sizing = Hf.CUSTOM;
			this._size.set(s, n);
		}
	};
}
function VD(i = "perspective") {
	const e = Bw(i);
	return new e();
}
const cx = 0, hx = new e_(), Pi = new b(), ux = new b();
class Pw {
	constructor({ camera: e = null, normal: t = new b(0, 0, -1), constant: s = cx } = {}) {
		this._camera = e;
		this._plane = new Zs(t, s);
	}
	_unproject(e) {
		return hx.setFromCamera(e, this._camera), hx.ray.intersectPlane(this._plane, Pi), Pi;
	}
	getTouchPositionOnPlane(e = 0) {
		return this._unproject($t.get(e).position11);
	}
	getPointPositionOnPlane(e) {
		return this._unproject(e);
	}
	getPointPositionOnScreen(e) {
		return Pi.copy(e), Pi.project(this._camera), Pi.set((Pi.x + 1) / 2 * q.screen.w, -(Pi.y - 1) / 2 * q.screen.h, Pi.z), Pi;
	}
	setPlaneFromPoint(e) {
		return Pi.copy(this._camera.position).sub(e).normalize(), this._plane.setFromNormalAndCoplanarPoint(Pi, e), this;
	}
	setPlaneFromCameraTarget() {
		return this.setPlaneFromPoint(this._camera.target);
	}
	setPlaneFromCameraTargetAndDistance(e) {
		return Pi.copy(this._camera.position).sub(this._camera.target).normalize(), ux.copy(Pi).negate().multiplyScalar(e).add(this._camera.position), this._plane.setFromNormalAndCoplanarPoint(Pi, ux), this;
	}
	setPlaneFromDirectionAndPoint(e, t) {
		return Pi.copy(e).normalize(), this._plane.setFromNormalAndCoplanarPoint(Pi, t), this;
	}
	setDefaultPlane() {
		return this._plane.normal.set(0, 0, -1), this._plane.constant = cx, this;
	}
	setCamera(e) {
		return this._camera = e, this;
	}
	unprojectFinger(e = 0) {
		return this.setPlaneFromCameraTarget().getTouchPositionOnPlane(e);
	}
	unprojectPoint(e) {
		return this.setPlaneFromCameraTarget().getPointPositionOnPlane(e);
	}
	unprojectDistance(e, t = 0) {
		return this.setPlaneFromCameraTargetAndDistance(e).getTouchPositionOnPlane(t);
	}
	project(e) {
		return this.getPointPositionOnScreen(e);
	}
}
const jt = {
	NONE: -1,
	ROTATE: 0,
	ZOOM: 1,
	PAN: 2,
	ZOOM_PAN: 3,
	ZOOM_ROTATE: 4
}, Ha = {
	NONE: -1,
	ROTATE: 0,
	PAN: 1,
	ZOOM_PAN: 2,
	ZOOM_ROTATE: 3
}, dx = .02, fx = 1e-6, Yi = new H(), Vf = new H(), rs = new b(), WD = new Pw();
function YD(i) {
	return class extends i {
		constructor() {
			super();
			this.isOrbitCamera = true;
			this.displacement.position.setScalar(0);
			this.displacement.target.setScalar(0);
			this.displacement.rotation = 0;
			this.lerpPosition = 1;
			this.lerpTarget = 1;
			this.lerpRotation = 1;
			this.buttons = {
				ROTATE: 0,
				ZOOM: 1,
				PAN: 2
			};
			this.touches = {
				ONE: Ha.ROTATE,
				TWO: Ha.ZOOM_PAN
			};
			this.lerpRotate = .075;
			this.lerpZoom = .1;
			this.lerpPan = .1;
			this.enableRotate = true;
			this.rotateSpeed = 1;
			this.enableZoom = true;
			this.enableMouseZoom = false;
			this.zoomToCursor = false;
			this.zoomSpeed = 1;
			this.zoomSpeedWheel = .25;
			this.enablePan = true;
			this.panSpeed = 1;
			this.autoRotate = false;
			this.autoRotateSpeed = 1;
			this.touchResetPan = false;
			this.minDistance = 0;
			this.maxDistance = 1 / 0;
			this.minZoom = 0;
			this.maxZoom = 1 / 0;
			this.minPolarAngle = 0;
			this.maxPolarAngle = Math.PI;
			this.minAzimuthAngle = -1 / 0;
			this.maxAzimuthAngle = 1 / 0;
			this.minPanPosition = new b().setScalar(-1 / 0);
			this.maxPanPosition = new b().setScalar(1 / 0);
			this._spherical = new Yl();
			this._sphericalDelta = new Yl();
			this._sphericalTarget = new Yl();
			this._panDelta = new b();
			this._panTarget = new b();
			this._multiTouchDistance = 0;
			this._multiTouchPosition = new H();
			this._zoomCursorPosition = new H();
			this._zoomDelta = 1;
			this._zoomTarget = 1;
			this._zoomPrev = 1;
			this._state = jt.NONE;
			this._enabled = false;
			this.enable();
		}
		_update() {
			if (this._firstUpdate && this.snap(), this.autoRotate && (this._sphericalDelta.theta -= 2 * Math.PI / 60 / 60 * this.autoRotateSpeed * ie.deltaRatio()), this.zoomToCursor) {
				const e = this.isOrthographicCamera ? this._zoomDelta - 1 : 1 - this._sphericalDelta.radius;
				e !== 0 && (Yi.set(this._zoomCursorPosition.x / q.screen.w, 1 - this._zoomCursorPosition.y / q.screen.h).multiplyScalar(2).subScalar(1), this._panDelta.add(rs.subVectors(WD.setCamera(this).unprojectPoint(Yi), this._panTarget).multiplyScalar(e)));
			}
			this._sphericalTarget.theta += this._sphericalDelta.theta;
			this._sphericalTarget.phi += this._sphericalDelta.phi;
			this._sphericalTarget.radius *= this._sphericalDelta.radius;
			this._panTarget.add(this._panDelta);
			this._sphericalDelta.set(1, 0, 0);
			this._panDelta.setScalar(0);
			this._sphericalTarget.theta = ie.clamp(this._sphericalTarget.theta, this.minAzimuthAngle, this.maxAzimuthAngle);
			this._sphericalTarget.phi = ie.clamp(this._sphericalTarget.phi, this.minPolarAngle, this.maxPolarAngle);
			this._sphericalTarget.phi = ie.clamp(this._sphericalTarget.phi, fx, Math.PI - fx);
			this._sphericalTarget.radius = ie.clamp(this._sphericalTarget.radius, this.minDistance, this.maxDistance);
			this._panTarget.clamp(this.minPanPosition, this.maxPanPosition);
			this._spherical.theta = ie.lerpFPS(this._spherical.theta, this._sphericalTarget.theta, this.lerpRotate);
			this._spherical.phi = ie.lerpFPS(this._spherical.phi, this._sphericalTarget.phi, this.lerpRotate);
			this._spherical.radius = ie.lerpFPS(this._spherical.radius, this._sphericalTarget.radius, this.lerpZoom);
			this.baseTarget.lerp(this._panTarget, ie.lerpCoefFPS(this.lerpPan));
			rs.setFromSpherical(this._spherical);
			this.basePosition.copy(this.baseTarget).add(rs);
			this.isOrthographicCamera && (this._zoomTarget *= this._zoomDelta, this._zoomDelta = 1, this._zoomTarget = ie.clamp(this._zoomTarget, this.minZoom, this.maxZoom), this.zoom = ie.lerpFPS(this.zoom, this._zoomTarget, this.lerpZoom), this.zoom !== this._zoomPrev && (this._zoomPrev = this.zoom, this.updateProjectionMatrix()));
			super._update();
		}
		_handleRotateMove(e) {
			Yi.copy(e.delta).multiplyScalar(this.rotateSpeed);
			this._sphericalDelta.theta -= 2 * Math.PI * Yi.x / q.screen.h;
			this._sphericalDelta.phi -= 2 * Math.PI * Yi.y / q.screen.h;
		}
		_handleZoomMove(e) {
			const t = e.isPinching !== undefined;
			this._zoomCursorPosition.copy(e.isMultiTouchZoom ? this._multiTouchPosition : $t.get(0).position);
			let s = e.delta.y;
			t ? s *= dx * this.zoomSpeedWheel * (e.isPinching ? 10 : 1) : s /= dx * q.screen.h;
			const n = Math.pow(.95, this.zoomSpeed * Math.abs(s));
			this.isPerspectiveCamera ? s < 0 ? this._sphericalDelta.radius *= n : s > 0 && (this._sphericalDelta.radius /= n) : s < 0 ? this._zoomDelta /= n : s > 0 && (this._zoomDelta *= n);
		}
		_handlePanMove(e) {
			if (Yi.copy(e.delta).multiplyScalar(this.panSpeed), this.isPerspectiveCamera) {
				rs.copy(this.basePosition).sub(this.baseTarget);
				let t = rs.length();
				t *= Math.tan(this.fov / 2 * Math.PI / 180);
				this._panLeft(2 * Yi.x * t / q.screen.h, this.matrix);
				this._panUp(2 * Yi.y * t / q.screen.h, this.matrix);
			} else this._panLeft(Yi.x * (this.right - this.left) / this.zoom / q.screen.w, this.matrix), this._panUp(Yi.y * (this.top - this.bottom) / this.zoom / q.screen.h, this.matrix);
		}
		_panLeft(e, t) {
			rs.setFromMatrixColumn(t, 0);
			rs.multiplyScalar(-e);
			this._panDelta.add(rs);
		}
		_panUp(e, t) {
			rs.setFromMatrixColumn(t, 1);
			rs.multiplyScalar(e);
			this._panDelta.add(rs);
		}
		_getTouchesDistance() {
			return Yi.subVectors($t.get(0).position, $t.get(1).position).length();
		}
		_getTouchesMiddle() {
			return Yi.addVectors($t.get(0).position, $t.get(1).position).multiplyScalar(.5);
		}
		_handleMultitouchMove() {
			if (!($t.getActive().length < 2)) {
				if (Vf.copy(this._multiTouchPosition), this._multiTouchPosition.copy(this._getTouchesMiddle()), this.enableZoom) {
					const e = this._multiTouchDistance;
					this._multiTouchDistance = this._getTouchesDistance();
					this._handleZoomMove({
						delta: { y: e - this._multiTouchDistance },
						isMultiTouchZoom: true
					});
				}
				this.enablePan && this._state === jt.ZOOM_PAN ? this._handlePanMove({ delta: Yi.subVectors(this._multiTouchPosition, Vf) }) : this.enableRotate && this._state === jt.ZOOM_ROTATE && this._handleRotateMove({ delta: Yi.subVectors(this._multiTouchPosition, Vf) });
			}
		}
		_wheel(e) {
			this.enableZoom && (this._state !== jt.NONE && this._state !== jt.ROTATE || this._handleZoomMove(e));
		}
		_touchStart(e) {
			if (e.currentInput === "mouse") switch (e.button) {
				case this.buttons.ROTATE:
					if (!this.enableRotate) return;
					this._state = jt.ROTATE;
					break;
				case this.buttons.ZOOM:
				case this.buttons.PAN:
					if (!this.enablePan) return;
					this._state = jt.PAN;
					break;
			}
			else switch ($t.getActive().length) {
				case 1:
					switch (this.touches.ONE) {
						case Ha.ROTATE:
							if (!this.enableRotate) return;
							this._state = jt.ROTATE;
							break;
						case Ha.PAN:
							if (!this.enablePan) return;
							this._state = jt.PAN;
							break;
						default: this._state = jt.NONE;
					}
					break;
				case 2:
					switch (this.touches.TWO) {
						case Ha.ZOOM_PAN:
							if (!this.enableZoom && !this.enablePan) return;
							this._state = jt.ZOOM_PAN;
							this._multiTouchDistance = this._getTouchesDistance();
							this._multiTouchPosition.copy(this._getTouchesMiddle());
							break;
						case Ha.ZOOM_ROTATE:
							if (!this.enableZoom && !this.enableRotate) return;
							this._state = jt.ZOOM_ROTATE;
							this._multiTouchDistance = this._getTouchesDistance();
							this._multiTouchPosition.copy(this._getTouchesMiddle());
							break;
						default: this._state = jt.NONE;
					}
					break;
				default: this._state = jt.NONE;
			}
		}
		_touchDrag(e) {
			switch (this._state) {
				case jt.ROTATE:
					if (!this.enableRotate) return;
					this._handleRotateMove(e);
					break;
				case jt.ZOOM:
					if (!this.enableZoom) return;
					this._handleZoomMove(e);
					break;
				case jt.PAN:
					if (!this.enablePan) return;
					this._handlePanMove(e);
					break;
				case jt.ZOOM_PAN:
					if (!this.enableZoom && !this.enablePan) return;
					this._handleMultitouchMove();
					break;
				case jt.ZOOM_ROTATE:
					if (!this.enableZoom && !this.enableRotate) return;
					this._handleMultitouchMove();
					break;
			}
		}
		_touchEnd(e) {
			this.touchResetPan ? this._state = jt.NONE : e.currentInput === "mouse" ? this._state = jt.NONE : this._touchStart(e);
		}
		snap() {
			rs.copy(this.basePosition).sub(this.baseTarget);
			this._spherical.setFromVector3(rs);
			this._sphericalTarget.copy(this._spherical);
			this._sphericalDelta.set(1, 0, 0);
			this._panTarget.copy(this.baseTarget);
			this._panDelta.setScalar(0);
			this._zoomTarget = this.zoom;
			this._zoomDelta = 1;
		}
		enable() {
			this._enabled || (this._enabled = true, Q.on("touch_start", this._touchStart, this), Q.on("touch_drag", this._touchDrag, this), Q.on("touch_end", this._touchEnd, this), Q.on("touch2_start", this._touchStart, this), Q.on("touch2_drag", this._touchDrag, this), Q.on("touch2_end", this._touchEnd, this), Q.on("wheel", this._wheel, this));
		}
		disable() {
			this._enabled && (this._enabled = false, this._state = jt.NONE, Q.off("touch_start", this._touchStart, this), Q.off("touch_drag", this._touchDrag, this), Q.off("touch_end", this._touchEnd, this), Q.off("touch2_start", this._touchStart, this), Q.off("touch2_drag", this._touchDrag, this), Q.off("touch2_end", this._touchEnd, this), Q.off("wheel", this._wheel, this));
		}
		dispose() {
			this.disable();
		}
	};
}
function qD(i = "perspective") {
	const e = Bw(i), t = YD(e);
	return new t();
}
const XD = new kt(), Ld = new ot();
Ld.setAttribute("position", new We(new Float32Array([
	-1,
	-1,
	0,
	3,
	-1,
	0,
	-1,
	3,
	0
]), 3));
Ld.setAttribute("uv", new We(new Float32Array([
	0,
	0,
	2,
	0,
	0,
	2
]), 2));
class KD {
	constructor() {
		Oe(this, "webgl", null);
		Oe(this, "domElement", null);
		Oe(this, "info", null);
		Oe(this, "clearColor", new Z("#000000"));
		Oe(this, "clearAlpha", 1);
	}
	init({ shadowMap: e, shadowMapType: t } = {}) {
		this.webgl = new ZT({
			alpha: false,
			antialias: false,
			stencil: false,
			depth: false
		});
		this.webgl.setClearColor(this.clearColor, this.clearAlpha);
		e === true && (this.webgl.shadowMap.enabled = true, t && (this.webgl.shadowMap.type = t));
		this.domElement = this.webgl.domElement;
		this.domElement.style.display = "block";
		this.domElement.style.position = "absolute";
		this.domElement.style.top = "0";
		this.domElement.style.left = "0";
		this.info = this.webgl.info;
		this.webgl.debug.checkShaderErrors = false;
		this.webgl.capabilities.floatLinearFiltering = this.webgl.extensions.has("OES_texture_float_linear");
		this.webgl.capabilities.floatRenderTarget = this.checkFloatRenderTarget();
	}
	checkFloatRenderTarget() {
		const e = new vt(1, 1, {
			minFilter: gt,
			magFilter: gt,
			type: Lt
		}), t = new No(), s = new fe({
			vertexShader: " void main() { gl_Position = vec4(position, 1.0); } ",
			fragmentShader: " void main() { gl_FragColor.rgb = vec3(0.0, 1.0 / 10.0, 1.0 / 20.0); gl_FragColor.a = 1.0; } "
		});
		t.add(new Ce(Ld, s));
		const n = this.webgl.getRenderTarget();
		this.webgl.setRenderTarget(e);
		this.webgl.render(t, new Ln(-1, 1, 1, -1, 0, 1));
		const r = new Float32Array(4);
		return this.webgl.readRenderTargetPixels(e, 0, 0, 1, 1, r), this.webgl.setRenderTarget(n), e.dispose(), s.dispose(), !(r[0] !== 0 || r[1] < .1 || r[2] < .05 || r[3] < 1);
	}
	dispose() {
		this.webgl.dispose();
		this.webgl = null;
		this.domElement = null;
		this.info = null;
	}
}
const Je = new KD(), Wf = new b(), px = new b(), Va = new wi(), Dw = new b(), Rw = new b(), Uw = new b(), Lw = new wi(), JD = new H(), jD = new b(), ZD = new yt();
function Fw(i, e, t = {
	point: Dw,
	triangle: Lw,
	triangleIndex: 0,
	triangleNormal: Rw,
	triangleBarycoord: Uw,
	nearestPointIndex: 0
}) {
	let s = 1 / 0;
	for (let r = 0; r < e.geometry.index.count; r += 3) {
		Va.setFromAttributeAndIndices(e.geometry.attributes.position, e.geometry.index.array[r], e.geometry.index.array[r + 1], e.geometry.index.array[r + 2]);
		Va.a.applyMatrix4(e.matrixWorld);
		Va.b.applyMatrix4(e.matrixWorld);
		Va.c.applyMatrix4(e.matrixWorld);
		Va.closestPointToPoint(i, Wf);
		const a = i.distanceToSquared(Wf);
		a < s && (s = a, t.triangleIndex = r, t.point.copy(Wf), t.triangle.copy(Va));
	}
	t.triangle.getNormal(t.triangleNormal);
	t.triangle.getBarycoord(t.point, t.triangleBarycoord);
	let n = 0;
	return t.triangleBarycoord.y > t.triangleBarycoord.x && t.triangleBarycoord.y > t.triangleBarycoord.z && (n = 1), t.triangleBarycoord.z > t.triangleBarycoord.x && t.triangleBarycoord.z > t.triangleBarycoord.y && (n = 2), t.nearestPointIndex = e.geometry.index.array[t.triangleIndex + n], t;
}
function $D(i, e = "uv", t, s = "uv1") {
	if (!i.geometry.attributes[e]) throw new Error(`The source geometry doesn't have the ${e} attribute.`);
	const n = t.geometry.attributes.position, r = n.count, a = i.geometry.attributes[e].itemSize;
	t.geometry.attributes[s] || t.geometry.setAttribute(s, new We(new Float32Array(r * a), a));
	const o = t.geometry.attributes[s].array;
	i.updateMatrixWorld();
	t.updateMatrixWorld();
	let l = JD;
	a === 3 ? l = jD : a === 4 && (l = ZD);
	const c = l.clone(), h = {
		point: Dw,
		triangle: Lw,
		triangleIndex: 0,
		triangleNormal: Rw,
		triangleBarycoord: Uw,
		nearestPointIndex: 0
	};
	for (let d = 0; d < r; d++) {
		px.fromBufferAttribute(n, d).applyMatrix4(t.matrixWorld);
		Fw(px, i, h);
		const u = i.geometry.index.array[h.triangleIndex], f = i.geometry.index.array[h.triangleIndex + 1], p = i.geometry.index.array[h.triangleIndex + 2];
		if (a === 1) {
			const A = i.geometry.attributes[e].array[u], m = i.geometry.attributes[e].array[f], g = i.geometry.attributes[e].array[p];
			o[d] = A * h.triangleBarycoord.x + m * h.triangleBarycoord.y + g * h.triangleBarycoord.z;
		} else l.setScalar(0), l.addScaledVector(c.fromBufferAttribute(i.geometry.attributes[e], u), h.triangleBarycoord.x), l.addScaledVector(c.fromBufferAttribute(i.geometry.attributes[e], f), h.triangleBarycoord.y), l.addScaledVector(c.fromBufferAttribute(i.geometry.attributes[e], p), h.triangleBarycoord.z), o.set(l.toArray(), d * a);
	}
	t.geometry.attributes[s].needsUpdate = true;
}
const xu = new b();
class eR extends b {
	constructor(e, t, s) {
		super(e, t, s);
		this.acceleration = new b();
		this.velocity = new b();
		this.restPosition = new b(e, t, s);
		this.restStrength = 0;
		this.locked = false;
	}
	update(e = .97) {
		if (this.locked) {
			this.acceleration.setScalar(0);
			this.velocity.setScalar(0);
			this.copy(this.restPosition);
			return;
		}
		const t = ie.deltaRatio();
		this.velocity.add(xu.copy(this.acceleration).multiplyScalar(t));
		this.add(xu.copy(this.velocity).multiplyScalar(t));
		const s = ie.frictionFPS(e);
		if (this.velocity.multiplyScalar(s), this.acceleration.setScalar(0), this.restStrength > 0) {
			const n = xu.copy(this.restPosition).sub(this).multiplyScalar(this.restStrength);
			this.acceleration.add(n);
		}
	}
	copy(e) {
		super.copy(e);
		this.acceleration.copy(e.acceleration);
		this.velocity.copy(e.velocity);
		this.restPosition.copy(e.restPosition);
		this.restStrength = e.restStrength;
		this.locked = e.locked;
	}
}
class tR {
	constructor(e, t) {
		this.a = e;
		this.b = t;
		this.strength = .05;
		this.restLength = this.a.distanceTo(this.b);
		this.fixedLength = false;
	}
	update(e = .999) {
		const t = xu.copy(this.b).sub(this.a), s = t.length() - this.restLength;
		if (this.fixedLength) t.normalize().multiplyScalar(this.restLength), this.b.locked || (this.b.copy(this.a).add(t), this.a.acceleration.setScalar(0), this.a.velocity.setScalar(0), this.b.acceleration.setScalar(0), this.b.velocity.setScalar(0));
		else {
			const n = ie.frictionFPS(e), r = t.normalize().multiplyScalar(s * this.strength * n);
			this.a.locked || this.a.acceleration.add(r);
			this.b.locked || this.b.acceleration.sub(r);
		}
	}
	copy(e) {
		this.a.copy(e.a);
		this.b.copy(e.b);
		this.strength = e.strength;
		this.restLength = e.restLength;
		this.fixedLength = e.fixedLength;
	}
}
const Wa = new H(), mx = new b(), Si = {
	plane: XD,
	triangle: Ld,
	planeInteraction: new Pw(),
	createDummyRT() {
		const i = new vt(2, 2, { type: Mi });
		return i.setSize = () => {}, i.dispose = () => {}, i;
	},
	attribTransfer: $D,
	closestPointInfo: Fw,
	positionUI({ camera: i, mesh: e, x: t = 0, y: s = 0, width: n = 1, height: r = 1, distance: a = null, billboardCamera: o = true } = {}) {
		const l = a || mx.subVectors(i.position, i.target).length();
		i.getViewSize(l, Wa);
		const c = Wa.y / q.screen.height;
		e.scale.set(n * c, r * c, 1);
		const h = t / q.screen.width, d = s / q.screen.height;
		e.position.copy(i.position).add(mx.set(Wa.x * -.5 + Wa.x * h, Wa.y * .5 - Wa.y * d, -l).applyQuaternion(i.quaternion));
		o && e.quaternion.copy(i.quaternion);
		e.updateMatrixWorld();
	},
	point: eR,
	spring: tR
}, Ax = Si.createDummyRT();
class Jo extends No {
	constructor({ orbit: e = false, follow: t = false, cameraType: s = "perspective" } = {}) {
		super();
		const n = e ? qD : VD;
		this.camera = n(s);
		this.camera.matrixWorldAutoUpdate = false;
		this.composer = null;
		this.matrixWorldAutoUpdate = true;
		this.matrixAutoUpdate = false;
		this.beforeRenderCbs = [];
		this._textures = new Set();
		this.customUploadRT = null;
		this.uploaded = new Promise((r) => {
			this._isUploaded = r;
		});
		this.ready = new Promise((r) => {
			this.isReady = r;
		}).then(() => {
			this._upload();
		});
	}
	async _upload() {
		this.traverse((t) => {
			var s, n, r, a;
			(s = t.material) != null && s.isMaterial ? (t.frustumCulled && (t.boundingSphere === null ? t.computeBoundingSphere() : ((n = t.geometry) == null ? undefined : n.boundingSphere) === null && t.geometry.computeBoundingSphere()), t.material.uniforms && Object.entries(t.material.uniforms).forEach(([o, l]) => {
				var c;
				(c = l.value) != null && c.isTexture && l.value._loaded && this._textures.add(l.value);
			}), Object.entries(t.material).forEach(([o, l]) => {
				l != null && l.isTexture && l._loaded && this._textures.add(l);
			}), t.__uploadVars = {
				cull: t.frustumCulled,
				visible: t.visible,
				materialVisible: t.material.visible,
				customDepthMaterialVisible: (r = t.customDepthMaterial) == null ? undefined : r.visible,
				customDistanceMaterialVisible: (a = t.customDistanceMaterial) == null ? undefined : a.visible
			}, t.frustumCulled = false, t.visible = true, t.material.visible = true, t.customDepthMaterial && (t.customDepthMaterial.visible = true), t.customDistanceMaterial && (t.customDistanceMaterial.visible = true)) : t.isLOD && (t.__uploadVars = { autoUpdate: t.autoUpdate }, t.autoUpdate = false);
		});
		const e = [];
		Je.webgl.setRenderTarget(this.customUploadRT || Ax);
		e.push(Je.webgl.compileAsync(this, this.camera));
		this._textures.size > 0 && e.push(...Array.from(this._textures).map((t) => t._loaded.then(() => Je.webgl.initTexture(t))));
		await Promise.all(e);
		Je.webgl.setRenderTarget(this.customUploadRT || Ax);
		Je.webgl.render(this, this.camera);
		this.traverse((t) => {
			var s;
			t.__uploadVars && ((s = t.material) != null && s.isMaterial ? (t.frustumCulled = t.__uploadVars.cull, t.visible = t.__uploadVars.visible, t.material.visible = t.__uploadVars.materialVisible, t.customDepthMaterial && (t.customDepthMaterial.visible = t.__uploadVars.depthMaterialVisible), t.customDistanceMaterial && (t.customDistanceMaterial.visible = t.__uploadVars.distanceMaterialVisible)) : t.isLOD && (t.autoUpdate = t.__uploadVars.autoUpdate), delete t.__uploadVars);
		});
		this._isUploaded();
	}
	debug() {
		tu.addToGui(this);
	}
	updateMatrixWorld(e) {
		super.updateMatrixWorld(e);
		!Sc.hasRunThisFrame(this) && (this.camera._resize(), this.camera._update(), this.camera.updateMatrixWorld(), this.beforeRenderCbs.forEach((t) => t()));
	}
	dispose() {
		var e, t, s, n;
		(t = (e = this.camera).dispose) == null || t.call(e);
		this.beforeRenderCbs = [];
		(n = (s = this.customUploadRT) == null ? undefined : s.dispose) == null || n.call(s);
		this._textures.forEach((r) => {
			var a;
			return (a = r.dispose) == null ? undefined : a.call(r);
		});
		this._textures.clear();
		this.traverse((r) => {
			var a, o, l, c, h, d;
			(o = (a = r.geometry) == null ? undefined : a.dispose) == null || o.call(a);
			(l = r.material) != null && l.isMaterial && (r.material.uniforms ? Object.entries(r.material.uniforms).forEach(([u, f]) => {
				var p, A, m;
				(p = f.value) != null && p.isTexture && ((m = (A = f.value).dispose) == null || m.call(A));
			}) : Object.entries(r.material).forEach(([u, f]) => {
				var p;
				f != null && f.isTexture && ((p = f.dispose) == null || p.call(f));
			}), (h = (c = r.material).dispose) == null || h.call(c));
			r !== this && ((d = r.dispose) == null || d.call(r));
		});
		this.clear();
	}
}
class jo {
	constructor(e = 4) {
		this.pool = e;
		this.queue = [];
		this.workers = [];
		this.workersResolve = [];
		this.workerStatus = 0;
	}
	_initWorker(e) {
		if (!this.workers[e]) {
			const t = this.workerCreator();
			t.addEventListener("message", this._onMessage.bind(this, e));
			this.workers[e] = t;
		}
	}
	_getIdleWorker() {
		for (let e = 0; e < this.pool; e++) if (!(this.workerStatus & 1 << e)) return e;
		return -1;
	}
	_onMessage(e, t) {
		const s = this.workersResolve[e];
		if (s && s(t), this.queue.length) {
			const { resolve: n, msg: r, transfer: a } = this.queue.shift();
			this.workersResolve[e] = n;
			this.workers[e].postMessage(r, a);
		} else this.workerStatus ^= 1 << e;
	}
	setWorkerCreator(e) {
		this.workerCreator = e;
	}
	setWorkerLimit(e) {
		this.pool = e;
	}
	postMessage(e, t) {
		return new Promise((s) => {
			const n = this._getIdleWorker();
			n !== -1 ? (this._initWorker(n), this.workerStatus |= 1 << n, this.workersResolve[n] = s, this.workers[n].postMessage(e, t)) : this.queue.push({
				resolve: s,
				msg: e,
				transfer: t
			});
		});
	}
	dispose() {
		this.workers.forEach((e) => e.terminate());
		this.workersResolve.length = 0;
		this.workers.length = 0;
		this.queue.length = 0;
		this.workerStatus = 0;
	}
}
function iR() {
	return new Worker("/assets/audioworker-036a09db.js");
}
const mg = new Ts();
mg.setResponseType("arraybuffer");
const Nw = new jo(1);
Nw.setWorkerCreator(() => new iR());
const Ow = {
	_audiobuffersCache: new Map(),
	_initLoad(i, e) {
		return this._audiobuffersCache.has(i) || this._audiobuffersCache.set(i, new Promise(e)), this._audiobuffersCache.get(i);
	},
	load(i) {
		return this._initLoad(i, async (e) => {
			try {
				const t = await mg.loadAsync(i), s = (await Nw.postMessage({ buffer: t }, [t])).data;
				if (s.error) throw new Error("audio could not be decoded");
				const n = he.audio.context.createBuffer(s.channelData.length, s.samplesDecoded, s.sampleRate);
				s.channelData.forEach((r, a) => n.getChannelData(a).set(r));
				e(n);
			} catch (t) {
				console.log(`audio ${i} load error: ${t}`);
				e(false);
			}
		});
	}
};
function sR() {
	Ow._audiobuffersCache.clear();
}
function nR() {
	mg.setPath(`${q.absolutePath}/assets/audio/`);
}
function rR() {
	let i = null;
	onmessage = function(o) {
		const l = o.data;
		if (l.init) {
			i = new Promise((c) => {
				DracoDecoderModule({
					onModuleLoaded: (h) => {
						c({ draco: h });
					},
					...l.init
				});
			});
			return;
		}
		i.then((c) => {
			const h = c.draco, d = new h.Decoder();
			try {
				const u = s(h, d, l.buffer), f = u.attributes.map((p) => p.array.buffer);
				u.index && f.push(u.index.array.buffer);
				self.postMessage({ geometry: u }, f);
			} catch (u) {
				console.error(u);
				self.postMessage({ error: true });
			} finally {
				h.destroy(d);
			}
		});
	};
	const e = [
		"Int8Array",
		"Uint8Array",
		"Uint8ClampedArray",
		"Int16Array",
		"Uint16Array",
		"Int32Array",
		"Uint32Array",
		"Float32Array",
		"Float64Array"
	], t = new TextDecoder();
	function s(o, l, c) {
		let h = null, d = null;
		const u = t.decode(new Uint8Array(c.slice(0, 5))) === "DRACO";
		if (u) h = new Int8Array(c);
		else {
			const v = new Uint32Array(c.slice(0, 4))[0];
			d = JSON.parse(t.decode(c.slice(4, 4 + v)));
			h = new Int8Array(c.slice(4 + v));
		}
		let f = null, p = null;
		const A = l.GetEncodedGeometryType(h);
		if (A === o.TRIANGULAR_MESH) f = new o.Mesh(), p = l.DecodeArrayToMesh(h, h.byteLength, f);
		else if (A === o.POINT_CLOUD) f = new o.PointCloud(), p = l.DecodeArrayToPointCloud(h, h.byteLength, f);
		else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");
		if (!p.ok() || f.ptr === 0) throw new Error(`THREE.DRACOLoader: Decoding failed: ${p.error_msg()}`);
		if (u) {
			const v = new o.MetadataQuerier(), y = l.GetMetadata(f);
			v.HasEntry(y, "info") && (d = JSON.parse(v.GetStringEntry(y, "info")));
			o.destroy(v);
		}
		const m = {}, g = {};
		d.attributes.forEach((v, y) => {
			const S = v[0];
			m[S] = y;
			g[S] = e[v[1]];
		});
		const x = {
			index: null,
			attributes: [],
			userData: {}
		};
		d.userData && (x.userData = d.userData);
		for (const v in m) {
			const y = self[g[v]];
			let S = null, w = null;
			w = m[v];
			S = l.GetAttributeByUniqueId(f, w);
			const C = r(o, l, f, v, y, S);
			x.attributes.push(C);
		}
		return A === o.TRIANGULAR_MESH && (x.index = n(o, l, f)), o.destroy(f), x;
	}
	function n(o, l, c) {
		const h = c.num_faces() * 3, d = h * 4, u = o._malloc(d);
		l.GetTrianglesUInt32Array(c, d, u);
		const f = new Uint32Array(o.HEAPF32.buffer, u, h).slice();
		return o._free(u), {
			array: f,
			itemSize: 1
		};
	}
	function r(o, l, c, h, d, u) {
		const f = u.num_components(), p = c.num_points() * f, A = p * d.BYTES_PER_ELEMENT, m = a(o, d), g = o._malloc(A);
		l.GetAttributeDataArrayForAllPoints(c, u, m, A, g);
		const x = new d(o.HEAPF32.buffer, g, p).slice();
		return o._free(g), {
			name: h,
			array: x,
			itemSize: f
		};
	}
	function a(o, l) {
		switch (l) {
			case Float32Array: return o.DT_FLOAT32;
			case Int8Array: return o.DT_INT8;
			case Int16Array: return o.DT_INT16;
			case Int32Array: return o.DT_INT32;
			case Uint8Array: return o.DT_UINT8;
			case Uint16Array: return o.DT_UINT16;
			case Uint32Array: return o.DT_UINT32;
		}
	}
}
var Yr, yu, Ao, no, go, Ll, Sh, Um, kw, Lm, zw;
class aR {
	constructor() {
		te(this, Ll);
		te(this, Um);
		te(this, Lm);
		te(this, Yr, new Map());
		te(this, yu, new Ts().setResponseType("arraybuffer"));
		te(this, Ao, "");
		te(this, no, null);
		te(this, go, new jo());
	}
	setDecoderPath(e) {
		et(this, Ao, e);
	}
	setPath(e) {
		U(this, yu).setPath(e);
	}
	setWorkerLimit(e) {
		return U(this, go).setWorkerLimit(e), this;
	}
	loadAsync(e) {
		if (U(this, Yr).has(e)) return U(this, Yr).get(e);
		const t = new Promise((s, n) => {
			Promise.all([ve(this, Um, kw).call(this), U(this, yu).loadAsync(e)]).then(([r, a]) => U(this, go).postMessage({ buffer: a }, [a])).then((r) => {
				r.data.error ? n(new Error(`buffer "${e}" could not be decoded.`)) : s(ve(this, Lm, zw).call(this, r.data.geometry));
			}).catch((r) => {
				n(new Error(r));
			});
		});
		return U(this, Yr).set(e, t), t;
	}
	dispose() {
		U(this, go).dispose();
		U(this, Yr).forEach((e) => e.then((t) => t.dispose()));
		U(this, Yr).clear();
	}
}
Yr = new WeakMap();
yu = new WeakMap();
Ao = new WeakMap();
no = new WeakMap();
go = new WeakMap();
Ll = new WeakSet();
Sh = function(i, e) {
	const t = new Ts();
	return t.setResponseType(e), t.loadAsync(i);
};
Um = new WeakSet();
kw = function() {
	if (U(this, no)) return U(this, no);
	const i = [], e = typeof WebAssembly != "object";
	return e ? i.push(ve(this, Ll, Sh).call(this, `${U(this, Ao)}draco_decoder.js`, "text")) : (i.push(ve(this, Ll, Sh).call(this, `${U(this, Ao)}draco_wasm_wrapper.js`, "text")), i.push(ve(this, Ll, Sh).call(this, `${U(this, Ao)}draco_decoder.wasm`, "arraybuffer"))), et(this, no, Promise.all(i).then((t) => {
		const s = rR.toString(), n = [
			"/* draco decoder */",
			t[0],
			"",
			"/* worker */",
			s.substring(s.indexOf("{") + 1, s.lastIndexOf("}"))
		].join(`
`), r = URL.createObjectURL(new Blob([n])), a = e ? {} : { wasmBinary: t[1] };
		U(this, go).setWorkerCreator(() => {
			const o = new Worker(r);
			return o.postMessage({ init: a }), o;
		});
	})), U(this, no);
};
Lm = new WeakSet();
zw = function(i) {
	const e = new ot();
	i.index && e.setIndex(new We(i.index.array, 1));
	for (let t = 0; t < i.attributes.length; t++) {
		const s = i.attributes[t], n = s.name, r = s.array, a = s.itemSize;
		e.setAttribute(n, new We(r, a));
	}
	return i.userData && (e.userData = i.userData), e;
};
const yn = new It(), gx = [
	"scale",
	"quaternion",
	"position"
], vx = new b(), xx = new b();
function Qw(i, e) {
	const t = i.clone(), s = e.clone(), n = new Td();
	n.instanceCount = Object.values(s.attributes)[0].count;
	t.index && n.setIndex(t.index);
	for (const a in t.attributes) n.setAttribute(a, t.attributes[a]);
	for (const a in s.attributes) {
		if (gx.includes(a)) continue;
		const o = s.attributes[a], l = new gr(o.array, o.itemSize, o.normalized, 1);
		a === "color" ? n._colors = l : n.setAttribute(a, l);
	}
	const r = [];
	for (let a = 0; a < n.instanceCount; a++) yn.scale.setScalar(1), yn.quaternion.identity(), yn.position.setScalar(0), gx.forEach((o) => {
		const l = s.attributes[o];
		if (!(!l || o === "color")) switch (o) {
			case "scale":
				l.itemSize === 1 ? yn.scale.setScalar(l.array[a]) : yn.scale.fromArray(l.array, a * 3);
				break;
			case "quaternion":
				yn.quaternion.fromArray(l.array, a * 4).normalize();
				break;
			case "position":
				yn.position.fromArray(l.array, a * 3);
				break;
		}
	}), yn.updateMatrix(), r.push(...yn.matrix.toArray());
	return n._matrixArray = new Float32Array(r), i.__vertexAnimationUniforms && (n.__vertexAnimationUniforms = i.__vertexAnimationUniforms), n;
}
function oR(i, e, t) {
	const s = Object.keys(e.attributes), n = e.attributes.position, r = n.count, a = Array.from(Array(r).keys()), o = [], l = [];
	let c = 0;
	const h = [];
	for (; a.length > 0;) {
		o.push(c);
		h.push(c);
		a.splice(a.indexOf(c), 1);
		vx.fromBufferAttribute(n, c);
		let d = null, u = 1 / 0, f = false;
		if (a.forEach((p) => {
			xx.fromBufferAttribute(n, p);
			const A = xx.distanceToSquared(vx);
			A < u && (d = p, u = A);
		}), d && (c = d, Math.sqrt(u) < t.maxDistance && (f = true)), h.length > 0 && (h.length === t.maxPerPatch || !f || o.length === r)) {
			const p = new ot();
			s.forEach((A) => {
				const m = e.attributes[A], g = new Float32Array(m.itemSize * h.length);
				for (let x = 0; x < h.length; x++) {
					const v = h[x] * m.itemSize, y = [];
					for (let S = 0; S < m.itemSize; S++) y.push(m.array[v + S]);
					g.set(y, x * m.itemSize);
				}
				p.setAttribute(A, new We(g, m.itemSize));
			});
			l.push(Qw(i, p));
			h.length = 0;
		}
	}
	return l;
}
const Yf = "batchId";
function lR(i) {
	if (!i.attributes[Yf] || !i.getIndex()) return console.warn("Geometry does not have a batchId or an index attribute"), [i];
	const e = i.getIndex(), t = new Set(), s = new Map(), n = new Map();
	for (let a = 0; a < e.count; a++) {
		const o = e.array[a], l = i.attributes[Yf].array[o];
		t.add(l);
		n.has(l) || n.set(l, new Map());
		s.has(l) || s.set(l, []);
		const c = n.get(l), h = s.get(l);
		if (c.has(o)) h.push(c.get(o));
		else {
			const d = c.size;
			c.set(o, d);
			h.push(d);
		}
	}
	const r = [];
	for (const a of t) {
		const o = new ot(), l = n.get(a), c = s.get(a);
		for (const d in i.attributes) {
			if (d === Yf) continue;
			const u = i.getAttribute(d), { array: f, itemSize: p, normalized: A } = u, m = new u.constructor(new f.constructor(l.size * p), p, A);
			o.setAttribute(d, m);
			l.forEach((g, x) => {
				const v = g * p, y = x * p;
				for (let S = 0; S < p; S++) m.array[v + S] = u.array[y + S];
			});
		}
		const h = c.length > 65535 ? Uint32Array : Uint16Array;
		o.setIndex(new We(new h(c), 1));
		r.push(o);
	}
	return r;
}
function cR(i) {
	return i.charAt(0).toUpperCase() + i.slice(1);
}
function hR(i) {
	const e = i.userData, t = Object.keys(i.attributes), s = t.filter((o) => o.slice(-2) === "_1").map((o) => o.substring(0, o.length - 2)), n = t.filter((o) => o.slice(-2) === "_2").map((o) => o.substring(0, o.length - 2)), r = new ot();
	i.index && r.setIndex(i.index.clone());
	s.forEach((o) => {
		r.setAttribute(o, i.attributes[`${o}_1`].clone());
	});
	const a = {};
	if (n.length > 0) {
		const o = i.attributes[`${n[0]}_1`].count, l = o * e.frames, c = ie.getTextureSizeParticles(l), h = c * c;
		a.uAnimInfo = {
			value: new yt(e.fps, e.frames, o, c),
			ignore: true
		};
		const d = new Float32Array(o);
		for (let u = 0; u < d.length; u++) d[u] = u;
		r.setAttribute("vposition", new We(d, 1));
		n.forEach((u) => {
			const f = new Float32Array(h * 4);
			for (let A = 0; A < e.frames; A++) {
				const m = i.attributes[`${u}_${A + 1}`].array;
				for (let g = 0; g < o; g++) {
					const x = A * o * 4 + g * 4, v = g * 3;
					f[x + 0] = m[v + 0];
					f[x + 1] = m[v + 1];
					f[x + 2] = m[v + 2];
					f[x + 3] = 1;
				}
			}
			const p = new Hi(f, c, c, wt, Lt);
			p.needsUpdate = true;
			a[`t${cR(u)}`] = { value: p };
		});
	}
	return r.__vertexAnimationUniforms = a, r;
}
function uR(i, e, t) {
	const s = [];
	return Object.values(i.attributes).forEach((n) => {
		const r = n.count, a = n.array, o = [];
		for (let h = 0; h < r; h++) o.push(new b(a[h * 3 + 0], a[h * 3 + 1], a[h * 3 + 2]));
		const l = new TI();
		for (let h = 0; h < o.length - 1; h++) l.add(new Yy(o[h], o[h + 1]));
		t && (l.autoClose = true);
		const c = l.getPoints(Math.round(l.getLength() * 10 * e));
		s.push({
			curve: l,
			geometry: new ot().setFromPoints(c)
		});
	}), s;
}
const dR = new qy();
function fR(i, e) {
	const t = [];
	for (let a = 0; a < e.attributes.position.count; a++) {
		const o = new NA();
		o.name = `bone_${a}`;
		o.position.fromArray(e.attributes.position.array, a * 3);
		o.quaternion.fromArray(e.attributes.quaternion.array, a * 4).normalize();
		o.scale.fromArray(e.attributes.scale.array, a * 3);
		t.push(o);
	}
	const s = [];
	for (let a = 0; a < e.attributes.hierarchy.count; a++) {
		const o = e.attributes.hierarchy.array[a] - 1;
		o === -1 ? s.push(a) : t[o].add(t[a]);
	}
	const n = new Sd(t), r = new Gy(i, dR);
	return s.forEach((a) => r.add(n.bones[a])), r.bind(n), r.normalizeSkinWeights(), r;
}
function pR() {
	return new Worker("/assets/msdfworker-ac346fa7.js");
}
const mR = /\s/;
class AR {
	constructor() {
		this.jsonLoader = new Ts();
		this.jsonCache = new Map();
		this.workerPool = new jo();
		this.workerPool.setWorkerCreator(() => new pR());
	}
	loadAsync(e) {
		return new Promise(async (t) => {
			if (!e.font) throw new Error("You must specify a MSDF font.");
			const s = e.font;
			this.jsonCache.has(s) || this.jsonCache.set(s, new Promise(async (a) => {
				try {
					const o = JSON.parse(await this.jsonLoader.loadAsync(`${e.font}.json`)), l = o.glyphs;
					o.glyphs = {};
					l.forEach((c) => {
						const h = String.fromCharCode(c.unicode);
						c.isWhitespace = mR.test(h);
						o.glyphs[h] = c;
					});
					o.placeholderChar = Object.keys(o.glyphs).sort()[0];
					a(o);
				} catch (o) {
					console.log("Error loading msdf json:", o);
					a(false);
				}
			}));
			const n = new ot(), r = await this.jsonCache.get(s);
			if (r) {
				const a = (await this.workerPool.postMessage({
					font: r,
					options: e
				})).data.buffers;
				n.setIndex(new We(a.index, 1));
				n.setAttribute("position", new We(a.position, 3));
				n.setAttribute("uv", new We(a.uv, 2));
				n.setAttribute("uvMask", new We(a.uvMask, 4));
				n.setAttribute("textWeights", new We(a.textWeights, 2));
				n.setAttribute("lineWeights", new We(a.lineWeights, 3));
				n.setAttribute("centr", new We(a.centr, 3));
				n._maxLineHeight = a.maxLineHeight;
				n._maxUVDisp = a.maxUVDisp;
			} else n._maxLineHeight = 0, n._maxUVDisp = 0;
			n.computeBoundingBox();
			t(n);
		});
	}
	setPath(e) {
		this.jsonLoader.setPath(e);
	}
	setWorkerLimit(e) {
		return this.workerPool.setWorkerLimit(e), this;
	}
	dispose() {
		this.workerPool.dispose();
		this.jsonCache.clear();
	}
}
const gR = [
	"scale",
	"quaternion",
	"position"
], qf = new b(), Mh = new Vi(), yx = new Vi(), dl = new Vi(), vR = new Vi();
class xR {
	constructor(e) {
		const t = e.userData;
		this._frames = t.frames;
		this._fps = t.fps;
		this._duration = this._frames / this._fps;
		this._attribs = e.attributes;
		this._camTargetDistance = 1;
		this._object = null;
		this._animationVar = 0;
		this._animation = re.to(this, {
			_animationVar: 1,
			duration: this._duration,
			ease: "none",
			paused: true,
			callbackScope: this,
			onUpdate: this._onUpdate
		});
	}
	_onUpdate() {
		if (!this._object) return;
		const e = this._frames - 1, t = ie.clamp(e * this._animationVar, 0, e), s = Math.floor(t), n = Math.ceil(t), r = Math.abs(t - s);
		this._object.isCamera && dl.identity();
		gR.forEach((a) => {
			const o = this._attribs[a];
			if (!(!o || !this._object[a]) && !(this._object.isCamera && a === "scale")) switch (a) {
				case "scale":
					o.itemSize === 1 ? this._object.scale.setScalar(ie.lerp(o.array[s], o.array[n], r)) : this._object.scale.fromArray(o.array, s * 3).lerp(qf.fromArray(o.array, n * 3), r);
					break;
				case "quaternion":
					Mh.fromArray(o.array, s * 4).normalize();
					yx.fromArray(o.array, n * 4).normalize();
					Mh.slerp(yx, r);
					this._object.isCamera ? dl.copy(Mh) : this._object.quaternion.copy(Mh);
					break;
				case "position":
					this._object[this._object.isCamera ? "basePosition" : "position"].fromArray(o.array, s * 3).lerp(qf.fromArray(o.array, n * 3), r);
					break;
			}
		});
		this._object.isCamera && !dl.equals(vR) && (this._object.baseTarget.set(0, 0, -this._camTargetDistance).applyQuaternion(dl).add(this._object.basePosition), this._object.baseUp.set(0, 1, 0).applyQuaternion(dl));
	}
	use(e, t = true) {
		return this._object = e, this._object.isCamera && t && (this._camTargetDistance = qf.copy(this._object.baseTarget).sub(this._object.basePosition).length()), this.progress(0);
	}
	play() {
		return this._animation.play();
	}
	pause() {
		return this._animation.pause();
	}
	progress(e = 0) {
		return this._animation.progress(e);
	}
	restart() {
		return this._animation.restart();
	}
	dispose() {
		this._animation.kill();
		this._object = null;
	}
}
function yR(i, e) {
	if (!Object.hasOwn(e.userData, "frames") || !Object.hasOwn(e.userData, "fps")) return new Gp(i, 0, []);
	const t = e.userData, s = t.frames, n = e.attributes.position.count / s, r = s / t.fps, a = r / (s - 1), o = new Array(s).fill(0).map((h, d) => d * a), l = {};
	[
		"position",
		"quaternion",
		"scale"
	].forEach((h) => {
		const d = e.attributes[h].array, u = e.attributes[h].itemSize;
		for (let f = 0; f < n; f++) {
			const p = `bone_${f}.${h}`;
			l[p] = {
				size: u,
				arr: []
			};
			for (let A = 0; A < s; A++) {
				const m = A * n * u;
				for (let g = 0; g < u; g++) l[p].arr.push(d[m + f * u + g]);
			}
		}
	});
	const c = [];
	return Object.keys(l).forEach((h) => {
		const d = l[h].size === 4 ? da : fa;
		c.push(new d(h, o, l[h].arr, Ro));
	}), new Gp(i, r, c);
}
const Gw = new YI(), hd = new aR().setWorkerLimit(1), Ag = new AR().setWorkerLimit(1), _R = new Wo(.5, .5, .5), zt = {
	_geometryCache: new Map(),
	_initLoad(i, e) {
		return this._geometryCache.has(i) || this._geometryCache.set(i, new Promise(e)), this._geometryCache.get(i);
	},
	load(i, e = "default") {
		return this._initLoad(`${i}_<>_${e}`, async (t) => {
			const s = i.split(".").pop();
			let n = null;
			try {
				s.startsWith("drc") || s.startsWith("bin") ? n = await hd.loadAsync(i) : n = await Gw.loadAsync(i);
				n._loadMode = e;
				t(n);
			} catch (r) {
				console.log("Geometry loader", r);
				t(_R);
			}
		});
	},
	instanced(i, e, t = "load") {
		return this._initLoad(`instanced_<>_${i}-${e}`, async (s) => {
			const [n, r] = await Promise.all([this[t](i), this.load(e)]);
			s(Qw(n, r));
		});
	},
	instancedPatches(i, e, { maxPerPatch: t = 25, maxDistance: s = 50 } = {}, n = "load") {
		return this._initLoad(`instancedPatches_<>_${i}-${e}-${t}-${s}`, async (r) => {
			const [a, o] = await Promise.all([this[n](i), this.load(e)]);
			r(oR(a, o, {
				maxPerPatch: t,
				maxDistance: s,
				name: e
			}));
		});
	},
	batched(i) {
		return this._initLoad(`batched_<>_${i}`, async (e) => {
			const t = await this.load(i);
			e(lR(t));
		});
	},
	vertexAnimation(i) {
		return this._initLoad(`vertexanimation_<>_${i}`, async (e) => {
			const t = await this.load(i);
			e(hR(t));
		});
	},
	curves(i, e = false, t = 1) {
		return this._initLoad(`curves_<>_${i}_${e}_${t}`, async (s) => {
			const n = await this.load(i);
			s(uR(n, t, e));
		});
	},
	pointAnimation(i) {
		return this._initLoad(`pointAnimation_<>_${i}}`, async (e) => {
			const t = await this.load(i);
			e(new xR(t));
		});
	},
	skin(i, e) {
		return this._initLoad(`skin_<>_${i}-${e}`, async (t) => {
			const [s, n] = await Promise.all([this.load(i), this.load(e)]);
			t(fR(s, n));
		});
	},
	skinAnimation(i) {
		return this._initLoad(`skinanimation_<>_${i}`, async (e) => {
			const t = await this.load(i);
			e(yR(i, t));
		});
	},
	msdf(i) {
		return Ag.loadAsync(i);
	}
};
function wR() {
	Gw.setPath(`${q.absolutePath}/assets/geometries/`);
	hd.setDecoderPath(`${q.absolutePath}/assets/libs/draco/`);
	hd.setPath(`${q.absolutePath}/assets/geometries/`);
	Ag.setPath(`${q.absolutePath}/assets/fonts/`);
}
function ER() {
	hd.dispose();
	Ag.dispose();
	zt._geometryCache.forEach((i) => {
		i.then((e) => {
			var t, s, n, r, a;
			Array.isArray(e) ? e.forEach((o) => {
				var l, c, h;
				o.curve ? (c = (l = o.geometry).dispose) == null || c.call(l) : (h = o.dispose) == null || h.call(o);
			}) : e.isSkinnedMesh ? ((s = (t = e.geometry).dispose) == null || s.call(t), (r = (n = e.skeleton) == null ? undefined : n.dispose) == null || r.call(n)) : (a = e.dispose) == null || a.call(e);
		});
	});
	zt._geometryCache.clear();
}
const CR = 0, _x = 2, SR = 1, wx = 2, MR = 0, bR = 1, TR = 10, IR = 0, Hw = 9, Vw = 15, Ww = 16, Yw = 22, qw = 37, Xw = 43, Kw = 76, Jw = 83, jw = 97, Zw = 100, $w = 103, eE = 109, tE = 165, iE = 166;
class BR {
	constructor() {
		this.vkFormat = 0;
		this.typeSize = 1;
		this.pixelWidth = 0;
		this.pixelHeight = 0;
		this.pixelDepth = 0;
		this.layerCount = 0;
		this.faceCount = 1;
		this.supercompressionScheme = 0;
		this.levels = [];
		this.dataFormatDescriptor = [{
			vendorId: 0,
			descriptorType: 0,
			descriptorBlockSize: 0,
			versionNumber: 2,
			colorModel: 0,
			colorPrimaries: 1,
			transferFunction: 2,
			flags: 0,
			texelBlockDimension: [
				0,
				0,
				0,
				0
			],
			bytesPlane: [
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0
			],
			samples: []
		}];
		this.keyValue = {};
		this.globalData = null;
	}
}
class fl {
	constructor(e, t, s, n) {
		this._dataView = new DataView(e.buffer, e.byteOffset + t, s);
		this._littleEndian = n;
		this._offset = 0;
	}
	_nextUint8() {
		const e = this._dataView.getUint8(this._offset);
		return this._offset += 1, e;
	}
	_nextUint16() {
		const e = this._dataView.getUint16(this._offset, this._littleEndian);
		return this._offset += 2, e;
	}
	_nextUint32() {
		const e = this._dataView.getUint32(this._offset, this._littleEndian);
		return this._offset += 4, e;
	}
	_nextUint64() {
		const e = this._dataView.getUint32(this._offset, this._littleEndian) + 4294967296 * this._dataView.getUint32(this._offset + 4, this._littleEndian);
		return this._offset += 8, e;
	}
	_nextInt32() {
		const e = this._dataView.getInt32(this._offset, this._littleEndian);
		return this._offset += 4, e;
	}
	_skip(e) {
		return this._offset += e, this;
	}
	_scan(e, t = 0) {
		const s = this._offset;
		let n = 0;
		for (; this._dataView.getUint8(this._offset) !== t && n < e;) n++, this._offset++;
		return n < e && this._offset++, new Uint8Array(this._dataView.buffer, this._dataView.byteOffset + s, n);
	}
}
const ki = [
	171,
	75,
	84,
	88,
	32,
	50,
	48,
	187,
	13,
	10,
	26,
	10
];
function Ex(i) {
	return typeof TextDecoder < "u" ? new TextDecoder().decode(i) : Buffer.from(i).toString("utf8");
}
function PR(i) {
	const e = new Uint8Array(i.buffer, i.byteOffset, ki.length);
	if (e[0] !== ki[0] || e[1] !== ki[1] || e[2] !== ki[2] || e[3] !== ki[3] || e[4] !== ki[4] || e[5] !== ki[5] || e[6] !== ki[6] || e[7] !== ki[7] || e[8] !== ki[8] || e[9] !== ki[9] || e[10] !== ki[10] || e[11] !== ki[11]) throw new Error("Missing KTX 2.0 identifier.");
	const t = new BR(), s = 17 * Uint32Array.BYTES_PER_ELEMENT, n = new fl(i, ki.length, s, true);
	t.vkFormat = n._nextUint32();
	t.typeSize = n._nextUint32();
	t.pixelWidth = n._nextUint32();
	t.pixelHeight = n._nextUint32();
	t.pixelDepth = n._nextUint32();
	t.layerCount = n._nextUint32();
	t.faceCount = n._nextUint32();
	const r = n._nextUint32();
	t.supercompressionScheme = n._nextUint32();
	const a = n._nextUint32(), o = n._nextUint32(), l = n._nextUint32(), c = n._nextUint32(), h = n._nextUint64(), d = n._nextUint64(), u = new fl(i, ki.length + s, 3 * r * 8, true);
	for (let K = 0; K < r; K++) t.levels.push({
		levelData: new Uint8Array(i.buffer, i.byteOffset + u._nextUint64(), u._nextUint64()),
		uncompressedByteLength: u._nextUint64()
	});
	const f = new fl(i, a, o, true), p = {
		vendorId: f._skip(4)._nextUint16(),
		descriptorType: f._nextUint16(),
		versionNumber: f._nextUint16(),
		descriptorBlockSize: f._nextUint16(),
		colorModel: f._nextUint8(),
		colorPrimaries: f._nextUint8(),
		transferFunction: f._nextUint8(),
		flags: f._nextUint8(),
		texelBlockDimension: [
			f._nextUint8(),
			f._nextUint8(),
			f._nextUint8(),
			f._nextUint8()
		],
		bytesPlane: [
			f._nextUint8(),
			f._nextUint8(),
			f._nextUint8(),
			f._nextUint8(),
			f._nextUint8(),
			f._nextUint8(),
			f._nextUint8(),
			f._nextUint8()
		],
		samples: []
	}, A = (p.descriptorBlockSize / 4 - 6) / 4;
	for (let K = 0; K < A; K++) {
		const V = {
			bitOffset: f._nextUint16(),
			bitLength: f._nextUint8(),
			channelType: f._nextUint8(),
			samplePosition: [
				f._nextUint8(),
				f._nextUint8(),
				f._nextUint8(),
				f._nextUint8()
			],
			sampleLower: -1 / 0,
			sampleUpper: 1 / 0
		};
		64 & V.channelType ? (V.sampleLower = f._nextInt32(), V.sampleUpper = f._nextInt32()) : (V.sampleLower = f._nextUint32(), V.sampleUpper = f._nextUint32());
		p.samples[K] = V;
	}
	t.dataFormatDescriptor.length = 0;
	t.dataFormatDescriptor.push(p);
	const m = new fl(i, l, c, true);
	for (; m._offset < c;) {
		const K = m._nextUint32(), V = m._scan(K), pe = Ex(V), xe = m._scan(K - V.byteLength);
		t.keyValue[pe] = pe.match(/^ktx/i) ? Ex(xe) : xe;
		m._offset % 4 && m._skip(4 - m._offset % 4);
	}
	if (d <= 0) return t;
	const g = new fl(i, h, d, true), x = g._nextUint16(), v = g._nextUint16(), y = g._nextUint32(), S = g._nextUint32(), w = g._nextUint32(), C = g._nextUint32(), M = [];
	for (let K = 0; K < r; K++) M.push({
		imageFlags: g._nextUint32(),
		rgbSliceByteOffset: g._nextUint32(),
		rgbSliceByteLength: g._nextUint32(),
		alphaSliceByteOffset: g._nextUint32(),
		alphaSliceByteLength: g._nextUint32()
	});
	const E = h + g._offset, _ = E + y, I = _ + S, P = I + w, D = new Uint8Array(i.buffer, i.byteOffset + E, y), L = new Uint8Array(i.buffer, i.byteOffset + _, S), z = new Uint8Array(i.buffer, i.byteOffset + I, w), O = new Uint8Array(i.buffer, i.byteOffset + P, C);
	return t.globalData = {
		endpointCount: x,
		selectorCount: v,
		imageDescs: M,
		endpointsData: D,
		selectorsData: L,
		tablesData: z,
		extendedData: O
	}, t;
}
let Xf, wn, Fm;
const Kf = { env: { emscripten_notify_memory_growth: function(i) {
	Fm = new Uint8Array(wn.exports.memory.buffer);
} } };
class DR {
	init() {
		return Xf || (Xf = typeof fetch < "u" ? fetch("data:application/wasm;base64," + Cx).then((e) => e.arrayBuffer()).then((e) => WebAssembly.instantiate(e, Kf)).then(this._init) : WebAssembly.instantiate(Buffer.from(Cx, "base64"), Kf).then(this._init), Xf);
	}
	_init(e) {
		wn = e.instance;
		Kf.env.emscripten_notify_memory_growth(0);
	}
	decode(e, t = 0) {
		if (!wn) throw new Error("ZSTDDecoder: Await .init() before decoding.");
		const s = e.byteLength, n = wn.exports.malloc(s);
		Fm.set(e, n);
		t = t || Number(wn.exports.ZSTD_findDecompressedSize(n, s));
		const r = wn.exports.malloc(t), a = wn.exports.ZSTD_decompress(r, t, n, s), o = Fm.slice(r, r + a);
		return wn.exports.free(n), wn.exports.free(r), o;
	}
}
const Cx = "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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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", Jf = new WeakMap();
let jf = 0, Zf;
class Gs extends Nn {
	constructor(e) {
		super(e);
		this.transcoderPath = "";
		this.transcoderBinary = null;
		this.transcoderPending = null;
		this.workerPool = new jo();
		this.workerSourceURL = "";
		this.workerConfig = null;
		typeof MSC_TRANSCODER < "u" && console.warn("THREE.KTX2Loader: Please update to latest \"basis_transcoder\". \"msc_basis_transcoder\" is no longer supported in three.js r125+.");
	}
	setTranscoderPath(e) {
		return this.transcoderPath = e, this;
	}
	setWorkerLimit(e) {
		return this.workerPool.setWorkerLimit(e), this;
	}
	async detectSupportAsync(e) {
		return this.workerConfig = {
			astcSupported: await e.hasFeatureAsync("texture-compression-astc"),
			etc1Supported: await e.hasFeatureAsync("texture-compression-etc1"),
			etc2Supported: await e.hasFeatureAsync("texture-compression-etc2"),
			dxtSupported: await e.hasFeatureAsync("texture-compression-bc"),
			bptcSupported: await e.hasFeatureAsync("texture-compression-bptc"),
			pvrtcSupported: await e.hasFeatureAsync("texture-compression-pvrtc")
		}, this;
	}
	detectSupport(e) {
		return e.isWebGPURenderer === true ? this.workerConfig = {
			astcSupported: e.hasFeature("texture-compression-astc"),
			etc1Supported: e.hasFeature("texture-compression-etc1"),
			etc2Supported: e.hasFeature("texture-compression-etc2"),
			dxtSupported: e.hasFeature("texture-compression-bc"),
			bptcSupported: e.hasFeature("texture-compression-bptc"),
			pvrtcSupported: e.hasFeature("texture-compression-pvrtc")
		} : this.workerConfig = {
			astcSupported: e.extensions.has("WEBGL_compressed_texture_astc"),
			etc1Supported: e.extensions.has("WEBGL_compressed_texture_etc1"),
			etc2Supported: e.extensions.has("WEBGL_compressed_texture_etc"),
			dxtSupported: e.extensions.has("WEBGL_compressed_texture_s3tc"),
			bptcSupported: e.extensions.has("EXT_texture_compression_bptc"),
			pvrtcSupported: e.extensions.has("WEBGL_compressed_texture_pvrtc") || e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")
		}, this;
	}
	init() {
		if (!this.transcoderPending) {
			const e = new Ts(this.manager);
			e.setPath(this.transcoderPath);
			e.setWithCredentials(this.withCredentials);
			const t = e.loadAsync("basis_transcoder.js"), s = new Ts(this.manager);
			s.setPath(this.transcoderPath);
			s.setResponseType("arraybuffer");
			s.setWithCredentials(this.withCredentials);
			const n = s.loadAsync("basis_transcoder.wasm");
			this.transcoderPending = Promise.all([t, n]).then(([r, a]) => {
				const o = Gs.BasisWorker.toString(), l = [
					"/* constants */",
					"let _EngineFormat = " + JSON.stringify(Gs.EngineFormat),
					"let _TranscoderFormat = " + JSON.stringify(Gs.TranscoderFormat),
					"let _BasisFormat = " + JSON.stringify(Gs.BasisFormat),
					"/* basis_transcoder.js */",
					r,
					"/* worker */",
					o.substring(o.indexOf("{") + 1, o.lastIndexOf("}"))
				].join(`
`);
				this.workerSourceURL = URL.createObjectURL(new Blob([l]));
				this.transcoderBinary = a;
				this.workerPool.setWorkerCreator(() => {
					const c = new Worker(this.workerSourceURL), h = this.transcoderBinary.slice(0);
					return c.postMessage({
						type: "init",
						config: this.workerConfig,
						transcoderBinary: h
					}, [h]), c;
				});
			});
			jf > 0 && console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances.");
			jf++;
		}
		return this.transcoderPending;
	}
	load(e, t, s, n) {
		if (this.workerConfig === null) throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");
		const r = new Ts(this.manager);
		r.setResponseType("arraybuffer");
		r.setWithCredentials(this.withCredentials);
		r.load(e, (a) => {
			if (Jf.has(a)) return Jf.get(a).promise.then(t).catch(n);
			this._createTexture(a).then((o) => t ? t(o) : null).catch(n);
		}, s, n);
	}
	_createTextureFrom(e, t) {
		const { faces: s, width: n, height: r, format: a, type: o, error: l, dfdFlags: c } = e;
		if (o === "error") return Promise.reject(l);
		let h;
		if (t.faceCount === 6) h = new Vy(s, a, Ct);
		else {
			const d = s[0].mipmaps;
			h = t.layerCount > 1 ? new dI(d, n, r, t.layerCount, a, Ct) : new bc(d, n, r, a, Ct);
		}
		return h.minFilter = s[0].mipmaps.length === 1 ? _t : Qs, h.magFilter = _t, h.generateMipmaps = false, h.needsUpdate = true, h.colorSpace = sE(t), h.premultiplyAlpha = !!(c & SR), h;
	}
	async _createTexture(e, t = {}) {
		const s = PR(new Uint8Array(e));
		if (s.vkFormat !== IR) return UR(s);
		const n = t, r = this.init().then(() => this.workerPool.postMessage({
			type: "transcode",
			buffer: e,
			taskConfig: n
		}, [e])).then((a) => this._createTextureFrom(a.data, s));
		return Jf.set(e, { promise: r }), r;
	}
	dispose() {
		return this.workerPool.dispose(), this.workerSourceURL && URL.revokeObjectURL(this.workerSourceURL), jf--, this;
	}
}
Gs.BasisFormat = {
	ETC1S: 0,
	UASTC_4x4: 1
};
Gs.TranscoderFormat = {
	ETC1: 0,
	ETC2: 1,
	BC1: 2,
	BC3: 3,
	BC4: 4,
	BC5: 5,
	BC7_M6_OPAQUE_ONLY: 6,
	BC7_M5: 7,
	PVRTC1_4_RGB: 8,
	PVRTC1_4_RGBA: 9,
	ASTC_4x4: 10,
	ATC_RGB: 11,
	ATC_RGBA_INTERPOLATED_ALPHA: 12,
	RGBA32: 13,
	RGB565: 14,
	BGR565: 15,
	RGBA4444: 16
};
Gs.EngineFormat = {
	RGBAFormat: wt,
	RGBA_ASTC_4x4_Format: Np,
	RGBA_BPTC_Format: jh,
	RGBA_ETC2_EAC_Format: Fp,
	RGBA_PVRTC_4BPPV1_Format: Rp,
	RGBA_S3TC_DXT5_Format: Jh,
	RGB_ETC1_Format: Up,
	RGB_ETC2_Format: Lp,
	RGB_PVRTC_4BPPV1_Format: Dp,
	RGBA_S3TC_DXT1_Format: Kh
};
Gs.BasisWorker = function() {
	let i, e, t;
	const s = _EngineFormat, n = _TranscoderFormat, r = _BasisFormat;
	self.addEventListener("message", function(p) {
		const A = p.data;
		switch (A.type) {
			case "init":
				i = A.config;
				a(A.transcoderBinary);
				break;
			case "transcode":
				e.then(() => {
					try {
						const { faces: m, buffers: g, width: x, height: v, hasAlpha: y, format: S, dfdFlags: w } = o(A.buffer);
						self.postMessage({
							type: "transcode",
							id: A.id,
							faces: m,
							width: x,
							height: v,
							hasAlpha: y,
							format: S,
							dfdFlags: w
						}, g);
					} catch (m) {
						console.error(m);
						self.postMessage({
							type: "error",
							id: A.id,
							error: m.message
						});
					}
				});
				break;
		}
	});
	function a(p) {
		e = new Promise((A) => {
			t = {
				wasmBinary: p,
				onRuntimeInitialized: A
			};
			BASIS(t);
		}).then(() => {
			t.initializeBasis();
			t.KTX2File === undefined && console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.");
		});
	}
	function o(p) {
		const A = new t.KTX2File(new Uint8Array(p));
		function m() {
			A.close();
			A.delete();
		}
		if (!A.isValid()) throw m(), new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");
		const g = A.isUASTC() ? r.UASTC_4x4 : r.ETC1S, x = A.getWidth(), v = A.getHeight(), y = A.getLayers() || 1, S = A.getLevels(), w = A.getFaces(), C = A.getHasAlpha(), M = A.getDFDFlags(), { transcoderFormat: E, engineFormat: _ } = d(g, x, v, C);
		if (!x || !v || !S) throw m(), new Error("THREE.KTX2Loader:	Invalid texture");
		if (!A.startTranscoding()) throw m(), new Error("THREE.KTX2Loader: .startTranscoding failed");
		const I = [], P = [];
		for (let D = 0; D < w; D++) {
			const L = [];
			for (let z = 0; z < S; z++) {
				const O = [];
				let K, V;
				for (let xe = 0; xe < y; xe++) {
					const Ae = A.getImageLevelInfo(z, xe, D);
					D === 0 && z === 0 && xe === 0 && (Ae.origWidth % 4 !== 0 || Ae.origHeight % 4 !== 0) && console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions.");
					S > 1 ? (K = Ae.origWidth, V = Ae.origHeight) : (K = Ae.width, V = Ae.height);
					const Ye = new Uint8Array(A.getImageTranscodedSizeInBytes(z, xe, 0, E));
					if (!A.transcodeImage(Ye, z, xe, D, E, 0, -1, -1)) throw m(), new Error("THREE.KTX2Loader: .transcodeImage failed.");
					O.push(Ye);
				}
				const pe = f(O);
				L.push({
					data: pe,
					width: K,
					height: V
				});
				P.push(pe.buffer);
			}
			I.push({
				mipmaps: L,
				width: x,
				height: v,
				format: _
			});
		}
		return m(), {
			faces: I,
			buffers: P,
			width: x,
			height: v,
			hasAlpha: C,
			format: _,
			dfdFlags: M
		};
	}
	const l = [
		{
			if: "astcSupported",
			basisFormat: [r.UASTC_4x4],
			transcoderFormat: [n.ASTC_4x4, n.ASTC_4x4],
			engineFormat: [s.RGBA_ASTC_4x4_Format, s.RGBA_ASTC_4x4_Format],
			priorityETC1S: 1 / 0,
			priorityUASTC: 1,
			needsPowerOfTwo: false
		},
		{
			if: "bptcSupported",
			basisFormat: [r.ETC1S, r.UASTC_4x4],
			transcoderFormat: [n.BC7_M5, n.BC7_M5],
			engineFormat: [s.RGBA_BPTC_Format, s.RGBA_BPTC_Format],
			priorityETC1S: 3,
			priorityUASTC: 2,
			needsPowerOfTwo: false
		},
		{
			if: "dxtSupported",
			basisFormat: [r.ETC1S, r.UASTC_4x4],
			transcoderFormat: [n.BC1, n.BC3],
			engineFormat: [s.RGBA_S3TC_DXT1_Format, s.RGBA_S3TC_DXT5_Format],
			priorityETC1S: 4,
			priorityUASTC: 5,
			needsPowerOfTwo: false
		},
		{
			if: "etc2Supported",
			basisFormat: [r.ETC1S, r.UASTC_4x4],
			transcoderFormat: [n.ETC1, n.ETC2],
			engineFormat: [s.RGB_ETC2_Format, s.RGBA_ETC2_EAC_Format],
			priorityETC1S: 1,
			priorityUASTC: 3,
			needsPowerOfTwo: false
		},
		{
			if: "etc1Supported",
			basisFormat: [r.ETC1S, r.UASTC_4x4],
			transcoderFormat: [n.ETC1],
			engineFormat: [s.RGB_ETC1_Format],
			priorityETC1S: 2,
			priorityUASTC: 4,
			needsPowerOfTwo: false
		},
		{
			if: "pvrtcSupported",
			basisFormat: [r.ETC1S, r.UASTC_4x4],
			transcoderFormat: [n.PVRTC1_4_RGB, n.PVRTC1_4_RGBA],
			engineFormat: [s.RGB_PVRTC_4BPPV1_Format, s.RGBA_PVRTC_4BPPV1_Format],
			priorityETC1S: 5,
			priorityUASTC: 6,
			needsPowerOfTwo: true
		}
	], c = l.sort(function(p, A) {
		return p.priorityETC1S - A.priorityETC1S;
	}), h = l.sort(function(p, A) {
		return p.priorityUASTC - A.priorityUASTC;
	});
	function d(p, A, m, g) {
		let x, v;
		const y = p === r.ETC1S ? c : h;
		for (let S = 0; S < y.length; S++) {
			const w = y[S];
			if (i[w.if] && w.basisFormat.includes(p) && !(g && w.transcoderFormat.length < 2) && !(w.needsPowerOfTwo && !(u(A) && u(m)))) return x = w.transcoderFormat[g ? 1 : 0], v = w.engineFormat[g ? 1 : 0], {
				transcoderFormat: x,
				engineFormat: v
			};
		}
		return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."), x = n.RGBA32, v = s.RGBAFormat, {
			transcoderFormat: x,
			engineFormat: v
		};
	}
	function u(p) {
		return p <= 2 ? true : (p & p - 1) === 0 && p !== 0;
	}
	function f(p) {
		if (p.length === 1) return p[0];
		let A = 0;
		for (let x = 0; x < p.length; x++) {
			const v = p[x];
			A += v.byteLength;
		}
		const m = new Uint8Array(A);
		let g = 0;
		for (let x = 0; x < p.length; x++) {
			const v = p[x];
			m.set(v, g);
			g += v.byteLength;
		}
		return m;
	}
};
const RR = new Set([
	wt,
	uo,
	ta
]), $f = {
	[eE]: wt,
	[jw]: wt,
	[qw]: wt,
	[Xw]: wt,
	[$w]: uo,
	[Jw]: uo,
	[Ww]: uo,
	[Yw]: uo,
	[Zw]: ta,
	[Kw]: ta,
	[Vw]: ta,
	[Hw]: ta,
	[iE]: Hu,
	[tE]: Hu
}, ep = {
	[eE]: Lt,
	[jw]: Mi,
	[qw]: Ct,
	[Xw]: Ct,
	[$w]: Lt,
	[Jw]: Mi,
	[Ww]: Ct,
	[Yw]: Ct,
	[Zw]: Lt,
	[Kw]: Mi,
	[Vw]: Ct,
	[Hw]: Ct,
	[iE]: Ct,
	[tE]: Ct
};
async function UR(i) {
	const { vkFormat: e } = i;
	if ($f[e] === undefined) throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");
	let t;
	i.supercompressionScheme === _x && (Zf || (Zf = new Promise(async (r) => {
		const a = new DR();
		await a.init();
		r(a);
	})), t = await Zf);
	const s = [];
	for (let r = 0; r < i.levels.length; r++) {
		const a = Math.max(1, i.pixelWidth >> r), o = Math.max(1, i.pixelHeight >> r), l = i.pixelDepth ? Math.max(1, i.pixelDepth >> r) : 0, c = i.levels[r];
		let h;
		if (i.supercompressionScheme === CR) h = c.levelData;
		else if (i.supercompressionScheme === _x) h = t.decode(c.levelData, c.uncompressedByteLength);
		else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");
		let d;
		ep[e] === Lt ? d = new Float32Array(h.buffer, h.byteOffset, h.byteLength / Float32Array.BYTES_PER_ELEMENT) : ep[e] === Mi ? d = new Uint16Array(h.buffer, h.byteOffset, h.byteLength / Uint16Array.BYTES_PER_ELEMENT) : d = h;
		s.push({
			data: d,
			width: a,
			height: o,
			depth: l
		});
	}
	let n;
	if (RR.has($f[e])) n = i.pixelDepth === 0 ? new Hi(s[0].data, i.pixelWidth, i.pixelHeight) : new DA(s[0].data, i.pixelWidth, i.pixelHeight, i.pixelDepth);
	else {
		if (i.pixelDepth > 0) throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");
		n = new bc(s, i.pixelWidth, i.pixelHeight);
	}
	return n.mipmaps = s, n.type = ep[e], n.format = $f[e], n.colorSpace = sE(i), n.needsUpdate = true, Promise.resolve(n);
}
function sE(i) {
	const e = i.dataFormatDescriptor[0];
	return e.colorPrimaries === bR ? e.transferFunction === wx ? Ve : oi : e.colorPrimaries === TR ? e.transferFunction === wx ? wd : Mc : (e.colorPrimaries === MR || console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${e.colorPrimaries}"`), _s);
}
function LR() {
	return new Worker("/assets/bitmapworker-046527f8.js");
}
var qr, _u, ro;
class FR {
	constructor() {
		te(this, qr, new Map());
		te(this, _u, "");
		te(this, ro, new jo());
		U(this, ro).setWorkerCreator(() => new LR());
	}
	loadAsync(e, t = true) {
		const s = `${e}-${t}`;
		if (U(this, qr).has(s)) return U(this, qr).get(s);
		const n = new Promise(async (r, a) => {
			const o = await U(this, ro).postMessage({
				url: U(this, _u) + e,
				flipY: t
			});
			o.data.error ? a(new Error(`fetch for "${e}" responded with 404: Not Found.`)) : r(new Rt(o.data.bitmap));
		});
		return U(this, qr).set(s, n), n;
	}
	setPath(e) {
		et(this, _u, e);
	}
	setWorkerLimit(e) {
		return U(this, ro).setWorkerLimit(e), this;
	}
	dispose() {
		U(this, ro).dispose();
		U(this, qr).forEach((e) => e.then((t) => {
			var s;
			return (s = t.dispose) == null ? undefined : s.call(t);
		}));
		U(this, qr).clear();
	}
}
qr = new WeakMap();
_u = new WeakMap();
ro = new WeakMap();
function NR(i, e, t) {
	const s = new Hi(new Float32Array(16), 2, 2, wt, Lt);
	s._curves = [];
	s._url = i;
	s._closed = e;
	s._pointDensity = t;
	let n = null;
	return s._loaded = new Promise((r) => {
		n = r;
	}), setTimeout(async () => {
		const r = await zt.curves(i, e, t);
		s._curves = r;
		const a = ie.ceilPowerOfTwo(Math.max(2, r.length));
		let o = 2, l = 0;
		r.forEach((h) => {
			o = Math.max(o, h.geometry.attributes.position.count);
			l = Math.max(l, h.curve.getLength());
		});
		o = ie.clamp(ie.ceilPowerOfTwo(o), 2, 2048);
		const c = new Float32Array(a * o * 4);
		r.forEach((h, d) => {
			const u = h.curve.getSpacedPoints(o), f = o * d * 4, p = 1 / (u.length - 1);
			u.forEach((A, m) => {
				const g = m * 4;
				c[f + g + 0] = A.x;
				c[f + g + 1] = A.y;
				c[f + g + 2] = A.z;
				c[f + g + 3] = p * m;
			});
		});
		s.image = {
			data: c,
			width: o,
			height: a
		};
		s.needsUpdate = true;
		n();
	}, 0), s;
}
function OR() {
	return new Worker("/assets/exrworker-41cbee65.js");
}
class kR {
	constructor() {
		this.exrTextureCache = new Map();
		this.path = "";
		this.workerPool = new jo();
		this.workerPool.setWorkerCreator(() => new OR());
	}
	loadAsync(e) {
		if (this.exrTextureCache.has(e)) return this.exrTextureCache.get(e);
		const t = new Promise(async (s, n) => {
			const r = await this.workerPool.postMessage({ url: this.path + e });
			if (r.data.error) n(new Error(`fetch for "${e}" responded with 404: Not Found.`));
			else {
				const a = new Hi();
				a.image.width = r.data.width;
				a.image.height = r.data.height;
				a.image.data = r.data.data;
				a.colorSpace = r.data.colorSpace;
				a.format = r.data.format;
				a.type = r.data.type;
				a.needsUpdate = true;
				a.minFilter = _t;
				a.magFilter = _t;
				a.generateMipmaps = false;
				a.flipY = false;
				s(a);
			}
		});
		return this.exrTextureCache.set(e, t), t;
	}
	setPath(e) {
		this.path = e;
	}
	setWorkerLimit(e) {
		return this.workerPool.setWorkerLimit(e), this;
	}
	dispose() {
		this.workerPool.dispose();
		this.exrTextureCache.forEach((e) => e.then((t) => {
			var s;
			return (s = t.dispose) == null ? undefined : s.call(t);
		}));
		this.exrTextureCache.clear();
	}
}
class zR {
	constructor() {
		this.svgTextureCache = new Map();
		this.path = "";
	}
	loadAsync(e) {
		if (this.svgTextureCache.has(e)) return this.svgTextureCache.get(e);
		const t = new Promise((s, n) => {
			fetch(this.path + e).then((r) => r.text()).then((r) => {
				const a = document.createElement("div");
				a.innerHTML = r;
				const o = a.querySelector("svg"), l = o.width.baseVal.value, c = o.height.baseVal.value, h = document.createElement("canvas"), d = h.getContext("2d"), u = document.createElement("img");
				u.onload = () => {
					h.width = l;
					h.height = c;
					d.drawImage(u, 0, 0);
					s(new Rt(h));
				};
				u.setAttribute("src", `data:image/svg+xml;base64,${window.btoa(r)}`);
			}).catch((r) => n(new Error(`fetch for "${e}" responded with 404: Not Found.`)));
		});
		return this.svgTextureCache.set(e, t), t;
	}
	setPath(e) {
		this.path = e;
	}
	dispose() {
		this.svgTextureCache.forEach((e) => e.then((t) => {
			var s;
			return (s = t.dispose) == null ? undefined : s.call(t);
		}));
		this.svgTextureCache.clear();
	}
}
class QR extends uI {
	constructor(e, t = false) {
		const s = document.createElement("video");
		super(s);
		s.loop = true;
		s.muted = true;
		s.preload = "auto";
		s.crossOrigin = "anonymous";
		s.playsInline = true;
		const n = document.createElement("source");
		n.src = e;
		n.type = `video/${e.split(".").pop().startsWith("mp4") ? "mp4" : "webm"}`;
		s.appendChild(n);
		s.load();
		this._autoplay = t;
		this._videoLoadAsync = new Promise((r, a) => {
			const o = () => {
				s.removeEventListener("canplaythrough", l);
				s.removeEventListener("error", c);
			}, l = () => {
				o();
				r(this);
			}, c = () => {
				o();
				a(new Error(`fetch for "${e}" responded with 404: Not Found.`));
			};
			s.addEventListener("canplaythrough", l);
			s.addEventListener("error", c);
			s.readyState > 3 && l();
		});
	}
	update() {
		this._autoplay && this.image.paused && this.image.play().catch(() => {});
		super.update();
	}
	dispose() {
		this.image.pause();
		this.image.currentTime = 0;
		super.dispose();
	}
}
const In = new Gs().setWorkerLimit(1), ud = new FR().setWorkerLimit(1), gg = new kR().setWorkerLimit(1), vg = new zR(), Nm = new jy(), Di = {
	KTX2: 1,
	BITMAP: 2,
	IMAGE: 3,
	EXR: 4,
	SVG: 5,
	VIDEO: 6
}, GR = [
	"png",
	"jpg",
	"jpeg"
], tp = "uv/uvchecker-srgb.png", Sx = "uv/uvchecker-srgb.ktx2", le = {
	_texturesCache: new Map(),
	load(i = tp, e = "default") {
		const t = `${i}_<>_${e}`;
		if (this._texturesCache.has(t)) return this._texturesCache.get(t);
		const s = i.split(".").pop(), n = e.toLowerCase();
		let r = null, a = null;
		s.startsWith("ktx2") ? (r = Di.KTX2, n.includes("3d") || n.includes("lut") ? a = new DA() : n.includes("cubemap") ? a = new Vy() : a = new bc()) : s.startsWith("exr") ? (r = Di.EXR, a = new Hi()) : s.startsWith("mp4") || s.startsWith("webm") ? (r = Di.VIDEO, a = new QR(`${q.absolutePath}/assets/${i}`, n.includes("autoplay"))) : (s.startsWith("svg") ? r = Di.SVG : q.capabilities.imageBitmap && GR.some((c) => s.startsWith(c)) ? r = Di.BITMAP : r = Di.IMAGE, a = new Rt());
		this._texturesCache.set(t, a);
		a._url = i;
		a._loadMode = e;
		let o = null;
		a._loaded = new Promise((c) => {
			o = c;
		});
		const l = n.includes("srgb") || i === tp ? Ve : a.colorSpace;
		return a.colorSpace = l, setTimeout(async () => {
			let c = null;
			try {
				r === Di.KTX2 ? c = await In.loadAsync(`${q.absolutePath}/assets/images/${i}`) : r === Di.EXR ? c = await gg.loadAsync(i) : r === Di.SVG ? c = await vg.loadAsync(i) : r === Di.VIDEO ? c = await a._videoLoadAsync : r === Di.BITMAP ? c = await ud.loadAsync(i, !n.includes("noflip")) : c = await Nm.loadAsync(i);
			} catch (h) {
				console.warn("Texture load:", h);
				r !== Di.EXR && r !== Di.VIDEO && !a.isData3DTexture && (a.colorSpace = Ve, r === Di.KTX2 ? c = await In.loadAsync(`${q.absolutePath}/assets/images/${Sx}`) : r === Di.BITMAP ? c = await ud.loadAsync(tp) : (r = Di.IMAGE, c = await Nm.loadAsync(Sx)));
			}
			a !== c && a.copy(c);
			n.includes("repeat") && (n.includes("mirror") ? (a.wrapS = Do, a.wrapT = Do) : (a.wrapS = Ar, a.wrapT = Ar));
			n.includes("data") ? (a.magFilter = _t, a.minFilter = _t) : n.includes("nearest") && (a.magFilter = gt, a.minFilter = gt);
			(n.includes("nearest") || n.includes("data") || n.includes("nomipmaps")) && (a.generateMipmaps = false);
			n.includes("pmrem") && (n.includes("refraction") ? a.mapping = Qu : a.mapping = zu);
			n.includes("lut") && (n.includes("luttetrahedral") ? (a.magFilter = gt, a.minFilter = gt) : (a.magFilter = _t, a.minFilter = _t));
			a.colorSpace = l;
			a.needsUpdate = true;
			o();
		}, 0), a;
	},
	loadCurves(i, e = false, t = 1) {
		const s = `curves_${i}_<>_${e}_<>_${t}`;
		if (this._texturesCache.has(s)) return this._texturesCache.get(s);
		const n = NR(i, e, t);
		return this._texturesCache.set(s, n), n;
	},
	loadProgressive(i, e, t = "value") {
		return new Promise(async (s) => {
			await e[t]._loaded;
			const n = this.load(i, e[t]._loadMode);
			await n._loaded;
			e[t] = n;
			s(n);
		});
	}
};
function HR() {
	In.setTranscoderPath(`${q.absolutePath}/assets/libs/basis/`);
	In.setPath(`${q.absolutePath}/assets/images/`);
	ud.setPath(`${q.absolutePath}/assets/images/`);
	gg.setPath(`${q.absolutePath}/assets/images/`);
	vg.setPath(`${q.absolutePath}/assets/images/`);
	Nm.setPath(`${q.absolutePath}/assets/images/`);
}
function VR() {
	const i = In.workerSourceURL;
	In.workerSourceURL = "";
	In.dispose();
	In.workerSourceURL = i;
	ud.dispose();
	gg.dispose();
	vg.dispose();
	le._texturesCache.forEach((e) => {
		var t;
		return (t = e.dispose) == null ? undefined : t.call(e);
	});
	le._texturesCache.clear();
}
const ip = new WeakMap();
class WR extends Nn {
	constructor(e) {
		super(e);
		this.decoderPath = "";
		this.decoderConfig = {};
		this.decoderBinary = null;
		this.decoderPending = null;
		this.workerLimit = 4;
		this.workerPool = [];
		this.workerNextTaskID = 1;
		this.workerSourceURL = "";
		this.defaultAttributeIDs = {
			position: "POSITION",
			normal: "NORMAL",
			color: "COLOR",
			uv: "TEX_COORD"
		};
		this.defaultAttributeTypes = {
			position: "Float32Array",
			normal: "Float32Array",
			color: "Float32Array",
			uv: "Float32Array"
		};
	}
	setDecoderPath(e) {
		return this.decoderPath = e, this;
	}
	setDecoderConfig(e) {
		return this.decoderConfig = e, this;
	}
	setWorkerLimit(e) {
		return this.workerLimit = e, this;
	}
	load(e, t, s, n) {
		const r = new Ts(this.manager);
		r.setPath(this.path);
		r.setResponseType("arraybuffer");
		r.setRequestHeader(this.requestHeader);
		r.setWithCredentials(this.withCredentials);
		r.load(e, (a) => {
			this.parse(a, t, n);
		}, s, n);
	}
	parse(e, t, s = () => {}) {
		this.decodeDracoFile(e, t, null, null, Ve, s).catch(s);
	}
	decodeDracoFile(e, t, s, n, r = oi, a = () => {}) {
		const o = {
			attributeIDs: s || this.defaultAttributeIDs,
			attributeTypes: n || this.defaultAttributeTypes,
			useUniqueIDs: !!s,
			vertexColorSpace: r
		};
		return this.decodeGeometry(e, o).then(t).catch(a);
	}
	decodeGeometry(e, t) {
		const s = JSON.stringify(t);
		if (ip.has(e)) {
			const l = ip.get(e);
			if (l.key === s) return l.promise;
			if (e.byteLength === 0) throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.");
		}
		let n;
		const r = this.workerNextTaskID++, a = e.byteLength, o = this._getWorker(r, a).then((l) => (n = l, new Promise((c, h) => {
			n._callbacks[r] = {
				resolve: c,
				reject: h
			};
			n.postMessage({
				type: "decode",
				id: r,
				taskConfig: t,
				buffer: e
			}, [e]);
		}))).then((l) => this._createGeometry(l.geometry));
		return o.catch(() => true).then(() => {
			n && r && this._releaseTask(n, r);
		}), ip.set(e, {
			key: s,
			promise: o
		}), o;
	}
	_createGeometry(e) {
		const t = new ot();
		e.index && t.setIndex(new We(e.index.array, 1));
		for (let s = 0; s < e.attributes.length; s++) {
			const n = e.attributes[s], r = n.name, a = n.array, o = n.itemSize, l = new We(a, o);
			r === "color" && (this._assignVertexColorSpace(l, n.vertexColorSpace), l.normalized = !(a instanceof Float32Array));
			t.setAttribute(r, l);
		}
		return t;
	}
	_assignVertexColorSpace(e, t) {
		if (t !== Ve) return;
		const s = new Z();
		for (let n = 0, r = e.count; n < r; n++) s.fromBufferAttribute(e, n).convertSRGBToLinear(), e.setXYZ(n, s.r, s.g, s.b);
	}
	_loadLibrary(e, t) {
		const s = new Ts(this.manager);
		return s.setPath(this.decoderPath), s.setResponseType(t), s.setWithCredentials(this.withCredentials), new Promise((n, r) => {
			s.load(e, n, undefined, r);
		});
	}
	preload() {
		return this._initDecoder(), this;
	}
	_initDecoder() {
		if (this.decoderPending) return this.decoderPending;
		const e = typeof WebAssembly != "object" || this.decoderConfig.type === "js", t = [];
		return e ? t.push(this._loadLibrary("draco_decoder.js", "text")) : (t.push(this._loadLibrary("draco_wasm_wrapper.js", "text")), t.push(this._loadLibrary("draco_decoder.wasm", "arraybuffer"))), this.decoderPending = Promise.all(t).then((s) => {
			const n = s[0];
			e || (this.decoderConfig.wasmBinary = s[1]);
			const r = YR.toString(), a = [
				"/* draco decoder */",
				n,
				"",
				"/* worker */",
				r.substring(r.indexOf("{") + 1, r.lastIndexOf("}"))
			].join(`
`);
			this.workerSourceURL = URL.createObjectURL(new Blob([a]));
		}), this.decoderPending;
	}
	_getWorker(e, t) {
		return this._initDecoder().then(() => {
			if (this.workerPool.length < this.workerLimit) {
				const n = new Worker(this.workerSourceURL);
				n._callbacks = {};
				n._taskCosts = {};
				n._taskLoad = 0;
				n.postMessage({
					type: "init",
					decoderConfig: this.decoderConfig
				});
				n.onmessage = function(r) {
					const a = r.data;
					switch (a.type) {
						case "decode":
							n._callbacks[a.id].resolve(a);
							break;
						case "error":
							n._callbacks[a.id].reject(a);
							break;
						default: console.error("THREE.DRACOLoader: Unexpected message, \"" + a.type + "\"");
					}
				};
				this.workerPool.push(n);
			} else this.workerPool.sort(function(n, r) {
				return n._taskLoad > r._taskLoad ? -1 : 1;
			});
			const s = this.workerPool[this.workerPool.length - 1];
			return s._taskCosts[e] = t, s._taskLoad += t, s;
		});
	}
	_releaseTask(e, t) {
		e._taskLoad -= e._taskCosts[t];
		delete e._callbacks[t];
		delete e._taskCosts[t];
	}
	debug() {
		console.log("Task load: ", this.workerPool.map((e) => e._taskLoad));
	}
	dispose() {
		for (let e = 0; e < this.workerPool.length; ++e) this.workerPool[e].terminate();
		return this.workerPool.length = 0, this.workerSourceURL !== "" && URL.revokeObjectURL(this.workerSourceURL), this;
	}
}
function YR() {
	let i, e;
	onmessage = function(a) {
		const o = a.data;
		switch (o.type) {
			case "init":
				i = o.decoderConfig;
				e = new Promise(function(h) {
					i.onModuleLoaded = function(d) {
						h({ draco: d });
					};
					DracoDecoderModule(i);
				});
				break;
			case "decode":
				const l = o.buffer, c = o.taskConfig;
				e.then((h) => {
					const d = h.draco, u = new d.Decoder();
					try {
						const f = t(d, u, new Int8Array(l), c), p = f.attributes.map((A) => A.array.buffer);
						f.index && p.push(f.index.array.buffer);
						self.postMessage({
							type: "decode",
							id: o.id,
							geometry: f
						}, p);
					} catch (f) {
						console.error(f);
						self.postMessage({
							type: "error",
							id: o.id,
							error: f.message
						});
					} finally {
						d.destroy(u);
					}
				});
				break;
		}
	};
	function t(a, o, l, c) {
		const h = c.attributeIDs, d = c.attributeTypes;
		let u, f;
		const p = o.GetEncodedGeometryType(l);
		if (p === a.TRIANGULAR_MESH) u = new a.Mesh(), f = o.DecodeArrayToMesh(l, l.byteLength, u);
		else if (p === a.POINT_CLOUD) u = new a.PointCloud(), f = o.DecodeArrayToPointCloud(l, l.byteLength, u);
		else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");
		if (!f.ok() || u.ptr === 0) throw new Error("THREE.DRACOLoader: Decoding failed: " + f.error_msg());
		const A = {
			index: null,
			attributes: []
		};
		for (const m in h) {
			const g = self[d[m]];
			let x, v;
			if (c.useUniqueIDs) v = h[m], x = o.GetAttributeByUniqueId(u, v);
			else {
				if (v = o.GetAttributeId(u, a[h[m]]), v === -1) continue;
				x = o.GetAttribute(u, v);
			}
			const y = n(a, o, u, m, g, x);
			m === "color" && (y.vertexColorSpace = c.vertexColorSpace);
			A.attributes.push(y);
		}
		return p === a.TRIANGULAR_MESH && (A.index = s(a, o, u)), a.destroy(u), A;
	}
	function s(a, o, l) {
		const c = l.num_faces() * 3, h = c * 4, d = a._malloc(h);
		o.GetTrianglesUInt32Array(l, h, d);
		const u = new Uint32Array(a.HEAPF32.buffer, d, c).slice();
		return a._free(d), {
			array: u,
			itemSize: 1
		};
	}
	function n(a, o, l, c, h, d) {
		const u = d.num_components(), f = l.num_points() * u, p = f * h.BYTES_PER_ELEMENT, A = r(a, h), m = a._malloc(p);
		o.GetAttributeDataArrayForAllPoints(l, d, A, p, m);
		const g = new h(a.HEAPF32.buffer, m, f).slice();
		return a._free(m), {
			name: c,
			array: g,
			itemSize: u
		};
	}
	function r(a, o) {
		switch (o) {
			case Float32Array: return a.DT_FLOAT32;
			case Int8Array: return a.DT_INT8;
			case Int16Array: return a.DT_INT16;
			case Int32Array: return a.DT_INT32;
			case Uint8Array: return a.DT_UINT8;
			case Uint16Array: return a.DT_UINT16;
			case Uint32Array: return a.DT_UINT32;
		}
	}
}
function Mx(i, e) {
	if (e === yC) return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."), i;
	if (e === Op || e === Cy) {
		let t = i.getIndex();
		if (t === null) {
			const a = [], o = i.getAttribute("position");
			if (o !== undefined) {
				for (let l = 0; l < o.count; l++) a.push(l);
				i.setIndex(a);
				t = i.getIndex();
			} else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."), i;
		}
		const s = t.count - 2, n = [];
		if (e === Op) for (let a = 1; a <= s; a++) n.push(t.getX(0)), n.push(t.getX(a)), n.push(t.getX(a + 1));
		else for (let a = 0; a < s; a++) a % 2 === 0 ? (n.push(t.getX(a)), n.push(t.getX(a + 1)), n.push(t.getX(a + 2))) : (n.push(t.getX(a + 2)), n.push(t.getX(a + 1)), n.push(t.getX(a)));
		n.length / 3 !== s && console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
		const r = i.clone();
		return r.setIndex(n), r.clearGroups(), r;
	} else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", e), i;
}
class qR extends Nn {
	constructor(e) {
		super(e);
		this.dracoLoader = null;
		this.ktx2Loader = null;
		this.meshoptDecoder = null;
		this.pluginCallbacks = [];
		this.register(function(t) {
			return new ZR(t);
		});
		this.register(function(t) {
			return new $R(t);
		});
		this.register(function(t) {
			return new lU(t);
		});
		this.register(function(t) {
			return new cU(t);
		});
		this.register(function(t) {
			return new hU(t);
		});
		this.register(function(t) {
			return new tU(t);
		});
		this.register(function(t) {
			return new iU(t);
		});
		this.register(function(t) {
			return new sU(t);
		});
		this.register(function(t) {
			return new nU(t);
		});
		this.register(function(t) {
			return new jR(t);
		});
		this.register(function(t) {
			return new rU(t);
		});
		this.register(function(t) {
			return new eU(t);
		});
		this.register(function(t) {
			return new oU(t);
		});
		this.register(function(t) {
			return new aU(t);
		});
		this.register(function(t) {
			return new KR(t);
		});
		this.register(function(t) {
			return new uU(t);
		});
		this.register(function(t) {
			return new dU(t);
		});
	}
	load(e, t, s, n) {
		const r = this;
		let a;
		if (this.resourcePath !== "") a = this.resourcePath;
		else if (this.path !== "") {
			const c = Wl.extractUrlBase(e);
			a = Wl.resolveURL(c, this.path);
		} else a = Wl.extractUrlBase(e);
		this.manager.itemStart(e);
		const o = function(c) {
			n ? n(c) : console.error(c);
			r.manager.itemError(e);
			r.manager.itemEnd(e);
		}, l = new Ts(this.manager);
		l.setPath(this.path);
		l.setResponseType("arraybuffer");
		l.setRequestHeader(this.requestHeader);
		l.setWithCredentials(this.withCredentials);
		l.load(e, function(c) {
			try {
				r.parse(c, a, function(h) {
					t(h);
					r.manager.itemEnd(e);
				}, o);
			} catch (h) {
				o(h);
			}
		}, s, o);
	}
	setDRACOLoader(e) {
		return this.dracoLoader = e, this;
	}
	setDDSLoader() {
		throw new Error("THREE.GLTFLoader: \"MSFT_texture_dds\" no longer supported. Please update to \"KHR_texture_basisu\".");
	}
	setKTX2Loader(e) {
		return this.ktx2Loader = e, this;
	}
	setMeshoptDecoder(e) {
		return this.meshoptDecoder = e, this;
	}
	register(e) {
		return this.pluginCallbacks.indexOf(e) === -1 && this.pluginCallbacks.push(e), this;
	}
	unregister(e) {
		return this.pluginCallbacks.indexOf(e) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1), this;
	}
	parse(e, t, s, n) {
		let r;
		const a = {}, o = {}, l = new TextDecoder();
		if (typeof e == "string") r = JSON.parse(e);
		else if (e instanceof ArrayBuffer) if (l.decode(new Uint8Array(e, 0, 4)) === nE) {
			try {
				a[ut.KHR_BINARY_GLTF] = new fU(e);
			} catch (h) {
				n && n(h);
				return;
			}
			r = JSON.parse(a[ut.KHR_BINARY_GLTF].content);
		} else r = JSON.parse(l.decode(e));
		else r = e;
		if (r.asset === undefined || r.asset.version[0] < 2) {
			n && n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
			return;
		}
		const c = new MU(r, {
			path: t || this.resourcePath || "",
			crossOrigin: this.crossOrigin,
			requestHeader: this.requestHeader,
			manager: this.manager,
			ktx2Loader: this.ktx2Loader,
			meshoptDecoder: this.meshoptDecoder
		});
		c.fileLoader.setRequestHeader(this.requestHeader);
		for (let h = 0; h < this.pluginCallbacks.length; h++) {
			const d = this.pluginCallbacks[h](c);
			d.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name");
			o[d.name] = d;
			a[d.name] = true;
		}
		if (r.extensionsUsed) for (let h = 0; h < r.extensionsUsed.length; ++h) {
			const d = r.extensionsUsed[h], u = r.extensionsRequired || [];
			switch (d) {
				case ut.KHR_MATERIALS_UNLIT:
					a[d] = new JR();
					break;
				case ut.KHR_DRACO_MESH_COMPRESSION:
					a[d] = new pU(r, this.dracoLoader);
					break;
				case ut.KHR_TEXTURE_TRANSFORM:
					a[d] = new mU();
					break;
				case ut.KHR_MESH_QUANTIZATION:
					a[d] = new AU();
					break;
				default: u.indexOf(d) >= 0 && o[d] === undefined && console.warn("THREE.GLTFLoader: Unknown extension \"" + d + "\".");
			}
		}
		c.setExtensions(a);
		c.setPlugins(o);
		c.parse(s, n);
	}
	parseAsync(e, t) {
		const s = this;
		return new Promise(function(n, r) {
			s.parse(e, t, n, r);
		});
	}
}
function XR() {
	let i = {};
	return {
		get: function(e) {
			return i[e];
		},
		add: function(e, t) {
			i[e] = t;
		},
		remove: function(e) {
			delete i[e];
		},
		removeAll: function() {
			i = {};
		}
	};
}
const ut = {
	KHR_BINARY_GLTF: "KHR_binary_glTF",
	KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
	KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
	KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
	KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
	KHR_MATERIALS_IOR: "KHR_materials_ior",
	KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
	KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
	KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
	KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
	KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
	KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
	KHR_MATERIALS_VOLUME: "KHR_materials_volume",
	KHR_TEXTURE_BASISU: "KHR_texture_basisu",
	KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
	KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
	KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
	EXT_MATERIALS_BUMP: "EXT_materials_bump",
	EXT_TEXTURE_WEBP: "EXT_texture_webp",
	EXT_TEXTURE_AVIF: "EXT_texture_avif",
	EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
	EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
};
class KR {
	constructor(e) {
		this.parser = e;
		this.name = ut.KHR_LIGHTS_PUNCTUAL;
		this.cache = {
			refs: {},
			uses: {}
		};
	}
	_markDefs() {
		const e = this.parser, t = this.parser.json.nodes || [];
		for (let s = 0, n = t.length; s < n; s++) {
			const r = t[s];
			r.extensions && r.extensions[this.name] && r.extensions[this.name].light !== undefined && e._addNodeRef(this.cache, r.extensions[this.name].light);
		}
	}
	_loadLight(e) {
		const t = this.parser, s = "light:" + e;
		let n = t.cache.get(s);
		if (n) return n;
		const r = t.json, a = ((r.extensions && r.extensions[this.name] || {}).lights || [])[e];
		let o;
		const l = new Z(16777215);
		a.color !== undefined && l.setRGB(a.color[0], a.color[1], a.color[2], oi);
		const c = a.range !== undefined ? a.range : 0;
		switch (a.type) {
			case "directional":
				o = new WI(l);
				o.target.position.set(0, 0, -1);
				o.add(o.target);
				break;
			case "point":
				o = new HI(l);
				o.distance = c;
				break;
			case "spot":
				o = new QI(l);
				o.distance = c;
				a.spot = a.spot || {};
				a.spot.innerConeAngle = a.spot.innerConeAngle !== undefined ? a.spot.innerConeAngle : 0;
				a.spot.outerConeAngle = a.spot.outerConeAngle !== undefined ? a.spot.outerConeAngle : Math.PI / 4;
				o.angle = a.spot.outerConeAngle;
				o.penumbra = 1 - a.spot.innerConeAngle / a.spot.outerConeAngle;
				o.target.position.set(0, 0, -1);
				o.add(o.target);
				break;
			default: throw new Error("THREE.GLTFLoader: Unexpected light type: " + a.type);
		}
		return o.position.set(0, 0, 0), o.decay = 2, Cn(o, a), a.intensity !== undefined && (o.intensity = a.intensity), o.name = t.createUniqueName(a.name || "light_" + e), n = Promise.resolve(o), t.cache.add(s, n), n;
	}
	getDependency(e, t) {
		if (e === "light") return this._loadLight(t);
	}
	createNodeAttachment(e) {
		const t = this, s = this.parser, n = s.json.nodes[e], r = (n.extensions && n.extensions[this.name] || {}).light;
		return r === undefined ? null : this._loadLight(r).then(function(a) {
			return s._getNodeRef(t.cache, r, a);
		});
	}
}
class JR {
	constructor() {
		this.name = ut.KHR_MATERIALS_UNLIT;
	}
	getMaterialType() {
		return or;
	}
	extendParams(e, t, s) {
		const n = [];
		e.color = new Z(1, 1, 1);
		e.opacity = 1;
		const r = t.pbrMetallicRoughness;
		if (r) {
			if (Array.isArray(r.baseColorFactor)) {
				const a = r.baseColorFactor;
				e.color.setRGB(a[0], a[1], a[2], oi);
				e.opacity = a[3];
			}
			r.baseColorTexture !== undefined && n.push(s.assignTexture(e, "map", r.baseColorTexture, Ve));
		}
		return Promise.all(n);
	}
}
class jR {
	constructor(e) {
		this.parser = e;
		this.name = ut.KHR_MATERIALS_EMISSIVE_STRENGTH;
	}
	extendMaterialParams(e, t) {
		const s = this.parser.json.materials[e];
		if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
		const n = s.extensions[this.name].emissiveStrength;
		return n !== undefined && (t.emissiveIntensity = n), Promise.resolve();
	}
}
class ZR {
	constructor(e) {
		this.parser = e;
		this.name = ut.KHR_MATERIALS_CLEARCOAT;
	}
	getMaterialType(e) {
		const t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : Ys;
	}
	extendMaterialParams(e, t) {
		const s = this.parser, n = s.json.materials[e];
		if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
		const r = [], a = n.extensions[this.name];
		if (a.clearcoatFactor !== undefined && (t.clearcoat = a.clearcoatFactor), a.clearcoatTexture !== undefined && r.push(s.assignTexture(t, "clearcoatMap", a.clearcoatTexture)), a.clearcoatRoughnessFactor !== undefined && (t.clearcoatRoughness = a.clearcoatRoughnessFactor), a.clearcoatRoughnessTexture !== undefined && r.push(s.assignTexture(t, "clearcoatRoughnessMap", a.clearcoatRoughnessTexture)), a.clearcoatNormalTexture !== undefined && (r.push(s.assignTexture(t, "clearcoatNormalMap", a.clearcoatNormalTexture)), a.clearcoatNormalTexture.scale !== undefined)) {
			const o = a.clearcoatNormalTexture.scale;
			t.clearcoatNormalScale = new H(o, o);
		}
		return Promise.all(r);
	}
}
class $R {
	constructor(e) {
		this.parser = e;
		this.name = ut.KHR_MATERIALS_DISPERSION;
	}
	getMaterialType(e) {
		const t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : Ys;
	}
	extendMaterialParams(e, t) {
		const s = this.parser.json.materials[e];
		if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
		const n = s.extensions[this.name];
		return t.dispersion = n.dispersion !== undefined ? n.dispersion : 0, Promise.resolve();
	}
}
class eU {
	constructor(e) {
		this.parser = e;
		this.name = ut.KHR_MATERIALS_IRIDESCENCE;
	}
	getMaterialType(e) {
		const t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : Ys;
	}
	extendMaterialParams(e, t) {
		const s = this.parser, n = s.json.materials[e];
		if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
		const r = [], a = n.extensions[this.name];
		return a.iridescenceFactor !== undefined && (t.iridescence = a.iridescenceFactor), a.iridescenceTexture !== undefined && r.push(s.assignTexture(t, "iridescenceMap", a.iridescenceTexture)), a.iridescenceIor !== undefined && (t.iridescenceIOR = a.iridescenceIor), t.iridescenceThicknessRange === undefined && (t.iridescenceThicknessRange = [100, 400]), a.iridescenceThicknessMinimum !== undefined && (t.iridescenceThicknessRange[0] = a.iridescenceThicknessMinimum), a.iridescenceThicknessMaximum !== undefined && (t.iridescenceThicknessRange[1] = a.iridescenceThicknessMaximum), a.iridescenceThicknessTexture !== undefined && r.push(s.assignTexture(t, "iridescenceThicknessMap", a.iridescenceThicknessTexture)), Promise.all(r);
	}
}
class tU {
	constructor(e) {
		this.parser = e;
		this.name = ut.KHR_MATERIALS_SHEEN;
	}
	getMaterialType(e) {
		const t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : Ys;
	}
	extendMaterialParams(e, t) {
		const s = this.parser, n = s.json.materials[e];
		if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
		const r = [];
		t.sheenColor = new Z(0, 0, 0);
		t.sheenRoughness = 0;
		t.sheen = 1;
		const a = n.extensions[this.name];
		if (a.sheenColorFactor !== undefined) {
			const o = a.sheenColorFactor;
			t.sheenColor.setRGB(o[0], o[1], o[2], oi);
		}
		return a.sheenRoughnessFactor !== undefined && (t.sheenRoughness = a.sheenRoughnessFactor), a.sheenColorTexture !== undefined && r.push(s.assignTexture(t, "sheenColorMap", a.sheenColorTexture, Ve)), a.sheenRoughnessTexture !== undefined && r.push(s.assignTexture(t, "sheenRoughnessMap", a.sheenRoughnessTexture)), Promise.all(r);
	}
}
class iU {
	constructor(e) {
		this.parser = e;
		this.name = ut.KHR_MATERIALS_TRANSMISSION;
	}
	getMaterialType(e) {
		const t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : Ys;
	}
	extendMaterialParams(e, t) {
		const s = this.parser, n = s.json.materials[e];
		if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
		const r = [], a = n.extensions[this.name];
		return a.transmissionFactor !== undefined && (t.transmission = a.transmissionFactor), a.transmissionTexture !== undefined && r.push(s.assignTexture(t, "transmissionMap", a.transmissionTexture)), Promise.all(r);
	}
}
class sU {
	constructor(e) {
		this.parser = e;
		this.name = ut.KHR_MATERIALS_VOLUME;
	}
	getMaterialType(e) {
		const t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : Ys;
	}
	extendMaterialParams(e, t) {
		const s = this.parser, n = s.json.materials[e];
		if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
		const r = [], a = n.extensions[this.name];
		t.thickness = a.thicknessFactor !== undefined ? a.thicknessFactor : 0;
		a.thicknessTexture !== undefined && r.push(s.assignTexture(t, "thicknessMap", a.thicknessTexture));
		t.attenuationDistance = a.attenuationDistance || 1 / 0;
		const o = a.attenuationColor || [
			1,
			1,
			1
		];
		return t.attenuationColor = new Z().setRGB(o[0], o[1], o[2], oi), Promise.all(r);
	}
}
class nU {
	constructor(e) {
		this.parser = e;
		this.name = ut.KHR_MATERIALS_IOR;
	}
	getMaterialType(e) {
		const t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : Ys;
	}
	extendMaterialParams(e, t) {
		const s = this.parser.json.materials[e];
		if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
		const n = s.extensions[this.name];
		return t.ior = n.ior !== undefined ? n.ior : 1.5, Promise.resolve();
	}
}
class rU {
	constructor(e) {
		this.parser = e;
		this.name = ut.KHR_MATERIALS_SPECULAR;
	}
	getMaterialType(e) {
		const t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : Ys;
	}
	extendMaterialParams(e, t) {
		const s = this.parser, n = s.json.materials[e];
		if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
		const r = [], a = n.extensions[this.name];
		t.specularIntensity = a.specularFactor !== undefined ? a.specularFactor : 1;
		a.specularTexture !== undefined && r.push(s.assignTexture(t, "specularIntensityMap", a.specularTexture));
		const o = a.specularColorFactor || [
			1,
			1,
			1
		];
		return t.specularColor = new Z().setRGB(o[0], o[1], o[2], oi), a.specularColorTexture !== undefined && r.push(s.assignTexture(t, "specularColorMap", a.specularColorTexture, Ve)), Promise.all(r);
	}
}
class aU {
	constructor(e) {
		this.parser = e;
		this.name = ut.EXT_MATERIALS_BUMP;
	}
	getMaterialType(e) {
		const t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : Ys;
	}
	extendMaterialParams(e, t) {
		const s = this.parser, n = s.json.materials[e];
		if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
		const r = [], a = n.extensions[this.name];
		return t.bumpScale = a.bumpFactor !== undefined ? a.bumpFactor : 1, a.bumpTexture !== undefined && r.push(s.assignTexture(t, "bumpMap", a.bumpTexture)), Promise.all(r);
	}
}
class oU {
	constructor(e) {
		this.parser = e;
		this.name = ut.KHR_MATERIALS_ANISOTROPY;
	}
	getMaterialType(e) {
		const t = this.parser.json.materials[e];
		return !t.extensions || !t.extensions[this.name] ? null : Ys;
	}
	extendMaterialParams(e, t) {
		const s = this.parser, n = s.json.materials[e];
		if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
		const r = [], a = n.extensions[this.name];
		return a.anisotropyStrength !== undefined && (t.anisotropy = a.anisotropyStrength), a.anisotropyRotation !== undefined && (t.anisotropyRotation = a.anisotropyRotation), a.anisotropyTexture !== undefined && r.push(s.assignTexture(t, "anisotropyMap", a.anisotropyTexture)), Promise.all(r);
	}
}
class lU {
	constructor(e) {
		this.parser = e;
		this.name = ut.KHR_TEXTURE_BASISU;
	}
	loadTexture(e) {
		const t = this.parser, s = t.json, n = s.textures[e];
		if (!n.extensions || !n.extensions[this.name]) return null;
		const r = n.extensions[this.name], a = t.options.ktx2Loader;
		if (!a) {
			if (s.extensionsRequired && s.extensionsRequired.indexOf(this.name) >= 0) throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
			return null;
		}
		return t.loadTextureImage(e, r.source, a);
	}
}
class cU {
	constructor(e) {
		this.parser = e;
		this.name = ut.EXT_TEXTURE_WEBP;
		this.isSupported = null;
	}
	loadTexture(e) {
		const t = this.name, s = this.parser, n = s.json, r = n.textures[e];
		if (!r.extensions || !r.extensions[t]) return null;
		const a = r.extensions[t], o = n.images[a.source];
		let l = s.textureLoader;
		if (o.uri) {
			const c = s.options.manager.getHandler(o.uri);
			c !== null && (l = c);
		}
		return this.detectSupport().then(function(c) {
			if (c) return s.loadTextureImage(e, a.source, l);
			if (n.extensionsRequired && n.extensionsRequired.indexOf(t) >= 0) throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");
			return s.loadTexture(e);
		});
	}
	detectSupport() {
		return this.isSupported || (this.isSupported = new Promise(function(e) {
			const t = new Image();
			t.src = "data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA";
			t.onload = t.onerror = function() {
				e(t.height === 1);
			};
		})), this.isSupported;
	}
}
class hU {
	constructor(e) {
		this.parser = e;
		this.name = ut.EXT_TEXTURE_AVIF;
		this.isSupported = null;
	}
	loadTexture(e) {
		const t = this.name, s = this.parser, n = s.json, r = n.textures[e];
		if (!r.extensions || !r.extensions[t]) return null;
		const a = r.extensions[t], o = n.images[a.source];
		let l = s.textureLoader;
		if (o.uri) {
			const c = s.options.manager.getHandler(o.uri);
			c !== null && (l = c);
		}
		return this.detectSupport().then(function(c) {
			if (c) return s.loadTextureImage(e, a.source, l);
			if (n.extensionsRequired && n.extensionsRequired.indexOf(t) >= 0) throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");
			return s.loadTexture(e);
		});
	}
	detectSupport() {
		return this.isSupported || (this.isSupported = new Promise(function(e) {
			const t = new Image();
			t.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=";
			t.onload = t.onerror = function() {
				e(t.height === 1);
			};
		})), this.isSupported;
	}
}
class uU {
	constructor(e) {
		this.name = ut.EXT_MESHOPT_COMPRESSION;
		this.parser = e;
	}
	loadBufferView(e) {
		const t = this.parser.json, s = t.bufferViews[e];
		if (s.extensions && s.extensions[this.name]) {
			const n = s.extensions[this.name], r = this.parser.getDependency("buffer", n.buffer), a = this.parser.options.meshoptDecoder;
			if (!a || !a.supported) {
				if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0) throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
				return null;
			}
			return r.then(function(o) {
				const l = n.byteOffset || 0, c = n.byteLength || 0, h = n.count, d = n.byteStride, u = new Uint8Array(o, l, c);
				return a.decodeGltfBufferAsync ? a.decodeGltfBufferAsync(h, d, u, n.mode, n.filter).then(function(f) {
					return f.buffer;
				}) : a.ready.then(function() {
					const f = new ArrayBuffer(h * d);
					return a.decodeGltfBuffer(new Uint8Array(f), h, d, u, n.mode, n.filter), f;
				});
			});
		} else return null;
	}
}
class dU {
	constructor(e) {
		this.name = ut.EXT_MESH_GPU_INSTANCING;
		this.parser = e;
	}
	createNodeMesh(e) {
		const t = this.parser.json, s = t.nodes[e];
		if (!s.extensions || !s.extensions[this.name] || s.mesh === undefined) return null;
		const n = t.meshes[s.mesh];
		for (const l of n.primitives) if (l.mode !== ys.TRIANGLES && l.mode !== ys.TRIANGLE_STRIP && l.mode !== ys.TRIANGLE_FAN && l.mode !== undefined) return null;
		const r = s.extensions[this.name].attributes, a = [], o = {};
		for (const l in r) a.push(this.parser.getDependency("accessor", r[l]).then((c) => (o[l] = c, o[l])));
		return a.length < 1 ? null : (a.push(this.parser.createNodeMesh(e)), Promise.all(a).then((l) => {
			const c = l.pop(), h = c.isGroup ? c.children : [c], d = l[0].count, u = [];
			for (const f of h) {
				const p = new De(), A = new b(), m = new Vi(), g = new b(1, 1, 1), x = new OA(f.geometry, f.material, d);
				for (let v = 0; v < d; v++) o.TRANSLATION && A.fromBufferAttribute(o.TRANSLATION, v), o.ROTATION && m.fromBufferAttribute(o.ROTATION, v), o.SCALE && g.fromBufferAttribute(o.SCALE, v), x.setMatrixAt(v, p.compose(A, m, g));
				for (const v in o) if (v === "_COLOR_0") {
					const y = o[v];
					x.instanceColor = new gr(y.array, y.itemSize, y.normalized);
				} else v !== "TRANSLATION" && v !== "ROTATION" && v !== "SCALE" && f.geometry.setAttribute(v, o[v]);
				It.prototype.copy.call(x, f);
				this.parser.assignFinalMaterial(x);
				u.push(x);
			}
			return c.isGroup ? (c.clear(), c.add(...u), c) : u[0];
		}));
	}
}
const nE = "glTF", pl = 12, bx = {
	JSON: 1313821514,
	BIN: 5130562
};
class fU {
	constructor(e) {
		this.name = ut.KHR_BINARY_GLTF;
		this.content = null;
		this.body = null;
		const t = new DataView(e, 0, pl), s = new TextDecoder();
		if (this.header = {
			magic: s.decode(new Uint8Array(e.slice(0, 4))),
			version: t.getUint32(4, true),
			length: t.getUint32(8, true)
		}, this.header.magic !== nE) throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
		if (this.header.version < 2) throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
		const n = this.header.length - pl, r = new DataView(e, pl);
		let a = 0;
		for (; a < n;) {
			const o = r.getUint32(a, true);
			a += 4;
			const l = r.getUint32(a, true);
			if (a += 4, l === bx.JSON) {
				const c = new Uint8Array(e, pl + a, o);
				this.content = s.decode(c);
			} else if (l === bx.BIN) {
				const c = pl + a;
				this.body = e.slice(c, c + o);
			}
			a += o;
		}
		if (this.content === null) throw new Error("THREE.GLTFLoader: JSON content not found.");
	}
}
class pU {
	constructor(e, t) {
		if (!t) throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
		this.name = ut.KHR_DRACO_MESH_COMPRESSION;
		this.json = e;
		this.dracoLoader = t;
		this.dracoLoader.preload();
	}
	decodePrimitive(e, t) {
		const s = this.json, n = this.dracoLoader, r = e.extensions[this.name].bufferView, a = e.extensions[this.name].attributes, o = {}, l = {}, c = {};
		for (const h in a) {
			const d = Om[h] || h.toLowerCase();
			o[d] = a[h];
		}
		for (const h in e.attributes) {
			const d = Om[h] || h.toLowerCase();
			if (a[h] !== undefined) {
				const u = s.accessors[e.attributes[h]], f = Io[u.componentType];
				c[d] = f.name;
				l[d] = u.normalized === true;
			}
		}
		return t.getDependency("bufferView", r).then(function(h) {
			return new Promise(function(d, u) {
				n.decodeDracoFile(h, function(f) {
					for (const p in f.attributes) {
						const A = f.attributes[p], m = l[p];
						m !== undefined && (A.normalized = m);
					}
					d(f);
				}, o, c, oi, u);
			});
		});
	}
}
class mU {
	constructor() {
		this.name = ut.KHR_TEXTURE_TRANSFORM;
	}
	extendTexture(e, t) {
		return (t.texCoord === undefined || t.texCoord === e.channel) && t.offset === undefined && t.rotation === undefined && t.scale === undefined || (e = e.clone(), t.texCoord !== undefined && (e.channel = t.texCoord), t.offset !== undefined && e.offset.fromArray(t.offset), t.rotation !== undefined && (e.rotation = t.rotation), t.scale !== undefined && e.repeat.fromArray(t.scale), e.needsUpdate = true), e;
	}
}
class AU {
	constructor() {
		this.name = ut.KHR_MESH_QUANTIZATION;
	}
}
class rE extends Tc {
	constructor(e, t, s, n) {
		super(e, t, s, n);
	}
	copySampleValue_(e) {
		const t = this.resultBuffer, s = this.sampleValues, n = this.valueSize, r = e * n * 3 + n;
		for (let a = 0; a !== n; a++) t[a] = s[r + a];
		return t;
	}
	interpolate_(e, t, s, n) {
		const r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = o * 2, c = o * 3, h = n - t, d = (s - t) / h, u = d * d, f = u * d, p = e * c, A = p - c, m = -2 * f + 3 * u, g = f - u, x = 1 - m, v = g - u + d;
		for (let y = 0; y !== o; y++) {
			const S = a[A + y + o], w = a[A + y + l] * h, C = a[p + y + o], M = a[p + y] * h;
			r[y] = x * S + v * w + m * C + g * M;
		}
		return r;
	}
}
const gU = new Vi();
class vU extends rE {
	interpolate_(e, t, s, n) {
		const r = super.interpolate_(e, t, s, n);
		return gU.fromArray(r).normalize().toArray(r), r;
	}
}
const ys = {
	FLOAT: 5126,
	FLOAT_MAT3: 35675,
	FLOAT_MAT4: 35676,
	FLOAT_VEC2: 35664,
	FLOAT_VEC3: 35665,
	FLOAT_VEC4: 35666,
	LINEAR: 9729,
	REPEAT: 10497,
	SAMPLER_2D: 35678,
	POINTS: 0,
	LINES: 1,
	LINE_LOOP: 2,
	LINE_STRIP: 3,
	TRIANGLES: 4,
	TRIANGLE_STRIP: 5,
	TRIANGLE_FAN: 6,
	UNSIGNED_BYTE: 5121,
	UNSIGNED_SHORT: 5123
}, Io = {
	5120: Int8Array,
	5121: Uint8Array,
	5122: Int16Array,
	5123: Uint16Array,
	5125: Uint32Array,
	5126: Float32Array
}, Tx = {
	9728: gt,
	9729: _t,
	9984: gy,
	9985: Xh,
	9986: bl,
	9987: Qs
}, Ix = {
	33071: zs,
	33648: Do,
	10497: Ar
}, sp = {
	SCALAR: 1,
	VEC2: 2,
	VEC3: 3,
	VEC4: 4,
	MAT2: 4,
	MAT3: 9,
	MAT4: 16
}, Om = {
	POSITION: "position",
	NORMAL: "normal",
	TANGENT: "tangent",
	TEXCOORD_0: "uv",
	TEXCOORD_1: "uv1",
	TEXCOORD_2: "uv2",
	TEXCOORD_3: "uv3",
	COLOR_0: "color",
	WEIGHTS_0: "skinWeight",
	JOINTS_0: "skinIndex"
}, Jn = {
	scale: "scale",
	translation: "position",
	rotation: "quaternion",
	weights: "morphTargetInfluences"
}, xU = {
	CUBICSPLINE: undefined,
	LINEAR: Ro,
	STEP: mc
}, np = {
	OPAQUE: "OPAQUE",
	MASK: "MASK",
	BLEND: "BLEND"
};
function yU(i) {
	return i.DefaultMaterial === undefined && (i.DefaultMaterial = new HA({
		color: 16777215,
		emissive: 0,
		metalness: 1,
		roughness: 1,
		transparent: false,
		depthTest: true,
		side: es
	})), i.DefaultMaterial;
}
function Hr(i, e, t) {
	for (const s in t.extensions) i[s] === undefined && (e.userData.gltfExtensions = e.userData.gltfExtensions || {}, e.userData.gltfExtensions[s] = t.extensions[s]);
}
function Cn(i, e) {
	e.extras !== undefined && (typeof e.extras == "object" ? Object.assign(i.userData, e.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + e.extras));
}
function _U(i, e, t) {
	let s = false, n = false, r = false;
	for (let c = 0, h = e.length; c < h; c++) {
		const d = e[c];
		if (d.POSITION !== undefined && (s = true), d.NORMAL !== undefined && (n = true), d.COLOR_0 !== undefined && (r = true), s && n && r) break;
	}
	if (!s && !n && !r) return Promise.resolve(i);
	const a = [], o = [], l = [];
	for (let c = 0, h = e.length; c < h; c++) {
		const d = e[c];
		if (s) {
			const u = d.POSITION !== undefined ? t.getDependency("accessor", d.POSITION) : i.attributes.position;
			a.push(u);
		}
		if (n) {
			const u = d.NORMAL !== undefined ? t.getDependency("accessor", d.NORMAL) : i.attributes.normal;
			o.push(u);
		}
		if (r) {
			const u = d.COLOR_0 !== undefined ? t.getDependency("accessor", d.COLOR_0) : i.attributes.color;
			l.push(u);
		}
	}
	return Promise.all([
		Promise.all(a),
		Promise.all(o),
		Promise.all(l)
	]).then(function(c) {
		const h = c[0], d = c[1], u = c[2];
		return s && (i.morphAttributes.position = h), n && (i.morphAttributes.normal = d), r && (i.morphAttributes.color = u), i.morphTargetsRelative = true, i;
	});
}
function wU(i, e) {
	if (i.updateMorphTargets(), e.weights !== undefined) for (let t = 0, s = e.weights.length; t < s; t++) i.morphTargetInfluences[t] = e.weights[t];
	if (e.extras && Array.isArray(e.extras.targetNames)) {
		const t = e.extras.targetNames;
		if (i.morphTargetInfluences.length === t.length) {
			i.morphTargetDictionary = {};
			for (let s = 0, n = t.length; s < n; s++) i.morphTargetDictionary[t[s]] = s;
		} else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
	}
}
function EU(i) {
	let e;
	const t = i.extensions && i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];
	if (t ? e = "draco:" + t.bufferView + ":" + t.indices + ":" + rp(t.attributes) : e = i.indices + ":" + rp(i.attributes) + ":" + i.mode, i.targets !== undefined) for (let s = 0, n = i.targets.length; s < n; s++) e += ":" + rp(i.targets[s]);
	return e;
}
function rp(i) {
	let e = "";
	const t = Object.keys(i).sort();
	for (let s = 0, n = t.length; s < n; s++) e += t[s] + ":" + i[t[s]] + ";";
	return e;
}
function km(i) {
	switch (i) {
		case Int8Array: return 1 / 127;
		case Uint8Array: return 1 / 255;
		case Int16Array: return 1 / 32767;
		case Uint16Array: return 1 / 65535;
		default: throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
	}
}
function CU(i) {
	return i.search(/\.jpe?g($|\?)/i) > 0 || i.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : i.search(/\.webp($|\?)/i) > 0 || i.search(/^data\:image\/webp/) === 0 ? "image/webp" : "image/png";
}
const SU = new De();
class MU {
	constructor(e = {}, t = {}) {
		this.json = e;
		this.extensions = {};
		this.plugins = {};
		this.options = t;
		this.cache = new XR();
		this.associations = new Map();
		this.primitiveCache = {};
		this.nodeCache = {};
		this.meshCache = {
			refs: {},
			uses: {}
		};
		this.cameraCache = {
			refs: {},
			uses: {}
		};
		this.lightCache = {
			refs: {},
			uses: {}
		};
		this.sourceCache = {};
		this.textureCache = {};
		this.nodeNamesUsed = {};
		let s = false, n = false, r = -1;
		typeof navigator < "u" && (s = /^((?!chrome|android).)*safari/i.test(navigator.userAgent) === true, n = navigator.userAgent.indexOf("Firefox") > -1, r = n ? navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1] : -1);
		typeof createImageBitmap > "u" || s || n && r < 98 ? this.textureLoader = new jy(this.options.manager) : this.textureLoader = new qI(this.options.manager);
		this.textureLoader.setCrossOrigin(this.options.crossOrigin);
		this.textureLoader.setRequestHeader(this.options.requestHeader);
		this.fileLoader = new Ts(this.options.manager);
		this.fileLoader.setResponseType("arraybuffer");
		this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(true);
	}
	setExtensions(e) {
		this.extensions = e;
	}
	setPlugins(e) {
		this.plugins = e;
	}
	parse(e, t) {
		const s = this, n = this.json, r = this.extensions;
		this.cache.removeAll();
		this.nodeCache = {};
		this._invokeAll(function(a) {
			return a._markDefs && a._markDefs();
		});
		Promise.all(this._invokeAll(function(a) {
			return a.beforeRoot && a.beforeRoot();
		})).then(function() {
			return Promise.all([
				s.getDependencies("scene"),
				s.getDependencies("animation"),
				s.getDependencies("camera")
			]);
		}).then(function(a) {
			const o = {
				scene: a[0][n.scene || 0],
				scenes: a[0],
				animations: a[1],
				cameras: a[2],
				asset: n.asset,
				parser: s,
				userData: {}
			};
			return Hr(r, o, n), Cn(o, n), Promise.all(s._invokeAll(function(l) {
				return l.afterRoot && l.afterRoot(o);
			})).then(function() {
				for (const l of o.scenes) l.updateMatrixWorld();
				e(o);
			});
		}).catch(t);
	}
	_markDefs() {
		const e = this.json.nodes || [], t = this.json.skins || [], s = this.json.meshes || [];
		for (let n = 0, r = t.length; n < r; n++) {
			const a = t[n].joints;
			for (let o = 0, l = a.length; o < l; o++) e[a[o]].isBone = true;
		}
		for (let n = 0, r = e.length; n < r; n++) {
			const a = e[n];
			a.mesh !== undefined && (this._addNodeRef(this.meshCache, a.mesh), a.skin !== undefined && (s[a.mesh].isSkinnedMesh = true));
			a.camera !== undefined && this._addNodeRef(this.cameraCache, a.camera);
		}
	}
	_addNodeRef(e, t) {
		t !== undefined && (e.refs[t] === undefined && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
	}
	_getNodeRef(e, t, s) {
		if (e.refs[t] <= 1) return s;
		const n = s.clone(), r = (a, o) => {
			const l = this.associations.get(a);
			l != null && this.associations.set(o, l);
			for (const [c, h] of a.children.entries()) r(h, o.children[c]);
		};
		return r(s, n), n.name += "_instance_" + e.uses[t]++, n;
	}
	_invokeOne(e) {
		const t = Object.values(this.plugins);
		t.push(this);
		for (let s = 0; s < t.length; s++) {
			const n = e(t[s]);
			if (n) return n;
		}
		return null;
	}
	_invokeAll(e) {
		const t = Object.values(this.plugins);
		t.unshift(this);
		const s = [];
		for (let n = 0; n < t.length; n++) {
			const r = e(t[n]);
			r && s.push(r);
		}
		return s;
	}
	getDependency(e, t) {
		const s = e + ":" + t;
		let n = this.cache.get(s);
		if (!n) {
			switch (e) {
				case "scene":
					n = this.loadScene(t);
					break;
				case "node":
					n = this._invokeOne(function(r) {
						return r.loadNode && r.loadNode(t);
					});
					break;
				case "mesh":
					n = this._invokeOne(function(r) {
						return r.loadMesh && r.loadMesh(t);
					});
					break;
				case "accessor":
					n = this.loadAccessor(t);
					break;
				case "bufferView":
					n = this._invokeOne(function(r) {
						return r.loadBufferView && r.loadBufferView(t);
					});
					break;
				case "buffer":
					n = this.loadBuffer(t);
					break;
				case "material":
					n = this._invokeOne(function(r) {
						return r.loadMaterial && r.loadMaterial(t);
					});
					break;
				case "texture":
					n = this._invokeOne(function(r) {
						return r.loadTexture && r.loadTexture(t);
					});
					break;
				case "skin":
					n = this.loadSkin(t);
					break;
				case "animation":
					n = this._invokeOne(function(r) {
						return r.loadAnimation && r.loadAnimation(t);
					});
					break;
				case "camera":
					n = this.loadCamera(t);
					break;
				default:
					if (n = this._invokeOne(function(r) {
						return r != this && r.getDependency && r.getDependency(e, t);
					}), !n) throw new Error("Unknown type: " + e);
					break;
			}
			this.cache.add(s, n);
		}
		return n;
	}
	getDependencies(e) {
		let t = this.cache.get(e);
		if (!t) {
			const s = this, n = this.json[e + (e === "mesh" ? "es" : "s")] || [];
			t = Promise.all(n.map(function(r, a) {
				return s.getDependency(e, a);
			}));
			this.cache.add(e, t);
		}
		return t;
	}
	loadBuffer(e) {
		const t = this.json.buffers[e], s = this.fileLoader;
		if (t.type && t.type !== "arraybuffer") throw new Error("THREE.GLTFLoader: " + t.type + " buffer type is not supported.");
		if (t.uri === undefined && e === 0) return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);
		const n = this.options;
		return new Promise(function(r, a) {
			s.load(Wl.resolveURL(t.uri, n.path), r, undefined, function() {
				a(new Error("THREE.GLTFLoader: Failed to load buffer \"" + t.uri + "\"."));
			});
		});
	}
	loadBufferView(e) {
		const t = this.json.bufferViews[e];
		return this.getDependency("buffer", t.buffer).then(function(s) {
			const n = t.byteLength || 0, r = t.byteOffset || 0;
			return s.slice(r, r + n);
		});
	}
	loadAccessor(e) {
		const t = this, s = this.json, n = this.json.accessors[e];
		if (n.bufferView === undefined && n.sparse === undefined) {
			const a = sp[n.type], o = Io[n.componentType], l = n.normalized === true, c = new o(n.count * a);
			return Promise.resolve(new We(c, a, l));
		}
		const r = [];
		return n.bufferView !== undefined ? r.push(this.getDependency("bufferView", n.bufferView)) : r.push(null), n.sparse !== undefined && (r.push(this.getDependency("bufferView", n.sparse.indices.bufferView)), r.push(this.getDependency("bufferView", n.sparse.values.bufferView))), Promise.all(r).then(function(a) {
			const o = a[0], l = sp[n.type], c = Io[n.componentType], h = c.BYTES_PER_ELEMENT, d = h * l, u = n.byteOffset || 0, f = n.bufferView !== undefined ? s.bufferViews[n.bufferView].byteStride : undefined, p = n.normalized === true;
			let A, m;
			if (f && f !== d) {
				const g = Math.floor(u / f), x = "InterleavedBuffer:" + n.bufferView + ":" + n.componentType + ":" + g + ":" + n.count;
				let v = t.cache.get(x);
				v || (A = new c(o, g * f, n.count * f / h), v = new Qy(A, f / h), t.cache.add(x, v));
				m = new gc(v, l, u % f / h, p);
			} else o === null ? A = new c(n.count * l) : A = new c(o, u, n.count * l), m = new We(A, l, p);
			if (n.sparse !== undefined) {
				const g = sp.SCALAR, x = Io[n.sparse.indices.componentType], v = n.sparse.indices.byteOffset || 0, y = n.sparse.values.byteOffset || 0, S = new x(a[1], v, n.sparse.count * g), w = new c(a[2], y, n.sparse.count * l);
				o !== null && (m = new We(m.array.slice(), m.itemSize, m.normalized));
				for (let C = 0, M = S.length; C < M; C++) {
					const E = S[C];
					if (m.setX(E, w[C * l]), l >= 2 && m.setY(E, w[C * l + 1]), l >= 3 && m.setZ(E, w[C * l + 2]), l >= 4 && m.setW(E, w[C * l + 3]), l >= 5) throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
				}
			}
			return m;
		});
	}
	loadTexture(e) {
		const t = this.json, s = this.options, n = t.textures[e].source, r = t.images[n];
		let a = this.textureLoader;
		if (r.uri) {
			const o = s.manager.getHandler(r.uri);
			o !== null && (a = o);
		}
		return this.loadTextureImage(e, n, a);
	}
	loadTextureImage(e, t, s) {
		const n = this, r = this.json, a = r.textures[e], o = r.images[t], l = (o.uri || o.bufferView) + ":" + a.sampler;
		if (this.textureCache[l]) return this.textureCache[l];
		const c = this.loadImageSource(t, s).then(function(h) {
			h.flipY = false;
			h.name = a.name || o.name || "";
			h.name === "" && typeof o.uri == "string" && o.uri.startsWith("data:image/") === false && (h.name = o.uri);
			const d = (r.samplers || {})[a.sampler] || {};
			return h.magFilter = Tx[d.magFilter] || _t, h.minFilter = Tx[d.minFilter] || Qs, h.wrapS = Ix[d.wrapS] || Ar, h.wrapT = Ix[d.wrapT] || Ar, n.associations.set(h, { textures: e }), h;
		}).catch(function() {
			return null;
		});
		return this.textureCache[l] = c, c;
	}
	loadImageSource(e, t) {
		const s = this, n = this.json, r = this.options;
		if (this.sourceCache[e] !== undefined) return this.sourceCache[e].then((d) => d.clone());
		const a = n.images[e], o = self.URL || self.webkitURL;
		let l = a.uri || "", c = false;
		if (a.bufferView !== undefined) l = s.getDependency("bufferView", a.bufferView).then(function(d) {
			c = true;
			const u = new Blob([d], { type: a.mimeType });
			return l = o.createObjectURL(u), l;
		});
		else if (a.uri === undefined) throw new Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
		const h = Promise.resolve(l).then(function(d) {
			return new Promise(function(u, f) {
				let p = u;
				t.isImageBitmapLoader === true && (p = function(A) {
					const m = new Rt(A);
					m.needsUpdate = true;
					u(m);
				});
				t.load(Wl.resolveURL(d, r.path), p, undefined, f);
			});
		}).then(function(d) {
			return c === true && o.revokeObjectURL(l), Cn(d, a), d.userData.mimeType = a.mimeType || CU(a.uri), d;
		}).catch(function(d) {
			throw console.error("THREE.GLTFLoader: Couldn't load texture", l), d;
		});
		return this.sourceCache[e] = h, h;
	}
	assignTexture(e, t, s, n) {
		const r = this;
		return this.getDependency("texture", s.index).then(function(a) {
			if (!a) return null;
			if (s.texCoord !== undefined && s.texCoord > 0 && (a = a.clone(), a.channel = s.texCoord), r.extensions[ut.KHR_TEXTURE_TRANSFORM]) {
				const o = s.extensions !== undefined ? s.extensions[ut.KHR_TEXTURE_TRANSFORM] : undefined;
				if (o) {
					const l = r.associations.get(a);
					a = r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(a, o);
					r.associations.set(a, l);
				}
			}
			return n !== undefined && (a.colorSpace = n), e[t] = a, a;
		});
	}
	assignFinalMaterial(e) {
		const t = e.geometry;
		let s = e.material;
		const n = t.attributes.tangent === undefined, r = t.attributes.color !== undefined, a = t.attributes.normal === undefined;
		if (e.isPoints) {
			const o = "PointsMaterial:" + s.uuid;
			let l = this.cache.get(o);
			l || (l = new Hy(), fs.prototype.copy.call(l, s), l.color.copy(s.color), l.map = s.map, l.sizeAttenuation = false, this.cache.add(o, l));
			s = l;
		} else if (e.isLine) {
			const o = "LineBasicMaterial:" + s.uuid;
			let l = this.cache.get(o);
			l || (l = new ga(), fs.prototype.copy.call(l, s), l.color.copy(s.color), l.map = s.map, this.cache.add(o, l));
			s = l;
		}
		if (n || r || a) {
			let o = "ClonedMaterial:" + s.uuid + ":";
			n && (o += "derivative-tangents:");
			r && (o += "vertex-colors:");
			a && (o += "flat-shading:");
			let l = this.cache.get(o);
			l || (l = s.clone(), r && (l.vertexColors = true), a && (l.flatShading = true), n && (l.normalScale && (l.normalScale.y *= -1), l.clearcoatNormalScale && (l.clearcoatNormalScale.y *= -1)), this.cache.add(o, l), this.associations.set(l, this.associations.get(s)));
			s = l;
		}
		e.material = s;
	}
	getMaterialType() {
		return HA;
	}
	loadMaterial(e) {
		const t = this, s = this.json, n = this.extensions, r = s.materials[e];
		let a;
		const o = {}, l = r.extensions || {}, c = [];
		if (l[ut.KHR_MATERIALS_UNLIT]) {
			const d = n[ut.KHR_MATERIALS_UNLIT];
			a = d.getMaterialType();
			c.push(d.extendParams(o, r, t));
		} else {
			const d = r.pbrMetallicRoughness || {};
			if (o.color = new Z(1, 1, 1), o.opacity = 1, Array.isArray(d.baseColorFactor)) {
				const u = d.baseColorFactor;
				o.color.setRGB(u[0], u[1], u[2], oi);
				o.opacity = u[3];
			}
			d.baseColorTexture !== undefined && c.push(t.assignTexture(o, "map", d.baseColorTexture, Ve));
			o.metalness = d.metallicFactor !== undefined ? d.metallicFactor : 1;
			o.roughness = d.roughnessFactor !== undefined ? d.roughnessFactor : 1;
			d.metallicRoughnessTexture !== undefined && (c.push(t.assignTexture(o, "metalnessMap", d.metallicRoughnessTexture)), c.push(t.assignTexture(o, "roughnessMap", d.metallicRoughnessTexture)));
			a = this._invokeOne(function(u) {
				return u.getMaterialType && u.getMaterialType(e);
			});
			c.push(Promise.all(this._invokeAll(function(u) {
				return u.extendMaterialParams && u.extendMaterialParams(e, o);
			})));
		}
		r.doubleSided === true && (o.side = xi);
		const h = r.alphaMode || np.OPAQUE;
		if (h === np.BLEND ? (o.transparent = true, o.depthWrite = false) : (o.transparent = false, h === np.MASK && (o.alphaTest = r.alphaCutoff !== undefined ? r.alphaCutoff : .5)), r.normalTexture !== undefined && a !== or && (c.push(t.assignTexture(o, "normalMap", r.normalTexture)), o.normalScale = new H(1, 1), r.normalTexture.scale !== undefined)) {
			const d = r.normalTexture.scale;
			o.normalScale.set(d, d);
		}
		if (r.occlusionTexture !== undefined && a !== or && (c.push(t.assignTexture(o, "aoMap", r.occlusionTexture)), r.occlusionTexture.strength !== undefined && (o.aoMapIntensity = r.occlusionTexture.strength)), r.emissiveFactor !== undefined && a !== or) {
			const d = r.emissiveFactor;
			o.emissive = new Z().setRGB(d[0], d[1], d[2], oi);
		}
		return r.emissiveTexture !== undefined && a !== or && c.push(t.assignTexture(o, "emissiveMap", r.emissiveTexture, Ve)), Promise.all(c).then(function() {
			const d = new a(o);
			return r.name && (d.name = r.name), Cn(d, r), t.associations.set(d, { materials: e }), r.extensions && Hr(n, d, r), d;
		});
	}
	createUniqueName(e) {
		const t = Tt.sanitizeNodeName(e || "");
		return t in this.nodeNamesUsed ? t + "_" + ++this.nodeNamesUsed[t] : (this.nodeNamesUsed[t] = 0, t);
	}
	loadGeometries(e) {
		const t = this, s = this.extensions, n = this.primitiveCache;
		function r(o) {
			return s[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o, t).then(function(l) {
				return Bx(l, o, t);
			});
		}
		const a = [];
		for (let o = 0, l = e.length; o < l; o++) {
			const c = e[o], h = EU(c), d = n[h];
			if (d) a.push(d.promise);
			else {
				let u;
				c.extensions && c.extensions[ut.KHR_DRACO_MESH_COMPRESSION] ? u = r(c) : u = Bx(new ot(), c, t);
				n[h] = {
					primitive: c,
					promise: u
				};
				a.push(u);
			}
		}
		return Promise.all(a);
	}
	loadMesh(e) {
		const t = this, s = this.json, n = this.extensions, r = s.meshes[e], a = r.primitives, o = [];
		for (let l = 0, c = a.length; l < c; l++) {
			const h = a[l].material === undefined ? yU(this.cache) : this.getDependency("material", a[l].material);
			o.push(h);
		}
		return o.push(t.loadGeometries(a)), Promise.all(o).then(function(l) {
			const c = l.slice(0, l.length - 1), h = l[l.length - 1], d = [];
			for (let f = 0, p = h.length; f < p; f++) {
				const A = h[f], m = a[f];
				let g;
				const x = c[f];
				if (m.mode === ys.TRIANGLES || m.mode === ys.TRIANGLE_STRIP || m.mode === ys.TRIANGLE_FAN || m.mode === undefined) g = r.isSkinnedMesh === true ? new Gy(A, x) : new Ce(A, x), g.isSkinnedMesh === true && g.normalizeSkinWeights(), m.mode === ys.TRIANGLE_STRIP ? g.geometry = Mx(g.geometry, Cy) : m.mode === ys.TRIANGLE_FAN && (g.geometry = Mx(g.geometry, Op));
				else if (m.mode === ys.LINES) g = new yr(A, x);
				else if (m.mode === ys.LINE_STRIP) g = new kA(A, x);
				else if (m.mode === ys.LINE_LOOP) g = new hI(A, x);
				else if (m.mode === ys.POINTS) g = new Fn(A, x);
				else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + m.mode);
				Object.keys(g.geometry.morphAttributes).length > 0 && wU(g, r);
				g.name = t.createUniqueName(r.name || "mesh_" + e);
				Cn(g, r);
				m.extensions && Hr(n, g, m);
				t.assignFinalMaterial(g);
				d.push(g);
			}
			for (let f = 0, p = d.length; f < p; f++) t.associations.set(d[f], {
				meshes: e,
				primitives: f
			});
			if (d.length === 1) return r.extensions && Hr(n, d[0], r), d[0];
			const u = new Gi();
			r.extensions && Hr(n, u, r);
			t.associations.set(u, { meshes: e });
			for (let f = 0, p = d.length; f < p; f++) u.add(d[f]);
			return u;
		});
	}
	loadCamera(e) {
		let t;
		const s = this.json.cameras[e], n = s[s.type];
		if (!n) {
			console.warn("THREE.GLTFLoader: Missing camera parameters.");
			return;
		}
		return s.type === "perspective" ? t = new gi(WC.radToDeg(n.yfov), n.aspectRatio || 1, n.znear || 1, n.zfar || 2e6) : s.type === "orthographic" && (t = new Ln(-n.xmag, n.xmag, n.ymag, -n.ymag, n.znear, n.zfar)), s.name && (t.name = this.createUniqueName(s.name)), Cn(t, s), Promise.resolve(t);
	}
	loadSkin(e) {
		const t = this.json.skins[e], s = [];
		for (let n = 0, r = t.joints.length; n < r; n++) s.push(this._loadNodeShallow(t.joints[n]));
		return t.inverseBindMatrices !== undefined ? s.push(this.getDependency("accessor", t.inverseBindMatrices)) : s.push(null), Promise.all(s).then(function(n) {
			const r = n.pop(), a = n, o = [], l = [];
			for (let c = 0, h = a.length; c < h; c++) {
				const d = a[c];
				if (d) {
					o.push(d);
					const u = new De();
					r !== null && u.fromArray(r.array, c * 16);
					l.push(u);
				} else console.warn("THREE.GLTFLoader: Joint \"%s\" could not be found.", t.joints[c]);
			}
			return new Sd(o, l);
		});
	}
	loadAnimation(e) {
		const t = this.json, s = this, n = t.animations[e], r = n.name ? n.name : "animation_" + e, a = [], o = [], l = [], c = [], h = [];
		for (let d = 0, u = n.channels.length; d < u; d++) {
			const f = n.channels[d], p = n.samplers[f.sampler], A = f.target, m = A.node, g = n.parameters !== undefined ? n.parameters[p.input] : p.input, x = n.parameters !== undefined ? n.parameters[p.output] : p.output;
			A.node !== undefined && (a.push(this.getDependency("node", m)), o.push(this.getDependency("accessor", g)), l.push(this.getDependency("accessor", x)), c.push(p), h.push(A));
		}
		return Promise.all([
			Promise.all(a),
			Promise.all(o),
			Promise.all(l),
			Promise.all(c),
			Promise.all(h)
		]).then(function(d) {
			const u = d[0], f = d[1], p = d[2], A = d[3], m = d[4], g = [];
			for (let x = 0, v = u.length; x < v; x++) {
				const y = u[x], S = f[x], w = p[x], C = A[x], M = m[x];
				if (y === undefined) continue;
				y.updateMatrix && y.updateMatrix();
				const E = s._createAnimationTracks(y, S, w, C, M);
				if (E) for (let _ = 0; _ < E.length; _++) g.push(E[_]);
			}
			return new Gp(r, undefined, g);
		});
	}
	createNodeMesh(e) {
		const t = this.json, s = this, n = t.nodes[e];
		return n.mesh === undefined ? null : s.getDependency("mesh", n.mesh).then(function(r) {
			const a = s._getNodeRef(s.meshCache, n.mesh, r);
			return n.weights !== undefined && a.traverse(function(o) {
				if (o.isMesh) for (let l = 0, c = n.weights.length; l < c; l++) o.morphTargetInfluences[l] = n.weights[l];
			}), a;
		});
	}
	loadNode(e) {
		const t = this.json, s = this, n = t.nodes[e], r = s._loadNodeShallow(e), a = [], o = n.children || [];
		for (let c = 0, h = o.length; c < h; c++) a.push(s.getDependency("node", o[c]));
		const l = n.skin === undefined ? Promise.resolve(null) : s.getDependency("skin", n.skin);
		return Promise.all([
			r,
			Promise.all(a),
			l
		]).then(function(c) {
			const h = c[0], d = c[1], u = c[2];
			u !== null && h.traverse(function(f) {
				f.isSkinnedMesh && f.bind(u, SU);
			});
			for (let f = 0, p = d.length; f < p; f++) h.add(d[f]);
			return h;
		});
	}
	_loadNodeShallow(e) {
		const t = this.json, s = this.extensions, n = this;
		if (this.nodeCache[e] !== undefined) return this.nodeCache[e];
		const r = t.nodes[e], a = r.name ? n.createUniqueName(r.name) : "", o = [], l = n._invokeOne(function(c) {
			return c.createNodeMesh && c.createNodeMesh(e);
		});
		return l && o.push(l), r.camera !== undefined && o.push(n.getDependency("camera", r.camera).then(function(c) {
			return n._getNodeRef(n.cameraCache, r.camera, c);
		})), n._invokeAll(function(c) {
			return c.createNodeAttachment && c.createNodeAttachment(e);
		}).forEach(function(c) {
			o.push(c);
		}), this.nodeCache[e] = Promise.all(o).then(function(c) {
			let h;
			if (r.isBone === true ? h = new NA() : c.length > 1 ? h = new Gi() : c.length === 1 ? h = c[0] : h = new It(), h !== c[0]) for (let d = 0, u = c.length; d < u; d++) h.add(c[d]);
			if (r.name && (h.userData.name = r.name, h.name = a), Cn(h, r), r.extensions && Hr(s, h, r), r.matrix !== undefined) {
				const d = new De();
				d.fromArray(r.matrix);
				h.applyMatrix4(d);
			} else r.translation !== undefined && h.position.fromArray(r.translation), r.rotation !== undefined && h.quaternion.fromArray(r.rotation), r.scale !== undefined && h.scale.fromArray(r.scale);
			return n.associations.has(h) || n.associations.set(h, {}), n.associations.get(h).nodes = e, h;
		}), this.nodeCache[e];
	}
	loadScene(e) {
		const t = this.extensions, s = this.json.scenes[e], n = this, r = new Gi();
		s.name && (r.name = n.createUniqueName(s.name));
		Cn(r, s);
		s.extensions && Hr(t, r, s);
		const a = s.nodes || [], o = [];
		for (let l = 0, c = a.length; l < c; l++) o.push(n.getDependency("node", a[l]));
		return Promise.all(o).then(function(l) {
			for (let h = 0, d = l.length; h < d; h++) r.add(l[h]);
			const c = (h) => {
				const d = new Map();
				for (const [u, f] of n.associations) (u instanceof fs || u instanceof Rt) && d.set(u, f);
				return h.traverse((u) => {
					const f = n.associations.get(u);
					f != null && d.set(u, f);
				}), d;
			};
			return n.associations = c(r), r;
		});
	}
	_createAnimationTracks(e, t, s, n, r) {
		const a = [], o = e.name ? e.name : e.uuid, l = [];
		Jn[r.path] === Jn.weights ? e.traverse(function(u) {
			u.morphTargetInfluences && l.push(u.name ? u.name : u.uuid);
		}) : l.push(o);
		let c;
		switch (Jn[r.path]) {
			case Jn.weights:
				c = Oo;
				break;
			case Jn.rotation:
				c = da;
				break;
			case Jn.position:
			case Jn.scale:
				c = fa;
				break;
			default:
				switch (s.itemSize) {
					case 1:
						c = Oo;
						break;
					case 2:
					case 3:
					default:
						c = fa;
						break;
				}
				break;
		}
		const h = n.interpolation !== undefined ? xU[n.interpolation] : Ro, d = this._getArrayFromAccessor(s);
		for (let u = 0, f = l.length; u < f; u++) {
			const p = new c(l[u] + "." + Jn[r.path], t.array, d, h);
			n.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(p);
			a.push(p);
		}
		return a;
	}
	_getArrayFromAccessor(e) {
		let t = e.array;
		if (e.normalized) {
			const s = km(t.constructor), n = new Float32Array(t.length);
			for (let r = 0, a = t.length; r < a; r++) n[r] = t[r] * s;
			t = n;
		}
		return t;
	}
	_createCubicSplineTrackInterpolant(e) {
		e.createInterpolant = function(t) {
			const s = this instanceof da ? vU : rE;
			return new s(this.times, this.values, this.getValueSize() / 3, t);
		};
		e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = true;
	}
}
function bU(i, e, t) {
	const s = e.attributes, n = new Vt();
	if (s.POSITION !== undefined) {
		const o = t.json.accessors[s.POSITION], l = o.min, c = o.max;
		if (l !== undefined && c !== undefined) {
			if (n.set(new b(l[0], l[1], l[2]), new b(c[0], c[1], c[2])), o.normalized) {
				const h = km(Io[o.componentType]);
				n.min.multiplyScalar(h);
				n.max.multiplyScalar(h);
			}
		} else {
			console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
			return;
		}
	} else return;
	const r = e.targets;
	if (r !== undefined) {
		const o = new b(), l = new b();
		for (let c = 0, h = r.length; c < h; c++) {
			const d = r[c];
			if (d.POSITION !== undefined) {
				const u = t.json.accessors[d.POSITION], f = u.min, p = u.max;
				if (f !== undefined && p !== undefined) {
					if (l.setX(Math.max(Math.abs(f[0]), Math.abs(p[0]))), l.setY(Math.max(Math.abs(f[1]), Math.abs(p[1]))), l.setZ(Math.max(Math.abs(f[2]), Math.abs(p[2]))), u.normalized) {
						const A = km(Io[u.componentType]);
						l.multiplyScalar(A);
					}
					o.max(l);
				} else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
			}
		}
		n.expandByVector(o);
	}
	i.boundingBox = n;
	const a = new bi();
	n.getCenter(a.center);
	a.radius = n.min.distanceTo(n.max) / 2;
	i.boundingSphere = a;
}
function Bx(i, e, t) {
	const s = e.attributes, n = [];
	function r(a, o) {
		return t.getDependency("accessor", a).then(function(l) {
			i.setAttribute(o, l);
		});
	}
	for (const a in s) {
		const o = Om[a] || a.toLowerCase();
		o in i.attributes || n.push(r(s[a], o));
	}
	if (e.indices !== undefined && !i.index) {
		const a = t.getDependency("accessor", e.indices).then(function(o) {
			i.setIndex(o);
		});
		n.push(a);
	}
	return mt.workingColorSpace !== oi && "COLOR_0" in s && console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`), Cn(i, e), bU(i, e, t), Promise.all(n).then(function() {
		return e.targets !== undefined ? _U(i, e.targets, t) : i;
	});
}
const xg = new WR().setWorkerLimit(1), yg = new Gs().setWorkerLimit(1), _g = new qR();
_g.setDRACOLoader(xg);
_g.setKTX2Loader(yg);
function TU() {
	xg.setDecoderPath(`${q.absolutePath}/assets/libs/draco/`);
	yg.setTranscoderPath(`${q.absolutePath}/assets/libs/basis/`);
	_g.setPath(`${q.absolutePath}/assets/gltf/`);
}
function IU() {
	xg.dispose();
	yg.dispose();
}
var ap, op, ao, Xr, dd, fd, wu, zm, aE, Eu, Qm;
const Fl = class {
	constructor() {
		te(this, zm);
		te(this, Eu);
		te(this, ao, new H());
		te(this, Xr, null);
		te(this, dd, true);
		te(this, fd, false);
		te(this, wu, new H());
		Oe(this, "boundWheel", ve(this, zm, aE).bind(this));
		Oe(this, "position", new H());
		Oe(this, "delta", new H());
		Oe(this, "velocity", new H());
		Oe(this, "isPinching", false);
	}
	init({ element: e = window } = {}) {
		et(this, Xr, e);
		et(this, dd, U(this, Xr) instanceof HTMLCanvasElement);
		et(this, fd, q.browser.name === "firefox");
		U(this, Xr).addEventListener("wheel", this.boundWheel, { passive: false });
		Q.on("webgl_prerender", ve(this, Eu, Qm), this);
	}
	dispose() {
		U(this, Xr).removeEventListener("wheel", this.boundWheel);
		Q.off("webgl_prerender", ve(this, Eu, Qm), this);
		et(this, Xr, null);
	}
};
ap = new WeakMap();
op = new WeakMap();
ao = new WeakMap();
Xr = new WeakMap();
dd = new WeakMap();
fd = new WeakMap();
wu = new WeakMap();
zm = new WeakSet();
aE = function(i) {
	U(this, dd) && (i.preventDefault(), i.stopPropagation());
	this.isPinching = i.ctrlKey;
	U(this, ao).set(i.deltaX, i.deltaY);
	U(this, fd) && i.deltaMode === 1 && U(this, ao).multiplyScalar(U(Fl, ap));
	this.position.add(U(this, ao));
	this.delta.copy(this.position).sub(U(this, wu));
	U(this, wu).copy(this.position);
	this.velocity.add(U(this, ao).copy(this.delta).multiplyScalar(.1));
	Q.emit("wheel", this);
};
Eu = new WeakSet();
Qm = function() {
	this.velocity.multiplyScalar(ie.frictionFPS(U(Fl, op)));
	this.velocity.clampScalar(-1, 1);
	this.velocity.length() < .001 && this.velocity.setScalar(0);
};
te(Fl, ap, 33);
te(Fl, op, .97);
let BU = Fl;
const Px = new BU();
var Gm, oE, Hm, lE;
class PU {
	constructor() {
		te(this, Gm);
		te(this, Hm);
		Oe(this, "boundKeyDown", ve(this, Gm, oE).bind(this));
		Oe(this, "boundKeyUp", ve(this, Hm, lE).bind(this));
	}
	init() {
		window.addEventListener("keydown", this.boundKeyDown);
		window.addEventListener("keyup", this.boundKeyUp);
	}
	dispose() {
		window.removeEventListener("keydown", this.boundKeyDown);
		window.removeEventListener("keyup", this.boundKeyUp);
	}
}
Gm = new WeakSet();
oE = function(i) {
	Q.emit("keydown", i);
};
Hm = new WeakSet();
lE = function(i) {
	Q.emit("keyup", i);
};
const Dx = new PU(), _i = {
	resolution: {
		value: new H(2, 2),
		global: true
	},
	resolutionUI: {
		value: new H(2, 2),
		global: true
	},
	aspect: {
		value: 1,
		global: true
	},
	time: {
		value: 0,
		global: true
	},
	dtRatio: {
		value: 1,
		global: true
	}
}, ya = new l2();
ya.setName("Global");
ya.add(_i.resolution);
ya.add(_i.resolutionUI);
ya.add(_i.aspect);
ya.add(_i.time);
ya.add(_i.dtRatio);
var vo, rc, $n, Vm, cE, pd, Wm, Ym, hE, Cu, qm;
class DU {
	constructor() {
		te(this, Vm);
		te(this, pd);
		te(this, Ym);
		te(this, Cu);
		te(this, vo, null);
		te(this, rc, null);
		te(this, $n, ve(this, Ym, hE).bind(this));
		Oe(this, "context", $h.getContext());
		Oe(this, "contextReady", null);
		Oe(this, "contextStarted", false);
		Oe(this, "preventSuspend", false);
		Oe(this, "preventResume", false);
		this.contextReady = new Promise((e, t) => {
			et(this, vo, {
				resolve: e,
				reject: t
			});
		});
	}
	init() {
		this.context = $h.getContext();
		ve(this, Vm, cE).call(this);
		Q.on("visibility_change", ve(this, Cu, qm), this);
	}
	suspend() {
		if (this.context.state === "running" && !this.preventSuspend) return this.context.suspend();
	}
	resume() {
		if (this.contextStarted && this.context.state === "suspended" && !this.preventResume) return this.context.resume();
	}
	dispose() {
		ve(this, pd, Wm).call(this);
		clearTimeout(U(this, rc));
		Q.off("visibility_change", ve(this, Cu, qm), this);
		U(this, vo).reject();
		this.contextReady = new Promise((e, t) => {
			et(this, vo, {
				resolve: e,
				reject: t
			});
		});
		this.context.close();
		this.contextStarted = false;
		$h.setContext(undefined);
		this.preventSuspend = false;
		this.preventResume = false;
	}
}
vo = new WeakMap();
rc = new WeakMap();
$n = new WeakMap();
Vm = new WeakSet();
cE = function() {
	$t.allowTouchStart = true;
	document.body.addEventListener("click", U(this, $n));
	Q.on("touch_end", U(this, $n));
	Q.on("keydown", U(this, $n));
};
pd = new WeakSet();
Wm = function() {
	$t.allowTouchStart = false;
	document.body.removeEventListener("click", U(this, $n));
	Q.off("touch_end", U(this, $n));
	Q.off("keydown", U(this, $n));
};
Ym = new WeakSet();
hE = async function() {
	try {
		if (await this.context.resume(), this.contextStarted) return;
		this.contextStarted = true;
		ve(this, pd, Wm).call(this);
		U(this, vo).resolve();
	} catch (i) {
		console.log("audio context error:", i);
	}
};
Cu = new WeakSet();
qm = function(i) {
	this.contextStarted && q.os.name === "ios" && (i ? et(this, rc, setTimeout(() => this.resume(), 500)) : (clearTimeout(U(this, rc)), this.suspend()));
};
const RU = new DU();
var ac, Xm, oc, Km, Jm, jm, Zm, Su, Mu, $m, sr, oo, Nl, Ns, Bo, bu, eA;
class UU {
	constructor(e) {
		te(this, bu);
		te(this, ac, null);
		te(this, Xm, 2);
		te(this, oc, 0);
		te(this, Km, 4);
		te(this, Jm, 5);
		te(this, jm, 30);
		te(this, Zm, 60);
		te(this, Su, .1);
		te(this, Mu, .6);
		te(this, $m, 4);
		te(this, sr, []);
		te(this, oo, 0);
		te(this, Nl, 0);
		te(this, Ns, 1);
		te(this, Bo, 0);
		et(this, ac, e);
	}
	get hasRun() {
		return U(this, Bo) !== 0;
	}
	get multiplier() {
		return U(this, Ns);
	}
	start() {
		this.stop();
		et(this, oc, Fe.time + U(this, Xm));
		et(this, Bo, U(this, oc));
		Q.on("webgl_average_fps_update", ve(this, bu, eA), this);
	}
	stop() {
		U(this, sr).length = 0;
		Q.off("webgl_average_fps_update", ve(this, bu, eA), this);
	}
}
ac = new WeakMap();
Xm = new WeakMap();
oc = new WeakMap();
Km = new WeakMap();
Jm = new WeakMap();
jm = new WeakMap();
Zm = new WeakMap();
Su = new WeakMap();
Mu = new WeakMap();
$m = new WeakMap();
sr = new WeakMap();
oo = new WeakMap();
Nl = new WeakMap();
Ns = new WeakMap();
Bo = new WeakMap();
bu = new WeakSet();
eA = function(i) {
	if (!(Fe.time < U(this, oc)) && q.visible && (U(this, sr).push(i), Fe.time - U(this, Bo) >= U(this, Km) && U(this, sr).length >= U(this, Jm))) {
		const e = U(this, sr).reduce((t, s) => t + s, 0) / U(this, sr).length;
		e < U(this, jm) && U(this, Ns) > U(this, Mu) ? (et(this, Ns, Math.max(U(this, Mu), U(this, Ns) - U(this, Su))), U(this, ac).setDPRMultiplier(U(this, Ns)), U(this, oo) === 1 && L0(this, Nl)._++, et(this, oo, -1)) : e >= U(this, Zm) && U(this, Ns) < 1 && (et(this, Ns, Math.min(1, U(this, Ns) + U(this, Su))), U(this, ac).setDPRMultiplier(U(this, Ns)), U(this, oo) === -1 && L0(this, Nl)._++, et(this, oo, 1));
		U(this, sr).length = 0;
		et(this, Bo, Fe.time);
		U(this, Nl) >= U(this, $m) && (console.warn("Adaptive DPR stopped."), this.stop());
	}
};
class Dc {
	constructor() {
		this.isPass = true;
		this.enabled = true;
		this.needsSwap = true;
		this.clear = false;
		this.renderToScreen = false;
	}
	setSize() {}
	render() {
		console.error("THREE.Pass: .render() must be implemented in derived pass.");
	}
	dispose() {}
}
const LU = new Ln(-1, 1, 1, -1, 0, 1);
class FU extends ot {
	constructor() {
		super();
		this.setAttribute("position", new nt([
			-1,
			3,
			0,
			-1,
			-1,
			0,
			3,
			-1,
			0
		], 3));
		this.setAttribute("uv", new nt([
			0,
			2,
			0,
			0,
			2,
			0
		], 2));
	}
}
const NU = new FU();
class uE {
	constructor(e) {
		this._mesh = new Ce(NU, e);
	}
	dispose() {
		this._mesh.geometry.dispose();
	}
	render(e) {
		e.render(this._mesh, LU);
	}
	get material() {
		return this._mesh.material;
	}
	set material(e) {
		this._mesh.material = e;
	}
}
class dE extends Dc {
	constructor(e, t, s = null, n = null, r = null) {
		super();
		this.scene = e;
		this.camera = t;
		this.overrideMaterial = s;
		this.clearColor = n;
		this.clearAlpha = r;
		this.clear = true;
		this.clearDepth = false;
		this.needsSwap = false;
		this._oldClearColor = new Z();
	}
	render(e, t, s) {
		const n = e.autoClear;
		e.autoClear = false;
		let r, a;
		this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial);
		this.clearColor !== null && (e.getClearColor(this._oldClearColor), e.setClearColor(this.clearColor, e.getClearAlpha()));
		this.clearAlpha !== null && (r = e.getClearAlpha(), e.setClearAlpha(this.clearAlpha));
		this.clearDepth == true && e.clearDepth();
		e.setRenderTarget(this.renderToScreen ? null : s);
		this.clear === true && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil);
		e.render(this.scene, this.camera);
		this.clearColor !== null && e.setClearColor(this._oldClearColor);
		this.clearAlpha !== null && e.setClearAlpha(r);
		this.overrideMaterial !== null && (this.scene.overrideMaterial = a);
		e.autoClear = n;
	}
}
const OU = {
	name: "CopyShader",
	uniforms: {
		tDiffuse: { value: null },
		opacity: { value: 1 }
	},
	vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
	fragmentShader: `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`
};
class kU extends Dc {
	constructor(e, t) {
		super();
		this.textureID = t !== undefined ? t : "tDiffuse";
		e instanceof fe ? (this.uniforms = e.uniforms, this.material = e) : e && (this.uniforms = UA.clone(e.uniforms), this.material = new fe({
			name: e.name !== undefined ? e.name : "unspecified",
			defines: Object.assign({}, e.defines),
			uniforms: this.uniforms,
			vertexShader: e.vertexShader,
			fragmentShader: e.fragmentShader
		}));
		this.fsQuad = new uE(this.material);
	}
	render(e, t, s) {
		this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = s.texture);
		this.fsQuad.material = this.material;
		this.renderToScreen ? (e.setRenderTarget(null), this.fsQuad.render(e)) : (e.setRenderTarget(t), this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this.fsQuad.render(e));
	}
	dispose() {
		this.material.dispose();
		this.fsQuad.dispose();
	}
}
class Rx extends Dc {
	constructor(e, t) {
		super();
		this.scene = e;
		this.camera = t;
		this.clear = true;
		this.needsSwap = false;
		this.inverse = false;
	}
	render(e, t, s) {
		const n = e.getContext(), r = e.state;
		r.buffers.color.setMask(false);
		r.buffers.depth.setMask(false);
		r.buffers.color.setLocked(true);
		r.buffers.depth.setLocked(true);
		let a, o;
		this.inverse ? (a = 0, o = 1) : (a = 1, o = 0);
		r.buffers.stencil.setTest(true);
		r.buffers.stencil.setOp(n.REPLACE, n.REPLACE, n.REPLACE);
		r.buffers.stencil.setFunc(n.ALWAYS, a, 4294967295);
		r.buffers.stencil.setClear(o);
		r.buffers.stencil.setLocked(true);
		e.setRenderTarget(s);
		this.clear && e.clear();
		e.render(this.scene, this.camera);
		e.setRenderTarget(t);
		this.clear && e.clear();
		e.render(this.scene, this.camera);
		r.buffers.color.setLocked(false);
		r.buffers.depth.setLocked(false);
		r.buffers.color.setMask(true);
		r.buffers.depth.setMask(true);
		r.buffers.stencil.setLocked(false);
		r.buffers.stencil.setFunc(n.EQUAL, 1, 4294967295);
		r.buffers.stencil.setOp(n.KEEP, n.KEEP, n.KEEP);
		r.buffers.stencil.setLocked(true);
	}
}
class zU extends Dc {
	constructor() {
		super();
		this.needsSwap = false;
	}
	render(e) {
		e.state.buffers.stencil.setLocked(false);
		e.state.buffers.stencil.setTest(false);
	}
}
class QU {
	constructor(e, t) {
		if (this.renderer = e, this._pixelRatio = e.getPixelRatio(), t === undefined) {
			const s = e.getSize(new H());
			this._width = s.width;
			this._height = s.height;
			t = new vt(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: Mi });
			t.texture.name = "EffectComposer.rt1";
		} else this._width = t.width, this._height = t.height;
		this.renderTarget1 = t;
		this.renderTarget2 = t.clone();
		this.renderTarget2.texture.name = "EffectComposer.rt2";
		this.writeBuffer = this.renderTarget1;
		this.readBuffer = this.renderTarget2;
		this.renderToScreen = true;
		this.passes = [];
		this.copyPass = new kU(OU);
		this.copyPass.material.blending = qt;
		this.clock = new Zy();
	}
	swapBuffers() {
		const e = this.readBuffer;
		this.readBuffer = this.writeBuffer;
		this.writeBuffer = e;
	}
	addPass(e) {
		this.passes.push(e);
		e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
	}
	insertPass(e, t) {
		this.passes.splice(t, 0, e);
		e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
	}
	removePass(e) {
		const t = this.passes.indexOf(e);
		t !== -1 && this.passes.splice(t, 1);
	}
	isLastEnabledPass(e) {
		for (let t = e + 1; t < this.passes.length; t++) if (this.passes[t].enabled) return false;
		return true;
	}
	render(e) {
		e === undefined && (e = this.clock.getDelta());
		const t = this.renderer.getRenderTarget();
		let s = false;
		for (let n = 0, r = this.passes.length; n < r; n++) {
			const a = this.passes[n];
			if (a.enabled !== false) {
				if (a.renderToScreen = this.renderToScreen && this.isLastEnabledPass(n), a.render(this.renderer, this.writeBuffer, this.readBuffer, e, s), a.needsSwap) {
					if (s) {
						const o = this.renderer.getContext(), l = this.renderer.state.buffers.stencil;
						l.setFunc(o.NOTEQUAL, 1, 4294967295);
						this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, e);
						l.setFunc(o.EQUAL, 1, 4294967295);
					}
					this.swapBuffers();
				}
				Rx !== undefined && (a instanceof Rx ? s = true : a instanceof zU && (s = false));
			}
		}
		this.renderer.setRenderTarget(t);
	}
	reset(e) {
		if (e === undefined) {
			const t = this.renderer.getSize(new H());
			this._pixelRatio = this.renderer.getPixelRatio();
			this._width = t.width;
			this._height = t.height;
			e = this.renderTarget1.clone();
			e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
		}
		this.renderTarget1.dispose();
		this.renderTarget2.dispose();
		this.renderTarget1 = e;
		this.renderTarget2 = e.clone();
		this.writeBuffer = this.renderTarget1;
		this.readBuffer = this.renderTarget2;
	}
	setSize(e, t) {
		this._width = e;
		this._height = t;
		const s = this._width * this._pixelRatio, n = this._height * this._pixelRatio;
		this.renderTarget1.setSize(s, n);
		this.renderTarget2.setSize(s, n);
		for (let r = 0; r < this.passes.length; r++) this.passes[r].setSize(s, n);
	}
	setPixelRatio(e) {
		this._pixelRatio = e;
		this.setSize(this._width, this._height);
	}
	dispose() {
		this.renderTarget1.dispose();
		this.renderTarget2.dispose();
		this.copyPass.dispose();
	}
}
class tA extends QU {
	constructor({ renderer: e = Je.webgl, renderTarget: t = undefined, autoResize: s = true, renderToScreen: n = false, depthTexture: r = false, scene: a = null } = {}) {
		super(e, t);
		this.renderToScreen = n;
		r && (this.writeBuffer.depthTexture = new Fo(), this.readBuffer.depthTexture = new Fo());
		s && (this._autoResize(), Q.on("resize", this._autoResize, this));
		a != null && a.camera && (this.addPass(new dE(a, a.camera)), a.composer = this);
	}
	_autoResize() {
		this.setSize(_i.resolution.value.x, _i.resolution.value.y);
	}
	addPass(e) {
		var t;
		super.addPass(e);
		(t = e.scene) != null && t.camera && (e.scene.composer = this);
		this.passes.sort((s, n) => {
			const r = [s, n].map((a) => a.isGammaCorrectionPass ? 1 : 0);
			return r[0] - r[1];
		});
	}
	dispose() {
		Q.off("resize", this._autoResize, this);
		this.passes.forEach((e) => {
			var t, s, n;
			(s = (t = e.scene) == null ? undefined : t.dispose) == null || s.call(t);
			(n = e.dispose) == null || n.call(e);
		});
		this.passes = [];
		super.dispose();
	}
}
const ml = new Ln(-1, 1, 1, -1, 0, 1), Ux = Si.createDummyRT();
class Fd extends Dc {
	constructor() {
		super();
		this.isPostprocessingPass = true;
		this._effectComposer = new E2(Je.webgl, { frameBufferType: Mi });
		this._effectComposer.inputBuffer.dispose();
		this._effectComposer.outputBuffer.dispose();
		this._effectComposer.inputBuffer = Ux;
		this._effectComposer.outputBuffer = Ux;
		this._effectComposer.autoRenderToScreen = false;
	}
	setSize(e, t) {
		for (const s of this._effectComposer.passes) s.setSize(e, t);
	}
	render(e, t, s, n) {
		this._effectComposer.inputBuffer = s;
		this._effectComposer.outputBuffer = t;
		this._effectComposer.render(n);
	}
	addGammaCorrection() {
		const e = new Or(ml);
		return e.renderToScreen = true, e.fullscreenMaterial.encodeOutput = true, this._effectComposer.addPass(e), this;
	}
	addFXAA() {
		const e = new Or(ml, new PB());
		return e.renderToScreen = true, e.fullscreenMaterial.encodeOutput = true, this._effectComposer.addPass(e), this;
	}
	addSMAA(e = {}) {
		var t;
		const s = new Or(ml, new XB({ preset: so[((t = e.quality) == null ? undefined : t.toUpperCase()) || "HIGH"] }));
		return s.renderToScreen = true, s.fullscreenMaterial.encodeOutput = true, this._effectComposer.addPass(s), this;
	}
	addKawaseBlur(e = {}) {
		const t = new Id(e);
		return t.blurMaterial.kernelSize = typeof e.kernelSize == "number" ? e.kernelSize : fr.MEDIUM, this._effectComposer.addPass(t), this;
	}
	addGaussianBlur(e = {}) {
		const t = new iP(e);
		return this._effectComposer.addPass(t), this;
	}
	addBloom(e = {}) {
		const t = new Or(ml, new n_({
			...e,
			mipmapBlur: true
		}));
		return t.fullscreenMaterial.encodeOutput = false, this._effectComposer.addPass(t), this;
	}
	addSelectiveBloom({ scene: e, objects: t, sceneDepthTexture: s, options: n = {} } = {}) {
		if (!e || !t || !s) throw new Error("Selective Bloom requires scene, objects and depth texture.");
		const r = new kB(e, e.camera, {
			...n,
			mipmapBlur: true
		});
		r.selection.set(t.length ? t : [t]);
		const a = new Or(ml, r);
		return a.needsDepthTexture = false, a.setDepthTexture(s), a.fullscreenMaterial.encodeOutput = false, this._effectComposer.addPass(a), this;
	}
	addGodRays({ camera: e, lightSource: t, sceneDepthTexture: s, options: n = {} } = {}) {
		if (!e || !t || !s) throw new Error("Godrays requires scene camera, light source and depth texture.");
		const r = new Or(e, new FB(e, t, {
			kernelSize: fr.SMALL,
			...n
		}));
		return r.needsDepthTexture = false, r.setDepthTexture(s), r.effects[0].blurPass.kernelSize = n.kernelSize || fr.SMALL, r.fullscreenMaterial.encodeOutput = false, this._effectComposer.addPass(r), this;
	}
	addDOF(e, t, s = {}) {
		if (!e || !t) throw new Error("DOF requires scene camera and depth texture.");
		const n = new Or(e, new TB(e, {
			resolutionScale: .5,
			worldFocusDistance: 4,
			worldFocusRange: 10,
			bokehScale: 5,
			...s
		}));
		return s.cameraTarget && (n.effects[0].target = e.target), n.needsDepthTexture = false, n.setDepthTexture(t), n.fullscreenMaterial.encodeOutput = false, this._effectComposer.addPass(n), this;
	}
	dispose() {
		const e = {
			depthTexture: null,
			dispose: () => {}
		};
		this._effectComposer.inputBuffer = e;
		this._effectComposer.outputBuffer = e;
		this._effectComposer.dispose();
	}
}
nn.enabled = true;
var iA, fE, sA, pE, nA, mE, lc, Tu, md, rA, Ad, aA, cc, gd, oA, AE;
class GU {
	constructor() {
		te(this, iA);
		te(this, sA);
		te(this, nA);
		te(this, lc);
		te(this, md);
		te(this, Ad);
		te(this, cc);
		te(this, oA);
		Oe(this, "canvasCnt", null);
		Oe(this, "canvasNode", null);
		Oe(this, "interactionNode", null);
		Oe(this, "fingers", 1);
		Oe(this, "active", false);
		Oe(this, "renderer", Je);
		Oe(this, "audio", RU);
		Oe(this, "initialDPR", 1);
		Oe(this, "currentDPR", 1);
		Oe(this, "adaptiveDPR", null);
		Oe(this, "uniforms", _i);
		Oe(this, "UBO", ya);
		Oe(this, "composer", null);
		Oe(this, "renderPass", null);
	}
	async init({ canvasCnt: e, shadowMap: t, relativePath: s, shadowMapType: n, interactionNode: r, fingers: a = 1, contextMenu: o = false, DPR: l = 1, audioContext: c = false, adaptiveDPR: h = true } = {}) {
		await tu.init();
		ve(this, iA, fE).call(this, s);
		this.canvasCnt = e;
		ve(this, sA, pE).call(this, {
			shadowMap: t,
			shadowMapType: n
		});
		q.query.renderinfo !== null && tu.showRenderInfo(this.canvasCnt);
		ve(this, nA, mE).call(this);
		this.initialDPR = l;
		this.adaptiveDPR = h ? new UU(this) : null;
		this.setDPRMultiplier();
		this.fingers = a;
		this.interactionNode = r || this.renderer.domElement;
		$t.init({
			element: this.interactionNode,
			fingers: this.fingers,
			contextMenu: o
		});
		Px.init({ element: this.interactionNode });
		Dx.init();
		c && this.audio.init();
		ve(this, oA, AE).call(this);
	}
	setDPRMultiplier(e = 1) {
		this.currentDPR = this.initialDPR * e;
		Q.emit("resize", q.screen.w, q.screen.h);
	}
	setDevScene(e) {
		this.setRenderScene(e);
		ve(this, cc, gd).call(this, true);
	}
	setRenderScene(e) {
		this.renderPass.scene = e;
		this.renderPass.camera = e.camera;
		e.composer = this.composer;
	}
	dispose({ audios: e = true, geometries: t = true, textures: s = true, gltf: n = true, threeCache: r = true, renderer: a = false, input: o = false, audioContext: l = false } = {}) {
		var c;
		e && sR();
		t && ER();
		s && VR();
		n && IU();
		r && nn.clear();
		a && (tu.hideRenderInfo(), this.active = false, (c = this.adaptiveDPR) == null || c.stop(), Q.off("resize", ve(this, lc, Tu), this), Q.off("webgl_prerender", ve(this, md, rA), this), Q.off("webgl_render", ve(this, Ad, aA), this), Q.off("webgl_render_active", ve(this, cc, gd), this), this.composer.dispose(), this.composer = null, this.renderPass = null, this.canvasCnt.removeChild(this.canvasNode), this.canvasCnt = null, this.canvasNode = null, this.renderer.dispose());
		o && ($t.dispose(), Px.dispose(), Dx.dispose(), this.interactionNode = null);
		l && this.audio.dispose();
	}
}
iA = new WeakSet();
fE = function(i) {
	q.setRelativePath(i || "");
	nR();
	wR();
	HR();
	TU();
};
sA = new WeakSet();
pE = function({ shadowMap: i, shadowMapType: e } = {}) {
	this.renderer.init({
		shadowMap: i,
		shadowMapType: e
	});
	this.renderer.info.autoReset = false;
	{
		const t = document.createElement("div");
		t.attachShadow({ mode: "closed" }).append(this.renderer.domElement);
		this.canvasNode = t;
	}
	this.canvasCnt.prepend(this.canvasNode);
	In.detectSupport(this.renderer.webgl);
};
nA = new WeakSet();
mE = function() {
	ve(this, lc, Tu).call(this, q.screen.w, q.screen.h);
	Q.on("resize", ve(this, lc, Tu), this);
	Q.on("webgl_prerender", ve(this, md, rA), this);
	Q.on("webgl_render", ve(this, Ad, aA), this);
	Q.on("webgl_render_active", ve(this, cc, gd), this);
};
lc = new WeakSet();
Tu = function(i, e) {
	_i.resolution.value.set(i, e).multiplyScalar(this.currentDPR).floor();
	_i.aspect.value = _i.resolution.value.x / _i.resolution.value.y;
	_i.resolutionUI.value.set(i, e);
	this.renderer.webgl.setSize(_i.resolution.value.x, _i.resolution.value.y, false);
	this.renderer.domElement.style.width = `${i}px`;
	this.renderer.domElement.style.height = `${e}px`;
};
md = new WeakSet();
rA = function(i) {
	_i.time.value = i;
	_i.dtRatio.value = ie.deltaRatio();
};
Ad = new WeakSet();
aA = function(i, e) {
	var t, s;
	this.active && ((t = this.renderer.info) == null || t.reset(), (s = this.composer) == null || s.render(e));
};
cc = new WeakSet();
gd = function(i) {
	var e;
	i && !((e = this.adaptiveDPR) != null && e.hasRun) && this.adaptiveDPR.start();
	this.active = i;
};
oA = new WeakSet();
AE = function() {
	this.composer = new tA({ renderToScreen: true });
	const i = new Jo();
	this.renderPass = new dE(i, i.camera, undefined, this.renderer.clearColor, this.renderer.clearAlpha);
	this.composer.addPass(this.renderPass);
	const e = new Fd().addSMAA({ quality: "high" });
	e.isGammaCorrectionPass = true;
	this.composer.addPass(e);
};
const he = new GU();
var Kr, sn, xo, en, er, js, bn, lA, Iu, hc, uc, Bu, Mn, nr, Pu, cA, Du, hA, Ru, uA, Uu, dA, Lu, fA;
class HU {
	constructor({ camera: e = null, volume: t = 1, muted: s = true } = {}) {
		te(this, uc);
		te(this, Mn);
		te(this, Pu);
		te(this, Du);
		te(this, Ru);
		te(this, Uu);
		te(this, Lu);
		te(this, Kr, null);
		te(this, sn, 1);
		te(this, xo, 0);
		te(this, en, true);
		te(this, er, q.visible);
		te(this, js, new KI());
		te(this, bn, new Map());
		te(this, lA, .1);
		te(this, Iu, 0);
		te(this, hc, false);
		et(this, Kr, e);
		U(this, Kr) && U(this, Kr).add(U(this, js));
		et(this, sn, t);
		et(this, en, s);
		U(this, js).setMasterVolume(U(this, xo));
		Q.on("visibility_change", ve(this, Pu, cA), this);
		Q.on("webgl_audio_mute_toggle", ve(this, Du, hA), this);
		Q.on("webgl_audio_global_volume", ve(this, Ru, uA), this);
		Q.on("webgl_prerender", ve(this, Uu, dA), this);
		he.audio.contextReady.then(() => {
			U(this, en) && Q.emit("webgl_audio_mute_toggle");
			ve(this, Mn, nr).call(this, U(this, sn));
		}).catch(() => {
			console.warn("audio failed to set volume");
		});
	}
	get muted() {
		return U(this, en);
	}
	addAudio({ name: e = "default", url: t, volume: s = 1, autoPlay: n = false, loop: r = false, playbackRate: a = 1, offset: o = 0, sync: l = false, syncOffset: c = 0, minTimeBetweenPlays: h = 0 } = {}) {
		return ve(this, Lu, fA).call(this, {
			name: e,
			url: t,
			volume: s,
			autoPlay: n,
			loop: r,
			playbackRate: a,
			offset: o,
			sync: l,
			syncOffset: c,
			minTimeBetweenPlays: h
		});
	}
	addPositionalAudio({ name: e = "default", url: t, volume: s = 1, autoPlay: n = true, loop: r = true, playbackRate: a = 1, offset: o = 0, sync: l = false, syncOffset: c = 0, minTimeBetweenPlays: h = 0, refDistance: d = 1, rolloffFactor: u = 1, distanceModel: f = "inverse", maxDistance: p = 1e4, directionalCone: A = [
		360,
		0,
		0
	] } = {}) {
		return ve(this, Lu, fA).call(this, {
			name: e,
			url: t,
			volume: s,
			autoPlay: n,
			loop: r,
			playbackRate: a,
			offset: o,
			sync: l,
			syncOffset: c,
			minTimeBetweenPlays: h,
			positional: {
				refDistance: d,
				rolloffFactor: u,
				distanceModel: f,
				maxDistance: p,
				directionalCone: A
			}
		});
	}
	playAudio(e = "default", t = 0) {
		const s = U(this, bn).get(e);
		!s || !ve(this, uc, Bu).call(this) || Fe.time - s._timeLastPlayed > s._minTimeBetweenPlays && (s._timeLastPlayed = Fe.time, s.stop().play(t));
	}
	setAudioVolume(e = "default", t = 1) {
		const s = U(this, bn).get(e);
		s && (s.individualVolume = t, s.setVolume(s.individualVolume));
	}
	async dispose({ delay: e = 0, duration: t = .35 } = {}) {
		Q.off("webgl_audio_global_volume", ve(this, Ru, uA), this);
		e > 0 && await Sc.wait(e);
		et(this, sn, 0);
		ve(this, Mn, nr).call(this, U(this, sn));
		t > 0 && await Sc.wait(t);
		Q.off("visibility_change", ve(this, Pu, cA), this);
		Q.off("webgl_audio_mute_toggle", ve(this, Du, hA), this);
		Q.off("webgl_prerender", ve(this, Uu, dA), this);
		U(this, js) && (U(this, Kr) && U(this, Kr).remove(U(this, js)), U(this, js).gain.disconnect(he.audio.context.destination));
		et(this, js, null);
		U(this, bn).clear();
		et(this, hc, true);
	}
}
Kr = new WeakMap();
sn = new WeakMap();
xo = new WeakMap();
en = new WeakMap();
er = new WeakMap();
js = new WeakMap();
bn = new WeakMap();
lA = new WeakMap();
Iu = new WeakMap();
hc = new WeakMap();
uc = new WeakSet();
Bu = function() {
	return he.audio.context.state === "running";
};
Mn = new WeakSet();
nr = function(i = 1) {
	let e = i;
	(!U(this, er) || U(this, en)) && (e = 0);
	e !== U(this, xo) && (et(this, xo, e), U(this, js).gain.gain.setTargetAtTime(U(this, xo), Math.max(.1, he.audio.context.currentTime), .35));
};
Pu = new WeakSet();
cA = function(i) {
	i ? U(this, er) || (et(this, er, true), ve(this, Mn, nr).call(this, U(this, sn))) : U(this, er) && (et(this, er, false), ve(this, Mn, nr).call(this, 0));
};
Du = new WeakSet();
hA = function() {
	et(this, en, !U(this, en));
	U(this, en) ? ve(this, Mn, nr).call(this, 0) : ve(this, Mn, nr).call(this, U(this, sn));
	Q.emit("webgl_audio_update_mute", U(this, en));
};
Ru = new WeakSet();
uA = function(i = 1) {
	et(this, sn, i);
	ve(this, Mn, nr).call(this, U(this, sn));
};
Uu = new WeakSet();
dA = function() {
	if (!U(this, er) || !ve(this, uc, Bu).call(this)) return;
	const i = Fe.time - he.audio.context.currentTime, e = Math.abs(i - U(this, Iu)) > U(this, lA);
	U(this, bn).forEach((t) => {
		t && e && t._animationSync && (t.pause(), t._progress = (Fe.time + t._animationSyncOffset) * t.playbackRate % (t.duration || t.buffer.duration), t.play());
	});
	e && et(this, Iu, i);
};
Lu = new WeakSet();
fA = async function({ name: i, url: e, volume: t, autoPlay: s, loop: n, playbackRate: r, offset: a, sync: o, syncOffset: l, minTimeBetweenPlays: c, positional: h = null } = {}) {
	if (U(this, bn).has(i)) throw new Error(`audio ${i} already exists`);
	U(this, bn).set(i, null);
	try {
		const d = await Ow.load(e);
		if (!d || U(this, hc)) return;
		const u = new (h ? jI : $y)(U(this, js));
		return u.setBuffer(d), u.setLoop(n), u.setPlaybackRate(r), u.offset = a, u._animationSync = o, u._animationSyncOffset = l, u._minTimeBetweenPlays = c, u._timeLastPlayed = 0, h && (u.setRefDistance(h.refDistance), u.setRolloffFactor(h.rolloffFactor), u.setDistanceModel(h.distanceModel), u.setMaxDistance(h.maxDistance), u.setDirectionalCone(...h.directionalCone)), u.individualVolume = t, u.setVolume(u.individualVolume), s && he.audio.contextReady.then(() => {
			ve(this, uc, Bu).call(this) && !U(this, hc) && u.play();
		}).catch(() => {
			console.warn(`audio ${i} failed to play`);
		}), U(this, bn).set(i, u), u;
	} catch (d) {
		console.log(d);
	}
};
class VU extends _r {
	constructor(e = {}) {
		super({
			name: "FLUID_CLEAR",
			uniforms: {
				texelSize: { value: new H() },
				uTexture: { value: null },
				value: { value: e.pressureDissipation }
			},
			vertexShader: `
                precision ${e.highPrecision} float;

                attribute vec3 position;
                attribute vec2 uv;

                varying vec2 vUv;

                void main () {
                    vUv = uv;
                    gl_Position = vec4(position, 1.0);
                }
            `,
			fragmentShader: `
                precision ${e.mediumPrecision} float;
                precision ${e.mediumPrecision} sampler2D;

                uniform sampler2D uTexture;
                uniform float value;

                varying highp vec2 vUv;

                void main () {
                    gl_FragColor.rgb = value * texture2D(uTexture, vUv).rgb;
                    gl_FragColor.a = 1.0;
                }
            `,
			depthTest: false,
			depthWrite: false
		});
	}
}
class WU extends _r {
	constructor(e = {}) {
		super({
			name: "FLUID_SPLAT",
			uniforms: {
				texelSize: { value: new H() },
				uTarget: { value: null },
				aspectRatio: { value: 1 },
				color: { value: new b() },
				point: { value: new H() },
				prevPoint: { value: new H() },
				radius: { value: 1 },
				isDye: { value: false }
			},
			vertexShader: `
                precision ${e.highPrecision} float;

                attribute vec3 position;
                attribute vec2 uv;

                varying vec2 vUv;

                void main () {
                    vUv = uv;
                    gl_Position = vec4(position, 1.0);
                }
            `,
			fragmentShader: `
                precision ${e.highPrecision} float;
                precision ${e.highPrecision} sampler2D;

                ${e.splatMode === 1 ? "#define SPLAT_DOT" : ""}

                uniform sampler2D uTarget;
                uniform float aspectRatio;
                uniform vec3 color;
                uniform vec2 point;
                uniform vec2 prevPoint;
                uniform float radius;
                uniform bool isDye;

                varying vec2 vUv;

                float line(vec2 uv, vec2 point1, vec2 point2) {
                    vec2 pa = uv - point1, ba = point2 - point1;
                    pa.x *= aspectRatio;
                    ba.x *= aspectRatio;
                    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
                    return length(pa - ba * h);
                }

                float cubicIn(float t) {
                    return t * t * t;
                }

                void main () {
                    #ifdef SPLAT_DOT
                        vec2 p = vUv - point.xy;
                        p.x *= aspectRatio;
                        vec3 splat = exp(-dot(p, p) / (radius / 50.0)) * color; // vec3 splat = exp(-dot(p, p) / radius) * color;
                    #else
                        vec3 splat = cubicIn(clamp(1.0 - line(vUv, prevPoint.xy, point.xy) / radius, 0.0, 1.0)) * color;
                    #endif

                    vec3 base = texture2D(uTarget, vUv).xyz;
                    vec3 result = base + splat;
                    if (isDye) result = clamp(result, vec3(0.0), vec3(1.0));

                    gl_FragColor = vec4(result, 1.0);
                }
            `,
			depthTest: false,
			depthWrite: false
		});
	}
}
class YU extends _r {
	constructor(e = {}) {
		super({
			name: "FLUID_CURL",
			uniforms: {
				texelSize: { value: new H() },
				uVelocity: { value: null }
			},
			vertexShader: `
                precision ${e.highPrecision} float;

                attribute vec3 position;
                attribute vec2 uv;

                uniform vec2 texelSize;

                varying vec2 vL;
                varying vec2 vR;
                varying vec2 vT;
                varying vec2 vB;

                void main () {
                    vL = uv - vec2(texelSize.x, 0.0);
                    vR = uv + vec2(texelSize.x, 0.0);
                    vT = uv + vec2(0.0, texelSize.y);
                    vB = uv - vec2(0.0, texelSize.y);
                    gl_Position = vec4(position, 1.0);
                }
            `,
			fragmentShader: `
                precision ${e.mediumPrecision} float;
                precision ${e.mediumPrecision} sampler2D;

                uniform sampler2D uVelocity;

                varying highp vec2 vL;
                varying highp vec2 vR;
                varying highp vec2 vT;
                varying highp vec2 vB;

                void main () {
                    float L = texture2D(uVelocity, vL).y;
                    float R = texture2D(uVelocity, vR).y;
                    float T = texture2D(uVelocity, vT).x;
                    float B = texture2D(uVelocity, vB).x;
                    float vorticity = R - L - T + B;
                    gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
                }
            `,
			depthTest: false,
			depthWrite: false
		});
	}
}
class qU extends _r {
	constructor(e = {}) {
		super({
			name: "FLUID_VORTICITY",
			uniforms: {
				texelSize: { value: new H() },
				uVelocity: { value: null },
				uCurl: { value: null },
				curl: { value: e.curlStrength },
				dt: { value: 1 / 60 }
			},
			vertexShader: `
                precision ${e.highPrecision} float;

                attribute vec3 position;
                attribute vec2 uv;

                uniform vec2 texelSize;

                varying vec2 vUv;
                varying vec2 vL;
                varying vec2 vR;
                varying vec2 vT;
                varying vec2 vB;

                void main () {
                    vUv = uv;
                    vL = vUv - vec2(texelSize.x, 0.0);
                    vR = vUv + vec2(texelSize.x, 0.0);
                    vT = vUv + vec2(0.0, texelSize.y);
                    vB = vUv - vec2(0.0, texelSize.y);
                    gl_Position = vec4(position, 1.0);
                }
            `,
			fragmentShader: `
                precision ${e.highPrecision} float;
                precision ${e.highPrecision} sampler2D;

                uniform sampler2D uVelocity;
                uniform sampler2D uCurl;
                uniform float curl;
                uniform float dt;

                varying vec2 vUv;
                varying vec2 vL;
                varying vec2 vR;
                varying vec2 vT;
                varying vec2 vB;

                void main () {
                    float L = texture2D(uCurl, vL).x;
                    float R = texture2D(uCurl, vR).x;
                    float T = texture2D(uCurl, vT).x;
                    float B = texture2D(uCurl, vB).x;
                    float C = texture2D(uCurl, vUv).x;
                    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
                    force /= length(force) + 0.0001;
                    force *= curl * C;
                    force.y *= -1.0;
                    vec2 vel = texture2D(uVelocity, vUv).xy;
                    gl_FragColor = vec4(vel + force * dt, 0.0, 1.0);
                }
            `,
			depthTest: false,
			depthWrite: false
		});
	}
}
class XU extends _r {
	constructor(e = {}) {
		super({
			name: "FLUID_DIVERGENCE",
			uniforms: {
				texelSize: { value: new H() },
				uVelocity: { value: null }
			},
			vertexShader: `
                precision ${e.highPrecision} float;

                attribute vec3 position;
                attribute vec2 uv;

                uniform vec2 texelSize;

                varying vec2 vUv;
                varying vec2 vL;
                varying vec2 vR;
                varying vec2 vT;
                varying vec2 vB;

                void main () {
                    vUv = uv;
                    vL = vUv - vec2(texelSize.x, 0.0);
                    vR = vUv + vec2(texelSize.x, 0.0);
                    vT = vUv + vec2(0.0, texelSize.y);
                    vB = vUv - vec2(0.0, texelSize.y);
                    gl_Position = vec4(position, 1.0);
                }
            `,
			fragmentShader: `
                precision ${e.mediumPrecision} float;
                precision ${e.mediumPrecision} sampler2D;
                ${e.borders ? "#define LIMIT_BORDERS" : ""}

                uniform sampler2D uVelocity;

                varying highp vec2 vUv;
                varying highp vec2 vL;
                varying highp vec2 vR;
                varying highp vec2 vT;
                varying highp vec2 vB;

                void main () {
                    float L = texture2D(uVelocity, vL).x;
                    float R = texture2D(uVelocity, vR).x;
                    float T = texture2D(uVelocity, vT).y;
                    float B = texture2D(uVelocity, vB).y;
                    vec2 C = texture2D(uVelocity, vUv).xy;

                    #ifdef LIMIT_BORDERS
                        if (vL.x < 0.0) { L = -C.x; }
                        if (vR.x > 1.0) { R = -C.x; }
                        if (vT.y > 1.0) { T = -C.y; }
                        if (vB.y < 0.0) { B = -C.y; }
                    #endif

                    float div = 0.5 * (R - L + T - B);
                    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
                }
            `,
			depthTest: false,
			depthWrite: false
		});
	}
}
class KU extends _r {
	constructor(e = {}) {
		super({
			name: "FLUID_PRESSURE",
			uniforms: {
				texelSize: { value: new H() },
				uPressure: { value: null },
				uDivergence: { value: null }
			},
			vertexShader: `
                precision ${e.highPrecision} float;

                attribute vec3 position;
                attribute vec2 uv;

                uniform vec2 texelSize;

                varying vec2 vUv;
                varying vec2 vL;
                varying vec2 vR;
                varying vec2 vT;
                varying vec2 vB;

                void main () {
                    vUv = uv;
                    vL = vUv - vec2(texelSize.x, 0.0);
                    vR = vUv + vec2(texelSize.x, 0.0);
                    vT = vUv + vec2(0.0, texelSize.y);
                    vB = vUv - vec2(0.0, texelSize.y);
                    gl_Position = vec4(position, 1.0);
                }
            `,
			fragmentShader: `
                precision ${e.mediumPrecision} float;
                precision ${e.mediumPrecision} sampler2D;

                uniform sampler2D uPressure;
                uniform sampler2D uDivergence;

                varying highp vec2 vUv;
                varying highp vec2 vL;
                varying highp vec2 vR;
                varying highp vec2 vT;
                varying highp vec2 vB;

                void main () {
                    float L = texture2D(uPressure, vL).x;
                    float R = texture2D(uPressure, vR).x;
                    float T = texture2D(uPressure, vT).x;
                    float B = texture2D(uPressure, vB).x;
                    float C = texture2D(uPressure, vUv).x;
                    float divergence = texture2D(uDivergence, vUv).x;
                    float pressure = (L + R + B + T - divergence) * 0.25;
                    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
                }
            `,
			depthTest: false,
			depthWrite: false
		});
	}
}
class JU extends _r {
	constructor(e = {}) {
		super({
			name: "FLUID_GRADIENT_SUBSTRACT",
			uniforms: {
				texelSize: { value: new H() },
				uPressure: { value: null },
				uVelocity: { value: null }
			},
			vertexShader: `
                precision ${e.highPrecision} float;

                attribute vec3 position;
                attribute vec2 uv;

                uniform vec2 texelSize;

                varying vec2 vUv;
                varying vec2 vL;
                varying vec2 vR;
                varying vec2 vT;
                varying vec2 vB;

                void main () {
                    vUv = uv;
                    vL = vUv - vec2(texelSize.x, 0.0);
                    vR = vUv + vec2(texelSize.x, 0.0);
                    vT = vUv + vec2(0.0, texelSize.y);
                    vB = vUv - vec2(0.0, texelSize.y);
                    gl_Position = vec4(position, 1.0);
                }
            `,
			fragmentShader: `
                precision ${e.mediumPrecision} float;
                precision ${e.mediumPrecision} sampler2D;

                uniform sampler2D uPressure;
                uniform sampler2D uVelocity;

                varying highp vec2 vUv;
                varying highp vec2 vL;
                varying highp vec2 vR;
                varying highp vec2 vT;
                varying highp vec2 vB;

                void main () {
                    float L = texture2D(uPressure, vL).x;
                    float R = texture2D(uPressure, vR).x;
                    float T = texture2D(uPressure, vT).x;
                    float B = texture2D(uPressure, vB).x;
                    vec2 velocity = texture2D(uVelocity, vUv).xy;
                    velocity.xy -= vec2(R - L, T - B);
                    gl_FragColor = vec4(velocity, 0.0, 1.0);
                }
            `,
			depthTest: false,
			depthWrite: false
		});
	}
}
class jU extends _r {
	constructor(e = {}) {
		super({
			name: "FLUID_ADVECTION",
			uniforms: {
				texelSize: { value: new H() },
				dyeTexelSize: { value: new H().setScalar(1 / e.dyeRes) },
				uVelocity: { value: null },
				uSource: { value: null },
				dt: { value: 1 / 60 },
				dissipation: { value: 1 }
			},
			vertexShader: `
                precision ${e.highPrecision} float;

                attribute vec3 position;
                attribute vec2 uv;

                varying vec2 vUv;

                void main () {
                    vUv = uv;
                    gl_Position = vec4(position, 1.0);
                }
            `,
			fragmentShader: `
                precision ${e.highPrecision} float;
                precision ${e.highPrecision} sampler2D;
                ${e.linearFilteringSupported ? "" : "#define MANUAL_FILTERING"}

                uniform sampler2D uVelocity;
                uniform sampler2D uSource;
                uniform vec2 texelSize;
                uniform vec2 dyeTexelSize;
                uniform float dt;
                uniform float dissipation;

                varying vec2 vUv;

                vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
                    vec2 st = uv / tsize - 0.5;
                    vec2 iuv = floor(st);
                    vec2 fuv = fract(st);
                    vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
                    vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
                    vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
                    vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
                    return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
                }

                void main () {
                    vec4 result;

                    #ifdef MANUAL_FILTERING
                        vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
                        result = bilerp(uSource, coord, dyeTexelSize);
                    #else
                        vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
                        result = texture2D(uSource, coord);
                    #endif

                    gl_FragColor.rgb = result.rgb * dissipation;
                    gl_FragColor.a = 1.0;
                }
            `,
			depthTest: false,
			depthWrite: false
		});
	}
}
const Us = {
	SIMULATION_RESOLUTION: 128,
	DYE_RESOLUTION: 512,
	DENSITY_DISSIPATION: .97,
	VELOCITY_DISSIPATION: .98,
	PRESSURE_DISSIPATION: .8,
	PRESSURE_ITERATIONS: 3,
	CURL_STRENGTH: 10,
	SPLAT_RADIUS: .12,
	SPLAT_RADIUS_VELOCITY: true,
	SPLAT_FORCE: 50,
	BORDERS: false
}, Al = {
	SCREEN: 1,
	CUSTOM: 2
}, ZU = {
	DOT: 1,
	LINE: 2
}, bh = new H();
function lp(i, e, t) {
	const s = new vt(i, i, {
		format: e,
		type: Mi,
		magFilter: t,
		minFilter: t,
		depthBuffer: false
	}), n = s.clone(), r = {
		read: s,
		write: n,
		swap: () => {
			const a = r.read;
			r.read = r.write;
			r.write = a;
		}
	};
	return r;
}
class $U {
	constructor({ simRes: e = Us.SIMULATION_RESOLUTION, dyeRes: t = Us.DYE_RESOLUTION, pressureIteration: s = Us.PRESSURE_ITERATIONS, densityDissipation: n = Us.DENSITY_DISSIPATION, velocityDissipation: r = Us.VELOCITY_DISSIPATION, pressureDissipation: a = Us.PRESSURE_DISSIPATION, curlStrength: o = Us.CURL_STRENGTH, splatRadius: l = Us.SPLAT_RADIUS, splatRadiusVelocity: c = Us.SPLAT_RADIUS_VELOCITY, splatForce: h = Us.SPLAT_FORCE, splatMode: d = "line", borders: u = Us.BORDERS, mode: f = "screen", fingers: p = he.fingers } = {}) {
		this.isFluid = true;
		this._linearFilteringSupported = Je.webgl.capabilities.floatLinearFiltering;
		this._simRes = e;
		this._dyeRes = t;
		this._simTexelSize = 1 / this._simRes;
		this._dyeTexelSize = 1 / this._dyeRes;
		this._pressureIterations = s;
		this._densityDissipation = n;
		this._velocityDissipation = r;
		this._pressureDissipation = a;
		this._curlStrength = o;
		this._splatRadius = l;
		this._splatRadiusVelocity = c;
		this._splatForce = h;
		this._splatMode = ZU[d.toUpperCase()];
		this._borders = u;
		this._mode = Al[f.toUpperCase()];
		this._aspect = 1;
		this._fingers = Math.min(p, this._mode === Al.SCREEN ? he.fingers : 1 / 0);
		this._enabled = false;
		this.points = Array.from(Array(this._fingers), () => ({
			position: new H(.5, .5),
			prevPosition: new H(.5, .5),
			lastUpdate: 0,
			lastSplat: 0,
			velocity: 0
		}));
		this._createRTs();
		this._createMaterials();
		this._createScene();
		this.dyeUniform = { value: null };
		this.velUniform = { value: null };
		this.enable();
	}
	_createRTs() {
		this._density = lp(this._dyeRes, wt, this._linearFilteringSupported ? _t : gt);
		this._velocity = lp(this._simRes, wt, this._linearFilteringSupported ? _t : gt);
		this._pressure = lp(this._simRes, wt, gt);
		const e = {
			type: Mi,
			magFilter: gt,
			minFilter: gt,
			depthBuffer: false
		};
		this._divergence = new vt(this._simRes, this._simRes, e);
		this._curl = new vt(this._simRes, this._simRes, e);
	}
	_createMaterials() {
		const e = Je.webgl.capabilities, t = e.getMaxPrecision("highp"), s = e.getMaxPrecision("mediump");
		this._materialClear = new VU({
			highPrecision: t,
			mediumPrecision: s,
			pressureDissipation: this._pressureDissipation
		});
		this._materialSplat = new WU({
			highPrecision: t,
			mediumPrecision: s,
			splatMode: this._splatMode
		});
		this._materialCurl = new YU({
			highPrecision: t,
			mediumPrecision: s
		});
		this._materialVorticity = new qU({
			highPrecision: t,
			mediumPrecision: s,
			curlStrength: this._curlStrength
		});
		this._materialDivergence = new XU({
			highPrecision: t,
			mediumPrecision: s,
			borders: this._borders
		});
		this._materialPressure = new KU({
			highPrecision: t,
			mediumPrecision: s
		});
		this._materialGradientSubstract = new JU({
			highPrecision: t,
			mediumPrecision: s
		});
		this._materialAdvection = new jU({
			highPrecision: t,
			mediumPrecision: s,
			dyeRes: this._dyeRes,
			linearFilteringSupported: this._linearFilteringSupported
		});
	}
	_createScene() {
		this._scene = new No();
		this._camera = new Ln(-1, 1, 1, -1, 0, 1);
		this._mesh = new Ce(Si.triangle, this._materialClear);
		this._mesh.frustumCulled = false;
		this._scene.add(this._mesh);
	}
	_update(e, t) {
		this._mode === Al.SCREEN && (this._aspect = he.uniforms.resolution.value.x / he.uniforms.resolution.value.y);
		const s = Je.webgl.autoClear, n = Je.webgl.getRenderTarget();
		Je.webgl.autoClear = false;
		this.points.forEach((a) => {
			if (e - a.lastUpdate < .016) return;
			bh.subVectors(a.position, a.prevPosition);
			const o = bh.length();
			if (a.velocity += o * 2, o > 0) {
				const l = e - a.lastSplat > .15;
				this._mesh.material = this._materialSplat;
				this._materialSplat.uniforms.isDye.value = false;
				this._materialSplat.uniforms.uTarget.value = this._velocity.read.texture;
				this._materialSplat.uniforms.aspectRatio.value = this._aspect;
				this._materialSplat.uniforms.point.value.copy(a.position);
				this._materialSplat.uniforms.prevPoint.value.copy(l ? a.position : a.prevPosition);
				this._materialSplat.uniforms.color.value.set(bh.x * this._aspect, bh.y, 0).multiplyScalar(this._splatForce).multiplyScalar(l ? 0 : 1);
				this._materialSplat.uniforms.radius.value = this._splatRadius * (this._splatRadiusVelocity ? a.velocity : 1);
				Je.webgl.setRenderTarget(this._velocity.write);
				Je.webgl.render(this._scene, this._camera);
				this._velocity.swap();
				this._materialSplat.uniforms.isDye.value = true;
				this._materialSplat.uniforms.uTarget.value = this._density.read.texture;
				this._materialSplat.uniforms.color.value.setScalar(1);
				Je.webgl.setRenderTarget(this._density.write);
				Je.webgl.render(this._scene, this._camera);
				this._density.swap();
				a.lastSplat = e;
			}
			a.lastUpdate = e;
			a.prevPosition.copy(a.position);
			a.velocity *= .9;
			a.velocity = Math.min(1, a.velocity);
		});
		const r = ie.deltaRatio();
		this._mesh.material = this._materialCurl;
		this._materialCurl.uniforms.texelSize.value.setScalar(this._simTexelSize);
		this._materialCurl.uniforms.uVelocity.value = this._velocity.read.texture;
		Je.webgl.setRenderTarget(this._curl);
		Je.webgl.render(this._scene, this._camera);
		this._mesh.material = this._materialVorticity;
		this._materialVorticity.uniforms.texelSize.value.setScalar(this._simTexelSize);
		this._materialVorticity.uniforms.uVelocity.value = this._velocity.read.texture;
		this._materialVorticity.uniforms.uCurl.value = this._curl.texture;
		this._materialVorticity.uniforms.curl.value = this._curlStrength;
		this._materialVorticity.uniforms.dt.value = r;
		Je.webgl.setRenderTarget(this._velocity.write);
		Je.webgl.render(this._scene, this._camera);
		this._velocity.swap();
		this._mesh.material = this._materialDivergence;
		this._materialDivergence.uniforms.texelSize.value.setScalar(this._simTexelSize);
		this._materialDivergence.uniforms.uVelocity.value = this._velocity.read.texture;
		Je.webgl.setRenderTarget(this._divergence);
		Je.webgl.render(this._scene, this._camera);
		this._mesh.material = this._materialClear;
		this._materialClear.uniforms.uTexture.value = this._pressure.read.texture;
		this._materialClear.uniforms.value.value = ie.frictionFPS(this._pressureDissipation);
		Je.webgl.setRenderTarget(this._pressure.write);
		Je.webgl.render(this._scene, this._camera);
		this._pressure.swap();
		this._mesh.material = this._materialPressure;
		this._materialPressure.uniforms.texelSize.value.setScalar(this._simTexelSize);
		this._materialPressure.uniforms.uDivergence.value = this._divergence.texture;
		for (let a = 0; a < this._pressureIterations; a++) this._materialPressure.uniforms.uPressure.value = this._pressure.read.texture, Je.webgl.setRenderTarget(this._pressure.write), Je.webgl.render(this._scene, this._camera), this._pressure.swap();
		this._mesh.material = this._materialGradientSubstract;
		this._materialGradientSubstract.uniforms.texelSize.value.setScalar(this._simTexelSize);
		this._materialGradientSubstract.uniforms.uPressure.value = this._pressure.read.texture;
		this._materialGradientSubstract.uniforms.uVelocity.value = this._velocity.read.texture;
		Je.webgl.setRenderTarget(this._velocity.write);
		Je.webgl.render(this._scene, this._camera);
		this._velocity.swap();
		this._mesh.material = this._materialAdvection;
		this._materialAdvection.uniforms.texelSize.value.setScalar(this._simTexelSize);
		this._materialAdvection.uniforms.dyeTexelSize.value.setScalar(this._simTexelSize);
		this._materialAdvection.uniforms.uVelocity.value = this._velocity.read.texture;
		this._materialAdvection.uniforms.uSource.value = this._velocity.read.texture;
		this._materialAdvection.uniforms.dt.value = r;
		this._materialAdvection.uniforms.dissipation.value = ie.frictionFPS(this._velocityDissipation);
		Je.webgl.setRenderTarget(this._velocity.write);
		Je.webgl.render(this._scene, this._camera);
		this._velocity.swap();
		this._materialAdvection.uniforms.dyeTexelSize.value.setScalar(this._dyeTexelSize);
		this._materialAdvection.uniforms.uVelocity.value = this._velocity.read.texture;
		this._materialAdvection.uniforms.uSource.value = this._density.read.texture;
		this._materialAdvection.uniforms.dissipation.value = ie.frictionFPS(this._densityDissipation);
		Je.webgl.setRenderTarget(this._density.write);
		Je.webgl.render(this._scene, this._camera);
		this._density.swap();
		Je.webgl.autoClear = s;
		Je.webgl.setRenderTarget(n);
		this.dyeUniform.value = this._density.read.texture;
		this.velUniform.value = this._velocity.read.texture;
	}
	_moveFinger(e) {
		this.points[e.finger].position.copy(e.position01);
	}
	enable() {
		if (!this._enabled && (this._enabled = true, Q.on("webgl_prerender", this._update, this), this._mode === Al.SCREEN)) for (let e = 0; e < this._fingers; e++) Q.on(`touch${e === 0 ? "" : e + 1}_start`, this._moveFinger, this), Q.on(`touch${e === 0 ? "" : e + 1}_move`, this._moveFinger, this);
	}
	disable() {
		if (this._enabled && (this._enabled = false, Q.off("webgl_prerender", this._update, this), this._mode === Al.SCREEN)) for (let e = 0; e < this._fingers; e++) Q.off(`touch${e === 0 ? "" : e + 1}_start`, this._moveFinger, this), Q.off(`touch${e === 0 ? "" : e + 1}_move`, this._moveFinger, this);
	}
	debug() {}
	dispose() {
		this.disable();
		this._materialClear.dispose();
		this._materialSplat.dispose();
		this._materialCurl.dispose();
		this._materialVorticity.dispose();
		this._materialDivergence.dispose();
		this._materialPressure.dispose();
		this._materialGradientSubstract.dispose();
		this._materialAdvection.dispose();
		[
			this._density,
			this._velocity,
			this._pressure
		].forEach((e) => e.read.dispose() && e.write.dispose());
		this._divergence.dispose();
		this._curl.dipose();
	}
}
const e3 = new bi(), t3 = new Vt();
var as, vd;
const pA = class qi {
	constructor({ meshes: e = [], camera: t = null, onHover: s = null, onTouch: n = null, onMove: r = null, onDrag: a = null, onClick: o = null, ctx: l = null, performant: c = false, performantMode: h = "bounding_sphere", finger: d = 0, interactWhileTouching: u = false, hoverCursor: f = false, grabCursor: p = false } = {}) {
		if (!t) throw new Error("mesh interaction needs a camera");
		this._meshes = Array.isArray(e) ? e : [e];
		this._camera = t;
		this._onHover = s;
		this._onTouch = n;
		this._onMove = r;
		this._onDrag = a;
		this._onClick = o;
		this._ctx = l;
		this._performant = c;
		this._performantMode = U(qi, vd)[h.toUpperCase()];
		this._finger = d;
		this._eventsID = this._finger === 0 ? "touch" : `touch${this._finger + 1}`;
		this._interactWhileTouching = u;
		this._touchPressed = false;
		this._hoverCursor = f;
		this._grabCursor = p && !f;
		this._raycaster = new e_();
		this._enabled = false;
		this.hovering = false;
		this.hoveringElement = -1;
		this.hoveringInstance = -1;
		this.touching = false;
		this.touchingElement = -1;
		this.touchingInstance = -1;
		this.dragging = false;
	}
	_castRay(e, t) {
		if (this._raycaster.setFromCamera(e.position11, this._camera), !this._performant) return this._checkIntersections(t, this._raycaster.intersectObjects(this._meshes, false));
		const s = [], n = this._performantMode === U(qi, vd).BOUNDING_SPHERE, r = n ? e3 : t3, a = n ? "Sphere" : "Box", o = `bounding${a}`, l = `computeBounding${a}`, c = `intersects${a}`;
		this._meshes.forEach((h) => {
			if (!h.isMesh && !h.isSpecialCaseemptyMesh || !h.layers.test(this._raycaster.layers)) return;
			const d = h[o] !== undefined ? h : h.geometry;
			d[o] === null && d[l]();
			this._raycaster.ray[c](r.copy(d[o]).applyMatrix4(h.matrixWorld)) && s.push({ object: h });
		});
		this._checkIntersections(t, s);
	}
	_performHover(e = [], t = "hover_out", s = null, n = -1) {
		this.hovering = t === "hover_in";
		this.hoveringElement = s;
		this.hoveringInstance = n;
		this._callBack(this._onHover, t, e);
		this._hoverCursor && (he.interactionNode.style.cursor = this.hovering ? "pointer" : "");
		this._grabCursor && !this.dragging && (he.interactionNode.style.cursor = this.hovering ? "grab" : "");
	}
	_performTouch(e = [], t = "touch_end", s = null, n = -1) {
		this.touching = t === "touch_start";
		this.touchingElement = s;
		this.touchingInstance = n;
		this._callBack(this._onTouch, t, e);
		this._grabCursor && (he.interactionNode.style.cursor = this.touching ? "grabbing" : this.hovering ? "grab" : "");
	}
	_checkIntersections(e, t) {
		if (t.length > 0) if (e === U(qi, as).TOUCH_START || e === U(qi, as).TOUCH_MOVE) {
			const s = this._meshes.indexOf(t[0].object), n = typeof t[0].instanceId == "number" ? t[0].instanceId : -1;
			this.hovering && (this.hoveringElement !== s || this.hoveringInstance !== n) && this._performHover();
			!this.hovering && (this._interactWhileTouching || !this._touchPressed) && this._performHover(t, "hover_in", s, n);
			e === U(qi, as).TOUCH_START ? (this.touching && (this.touchingElement !== s || this.touchingInstance !== n) && this._performTouch(), !this.touching && (this._interactWhileTouching || !this._touchPressed) && (this._performTouch(t, "touch_start", s, n), this.dragging = true)) : this._callBack(this._onMove, "move", t);
		} else e === U(qi, as).CLICK && this._callBack(this._onClick, "click", t);
		else this.hovering && this._performHover();
		e === U(qi, as).TOUCH_END && (this.hovering && $t.get(this._finger).currentInput === "touch" && this._performHover(), this.touching && this._performTouch(), this.dragging = false);
		e === U(qi, as).TOUCH_MOVE && this.dragging && this._callBack(this._onDrag, "drag", t);
	}
	_callBack(e, t, s) {
		e && e.call(this._ctx, {
			action: t,
			finger: this._finger,
			interactions: s,
			event: $t.get(this._finger)
		});
	}
	_onTouchStart(e) {
		this._castRay(e, U(qi, as).TOUCH_START);
		this._touchPressed = true;
	}
	_onTouchMove(e) {
		this._castRay(e, U(qi, as).TOUCH_MOVE);
	}
	_onTouchEnd(e) {
		this._touchPressed = false;
		this._castRay(e, U(qi, as).TOUCH_END);
	}
	_onTouchClick(e) {
		this._castRay(e, U(qi, as).CLICK);
	}
	enable() {
		this._enabled || (this._enabled = true, (this._onTouch || this._onHover || this._onDrag) && Q.on(`${this._eventsID}_start`, this._onTouchStart, this), (this._onHover || this._onMove || this._onDrag) && Q.on(`${this._eventsID}_move`, this._onTouchMove, this), (this._onTouch || this._onHover || this._onDrag) && Q.on(`${this._eventsID}_end`, this._onTouchEnd, this), this._onClick && Q.on(`${this._eventsID}_click`, this._onTouchClick, this), this._onTouchMove($t.get(this._finger)));
	}
	disable() {
		this._enabled && (this._enabled = false, this._touchPressed = false, Q.off(`${this._eventsID}_start`, this._onTouchStart, this), Q.off(`${this._eventsID}_move`, this._onTouchMove, this), Q.off(`${this._eventsID}_end`, this._onTouchEnd, this), Q.off(`${this._eventsID}_click`, this._onTouchClick, this), this._checkIntersections(U(qi, as).TOUCH_END, []));
	}
	dispose() {
		this.disable();
	}
};
as = new WeakMap();
vd = new WeakMap();
te(pA, as, {
	TOUCH_START: 1,
	TOUCH_MOVE: 2,
	TOUCH_END: 3,
	CLICK: 4
});
te(pA, vd, {
	BOUNDING_SPHERE: 1,
	BOUNDING_BOX: 2
});
let Er = pA;
new b();
new b();
new De();
new De();
new Z();
new Z("#000000");
function i3(i, e) {
	return new fe({
		...e,
		depthWrite: typeof e.depthWrite < "u" ? e.depthWrite : false,
		transparent: typeof e.transparent < "u" ? e.transparent : true,
		defines: {
			OUTLINE: e.defines && e.defines.OUTLINE || false,
			ANIMATION_MASK: e.defines && e.defines.ANIMATION_MASK || false,
			ANIMATION_TRANSLATE: e.defines && e.defines.ANIMATION_TRANSLATE || false
		},
		uniforms: {
			tMap: { value: le.load(`../fonts/${i}-datatexture.ktx2`, "data") },
			uColor: { value: new Z("#ffffff") },
			uAlpha: { value: 1 },
			uOutlineWidth: { value: .05 },
			uAnimationOrder: { value: 0 },
			uAnimationDirection: { value: new H(0, e.defines && e.defines.ANIMATION_TRANSLATE ? -1 : 1) },
			uAnimationAmount: { value: 1 },
			uAnimationMargin: { value: e.animationMargin || .5 },
			uAnimationProgress: { value: 0 },
			...e.uniforms
		},
		vertexShader: e.vertexShader || `
            //- edit

            varying vec2 vUv;

            #ifdef ANIMATION_TRANSLATE
                attribute vec2 textWeights;
                attribute vec3 lineWeights;
                uniform vec2 uAnimationDirection;
                uniform float uAnimationAmount;
                uniform float uAnimationOrder;
                uniform float uAnimationMargin;
                uniform float uAnimationProgress;
                varying float vAlpha;
                ${Ue}
            #endif

            #ifdef ANIMATION_MASK
                attribute vec2 textWeights;
                attribute vec3 lineWeights;
                attribute vec4 uvMask;
                varying vec2 vTextWeights;
                varying vec3 vLineWeights;
                varying vec4 vUVMask;
            #endif

            void main() {
                vUv = uv;
                vec3 pos = position;

                #ifdef ANIMATION_TRANSLATE
                    float weight = 0.0;

                    #if ANIMATION_TRANSLATE == 1
                        weight = textWeights.x;
                    #elif ANIMATION_TRANSLATE == 2
                        weight = textWeights.y;
                    #elif ANIMATION_TRANSLATE == 3
                        weight = lineWeights.x;
                    #elif ANIMATION_TRANSLATE == 4
                        weight = lineWeights.y;
                    #elif ANIMATION_TRANSLATE == 5
                        weight = lineWeights.z;
                    #endif

                    vAlpha = falloffsmooth(abs(uAnimationOrder - weight), 0.0, 1.0, uAnimationMargin, clamp(uAnimationProgress, 0.0, 1.0));
                    pos += vec3(uAnimationDirection, 0.0) * uAnimationAmount * (1.0 - vAlpha);
                #endif

                #ifdef ANIMATION_MASK
                    vTextWeights = textWeights;
                    vLineWeights = lineWeights;
                    vUVMask = uvMask;
                #endif

                gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            }
        `,
		fragmentShader: e.fragmentShader || `
            //- edit

            ${ii}

            uniform sampler2D tMap;
            uniform vec3 uColor;
            uniform float uAlpha;

            varying vec2 vUv;

            #ifdef OUTLINE
                uniform float uOutlineWidth;
            #endif

            #ifdef ANIMATION_TRANSLATE
                varying float vAlpha;
            #endif

            #ifdef ANIMATION_MASK
                uniform vec2 uAnimationDirection;
                uniform float uAnimationAmount;
                uniform float uAnimationOrder;
                uniform float uAnimationMargin;
                uniform float uAnimationProgress;
                varying vec2 vTextWeights;
                varying vec3 vLineWeights;
                varying vec4 vUVMask;
                ${Ue}
            #endif

            void main() {
                vec2 uv = vUv;
                float alpha = uAlpha;

                #ifdef ANIMATION_MASK
                    float weight = 0.0;

                    #if ANIMATION_MASK == 1
                        weight = vTextWeights.x;
                    #elif ANIMATION_MASK == 2
                        weight = vTextWeights.y;
                    #elif ANIMATION_MASK == 3
                        weight = vLineWeights.x;
                    #elif ANIMATION_MASK == 4
                        weight = vLineWeights.y;
                    #elif ANIMATION_MASK == 5
                        weight = vLineWeights.z;
                    #endif

                    float a = falloffsmooth(abs(uAnimationOrder - weight), 0.0, 1.0, uAnimationMargin, clamp(uAnimationProgress, 0.0, 1.0));
                    uv += uAnimationDirection * uAnimationAmount * (1.0 - a);
                    uv = clamp(uv, vec2(vUVMask.x, vUVMask.z), vec2(vUVMask.y, vUVMask.w));
                #endif

                #ifdef ANIMATION_TRANSLATE
                    alpha *= vAlpha;
                #endif

                #ifdef OUTLINE
                    alpha *= msdf(tMap, uv, uOutlineWidth);
                #else
                    alpha *= msdf(tMap, uv);
                #endif

                gl_FragColor = vec4(uColor, alpha);
            }
        `
	});
}
class Ui extends Ce {
	constructor(e = {}, t = {}) {
		if (!e.font) throw new Error("You must specify a MSDF font.");
		super();
		this._options = e;
		this.name = "Text (MSDF)";
		this.size = new H();
		this.ready = new Promise((s) => {
			this.isReady = s;
		});
		this.update().then(() => {
			this.material = i3(e.font, t);
			this.isReady();
		});
	}
	_updateSize() {
		var e, t, s, n;
		this.geometry.boundingBox || this.geometry.computeBoundingBox();
		this.size.x = Math.abs(this.geometry.boundingBox.min.x) + Math.abs(this.geometry.boundingBox.max.x);
		this.size.y = Math.abs(this.geometry.boundingBox.min.y) + Math.abs(this.geometry.boundingBox.max.y);
		(t = (e = this.material) == null ? undefined : e.defines) != null && t.ANIMATION_TRANSLATE ? this.material.uniforms.uAnimationAmount.value = this.geometry._maxLineHeight : (n = (s = this.material) == null ? undefined : s.defines) != null && n.ANIMATION_MASK && (this.material.uniforms.uAnimationAmount.value = this.geometry._maxUVDisp);
	}
	async update(e = {}) {
		try {
			const t = this.geometry;
			this.geometry = await zt.msdf({
				...this._options,
				...e
			});
			this._updateSize();
			t.dispose();
		} catch (t) {
			console.log("Error updating meshText geometry:", t);
		}
	}
}
const Lx = new Z(), s3 = new Z("#000000");
function n3(i, e) {
	const t = i === "points";
	let s = null;
	if (t) s = new ot(), s.setAttribute("position", new We(new Float32Array(e * 3), 3));
	else {
		const c = i.clone();
		s = new Td();
		s.instanceCount = e;
		c.index && s.setIndex(c.index);
		for (const h in c.attributes) s.setAttribute(h, c.attributes[h]);
	}
	const n = [], r = [], a = ie.getTextureSizeParticles(e), o = 1 / a * .5;
	for (let c = 0; c < e; c++) {
		n.push(Math.random(), Math.random(), Math.random(), Math.random());
		const h = c % a / a + o, d = Math.floor(c / a) / a + o;
		r.push(h, d);
	}
	const l = t ? We : gr;
	return s.setAttribute("rand", new l(new Float32Array(n), 4)), s.setAttribute("texuv", new l(new Float32Array(r), 2)), s;
}
function r3(i) {
	const e = i === "points" ? Fn : OA;
	return class extends e {
		constructor(t = {}, s = {}) {
			super(t.geometry, t.material, t.count);
			this.isParticlesGPU = true;
			this.name = "GPU Particles";
			this.particlesCount = t.count;
			this.frustumCulled = false;
			const n = Je.webgl.capabilities.floatRenderTarget ? Lt : Mi, r = ie.getTextureSizeParticles(this.particlesCount);
			if (this.rt1 = new vt(r, r, {
				count: s.textures || 1,
				wrapS: zs,
				wrapT: zs,
				minFilter: gt,
				magFilter: gt,
				format: wt,
				type: n,
				depthBuffer: false
			}), this.rt2 = this.rt1.clone(), this.rtCurrent = 0, this.fsQuad = new uE(null), s.initialTextures && s.initialTextures.length > 0) {
				const a = {};
				s.initialTextures.forEach((d, u) => {
					a[`tTexture${u + 1}`] = { value: d };
				});
				const o = () => {
					let d = `varying vec2 vUv;
`;
					return Object.keys(a).forEach((u, f) => {
						f === 0 ? d += `#define outTex1 pc_fragColor
` : d += `layout(location = ${f}) out highp vec4 outTex${f + 1};
`;
						d += `uniform sampler2D ${u};
`;
					}), d += `void main() {
`, Object.keys(a).forEach((u, f) => {
						d += `outTex${f + 1} = texture2D(${u}, vUv);
`;
					}), d += "}", d;
				}, l = new fe({
					uniforms: a,
					vertexShader: `
                        varying vec2 vUv;
                        void main() {
                            vUv = uv;
                            gl_Position = vec4(position, 1.0);
                        }
                    `,
					fragmentShader: o()
				});
				this.fsQuad.material = l;
				const c = Je.webgl.autoClear, h = Je.webgl.getRenderTarget();
				Je.webgl.autoClear = false;
				Je.webgl.setRenderTarget(this.rt1);
				this.fsQuad.render(Je.webgl);
				Je.webgl.setRenderTarget(this.rt2);
				this.fsQuad.render(Je.webgl);
				Je.webgl.autoClear = c;
				Je.webgl.setRenderTarget(h);
				l.dispose();
			}
			this.computationMaterial = s.material;
			this.fsQuad.material = this.computationMaterial;
			s.afterCompute && (this.afterCompute = s.afterCompute);
			s.autoCompute !== false && (this.onBeforeRender = this.compute.bind(this));
		}
		compute(t = Je.webgl, s, n) {
			const r = this.computationMaterial.uniforms.uModelMatrix, a = this.computationMaterial.uniforms.uViewMatrix, o = this.computationMaterial.uniforms.uProjMatrix;
			r && r.value.copy(this.matrixWorld);
			a && a.value.copy(n.matrixWorldInverse);
			o && o.value.copy(n.projectionMatrix);
			const l = this.rtCurrent === 0 ? this.rt1 : this.rt2, c = this.rtCurrent === 0 ? this.rt2 : this.rt1;
			this.rtCurrent = (this.rtCurrent + 1) % 2;
			for (let f = 0; f < c.textures.length; f++) {
				const p = this.computationMaterial.uniforms[`tTexture${f + 1}`];
				p && (p.value = c.textures[f]);
			}
			const h = t.autoClear;
			t.autoClear = false;
			const d = t.getRenderTarget();
			t.setRenderTarget(l);
			t.getClearColor(Lx);
			const u = t.getClearAlpha();
			t.setClearColor(s3, 0);
			t.clear(true, false, false);
			this.fsQuad.render(t);
			t.autoClear = h;
			t.setRenderTarget(d);
			t.setClearColor(Lx, u);
			for (let f = 0; f < l.textures.length; f++) {
				const p = this.material.uniforms[`tTexture${f + 1}`];
				p && (p.value = l.textures[f]);
				const A = this.material.uniforms[`tTexture${f + 1}Prev`];
				A && (A.value = c.textures[f]);
			}
			this.afterCompute && this.afterCompute(t, s, n);
		}
		dispose() {
			var t;
			this.fsQuad.dispose();
			this.computationMaterial.dispose();
			this.rt1.dispose();
			this.rt2.dispose();
			(t = super.dispose) == null || t.call(this);
		}
	};
}
function gE(i = {}, e = {}) {
	const t = i.geometry, s = i.material, n = i.count || 1024, r = n3(t, n), a = r3(t);
	return new a({
		geometry: r,
		material: s,
		count: n
	}, e);
}
var lo, co, tr, Jr, Ol, Fu, kl;
class a3 {
	constructor({ base: e = "", onChange: t = () => {}, routes: s = [{}], autoStart: n = false } = {}) {
		te(this, lo, false);
		te(this, co, false);
		te(this, tr, null);
		te(this, Jr, () => !U(this, co) && U(this, tr).run());
		te(this, Ol, (r) => U(this, tr).format(r === "" ? "/" : r));
		te(this, Fu, () => {});
		te(this, kl, []);
		et(this, Fu, t);
		et(this, kl, s.map((r) => {
			const a = r.path || "/", o = {
				path: a,
				...r.data || {}
			};
			return {
				path: a,
				data: o,
				cb: (l) => U(this, Fu).call(this, {
					params: l,
					...o
				})
			};
		}));
		et(this, tr, new nP(e, () => this.redirect(U(this, kl)[0].path)));
		U(this, kl).forEach(({ path: r, cb: a }) => U(this, tr).on(U(this, Ol).call(this, r), a));
		n && this.start();
	}
	get blocked() {
		return U(this, co);
	}
	set blocked(e) {
		et(this, co, !!e);
	}
	start() {
		U(this, lo) || (et(this, lo, true), window.addEventListener("popstate", U(this, Jr)), U(this, Jr).call(this));
	}
	stop() {
		U(this, lo) && (et(this, lo, false), window.removeEventListener("popstate", U(this, Jr)));
	}
	go(e = "/") {
		U(this, tr).route(U(this, Ol).call(this, e), false);
		U(this, Jr).call(this);
	}
	redirect(e = "/") {
		U(this, tr).route(U(this, Ol).call(this, e), true);
		U(this, Jr).call(this);
	}
	dispose() {
		this.stop();
		et(this, co, false);
	}
}
lo = new WeakMap();
co = new WeakMap();
tr = new WeakMap();
Jr = new WeakMap();
Ol = new WeakMap();
Fu = new WeakMap();
kl = new WeakMap();
console.log("🧊 by https://abeto.co");
class vE {
	constructor() {
		this.isPass = true;
		this.enabled = true;
		this.needsSwap = true;
		this.clear = false;
		this.renderToScreen = false;
	}
	setSize() {}
	render() {
		console.error("THREE.Pass: .render() must be implemented in derived pass.");
	}
	dispose() {}
}
const o3 = new Ln(-1, 1, 1, -1, 0, 1);
class l3 extends ot {
	constructor() {
		super();
		this.setAttribute("position", new nt([
			-1,
			3,
			0,
			-1,
			-1,
			0,
			3,
			-1,
			0
		], 3));
		this.setAttribute("uv", new nt([
			0,
			2,
			0,
			0,
			2,
			0
		], 2));
	}
}
const c3 = new l3();
class wg {
	constructor(e) {
		this._mesh = new Ce(c3, e);
	}
	dispose() {
		this._mesh.geometry.dispose();
	}
	render(e) {
		e.render(this._mesh, o3);
	}
	get material() {
		return this._mesh.material;
	}
	set material(e) {
		this._mesh.material = e;
	}
}
class h3 extends vE {
	constructor(e, t, s = null, n = null, r = null) {
		super();
		this.scene = e;
		this.camera = t;
		this.overrideMaterial = s;
		this.clearColor = n;
		this.clearAlpha = r;
		this.clear = true;
		this.clearDepth = false;
		this.needsSwap = false;
		this._oldClearColor = new Z();
	}
	render(e, t, s) {
		const n = e.autoClear;
		e.autoClear = false;
		let r, a;
		this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial);
		this.clearColor !== null && (e.getClearColor(this._oldClearColor), e.setClearColor(this.clearColor, e.getClearAlpha()));
		this.clearAlpha !== null && (r = e.getClearAlpha(), e.setClearAlpha(this.clearAlpha));
		this.clearDepth == true && e.clearDepth();
		e.setRenderTarget(this.renderToScreen ? null : s);
		this.clear === true && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil);
		e.render(this.scene, this.camera);
		this.clearColor !== null && e.setClearColor(this._oldClearColor);
		this.clearAlpha !== null && e.setClearAlpha(r);
		this.overrideMaterial !== null && (this.scene.overrideMaterial = a);
		e.autoClear = n;
	}
}


export { $U, $t, Er, Fd, Fe, HU, Jo, Q, Sc, Si, Ue, Ui, ae, gE, h3, h_, he, ie, ii, le, q, tA, vE, wg, zt, a3 as Router, Q as events, q as screenInfo, he as stage };
