(function() {
    const i = document.createElement("link").relList;
    if (i && i.supports && i.supports("modulepreload")) return;
    for (const r of document.querySelectorAll('link[rel="modulepreload"]')) f(r);
    new MutationObserver(r => {
        for (const d of r)
            if (d.type === "childList")
                for (const h of d.addedNodes) h.tagName === "LINK" && h.rel === "modulepreload" && f(h)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function c(r) {
        const d = {};
        return r.integrity && (d.integrity = r.integrity), r.referrerPolicy && (d.referrerPolicy = r.referrerPolicy), r.crossOrigin === "use-credentials" ? d.credentials = "include" : r.crossOrigin === "anonymous" ? d.credentials = "omit" : d.credentials = "same-origin", d
    }

    function f(r) {
        if (r.ep) return;
        r.ep = !0;
        const d = c(r);
        fetch(r.href, d)
    }
})();
const ty = "phc_V7JMHB0fVJGRu8UHyrsj6pSL1BS76P5zD8qCi7lrTTV",
    Xt = {
        colors: {
            text: "#5D5D5D",
            white: "#FFFFFF",
            border: "rgba(0, 10, 36, 0.08)"
        },
        font: {
            family: '"Geist"',
            weight: "600",
            size: {
                normal: "14px",
                button: "18px"
            },
            lineHeight: "20px"
        },
        button: {
            gradient: "linear-gradient(180deg, #A797FF 0%, #7057FF 100%)"
        },
        shadow: "0px 8px 12px 0px rgba(9, 10, 20, 0.06)",
        zIndex: `${Number.MAX_SAFE_INTEGER}`
    },
    gh = {
        close: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2D303D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>')}`,
        generate: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" fill="none" width="16" height="16" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M4.87 4.94c.227-.71 1.21-.723 1.456-.02l1.177 3.378 3.101 1.013c.708.231.714 1.216.01 1.455l-3.183 1.082-1.105 3.17c-.245.704-1.23.69-1.455-.02l-.989-3.107-3.367-1.203c-.702-.25-.68-1.234.04-1.455l3.282-1.016 1.043-3.277Z" fill="#FFF"/><path fill-rule="evenodd" d="M12.238 1.3c.167-.667 1.1-.667 1.266 0l.388 1.551 1.55.388c.666.166.667 1.1 0 1.266l-1.55.388-.388 1.55c-.167.666-1.1.667-1.266 0l-.388-1.55-1.55-.388c-.667-.166-.667-1.1 0-1.266l1.55-.388.388-1.551Z" fill="#FFF"/></svg>')}`
    },
    Yn = {
        readdyLogo: "https://public.readdy.ai/gen_page/readdy-logo.png",
        watermarkLogo: "https://public.readdy.ai/gen_page/watermark.png",
        readdyLink: "https://readdy.ai?ref=b",
        fontStylesheet: "https://fonts.googleapis.com/css2?family=Geist:wght@600&display=swap",
        posthogCDN: "https://cdn.jsdelivr.net/npm/posthog-js@1.96.1/dist/array.full.min.js"
    },
    ph = {
        en: {
            prefix: "This Website is Made with",
            suffix: ". You can also get one like this in minutes",
            button: "Get one for FREE"
        },
        zh: {
            prefix: "本网站来自",
            suffix: "。你也可以在几分钟内拥有同样的页面",
            button: "立即免费拥有"
        }
    },
    ey = () => navigator.language ? .toLowerCase().startsWith("zh") ? ? !1,
    Jf = () => ey() ? ph.zh : ph.en,
    ly = () => window.innerWidth > 768 && !("ontouchstart" in window),
    ay = () => {
        const s = window.location.hostname;
        return ["readdy.ai", "dev.readdy.ai", "localhost"].some(c => s === c || s.endsWith(`.${c}`))
    };

function ny() {
    if (window.posthog) return;
    const s = document.createElement("script");
    s.src = Yn.posthogCDN, s.async = !0, s.onload = () => {
        window.posthog ? .init(ty, {
            api_host: "https://us.i.posthog.com",
            autocapture: !1,
            capture_pageview: !1,
            capture_pageleave: !1,
            disable_session_recording: !0,
            disable_scroll_properties: !0,
            capture_performance: {
                web_vitals: !1
            },
            rageclick: !1,
            loaded: function(i) {
                i.sessionRecording && i.sessionRecording.stopRecording()
            }
        })
    }, document.head.appendChild(s)
}

function yh(s, i) {
    window.posthog ? .capture(s, { ...i,
        version: 2
    })
}

function qe(s, i) {
    Object.assign(s.style, i)
}

function hi(s, i = "0") {
    qe(s, {
        color: Xt.colors.text,
        fontFamily: Xt.font.family,
        fontSize: Xt.font.size.normal,
        lineHeight: Xt.font.lineHeight,
        fontWeight: Xt.font.weight,
        whiteSpace: "nowrap",
        marginRight: i
    })
}

function mi(s, i = "row") {
    qe(s, {
        display: "flex",
        flexDirection: i,
        alignItems: "center",
        justifyContent: "center"
    })
}

function uy() {
    if (ay()) return;
    const s = "https://readdy.ai/api/public/user/is_free",
        i = "7c552a8f-e375-4770-aee0-3f11306e55a3";
    async function c(T) {
        try {
            return !(await (await fetch(`${s}?projectId=${T}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            })).json()).data.is_free
        } catch {
            return !0
        }
    }

    function f() {
        document.querySelector('link[rel="icon"]') ? .remove();
        const T = document.createElement("link");
        T.type = "image/png", T.rel = "icon", T.href = Yn.readdyLogo, document.head.appendChild(T);
        const _ = document.createElement("link");
        _.rel = "stylesheet", _.href = Yn.fontStylesheet, document.head.appendChild(_)
    }

    function r(T) {
        yh(T), window.open(Yn.readdyLink, "_blank")
    }

    function d() {
        const T = document.createElement("div");
        T.id = "close-button", qe(T, {
            position: "absolute",
            top: "-12px",
            right: "-12px",
            width: "32px",
            height: "32px",
            backgroundColor: Xt.colors.white,
            borderRadius: "50%",
            borderStyle: "solid",
            borderWidth: "1px",
            borderColor: Xt.colors.border,
            cursor: "pointer",
            boxShadow: Xt.shadow
        }), mi(T);
        const _ = document.createElement("img");
        return _.src = gh.close, qe(_, {
            width: "24px",
            height: "24px"
        }), T.appendChild(_), T.addEventListener("click", N => {
            N.stopPropagation(), yh("watermark_close_button_click"), document.getElementById("watermark") ? .remove()
        }), T
    }

    function h(T) {
        const _ = document.createElement("div");
        _.id = "generate-button", qe(_, {
            padding: T ? "8px 16px" : "10px 20px",
            background: Xt.button.gradient,
            borderRadius: "999px",
            border: "none",
            gap: "6px",
            cursor: "pointer",
            marginLeft: T ? "12px" : "0",
            whiteSpace: "nowrap",
            width: T ? "auto" : "100%"
        }), mi(_);
        const N = document.createElement("img");
        N.src = gh.generate, qe(N, {
            width: "16px",
            height: "16px",
            flexShrink: "0"
        });
        const q = document.createElement("span");
        return q.textContent = Jf().button, qe(q, {
            color: Xt.colors.white,
            fontFamily: Xt.font.family,
            fontSize: Xt.font.size.button,
            fontWeight: Xt.font.weight,
            lineHeight: Xt.font.lineHeight
        }), _.append(N, q), _.addEventListener("click", j => {
            j.stopPropagation(), r("watermark_create_button_click")
        }), _
    }

    function p() {
        const T = document.createElement("img");
        return T.src = Yn.watermarkLogo, qe(T, {
            width: "92px",
            height: "auto",
            paddingLeft: "8px",
            flexShrink: "0"
        }), T
    }

    function y(T) {
        const _ = Jf(),
            N = document.createElement("div");
        N.textContent = _.prefix, hi(N);
        const q = p(),
            j = document.createElement("div");
        j.textContent = _.suffix, hi(j, "12px"), T.append(N, q, j, h(!0))
    }

    function g(T) {
        const _ = Jf(),
            N = document.createElement("div");
        mi(N), N.style.marginBottom = "4px";
        const q = document.createElement("div");
        q.textContent = _.prefix, hi(q, "6px"), N.append(q, p());
        const j = document.createElement("div");
        j.textContent = _.suffix, hi(j), qe(j, {
            textAlign: "center",
            marginBottom: "12px"
        }), T.append(N, j, h(!1))
    }

    function b() {
        const T = ly(),
            _ = document.createElement("div");
        return _.id = "watermark", qe(_, {
            zIndex: Xt.zIndex,
            position: "fixed",
            bottom: "24px",
            left: "50%",
            transform: "translateX(-50%)",
            width: T ? "fit-content" : "calc(100% - 32px)",
            maxWidth: T ? "none" : "100%",
            backgroundColor: Xt.colors.white,
            borderStyle: "solid",
            borderWidth: "1px",
            borderRadius: T ? "999px" : "36px",
            borderColor: Xt.colors.border,
            padding: T ? "12px 20px" : "16px",
            boxShadow: Xt.shadow,
            cursor: "pointer"
        }), mi(_, T ? "row" : "column"), _.appendChild(d()), T ? y(_) : g(_), _.addEventListener("click", N => {
            N.target.closest("#generate-button, #close-button") || r("watermark_create_button_click")
        }), _
    }

    function v(T) {
        const _ = document.getElementById("watermark");
        !_ && !T ? (document.body.appendChild(b()), f(), ny()) : T && _ && _.remove()
    }
    c(i).then(v)
}
uy();
var $f = {
        exports: {}
    },
    wn = {};
var vh;

function iy() {
    if (vh) return wn;
    vh = 1;
    var s = Symbol.for("react.transitional.element"),
        i = Symbol.for("react.fragment");

    function c(f, r, d) {
        var h = null;
        if (d !== void 0 && (h = "" + d), r.key !== void 0 && (h = "" + r.key), "key" in r) {
            d = {};
            for (var p in r) p !== "key" && (d[p] = r[p])
        } else d = r;
        return r = d.ref, {
            $$typeof: s,
            type: f,
            key: h,
            ref: r !== void 0 ? r : null,
            props: d
        }
    }
    return wn.Fragment = i, wn.jsx = c, wn.jsxs = c, wn
}
var Sh;

function cy() {
    return Sh || (Sh = 1, $f.exports = iy()), $f.exports
}
var Ye = cy(),
    kf = {
        exports: {}
    },
    P = {};
var bh;

function fy() {
    if (bh) return P;
    bh = 1;
    var s = Symbol.for("react.transitional.element"),
        i = Symbol.for("react.portal"),
        c = Symbol.for("react.fragment"),
        f = Symbol.for("react.strict_mode"),
        r = Symbol.for("react.profiler"),
        d = Symbol.for("react.consumer"),
        h = Symbol.for("react.context"),
        p = Symbol.for("react.forward_ref"),
        y = Symbol.for("react.suspense"),
        g = Symbol.for("react.memo"),
        b = Symbol.for("react.lazy"),
        v = Symbol.for("react.activity"),
        T = Symbol.iterator;

    function _(E) {
        return E === null || typeof E != "object" ? null : (E = T && E[T] || E["@@iterator"], typeof E == "function" ? E : null)
    }
    var N = {
            isMounted: function() {
                return !1
            },
            enqueueForceUpdate: function() {},
            enqueueReplaceState: function() {},
            enqueueSetState: function() {}
        },
        q = Object.assign,
        j = {};

    function V(E, L, Y) {
        this.props = E, this.context = L, this.refs = j, this.updater = Y || N
    }
    V.prototype.isReactComponent = {}, V.prototype.setState = function(E, L) {
        if (typeof E != "object" && typeof E != "function" && E != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, E, L, "setState")
    }, V.prototype.forceUpdate = function(E) {
        this.updater.enqueueForceUpdate(this, E, "forceUpdate")
    };

    function G() {}
    G.prototype = V.prototype;

    function K(E, L, Y) {
        this.props = E, this.context = L, this.refs = j, this.updater = Y || N
    }
    var ut = K.prototype = new G;
    ut.constructor = K, q(ut, V.prototype), ut.isPureReactComponent = !0;
    var ft = Array.isArray;

    function pt() {}
    var F = {
            H: null,
            A: null,
            T: null,
            S: null
        },
        zt = Object.prototype.hasOwnProperty;

    function Ot(E, L, Y) {
        var Q = Y.ref;
        return {
            $$typeof: s,
            type: E,
            key: L,
            ref: Q !== void 0 ? Q : null,
            props: Y
        }
    }

    function Ct(E, L) {
        return Ot(E.type, L, E.props)
    }

    function Se(E) {
        return typeof E == "object" && E !== null && E.$$typeof === s
    }

    function Ft(E) {
        var L = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + E.replace(/[=:]/g, function(Y) {
            return L[Y]
        })
    }
    var Gt = /\/+/g;

    function Mt(E, L) {
        return typeof E == "object" && E !== null && E.key != null ? Ft("" + E.key) : L.toString(36)
    }

    function ee(E) {
        switch (E.status) {
            case "fulfilled":
                return E.value;
            case "rejected":
                throw E.reason;
            default:
                switch (typeof E.status == "string" ? E.then(pt, pt) : (E.status = "pending", E.then(function(L) {
                    E.status === "pending" && (E.status = "fulfilled", E.value = L)
                }, function(L) {
                    E.status === "pending" && (E.status = "rejected", E.reason = L)
                })), E.status) {
                    case "fulfilled":
                        return E.value;
                    case "rejected":
                        throw E.reason
                }
        }
        throw E
    }

    function D(E, L, Y, Q, I) {
        var lt = typeof E;
        (lt === "undefined" || lt === "boolean") && (E = null);
        var gt = !1;
        if (E === null) gt = !0;
        else switch (lt) {
            case "bigint":
            case "string":
            case "number":
                gt = !0;
                break;
            case "object":
                switch (E.$$typeof) {
                    case s:
                    case i:
                        gt = !0;
                        break;
                    case b:
                        return gt = E._init, D(gt(E._payload), L, Y, Q, I)
                }
        }
        if (gt) return I = I(E), gt = Q === "" ? "." + Mt(E, 0) : Q, ft(I) ? (Y = "", gt != null && (Y = gt.replace(Gt, "$&/") + "/"), D(I, L, Y, "", function(Va) {
            return Va
        })) : I != null && (Se(I) && (I = Ct(I, Y + (I.key == null || E && E.key === I.key ? "" : ("" + I.key).replace(Gt, "$&/") + "/") + gt)), L.push(I)), 1;
        gt = 0;
        var It = Q === "" ? "." : Q + ":";
        if (ft(E))
            for (var Nt = 0; Nt < E.length; Nt++) Q = E[Nt], lt = It + Mt(Q, Nt), gt += D(Q, L, Y, lt, I);
        else if (Nt = _(E), typeof Nt == "function")
            for (E = Nt.call(E), Nt = 0; !(Q = E.next()).done;) Q = Q.value, lt = It + Mt(Q, Nt++), gt += D(Q, L, Y, lt, I);
        else if (lt === "object") {
            if (typeof E.then == "function") return D(ee(E), L, Y, Q, I);
            throw L = String(E), Error("Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(E).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead.")
        }
        return gt
    }

    function B(E, L, Y) {
        if (E == null) return E;
        var Q = [],
            I = 0;
        return D(E, Q, "", "", function(lt) {
            return L.call(Y, lt, I++)
        }), Q
    }

    function $(E) {
        if (E._status === -1) {
            var L = E._result;
            L = L(), L.then(function(Y) {
                (E._status === 0 || E._status === -1) && (E._status = 1, E._result = Y)
            }, function(Y) {
                (E._status === 0 || E._status === -1) && (E._status = 2, E._result = Y)
            }), E._status === -1 && (E._status = 0, E._result = L)
        }
        if (E._status === 1) return E._result.default;
        throw E._result
    }
    var rt = typeof reportError == "function" ? reportError : function(E) {
            if (typeof window == "object" && typeof window.ErrorEvent == "function") {
                var L = new window.ErrorEvent("error", {
                    bubbles: !0,
                    cancelable: !0,
                    message: typeof E == "object" && E !== null && typeof E.message == "string" ? String(E.message) : String(E),
                    error: E
                });
                if (!window.dispatchEvent(L)) return
            } else if (typeof process == "object" && typeof process.emit == "function") {
                process.emit("uncaughtException", E);
                return
            }
            console.error(E)
        },
        mt = {
            map: B,
            forEach: function(E, L, Y) {
                B(E, function() {
                    L.apply(this, arguments)
                }, Y)
            },
            count: function(E) {
                var L = 0;
                return B(E, function() {
                    L++
                }), L
            },
            toArray: function(E) {
                return B(E, function(L) {
                    return L
                }) || []
            },
            only: function(E) {
                if (!Se(E)) throw Error("React.Children.only expected to receive a single React element child.");
                return E
            }
        };
    return P.Activity = v, P.Children = mt, P.Component = V, P.Fragment = c, P.Profiler = r, P.PureComponent = K, P.StrictMode = f, P.Suspense = y, P.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = F, P.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(E) {
            return F.H.useMemoCache(E)
        }
    }, P.cache = function(E) {
        return function() {
            return E.apply(null, arguments)
        }
    }, P.cacheSignal = function() {
        return null
    }, P.cloneElement = function(E, L, Y) {
        if (E == null) throw Error("The argument must be a React element, but you passed " + E + ".");
        var Q = q({}, E.props),
            I = E.key;
        if (L != null)
            for (lt in L.key !== void 0 && (I = "" + L.key), L) !zt.call(L, lt) || lt === "key" || lt === "__self" || lt === "__source" || lt === "ref" && L.ref === void 0 || (Q[lt] = L[lt]);
        var lt = arguments.length - 2;
        if (lt === 1) Q.children = Y;
        else if (1 < lt) {
            for (var gt = Array(lt), It = 0; It < lt; It++) gt[It] = arguments[It + 2];
            Q.children = gt
        }
        return Ot(E.type, I, Q)
    }, P.createContext = function(E) {
        return E = {
            $$typeof: h,
            _currentValue: E,
            _currentValue2: E,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        }, E.Provider = E, E.Consumer = {
            $$typeof: d,
            _context: E
        }, E
    }, P.createElement = function(E, L, Y) {
        var Q, I = {},
            lt = null;
        if (L != null)
            for (Q in L.key !== void 0 && (lt = "" + L.key), L) zt.call(L, Q) && Q !== "key" && Q !== "__self" && Q !== "__source" && (I[Q] = L[Q]);
        var gt = arguments.length - 2;
        if (gt === 1) I.children = Y;
        else if (1 < gt) {
            for (var It = Array(gt), Nt = 0; Nt < gt; Nt++) It[Nt] = arguments[Nt + 2];
            I.children = It
        }
        if (E && E.defaultProps)
            for (Q in gt = E.defaultProps, gt) I[Q] === void 0 && (I[Q] = gt[Q]);
        return Ot(E, lt, I)
    }, P.createRef = function() {
        return {
            current: null
        }
    }, P.forwardRef = function(E) {
        return {
            $$typeof: p,
            render: E
        }
    }, P.isValidElement = Se, P.lazy = function(E) {
        return {
            $$typeof: b,
            _payload: {
                _status: -1,
                _result: E
            },
            _init: $
        }
    }, P.memo = function(E, L) {
        return {
            $$typeof: g,
            type: E,
            compare: L === void 0 ? null : L
        }
    }, P.startTransition = function(E) {
        var L = F.T,
            Y = {};
        F.T = Y;
        try {
            var Q = E(),
                I = F.S;
            I !== null && I(Y, Q), typeof Q == "object" && Q !== null && typeof Q.then == "function" && Q.then(pt, rt)
        } catch (lt) {
            rt(lt)
        } finally {
            L !== null && Y.types !== null && (L.types = Y.types), F.T = L
        }
    }, P.unstable_useCacheRefresh = function() {
        return F.H.useCacheRefresh()
    }, P.use = function(E) {
        return F.H.use(E)
    }, P.useActionState = function(E, L, Y) {
        return F.H.useActionState(E, L, Y)
    }, P.useCallback = function(E, L) {
        return F.H.useCallback(E, L)
    }, P.useContext = function(E) {
        return F.H.useContext(E)
    }, P.useDebugValue = function() {}, P.useDeferredValue = function(E, L) {
        return F.H.useDeferredValue(E, L)
    }, P.useEffect = function(E, L) {
        return F.H.useEffect(E, L)
    }, P.useEffectEvent = function(E) {
        return F.H.useEffectEvent(E)
    }, P.useId = function() {
        return F.H.useId()
    }, P.useImperativeHandle = function(E, L, Y) {
        return F.H.useImperativeHandle(E, L, Y)
    }, P.useInsertionEffect = function(E, L) {
        return F.H.useInsertionEffect(E, L)
    }, P.useLayoutEffect = function(E, L) {
        return F.H.useLayoutEffect(E, L)
    }, P.useMemo = function(E, L) {
        return F.H.useMemo(E, L)
    }, P.useOptimistic = function(E, L) {
        return F.H.useOptimistic(E, L)
    }, P.useReducer = function(E, L, Y) {
        return F.H.useReducer(E, L, Y)
    }, P.useRef = function(E) {
        return F.H.useRef(E)
    }, P.useState = function(E) {
        return F.H.useState(E)
    }, P.useSyncExternalStore = function(E, L, Y) {
        return F.H.useSyncExternalStore(E, L, Y)
    }, P.useTransition = function() {
        return F.H.useTransition()
    }, P.version = "19.2.3", P
}
var Eh;

function cs() {
    return Eh || (Eh = 1, kf.exports = fy()), kf.exports
}
var U = cs();
const W = s => typeof s == "string",
    Bn = () => {
        let s, i;
        const c = new Promise((f, r) => {
            s = f, i = r
        });
        return c.resolve = s, c.reject = i, c
    },
    xh = s => s == null ? "" : "" + s,
    sy = (s, i, c) => {
        s.forEach(f => {
            i[f] && (c[f] = i[f])
        })
    },
    ry = /###/g,
    Oh = s => s && s.indexOf("###") > -1 ? s.replace(ry, ".") : s,
    Th = s => !s || W(s),
    Vn = (s, i, c) => {
        const f = W(i) ? i.split(".") : i;
        let r = 0;
        for (; r < f.length - 1;) {
            if (Th(s)) return {};
            const d = Oh(f[r]);
            !s[d] && c && (s[d] = new c), Object.prototype.hasOwnProperty.call(s, d) ? s = s[d] : s = {}, ++r
        }
        return Th(s) ? {} : {
            obj: s,
            k: Oh(f[r])
        }
    },
    Rh = (s, i, c) => {
        const {
            obj: f,
            k: r
        } = Vn(s, i, Object);
        if (f !== void 0 || i.length === 1) {
            f[r] = c;
            return
        }
        let d = i[i.length - 1],
            h = i.slice(0, i.length - 1),
            p = Vn(s, h, Object);
        for (; p.obj === void 0 && h.length;) d = `${h[h.length-1]}.${d}`, h = h.slice(0, h.length - 1), p = Vn(s, h, Object), p ? .obj && typeof p.obj[`${p.k}.${d}`] < "u" && (p.obj = void 0);
        p.obj[`${p.k}.${d}`] = c
    },
    oy = (s, i, c, f) => {
        const {
            obj: r,
            k: d
        } = Vn(s, i, Object);
        r[d] = r[d] || [], r[d].push(c)
    },
    Si = (s, i) => {
        const {
            obj: c,
            k: f
        } = Vn(s, i);
        if (c && Object.prototype.hasOwnProperty.call(c, f)) return c[f]
    },
    dy = (s, i, c) => {
        const f = Si(s, c);
        return f !== void 0 ? f : Si(i, c)
    },
    em = (s, i, c) => {
        for (const f in i) f !== "__proto__" && f !== "constructor" && (f in s ? W(s[f]) || s[f] instanceof String || W(i[f]) || i[f] instanceof String ? c && (s[f] = i[f]) : em(s[f], i[f], c) : s[f] = i[f]);
        return s
    },
    ja = s => s.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&");
var hy = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
    "/": "&#x2F;"
};
const my = s => W(s) ? s.replace(/[&<>"'\/]/g, i => hy[i]) : s;
class gy {
    constructor(i) {
        this.capacity = i, this.regExpMap = new Map, this.regExpQueue = []
    }
    getRegExp(i) {
        const c = this.regExpMap.get(i);
        if (c !== void 0) return c;
        const f = new RegExp(i);
        return this.regExpQueue.length === this.capacity && this.regExpMap.delete(this.regExpQueue.shift()), this.regExpMap.set(i, f), this.regExpQueue.push(i), f
    }
}
const py = [" ", ",", "?", "!", ";"],
    yy = new gy(20),
    vy = (s, i, c) => {
        i = i || "", c = c || "";
        const f = py.filter(h => i.indexOf(h) < 0 && c.indexOf(h) < 0);
        if (f.length === 0) return !0;
        const r = yy.getRegExp(`(${f.map(h=>h==="?"?"\\?":h).join("|")})`);
        let d = !r.test(s);
        if (!d) {
            const h = s.indexOf(c);
            h > 0 && !r.test(s.substring(0, h)) && (d = !0)
        }
        return d
    },
    ns = (s, i, c = ".") => {
        if (!s) return;
        if (s[i]) return Object.prototype.hasOwnProperty.call(s, i) ? s[i] : void 0;
        const f = i.split(c);
        let r = s;
        for (let d = 0; d < f.length;) {
            if (!r || typeof r != "object") return;
            let h, p = "";
            for (let y = d; y < f.length; ++y)
                if (y !== d && (p += c), p += f[y], h = r[p], h !== void 0) {
                    if (["string", "number", "boolean"].indexOf(typeof h) > -1 && y < f.length - 1) continue;
                    d += y - d + 1;
                    break
                }
            r = h
        }
        return r
    },
    Qn = s => s ? .replace("_", "-"),
    Sy = {
        type: "logger",
        log(s) {
            this.output("log", s)
        },
        warn(s) {
            this.output("warn", s)
        },
        error(s) {
            this.output("error", s)
        },
        output(s, i) {
            console ? .[s] ? .apply ? .(console, i)
        }
    };
class bi {
    constructor(i, c = {}) {
        this.init(i, c)
    }
    init(i, c = {}) {
        this.prefix = c.prefix || "i18next:", this.logger = i || Sy, this.options = c, this.debug = c.debug
    }
    log(...i) {
        return this.forward(i, "log", "", !0)
    }
    warn(...i) {
        return this.forward(i, "warn", "", !0)
    }
    error(...i) {
        return this.forward(i, "error", "")
    }
    deprecate(...i) {
        return this.forward(i, "warn", "WARNING DEPRECATED: ", !0)
    }
    forward(i, c, f, r) {
        return r && !this.debug ? null : (W(i[0]) && (i[0] = `${f}${this.prefix} ${i[0]}`), this.logger[c](i))
    }
    create(i) {
        return new bi(this.logger, {
            prefix: `${this.prefix}:${i}:`,
            ...this.options
        })
    }
    clone(i) {
        return i = i || this.options, i.prefix = i.prefix || this.prefix, new bi(this.logger, i)
    }
}
var Ge = new bi;
class Oi {
    constructor() {
        this.observers = {}
    }
    on(i, c) {
        return i.split(" ").forEach(f => {
            this.observers[f] || (this.observers[f] = new Map);
            const r = this.observers[f].get(c) || 0;
            this.observers[f].set(c, r + 1)
        }), this
    }
    off(i, c) {
        if (this.observers[i]) {
            if (!c) {
                delete this.observers[i];
                return
            }
            this.observers[i].delete(c)
        }
    }
    emit(i, ...c) {
        this.observers[i] && Array.from(this.observers[i].entries()).forEach(([r, d]) => {
            for (let h = 0; h < d; h++) r(...c)
        }), this.observers["*"] && Array.from(this.observers["*"].entries()).forEach(([r, d]) => {
            for (let h = 0; h < d; h++) r.apply(r, [i, ...c])
        })
    }
}
class zh extends Oi {
    constructor(i, c = {
        ns: ["translation"],
        defaultNS: "translation"
    }) {
        super(), this.data = i || {}, this.options = c, this.options.keySeparator === void 0 && (this.options.keySeparator = "."), this.options.ignoreJSONStructure === void 0 && (this.options.ignoreJSONStructure = !0)
    }
    addNamespaces(i) {
        this.options.ns.indexOf(i) < 0 && this.options.ns.push(i)
    }
    removeNamespaces(i) {
        const c = this.options.ns.indexOf(i);
        c > -1 && this.options.ns.splice(c, 1)
    }
    getResource(i, c, f, r = {}) {
        const d = r.keySeparator !== void 0 ? r.keySeparator : this.options.keySeparator,
            h = r.ignoreJSONStructure !== void 0 ? r.ignoreJSONStructure : this.options.ignoreJSONStructure;
        let p;
        i.indexOf(".") > -1 ? p = i.split(".") : (p = [i, c], f && (Array.isArray(f) ? p.push(...f) : W(f) && d ? p.push(...f.split(d)) : p.push(f)));
        const y = Si(this.data, p);
        return !y && !c && !f && i.indexOf(".") > -1 && (i = p[0], c = p[1], f = p.slice(2).join(".")), y || !h || !W(f) ? y : ns(this.data ? .[i] ? .[c], f, d)
    }
    addResource(i, c, f, r, d = {
        silent: !1
    }) {
        const h = d.keySeparator !== void 0 ? d.keySeparator : this.options.keySeparator;
        let p = [i, c];
        f && (p = p.concat(h ? f.split(h) : f)), i.indexOf(".") > -1 && (p = i.split("."), r = c, c = p[1]), this.addNamespaces(c), Rh(this.data, p, r), d.silent || this.emit("added", i, c, f, r)
    }
    addResources(i, c, f, r = {
        silent: !1
    }) {
        for (const d in f)(W(f[d]) || Array.isArray(f[d])) && this.addResource(i, c, d, f[d], {
            silent: !0
        });
        r.silent || this.emit("added", i, c, f)
    }
    addResourceBundle(i, c, f, r, d, h = {
        silent: !1,
        skipCopy: !1
    }) {
        let p = [i, c];
        i.indexOf(".") > -1 && (p = i.split("."), r = f, f = c, c = p[1]), this.addNamespaces(c);
        let y = Si(this.data, p) || {};
        h.skipCopy || (f = JSON.parse(JSON.stringify(f))), r ? em(y, f, d) : y = { ...y,
            ...f
        }, Rh(this.data, p, y), h.silent || this.emit("added", i, c, f)
    }
    removeResourceBundle(i, c) {
        this.hasResourceBundle(i, c) && delete this.data[i][c], this.removeNamespaces(c), this.emit("removed", i, c)
    }
    hasResourceBundle(i, c) {
        return this.getResource(i, c) !== void 0
    }
    getResourceBundle(i, c) {
        return c || (c = this.options.defaultNS), this.getResource(i, c)
    }
    getDataByLanguage(i) {
        return this.data[i]
    }
    hasLanguageSomeTranslations(i) {
        const c = this.getDataByLanguage(i);
        return !!(c && Object.keys(c) || []).find(r => c[r] && Object.keys(c[r]).length > 0)
    }
    toJSON() {
        return this.data
    }
}
var lm = {
    processors: {},
    addPostProcessor(s) {
        this.processors[s.name] = s
    },
    handle(s, i, c, f, r) {
        return s.forEach(d => {
            i = this.processors[d] ? .process(i, c, f, r) ? ? i
        }), i
    }
};
const am = Symbol("i18next/PATH_KEY");

function by() {
    const s = [],
        i = Object.create(null);
    let c;
    return i.get = (f, r) => (c ? .revoke ? .(), r === am ? s : (s.push(r), c = Proxy.revocable(f, i), c.proxy)), Proxy.revocable(Object.create(null), i).proxy
}

function us(s, i) {
    const {
        [am]: c
    } = s(by());
    return c.join(i ? .keySeparator ? ? ".")
}
const Ah = {},
    Ch = s => !W(s) && typeof s != "boolean" && typeof s != "number";
class Ei extends Oi {
    constructor(i, c = {}) {
        super(), sy(["resourceStore", "languageUtils", "pluralResolver", "interpolator", "backendConnector", "i18nFormat", "utils"], i, this), this.options = c, this.options.keySeparator === void 0 && (this.options.keySeparator = "."), this.logger = Ge.create("translator")
    }
    changeLanguage(i) {
        i && (this.language = i)
    }
    exists(i, c = {
        interpolation: {}
    }) {
        const f = { ...c
        };
        return i == null ? !1 : this.resolve(i, f) ? .res !== void 0
    }
    extractFromKey(i, c) {
        let f = c.nsSeparator !== void 0 ? c.nsSeparator : this.options.nsSeparator;
        f === void 0 && (f = ":");
        const r = c.keySeparator !== void 0 ? c.keySeparator : this.options.keySeparator;
        let d = c.ns || this.options.defaultNS || [];
        const h = f && i.indexOf(f) > -1,
            p = !this.options.userDefinedKeySeparator && !c.keySeparator && !this.options.userDefinedNsSeparator && !c.nsSeparator && !vy(i, f, r);
        if (h && !p) {
            const y = i.match(this.interpolator.nestingRegexp);
            if (y && y.length > 0) return {
                key: i,
                namespaces: W(d) ? [d] : d
            };
            const g = i.split(f);
            (f !== r || f === r && this.options.ns.indexOf(g[0]) > -1) && (d = g.shift()), i = g.join(r)
        }
        return {
            key: i,
            namespaces: W(d) ? [d] : d
        }
    }
    translate(i, c, f) {
        let r = typeof c == "object" ? { ...c
        } : c;
        if (typeof r != "object" && this.options.overloadTranslationOptionHandler && (r = this.options.overloadTranslationOptionHandler(arguments)), typeof options == "object" && (r = { ...r
            }), r || (r = {}), i == null) return "";
        typeof i == "function" && (i = us(i, r)), Array.isArray(i) || (i = [String(i)]);
        const d = r.returnDetails !== void 0 ? r.returnDetails : this.options.returnDetails,
            h = r.keySeparator !== void 0 ? r.keySeparator : this.options.keySeparator,
            {
                key: p,
                namespaces: y
            } = this.extractFromKey(i[i.length - 1], r),
            g = y[y.length - 1];
        let b = r.nsSeparator !== void 0 ? r.nsSeparator : this.options.nsSeparator;
        b === void 0 && (b = ":");
        const v = r.lng || this.language,
            T = r.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
        if (v ? .toLowerCase() === "cimode") return T ? d ? {
            res: `${g}${b}${p}`,
            usedKey: p,
            exactUsedKey: p,
            usedLng: v,
            usedNS: g,
            usedParams: this.getUsedParamsDetails(r)
        } : `${g}${b}${p}` : d ? {
            res: p,
            usedKey: p,
            exactUsedKey: p,
            usedLng: v,
            usedNS: g,
            usedParams: this.getUsedParamsDetails(r)
        } : p;
        const _ = this.resolve(i, r);
        let N = _ ? .res;
        const q = _ ? .usedKey || p,
            j = _ ? .exactUsedKey || p,
            V = ["[object Number]", "[object Function]", "[object RegExp]"],
            G = r.joinArrays !== void 0 ? r.joinArrays : this.options.joinArrays,
            K = !this.i18nFormat || this.i18nFormat.handleAsObject,
            ut = r.count !== void 0 && !W(r.count),
            ft = Ei.hasDefaultValue(r),
            pt = ut ? this.pluralResolver.getSuffix(v, r.count, r) : "",
            F = r.ordinal && ut ? this.pluralResolver.getSuffix(v, r.count, {
                ordinal: !1
            }) : "",
            zt = ut && !r.ordinal && r.count === 0,
            Ot = zt && r[`defaultValue${this.options.pluralSeparator}zero`] || r[`defaultValue${pt}`] || r[`defaultValue${F}`] || r.defaultValue;
        let Ct = N;
        K && !N && ft && (Ct = Ot);
        const Se = Ch(Ct),
            Ft = Object.prototype.toString.apply(Ct);
        if (K && Ct && Se && V.indexOf(Ft) < 0 && !(W(G) && Array.isArray(Ct))) {
            if (!r.returnObjects && !this.options.returnObjects) {
                this.options.returnedObjectHandler || this.logger.warn("accessing an object - but returnObjects options is not enabled!");
                const Gt = this.options.returnedObjectHandler ? this.options.returnedObjectHandler(q, Ct, { ...r,
                    ns: y
                }) : `key '${p} (${this.language})' returned an object instead of string.`;
                return d ? (_.res = Gt, _.usedParams = this.getUsedParamsDetails(r), _) : Gt
            }
            if (h) {
                const Gt = Array.isArray(Ct),
                    Mt = Gt ? [] : {},
                    ee = Gt ? j : q;
                for (const D in Ct)
                    if (Object.prototype.hasOwnProperty.call(Ct, D)) {
                        const B = `${ee}${h}${D}`;
                        ft && !N ? Mt[D] = this.translate(B, { ...r,
                            defaultValue: Ch(Ot) ? Ot[D] : void 0,
                            joinArrays: !1,
                            ns: y
                        }) : Mt[D] = this.translate(B, { ...r,
                            joinArrays: !1,
                            ns: y
                        }), Mt[D] === B && (Mt[D] = Ct[D])
                    }
                N = Mt
            }
        } else if (K && W(G) && Array.isArray(N)) N = N.join(G), N && (N = this.extendTranslation(N, i, r, f));
        else {
            let Gt = !1,
                Mt = !1;
            !this.isValidLookup(N) && ft && (Gt = !0, N = Ot), this.isValidLookup(N) || (Mt = !0, N = p);
            const D = (r.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey) && Mt ? void 0 : N,
                B = ft && Ot !== N && this.options.updateMissing;
            if (Mt || Gt || B) {
                if (this.logger.log(B ? "updateKey" : "missingKey", v, g, p, B ? Ot : N), h) {
                    const E = this.resolve(p, { ...r,
                        keySeparator: !1
                    });
                    E && E.res && this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")
                }
                let $ = [];
                const rt = this.languageUtils.getFallbackCodes(this.options.fallbackLng, r.lng || this.language);
                if (this.options.saveMissingTo === "fallback" && rt && rt[0])
                    for (let E = 0; E < rt.length; E++) $.push(rt[E]);
                else this.options.saveMissingTo === "all" ? $ = this.languageUtils.toResolveHierarchy(r.lng || this.language) : $.push(r.lng || this.language);
                const mt = (E, L, Y) => {
                    const Q = ft && Y !== N ? Y : D;
                    this.options.missingKeyHandler ? this.options.missingKeyHandler(E, g, L, Q, B, r) : this.backendConnector ? .saveMissing && this.backendConnector.saveMissing(E, g, L, Q, B, r), this.emit("missingKey", E, g, L, N)
                };
                this.options.saveMissing && (this.options.saveMissingPlurals && ut ? $.forEach(E => {
                    const L = this.pluralResolver.getSuffixes(E, r);
                    zt && r[`defaultValue${this.options.pluralSeparator}zero`] && L.indexOf(`${this.options.pluralSeparator}zero`) < 0 && L.push(`${this.options.pluralSeparator}zero`), L.forEach(Y => {
                        mt([E], p + Y, r[`defaultValue${Y}`] || Ot)
                    })
                }) : mt($, p, Ot))
            }
            N = this.extendTranslation(N, i, r, _, f), Mt && N === p && this.options.appendNamespaceToMissingKey && (N = `${g}${b}${p}`), (Mt || Gt) && this.options.parseMissingKeyHandler && (N = this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey ? `${g}${b}${p}` : p, Gt ? N : void 0, r))
        }
        return d ? (_.res = N, _.usedParams = this.getUsedParamsDetails(r), _) : N
    }
    extendTranslation(i, c, f, r, d) {
        if (this.i18nFormat ? .parse) i = this.i18nFormat.parse(i, { ...this.options.interpolation.defaultVariables,
            ...f
        }, f.lng || this.language || r.usedLng, r.usedNS, r.usedKey, {
            resolved: r
        });
        else if (!f.skipInterpolation) {
            f.interpolation && this.interpolator.init({ ...f,
                interpolation: { ...this.options.interpolation,
                    ...f.interpolation
                }
            });
            const y = W(i) && (f ? .interpolation ? .skipOnVariables !== void 0 ? f.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables);
            let g;
            if (y) {
                const v = i.match(this.interpolator.nestingRegexp);
                g = v && v.length
            }
            let b = f.replace && !W(f.replace) ? f.replace : f;
            if (this.options.interpolation.defaultVariables && (b = { ...this.options.interpolation.defaultVariables,
                    ...b
                }), i = this.interpolator.interpolate(i, b, f.lng || this.language || r.usedLng, f), y) {
                const v = i.match(this.interpolator.nestingRegexp),
                    T = v && v.length;
                g < T && (f.nest = !1)
            }!f.lng && r && r.res && (f.lng = this.language || r.usedLng), f.nest !== !1 && (i = this.interpolator.nest(i, (...v) => d ? .[0] === v[0] && !f.context ? (this.logger.warn(`It seems you are nesting recursively key: ${v[0]} in key: ${c[0]}`), null) : this.translate(...v, c), f)), f.interpolation && this.interpolator.reset()
        }
        const h = f.postProcess || this.options.postProcess,
            p = W(h) ? [h] : h;
        return i != null && p ? .length && f.applyPostProcessor !== !1 && (i = lm.handle(p, i, c, this.options && this.options.postProcessPassResolved ? {
            i18nResolved: { ...r,
                usedParams: this.getUsedParamsDetails(f)
            },
            ...f
        } : f, this)), i
    }
    resolve(i, c = {}) {
        let f, r, d, h, p;
        return W(i) && (i = [i]), i.forEach(y => {
            if (this.isValidLookup(f)) return;
            const g = this.extractFromKey(y, c),
                b = g.key;
            r = b;
            let v = g.namespaces;
            this.options.fallbackNS && (v = v.concat(this.options.fallbackNS));
            const T = c.count !== void 0 && !W(c.count),
                _ = T && !c.ordinal && c.count === 0,
                N = c.context !== void 0 && (W(c.context) || typeof c.context == "number") && c.context !== "",
                q = c.lngs ? c.lngs : this.languageUtils.toResolveHierarchy(c.lng || this.language, c.fallbackLng);
            v.forEach(j => {
                this.isValidLookup(f) || (p = j, !Ah[`${q[0]}-${j}`] && this.utils ? .hasLoadedNamespace && !this.utils ? .hasLoadedNamespace(p) && (Ah[`${q[0]}-${j}`] = !0, this.logger.warn(`key "${r}" for languages "${q.join(", ")}" won't get resolved as namespace "${p}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")), q.forEach(V => {
                    if (this.isValidLookup(f)) return;
                    h = V;
                    const G = [b];
                    if (this.i18nFormat ? .addLookupKeys) this.i18nFormat.addLookupKeys(G, b, V, j, c);
                    else {
                        let ut;
                        T && (ut = this.pluralResolver.getSuffix(V, c.count, c));
                        const ft = `${this.options.pluralSeparator}zero`,
                            pt = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
                        if (T && (c.ordinal && ut.indexOf(pt) === 0 && G.push(b + ut.replace(pt, this.options.pluralSeparator)), G.push(b + ut), _ && G.push(b + ft)), N) {
                            const F = `${b}${this.options.contextSeparator||"_"}${c.context}`;
                            G.push(F), T && (c.ordinal && ut.indexOf(pt) === 0 && G.push(F + ut.replace(pt, this.options.pluralSeparator)), G.push(F + ut), _ && G.push(F + ft))
                        }
                    }
                    let K;
                    for (; K = G.pop();) this.isValidLookup(f) || (d = K, f = this.getResource(V, j, K, c))
                }))
            })
        }), {
            res: f,
            usedKey: r,
            exactUsedKey: d,
            usedLng: h,
            usedNS: p
        }
    }
    isValidLookup(i) {
        return i !== void 0 && !(!this.options.returnNull && i === null) && !(!this.options.returnEmptyString && i === "")
    }
    getResource(i, c, f, r = {}) {
        return this.i18nFormat ? .getResource ? this.i18nFormat.getResource(i, c, f, r) : this.resourceStore.getResource(i, c, f, r)
    }
    getUsedParamsDetails(i = {}) {
        const c = ["defaultValue", "ordinal", "context", "replace", "lng", "lngs", "fallbackLng", "ns", "keySeparator", "nsSeparator", "returnObjects", "returnDetails", "joinArrays", "postProcess", "interpolation"],
            f = i.replace && !W(i.replace);
        let r = f ? i.replace : i;
        if (f && typeof i.count < "u" && (r.count = i.count), this.options.interpolation.defaultVariables && (r = { ...this.options.interpolation.defaultVariables,
                ...r
            }), !f) {
            r = { ...r
            };
            for (const d of c) delete r[d]
        }
        return r
    }
    static hasDefaultValue(i) {
        const c = "defaultValue";
        for (const f in i)
            if (Object.prototype.hasOwnProperty.call(i, f) && c === f.substring(0, c.length) && i[f] !== void 0) return !0;
        return !1
    }
}
class _h {
    constructor(i) {
        this.options = i, this.supportedLngs = this.options.supportedLngs || !1, this.logger = Ge.create("languageUtils")
    }
    getScriptPartFromCode(i) {
        if (i = Qn(i), !i || i.indexOf("-") < 0) return null;
        const c = i.split("-");
        return c.length === 2 || (c.pop(), c[c.length - 1].toLowerCase() === "x") ? null : this.formatLanguageCode(c.join("-"))
    }
    getLanguagePartFromCode(i) {
        if (i = Qn(i), !i || i.indexOf("-") < 0) return i;
        const c = i.split("-");
        return this.formatLanguageCode(c[0])
    }
    formatLanguageCode(i) {
        if (W(i) && i.indexOf("-") > -1) {
            let c;
            try {
                c = Intl.getCanonicalLocales(i)[0]
            } catch {}
            return c && this.options.lowerCaseLng && (c = c.toLowerCase()), c || (this.options.lowerCaseLng ? i.toLowerCase() : i)
        }
        return this.options.cleanCode || this.options.lowerCaseLng ? i.toLowerCase() : i
    }
    isSupportedCode(i) {
        return (this.options.load === "languageOnly" || this.options.nonExplicitSupportedLngs) && (i = this.getLanguagePartFromCode(i)), !this.supportedLngs || !this.supportedLngs.length || this.supportedLngs.indexOf(i) > -1
    }
    getBestMatchFromCodes(i) {
        if (!i) return null;
        let c;
        return i.forEach(f => {
            if (c) return;
            const r = this.formatLanguageCode(f);
            (!this.options.supportedLngs || this.isSupportedCode(r)) && (c = r)
        }), !c && this.options.supportedLngs && i.forEach(f => {
            if (c) return;
            const r = this.getScriptPartFromCode(f);
            if (this.isSupportedCode(r)) return c = r;
            const d = this.getLanguagePartFromCode(f);
            if (this.isSupportedCode(d)) return c = d;
            c = this.options.supportedLngs.find(h => {
                if (h === d) return h;
                if (!(h.indexOf("-") < 0 && d.indexOf("-") < 0) && (h.indexOf("-") > 0 && d.indexOf("-") < 0 && h.substring(0, h.indexOf("-")) === d || h.indexOf(d) === 0 && d.length > 1)) return h
            })
        }), c || (c = this.getFallbackCodes(this.options.fallbackLng)[0]), c
    }
    getFallbackCodes(i, c) {
        if (!i) return [];
        if (typeof i == "function" && (i = i(c)), W(i) && (i = [i]), Array.isArray(i)) return i;
        if (!c) return i.default || [];
        let f = i[c];
        return f || (f = i[this.getScriptPartFromCode(c)]), f || (f = i[this.formatLanguageCode(c)]), f || (f = i[this.getLanguagePartFromCode(c)]), f || (f = i.default), f || []
    }
    toResolveHierarchy(i, c) {
        const f = this.getFallbackCodes((c === !1 ? [] : c) || this.options.fallbackLng || [], i),
            r = [],
            d = h => {
                h && (this.isSupportedCode(h) ? r.push(h) : this.logger.warn(`rejecting language code not found in supportedLngs: ${h}`))
            };
        return W(i) && (i.indexOf("-") > -1 || i.indexOf("_") > -1) ? (this.options.load !== "languageOnly" && d(this.formatLanguageCode(i)), this.options.load !== "languageOnly" && this.options.load !== "currentOnly" && d(this.getScriptPartFromCode(i)), this.options.load !== "currentOnly" && d(this.getLanguagePartFromCode(i))) : W(i) && d(this.formatLanguageCode(i)), f.forEach(h => {
            r.indexOf(h) < 0 && d(this.formatLanguageCode(h))
        }), r
    }
}
const Dh = {
        zero: 0,
        one: 1,
        two: 2,
        few: 3,
        many: 4,
        other: 5
    },
    Mh = {
        select: s => s === 1 ? "one" : "other",
        resolvedOptions: () => ({
            pluralCategories: ["one", "other"]
        })
    };
class Ey {
    constructor(i, c = {}) {
        this.languageUtils = i, this.options = c, this.logger = Ge.create("pluralResolver"), this.pluralRulesCache = {}
    }
    addRule(i, c) {
        this.rules[i] = c
    }
    clearCache() {
        this.pluralRulesCache = {}
    }
    getRule(i, c = {}) {
        const f = Qn(i === "dev" ? "en" : i),
            r = c.ordinal ? "ordinal" : "cardinal",
            d = JSON.stringify({
                cleanedCode: f,
                type: r
            });
        if (d in this.pluralRulesCache) return this.pluralRulesCache[d];
        let h;
        try {
            h = new Intl.PluralRules(f, {
                type: r
            })
        } catch {
            if (!Intl) return this.logger.error("No Intl support, please use an Intl polyfill!"), Mh;
            if (!i.match(/-|_/)) return Mh;
            const y = this.languageUtils.getLanguagePartFromCode(i);
            h = this.getRule(y, c)
        }
        return this.pluralRulesCache[d] = h, h
    }
    needsPlural(i, c = {}) {
        let f = this.getRule(i, c);
        return f || (f = this.getRule("dev", c)), f ? .resolvedOptions().pluralCategories.length > 1
    }
    getPluralFormsOfKey(i, c, f = {}) {
        return this.getSuffixes(i, f).map(r => `${c}${r}`)
    }
    getSuffixes(i, c = {}) {
        let f = this.getRule(i, c);
        return f || (f = this.getRule("dev", c)), f ? f.resolvedOptions().pluralCategories.sort((r, d) => Dh[r] - Dh[d]).map(r => `${this.options.prepend}${c.ordinal?`ordinal${this.options.prepend}`:""}${r}`) : []
    }
    getSuffix(i, c, f = {}) {
        const r = this.getRule(i, f);
        return r ? `${this.options.prepend}${f.ordinal?`ordinal${this.options.prepend}`:""}${r.select(c)}` : (this.logger.warn(`no plural rule found for: ${i}`), this.getSuffix("dev", c, f))
    }
}
const Nh = (s, i, c, f = ".", r = !0) => {
        let d = dy(s, i, c);
        return !d && r && W(c) && (d = ns(s, c, f), d === void 0 && (d = ns(i, c, f))), d
    },
    Ff = s => s.replace(/\$/g, "$$$$");
class xy {
    constructor(i = {}) {
        this.logger = Ge.create("interpolator"), this.options = i, this.format = i ? .interpolation ? .format || (c => c), this.init(i)
    }
    init(i = {}) {
        i.interpolation || (i.interpolation = {
            escapeValue: !0
        });
        const {
            escape: c,
            escapeValue: f,
            useRawValueToEscape: r,
            prefix: d,
            prefixEscaped: h,
            suffix: p,
            suffixEscaped: y,
            formatSeparator: g,
            unescapeSuffix: b,
            unescapePrefix: v,
            nestingPrefix: T,
            nestingPrefixEscaped: _,
            nestingSuffix: N,
            nestingSuffixEscaped: q,
            nestingOptionsSeparator: j,
            maxReplaces: V,
            alwaysFormat: G
        } = i.interpolation;
        this.escape = c !== void 0 ? c : my, this.escapeValue = f !== void 0 ? f : !0, this.useRawValueToEscape = r !== void 0 ? r : !1, this.prefix = d ? ja(d) : h || "{{", this.suffix = p ? ja(p) : y || "}}", this.formatSeparator = g || ",", this.unescapePrefix = b ? "" : v || "-", this.unescapeSuffix = this.unescapePrefix ? "" : b || "", this.nestingPrefix = T ? ja(T) : _ || ja("$t("), this.nestingSuffix = N ? ja(N) : q || ja(")"), this.nestingOptionsSeparator = j || ",", this.maxReplaces = V || 1e3, this.alwaysFormat = G !== void 0 ? G : !1, this.resetRegExp()
    }
    reset() {
        this.options && this.init(this.options)
    }
    resetRegExp() {
        const i = (c, f) => c ? .source === f ? (c.lastIndex = 0, c) : new RegExp(f, "g");
        this.regexp = i(this.regexp, `${this.prefix}(.+?)${this.suffix}`), this.regexpUnescape = i(this.regexpUnescape, `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`), this.nestingRegexp = i(this.nestingRegexp, `${this.nestingPrefix}((?:[^()"']+|"[^"]*"|'[^']*'|\\((?:[^()]|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)
    }
    interpolate(i, c, f, r) {
        let d, h, p;
        const y = this.options && this.options.interpolation && this.options.interpolation.defaultVariables || {},
            g = _ => {
                if (_.indexOf(this.formatSeparator) < 0) {
                    const V = Nh(c, y, _, this.options.keySeparator, this.options.ignoreJSONStructure);
                    return this.alwaysFormat ? this.format(V, void 0, f, { ...r,
                        ...c,
                        interpolationkey: _
                    }) : V
                }
                const N = _.split(this.formatSeparator),
                    q = N.shift().trim(),
                    j = N.join(this.formatSeparator).trim();
                return this.format(Nh(c, y, q, this.options.keySeparator, this.options.ignoreJSONStructure), j, f, { ...r,
                    ...c,
                    interpolationkey: q
                })
            };
        this.resetRegExp();
        const b = r ? .missingInterpolationHandler || this.options.missingInterpolationHandler,
            v = r ? .interpolation ? .skipOnVariables !== void 0 ? r.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
        return [{
            regex: this.regexpUnescape,
            safeValue: _ => Ff(_)
        }, {
            regex: this.regexp,
            safeValue: _ => this.escapeValue ? Ff(this.escape(_)) : Ff(_)
        }].forEach(_ => {
            for (p = 0; d = _.regex.exec(i);) {
                const N = d[1].trim();
                if (h = g(N), h === void 0)
                    if (typeof b == "function") {
                        const j = b(i, d, r);
                        h = W(j) ? j : ""
                    } else if (r && Object.prototype.hasOwnProperty.call(r, N)) h = "";
                else if (v) {
                    h = d[0];
                    continue
                } else this.logger.warn(`missed to pass in variable ${N} for interpolating ${i}`), h = "";
                else !W(h) && !this.useRawValueToEscape && (h = xh(h));
                const q = _.safeValue(h);
                if (i = i.replace(d[0], q), v ? (_.regex.lastIndex += h.length, _.regex.lastIndex -= d[0].length) : _.regex.lastIndex = 0, p++, p >= this.maxReplaces) break
            }
        }), i
    }
    nest(i, c, f = {}) {
        let r, d, h;
        const p = (y, g) => {
            const b = this.nestingOptionsSeparator;
            if (y.indexOf(b) < 0) return y;
            const v = y.split(new RegExp(`${b}[ ]*{`));
            let T = `{${v[1]}`;
            y = v[0], T = this.interpolate(T, h);
            const _ = T.match(/'/g),
                N = T.match(/"/g);
            ((_ ? .length ? ? 0) % 2 === 0 && !N || N.length % 2 !== 0) && (T = T.replace(/'/g, '"'));
            try {
                h = JSON.parse(T), g && (h = { ...g,
                    ...h
                })
            } catch (q) {
                return this.logger.warn(`failed parsing options string in nesting for key ${y}`, q), `${y}${b}${T}`
            }
            return h.defaultValue && h.defaultValue.indexOf(this.prefix) > -1 && delete h.defaultValue, y
        };
        for (; r = this.nestingRegexp.exec(i);) {
            let y = [];
            h = { ...f
            }, h = h.replace && !W(h.replace) ? h.replace : h, h.applyPostProcessor = !1, delete h.defaultValue;
            const g = /{.*}/.test(r[1]) ? r[1].lastIndexOf("}") + 1 : r[1].indexOf(this.formatSeparator);
            if (g !== -1 && (y = r[1].slice(g).split(this.formatSeparator).map(b => b.trim()).filter(Boolean), r[1] = r[1].slice(0, g)), d = c(p.call(this, r[1].trim(), h), h), d && r[0] === i && !W(d)) return d;
            W(d) || (d = xh(d)), d || (this.logger.warn(`missed to resolve ${r[1]} for nesting ${i}`), d = ""), y.length && (d = y.reduce((b, v) => this.format(b, v, f.lng, { ...f,
                interpolationkey: r[1].trim()
            }), d.trim())), i = i.replace(r[0], d), this.regexp.lastIndex = 0
        }
        return i
    }
}
const Oy = s => {
        let i = s.toLowerCase().trim();
        const c = {};
        if (s.indexOf("(") > -1) {
            const f = s.split("(");
            i = f[0].toLowerCase().trim();
            const r = f[1].substring(0, f[1].length - 1);
            i === "currency" && r.indexOf(":") < 0 ? c.currency || (c.currency = r.trim()) : i === "relativetime" && r.indexOf(":") < 0 ? c.range || (c.range = r.trim()) : r.split(";").forEach(h => {
                if (h) {
                    const [p, ...y] = h.split(":"), g = y.join(":").trim().replace(/^'+|'+$/g, ""), b = p.trim();
                    c[b] || (c[b] = g), g === "false" && (c[b] = !1), g === "true" && (c[b] = !0), isNaN(g) || (c[b] = parseInt(g, 10))
                }
            })
        }
        return {
            formatName: i,
            formatOptions: c
        }
    },
    Uh = s => {
        const i = {};
        return (c, f, r) => {
            let d = r;
            r && r.interpolationkey && r.formatParams && r.formatParams[r.interpolationkey] && r[r.interpolationkey] && (d = { ...d,
                [r.interpolationkey]: void 0
            });
            const h = f + JSON.stringify(d);
            let p = i[h];
            return p || (p = s(Qn(f), r), i[h] = p), p(c)
        }
    },
    Ty = s => (i, c, f) => s(Qn(c), f)(i);
class Ry {
    constructor(i = {}) {
        this.logger = Ge.create("formatter"), this.options = i, this.init(i)
    }
    init(i, c = {
        interpolation: {}
    }) {
        this.formatSeparator = c.interpolation.formatSeparator || ",";
        const f = c.cacheInBuiltFormats ? Uh : Ty;
        this.formats = {
            number: f((r, d) => {
                const h = new Intl.NumberFormat(r, { ...d
                });
                return p => h.format(p)
            }),
            currency: f((r, d) => {
                const h = new Intl.NumberFormat(r, { ...d,
                    style: "currency"
                });
                return p => h.format(p)
            }),
            datetime: f((r, d) => {
                const h = new Intl.DateTimeFormat(r, { ...d
                });
                return p => h.format(p)
            }),
            relativetime: f((r, d) => {
                const h = new Intl.RelativeTimeFormat(r, { ...d
                });
                return p => h.format(p, d.range || "day")
            }),
            list: f((r, d) => {
                const h = new Intl.ListFormat(r, { ...d
                });
                return p => h.format(p)
            })
        }
    }
    add(i, c) {
        this.formats[i.toLowerCase().trim()] = c
    }
    addCached(i, c) {
        this.formats[i.toLowerCase().trim()] = Uh(c)
    }
    format(i, c, f, r = {}) {
        const d = c.split(this.formatSeparator);
        if (d.length > 1 && d[0].indexOf("(") > 1 && d[0].indexOf(")") < 0 && d.find(p => p.indexOf(")") > -1)) {
            const p = d.findIndex(y => y.indexOf(")") > -1);
            d[0] = [d[0], ...d.splice(1, p)].join(this.formatSeparator)
        }
        return d.reduce((p, y) => {
            const {
                formatName: g,
                formatOptions: b
            } = Oy(y);
            if (this.formats[g]) {
                let v = p;
                try {
                    const T = r ? .formatParams ? .[r.interpolationkey] || {},
                        _ = T.locale || T.lng || r.locale || r.lng || f;
                    v = this.formats[g](p, _, { ...b,
                        ...r,
                        ...T
                    })
                } catch (T) {
                    this.logger.warn(T)
                }
                return v
            } else this.logger.warn(`there was no format function for ${g}`);
            return p
        }, i)
    }
}
const zy = (s, i) => {
    s.pending[i] !== void 0 && (delete s.pending[i], s.pendingCount--)
};
class Ay extends Oi {
    constructor(i, c, f, r = {}) {
        super(), this.backend = i, this.store = c, this.services = f, this.languageUtils = f.languageUtils, this.options = r, this.logger = Ge.create("backendConnector"), this.waitingReads = [], this.maxParallelReads = r.maxParallelReads || 10, this.readingCalls = 0, this.maxRetries = r.maxRetries >= 0 ? r.maxRetries : 5, this.retryTimeout = r.retryTimeout >= 1 ? r.retryTimeout : 350, this.state = {}, this.queue = [], this.backend ? .init ? .(f, r.backend, r)
    }
    queueLoad(i, c, f, r) {
        const d = {},
            h = {},
            p = {},
            y = {};
        return i.forEach(g => {
            let b = !0;
            c.forEach(v => {
                const T = `${g}|${v}`;
                !f.reload && this.store.hasResourceBundle(g, v) ? this.state[T] = 2 : this.state[T] < 0 || (this.state[T] === 1 ? h[T] === void 0 && (h[T] = !0) : (this.state[T] = 1, b = !1, h[T] === void 0 && (h[T] = !0), d[T] === void 0 && (d[T] = !0), y[v] === void 0 && (y[v] = !0)))
            }), b || (p[g] = !0)
        }), (Object.keys(d).length || Object.keys(h).length) && this.queue.push({
            pending: h,
            pendingCount: Object.keys(h).length,
            loaded: {},
            errors: [],
            callback: r
        }), {
            toLoad: Object.keys(d),
            pending: Object.keys(h),
            toLoadLanguages: Object.keys(p),
            toLoadNamespaces: Object.keys(y)
        }
    }
    loaded(i, c, f) {
        const r = i.split("|"),
            d = r[0],
            h = r[1];
        c && this.emit("failedLoading", d, h, c), !c && f && this.store.addResourceBundle(d, h, f, void 0, void 0, {
            skipCopy: !0
        }), this.state[i] = c ? -1 : 2, c && f && (this.state[i] = 0);
        const p = {};
        this.queue.forEach(y => {
            oy(y.loaded, [d], h), zy(y, i), c && y.errors.push(c), y.pendingCount === 0 && !y.done && (Object.keys(y.loaded).forEach(g => {
                p[g] || (p[g] = {});
                const b = y.loaded[g];
                b.length && b.forEach(v => {
                    p[g][v] === void 0 && (p[g][v] = !0)
                })
            }), y.done = !0, y.errors.length ? y.callback(y.errors) : y.callback())
        }), this.emit("loaded", p), this.queue = this.queue.filter(y => !y.done)
    }
    read(i, c, f, r = 0, d = this.retryTimeout, h) {
        if (!i.length) return h(null, {});
        if (this.readingCalls >= this.maxParallelReads) {
            this.waitingReads.push({
                lng: i,
                ns: c,
                fcName: f,
                tried: r,
                wait: d,
                callback: h
            });
            return
        }
        this.readingCalls++;
        const p = (g, b) => {
                if (this.readingCalls--, this.waitingReads.length > 0) {
                    const v = this.waitingReads.shift();
                    this.read(v.lng, v.ns, v.fcName, v.tried, v.wait, v.callback)
                }
                if (g && b && r < this.maxRetries) {
                    setTimeout(() => {
                        this.read.call(this, i, c, f, r + 1, d * 2, h)
                    }, d);
                    return
                }
                h(g, b)
            },
            y = this.backend[f].bind(this.backend);
        if (y.length === 2) {
            try {
                const g = y(i, c);
                g && typeof g.then == "function" ? g.then(b => p(null, b)).catch(p) : p(null, g)
            } catch (g) {
                p(g)
            }
            return
        }
        return y(i, c, p)
    }
    prepareLoading(i, c, f = {}, r) {
        if (!this.backend) return this.logger.warn("No backend was added via i18next.use. Will not load resources."), r && r();
        W(i) && (i = this.languageUtils.toResolveHierarchy(i)), W(c) && (c = [c]);
        const d = this.queueLoad(i, c, f, r);
        if (!d.toLoad.length) return d.pending.length || r(), null;
        d.toLoad.forEach(h => {
            this.loadOne(h)
        })
    }
    load(i, c, f) {
        this.prepareLoading(i, c, {}, f)
    }
    reload(i, c, f) {
        this.prepareLoading(i, c, {
            reload: !0
        }, f)
    }
    loadOne(i, c = "") {
        const f = i.split("|"),
            r = f[0],
            d = f[1];
        this.read(r, d, "read", void 0, void 0, (h, p) => {
            h && this.logger.warn(`${c}loading namespace ${d} for language ${r} failed`, h), !h && p && this.logger.log(`${c}loaded namespace ${d} for language ${r}`, p), this.loaded(i, h, p)
        })
    }
    saveMissing(i, c, f, r, d, h = {}, p = () => {}) {
        if (this.services ? .utils ? .hasLoadedNamespace && !this.services ? .utils ? .hasLoadedNamespace(c)) {
            this.logger.warn(`did not save key "${f}" as the namespace "${c}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
            return
        }
        if (!(f == null || f === "")) {
            if (this.backend ? .create) {
                const y = { ...h,
                        isUpdate: d
                    },
                    g = this.backend.create.bind(this.backend);
                if (g.length < 6) try {
                    let b;
                    g.length === 5 ? b = g(i, c, f, r, y) : b = g(i, c, f, r), b && typeof b.then == "function" ? b.then(v => p(null, v)).catch(p) : p(null, b)
                } catch (b) {
                    p(b)
                } else g(i, c, f, r, p, y)
            }!i || !i[0] || this.store.addResource(i[0], c, f, r)
        }
    }
}
const Lh = () => ({
        debug: !1,
        initAsync: !0,
        ns: ["translation"],
        defaultNS: ["translation"],
        fallbackLng: ["dev"],
        fallbackNS: !1,
        supportedLngs: !1,
        nonExplicitSupportedLngs: !1,
        load: "all",
        preload: !1,
        simplifyPluralSuffix: !0,
        keySeparator: ".",
        nsSeparator: ":",
        pluralSeparator: "_",
        contextSeparator: "_",
        partialBundledLanguages: !1,
        saveMissing: !1,
        updateMissing: !1,
        saveMissingTo: "fallback",
        saveMissingPlurals: !0,
        missingKeyHandler: !1,
        missingInterpolationHandler: !1,
        postProcess: !1,
        postProcessPassResolved: !1,
        returnNull: !1,
        returnEmptyString: !0,
        returnObjects: !1,
        joinArrays: !1,
        returnedObjectHandler: !1,
        parseMissingKeyHandler: !1,
        appendNamespaceToMissingKey: !1,
        appendNamespaceToCIMode: !1,
        overloadTranslationOptionHandler: s => {
            let i = {};
            if (typeof s[1] == "object" && (i = s[1]), W(s[1]) && (i.defaultValue = s[1]), W(s[2]) && (i.tDescription = s[2]), typeof s[2] == "object" || typeof s[3] == "object") {
                const c = s[3] || s[2];
                Object.keys(c).forEach(f => {
                    i[f] = c[f]
                })
            }
            return i
        },
        interpolation: {
            escapeValue: !0,
            format: s => s,
            prefix: "{{",
            suffix: "}}",
            formatSeparator: ",",
            unescapePrefix: "-",
            nestingPrefix: "$t(",
            nestingSuffix: ")",
            nestingOptionsSeparator: ",",
            maxReplaces: 1e3,
            skipOnVariables: !0
        },
        cacheInBuiltFormats: !0
    }),
    Hh = s => (W(s.ns) && (s.ns = [s.ns]), W(s.fallbackLng) && (s.fallbackLng = [s.fallbackLng]), W(s.fallbackNS) && (s.fallbackNS = [s.fallbackNS]), s.supportedLngs ? .indexOf ? .("cimode") < 0 && (s.supportedLngs = s.supportedLngs.concat(["cimode"])), typeof s.initImmediate == "boolean" && (s.initAsync = s.initImmediate), s),
    gi = () => {},
    Cy = s => {
        Object.getOwnPropertyNames(Object.getPrototypeOf(s)).forEach(c => {
            typeof s[c] == "function" && (s[c] = s[c].bind(s))
        })
    };
class Xn extends Oi {
    constructor(i = {}, c) {
        if (super(), this.options = Hh(i), this.services = {}, this.logger = Ge, this.modules = {
                external: []
            }, Cy(this), c && !this.isInitialized && !i.isClone) {
            if (!this.options.initAsync) return this.init(i, c), this;
            setTimeout(() => {
                this.init(i, c)
            }, 0)
        }
    }
    init(i = {}, c) {
        this.isInitializing = !0, typeof i == "function" && (c = i, i = {}), i.defaultNS == null && i.ns && (W(i.ns) ? i.defaultNS = i.ns : i.ns.indexOf("translation") < 0 && (i.defaultNS = i.ns[0]));
        const f = Lh();
        this.options = { ...f,
            ...this.options,
            ...Hh(i)
        }, this.options.interpolation = { ...f.interpolation,
            ...this.options.interpolation
        }, i.keySeparator !== void 0 && (this.options.userDefinedKeySeparator = i.keySeparator), i.nsSeparator !== void 0 && (this.options.userDefinedNsSeparator = i.nsSeparator);
        const r = g => g ? typeof g == "function" ? new g : g : null;
        if (!this.options.isClone) {
            this.modules.logger ? Ge.init(r(this.modules.logger), this.options) : Ge.init(null, this.options);
            let g;
            this.modules.formatter ? g = this.modules.formatter : g = Ry;
            const b = new _h(this.options);
            this.store = new zh(this.options.resources, this.options);
            const v = this.services;
            v.logger = Ge, v.resourceStore = this.store, v.languageUtils = b, v.pluralResolver = new Ey(b, {
                prepend: this.options.pluralSeparator,
                simplifyPluralSuffix: this.options.simplifyPluralSuffix
            }), this.options.interpolation.format && this.options.interpolation.format !== f.interpolation.format && this.logger.deprecate("init: you are still using the legacy format function, please use the new approach: https://www.i18next.com/translation-function/formatting"), g && (!this.options.interpolation.format || this.options.interpolation.format === f.interpolation.format) && (v.formatter = r(g), v.formatter.init && v.formatter.init(v, this.options), this.options.interpolation.format = v.formatter.format.bind(v.formatter)), v.interpolator = new xy(this.options), v.utils = {
                hasLoadedNamespace: this.hasLoadedNamespace.bind(this)
            }, v.backendConnector = new Ay(r(this.modules.backend), v.resourceStore, v, this.options), v.backendConnector.on("*", (_, ...N) => {
                this.emit(_, ...N)
            }), this.modules.languageDetector && (v.languageDetector = r(this.modules.languageDetector), v.languageDetector.init && v.languageDetector.init(v, this.options.detection, this.options)), this.modules.i18nFormat && (v.i18nFormat = r(this.modules.i18nFormat), v.i18nFormat.init && v.i18nFormat.init(this)), this.translator = new Ei(this.services, this.options), this.translator.on("*", (_, ...N) => {
                this.emit(_, ...N)
            }), this.modules.external.forEach(_ => {
                _.init && _.init(this)
            })
        }
        if (this.format = this.options.interpolation.format, c || (c = gi), this.options.fallbackLng && !this.services.languageDetector && !this.options.lng) {
            const g = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
            g.length > 0 && g[0] !== "dev" && (this.options.lng = g[0])
        }!this.services.languageDetector && !this.options.lng && this.logger.warn("init: no languageDetector is used and no lng is defined"), ["getResource", "hasResourceBundle", "getResourceBundle", "getDataByLanguage"].forEach(g => {
            this[g] = (...b) => this.store[g](...b)
        }), ["addResource", "addResources", "addResourceBundle", "removeResourceBundle"].forEach(g => {
            this[g] = (...b) => (this.store[g](...b), this)
        });
        const p = Bn(),
            y = () => {
                const g = (b, v) => {
                    this.isInitializing = !1, this.isInitialized && !this.initializedStoreOnce && this.logger.warn("init: i18next is already initialized. You should call init just once!"), this.isInitialized = !0, this.options.isClone || this.logger.log("initialized", this.options), this.emit("initialized", this.options), p.resolve(v), c(b, v)
                };
                if (this.languages && !this.isInitialized) return g(null, this.t.bind(this));
                this.changeLanguage(this.options.lng, g)
            };
        return this.options.resources || !this.options.initAsync ? y() : setTimeout(y, 0), p
    }
    loadResources(i, c = gi) {
        let f = c;
        const r = W(i) ? i : this.language;
        if (typeof i == "function" && (f = i), !this.options.resources || this.options.partialBundledLanguages) {
            if (r ? .toLowerCase() === "cimode" && (!this.options.preload || this.options.preload.length === 0)) return f();
            const d = [],
                h = p => {
                    if (!p || p === "cimode") return;
                    this.services.languageUtils.toResolveHierarchy(p).forEach(g => {
                        g !== "cimode" && d.indexOf(g) < 0 && d.push(g)
                    })
                };
            r ? h(r) : this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach(y => h(y)), this.options.preload ? .forEach ? .(p => h(p)), this.services.backendConnector.load(d, this.options.ns, p => {
                !p && !this.resolvedLanguage && this.language && this.setResolvedLanguage(this.language), f(p)
            })
        } else f(null)
    }
    reloadResources(i, c, f) {
        const r = Bn();
        return typeof i == "function" && (f = i, i = void 0), typeof c == "function" && (f = c, c = void 0), i || (i = this.languages), c || (c = this.options.ns), f || (f = gi), this.services.backendConnector.reload(i, c, d => {
            r.resolve(), f(d)
        }), r
    }
    use(i) {
        if (!i) throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");
        if (!i.type) throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");
        return i.type === "backend" && (this.modules.backend = i), (i.type === "logger" || i.log && i.warn && i.error) && (this.modules.logger = i), i.type === "languageDetector" && (this.modules.languageDetector = i), i.type === "i18nFormat" && (this.modules.i18nFormat = i), i.type === "postProcessor" && lm.addPostProcessor(i), i.type === "formatter" && (this.modules.formatter = i), i.type === "3rdParty" && this.modules.external.push(i), this
    }
    setResolvedLanguage(i) {
        if (!(!i || !this.languages) && !(["cimode", "dev"].indexOf(i) > -1)) {
            for (let c = 0; c < this.languages.length; c++) {
                const f = this.languages[c];
                if (!(["cimode", "dev"].indexOf(f) > -1) && this.store.hasLanguageSomeTranslations(f)) {
                    this.resolvedLanguage = f;
                    break
                }
            }!this.resolvedLanguage && this.languages.indexOf(i) < 0 && this.store.hasLanguageSomeTranslations(i) && (this.resolvedLanguage = i, this.languages.unshift(i))
        }
    }
    changeLanguage(i, c) {
        this.isLanguageChangingTo = i;
        const f = Bn();
        this.emit("languageChanging", i);
        const r = p => {
                this.language = p, this.languages = this.services.languageUtils.toResolveHierarchy(p), this.resolvedLanguage = void 0, this.setResolvedLanguage(p)
            },
            d = (p, y) => {
                y ? this.isLanguageChangingTo === i && (r(y), this.translator.changeLanguage(y), this.isLanguageChangingTo = void 0, this.emit("languageChanged", y), this.logger.log("languageChanged", y)) : this.isLanguageChangingTo = void 0, f.resolve((...g) => this.t(...g)), c && c(p, (...g) => this.t(...g))
            },
            h = p => {
                !i && !p && this.services.languageDetector && (p = []);
                const y = W(p) ? p : p && p[0],
                    g = this.store.hasLanguageSomeTranslations(y) ? y : this.services.languageUtils.getBestMatchFromCodes(W(p) ? [p] : p);
                g && (this.language || r(g), this.translator.language || this.translator.changeLanguage(g), this.services.languageDetector ? .cacheUserLanguage ? .(g)), this.loadResources(g, b => {
                    d(b, g)
                })
            };
        return !i && this.services.languageDetector && !this.services.languageDetector.async ? h(this.services.languageDetector.detect()) : !i && this.services.languageDetector && this.services.languageDetector.async ? this.services.languageDetector.detect.length === 0 ? this.services.languageDetector.detect().then(h) : this.services.languageDetector.detect(h) : h(i), f
    }
    getFixedT(i, c, f) {
        const r = (d, h, ...p) => {
            let y;
            typeof h != "object" ? y = this.options.overloadTranslationOptionHandler([d, h].concat(p)) : y = { ...h
            }, y.lng = y.lng || r.lng, y.lngs = y.lngs || r.lngs, y.ns = y.ns || r.ns, y.keyPrefix !== "" && (y.keyPrefix = y.keyPrefix || f || r.keyPrefix);
            const g = this.options.keySeparator || ".";
            let b;
            return y.keyPrefix && Array.isArray(d) ? b = d.map(v => (typeof v == "function" && (v = us(v, h)), `${y.keyPrefix}${g}${v}`)) : (typeof d == "function" && (d = us(d, h)), b = y.keyPrefix ? `${y.keyPrefix}${g}${d}` : d), this.t(b, y)
        };
        return W(i) ? r.lng = i : r.lngs = i, r.ns = c, r.keyPrefix = f, r
    }
    t(...i) {
        return this.translator ? .translate(...i)
    }
    exists(...i) {
        return this.translator ? .exists(...i)
    }
    setDefaultNamespace(i) {
        this.options.defaultNS = i
    }
    hasLoadedNamespace(i, c = {}) {
        if (!this.isInitialized) return this.logger.warn("hasLoadedNamespace: i18next was not initialized", this.languages), !1;
        if (!this.languages || !this.languages.length) return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty", this.languages), !1;
        const f = c.lng || this.resolvedLanguage || this.languages[0],
            r = this.options ? this.options.fallbackLng : !1,
            d = this.languages[this.languages.length - 1];
        if (f.toLowerCase() === "cimode") return !0;
        const h = (p, y) => {
            const g = this.services.backendConnector.state[`${p}|${y}`];
            return g === -1 || g === 0 || g === 2
        };
        if (c.precheck) {
            const p = c.precheck(this, h);
            if (p !== void 0) return p
        }
        return !!(this.hasResourceBundle(f, i) || !this.services.backendConnector.backend || this.options.resources && !this.options.partialBundledLanguages || h(f, i) && (!r || h(d, i)))
    }
    loadNamespaces(i, c) {
        const f = Bn();
        return this.options.ns ? (W(i) && (i = [i]), i.forEach(r => {
            this.options.ns.indexOf(r) < 0 && this.options.ns.push(r)
        }), this.loadResources(r => {
            f.resolve(), c && c(r)
        }), f) : (c && c(), Promise.resolve())
    }
    loadLanguages(i, c) {
        const f = Bn();
        W(i) && (i = [i]);
        const r = this.options.preload || [],
            d = i.filter(h => r.indexOf(h) < 0 && this.services.languageUtils.isSupportedCode(h));
        return d.length ? (this.options.preload = r.concat(d), this.loadResources(h => {
            f.resolve(), c && c(h)
        }), f) : (c && c(), Promise.resolve())
    }
    dir(i) {
        if (i || (i = this.resolvedLanguage || (this.languages ? .length > 0 ? this.languages[0] : this.language)), !i) return "rtl";
        try {
            const r = new Intl.Locale(i);
            if (r && r.getTextInfo) {
                const d = r.getTextInfo();
                if (d && d.direction) return d.direction
            }
        } catch {}
        const c = ["ar", "shu", "sqr", "ssh", "xaa", "yhd", "yud", "aao", "abh", "abv", "acm", "acq", "acw", "acx", "acy", "adf", "ads", "aeb", "aec", "afb", "ajp", "apc", "apd", "arb", "arq", "ars", "ary", "arz", "auz", "avl", "ayh", "ayl", "ayn", "ayp", "bbz", "pga", "he", "iw", "ps", "pbt", "pbu", "pst", "prp", "prd", "ug", "ur", "ydd", "yds", "yih", "ji", "yi", "hbo", "men", "xmn", "fa", "jpr", "peo", "pes", "prs", "dv", "sam", "ckb"],
            f = this.services ? .languageUtils || new _h(Lh());
        return i.toLowerCase().indexOf("-latn") > 1 ? "ltr" : c.indexOf(f.getLanguagePartFromCode(i)) > -1 || i.toLowerCase().indexOf("-arab") > 1 ? "rtl" : "ltr"
    }
    static createInstance(i = {}, c) {
        return new Xn(i, c)
    }
    cloneInstance(i = {}, c = gi) {
        const f = i.forkResourceStore;
        f && delete i.forkResourceStore;
        const r = { ...this.options,
                ...i,
                isClone: !0
            },
            d = new Xn(r);
        if ((i.debug !== void 0 || i.prefix !== void 0) && (d.logger = d.logger.clone(i)), ["store", "services", "language"].forEach(p => {
                d[p] = this[p]
            }), d.services = { ...this.services
            }, d.services.utils = {
                hasLoadedNamespace: d.hasLoadedNamespace.bind(d)
            }, f) {
            const p = Object.keys(this.store.data).reduce((y, g) => (y[g] = { ...this.store.data[g]
            }, y[g] = Object.keys(y[g]).reduce((b, v) => (b[v] = { ...y[g][v]
            }, b), y[g]), y), {});
            d.store = new zh(p, r), d.services.resourceStore = d.store
        }
        return d.translator = new Ei(d.services, r), d.translator.on("*", (p, ...y) => {
            d.emit(p, ...y)
        }), d.init(r, c), d.translator.options = r, d.translator.backendConnector.services.utils = {
            hasLoadedNamespace: d.hasLoadedNamespace.bind(d)
        }, d
    }
    toJSON() {
        return {
            options: this.options,
            store: this.store,
            language: this.language,
            languages: this.languages,
            resolvedLanguage: this.resolvedLanguage
        }
    }
}
const Pt = Xn.createInstance();
Pt.createInstance = Xn.createInstance;
Pt.createInstance;
Pt.dir;
Pt.init;
Pt.loadResources;
Pt.reloadResources;
Pt.use;
Pt.changeLanguage;
Pt.getFixedT;
Pt.t;
Pt.exists;
Pt.setDefaultNamespace;
Pt.hasLoadedNamespace;
Pt.loadNamespaces;
Pt.loadLanguages;
const _y = /&(?:amp|#38|lt|#60|gt|#62|apos|#39|quot|#34|nbsp|#160|copy|#169|reg|#174|hellip|#8230|#x2F|#47);/g,
    Dy = {
        "&amp;": "&",
        "&#38;": "&",
        "&lt;": "<",
        "&#60;": "<",
        "&gt;": ">",
        "&#62;": ">",
        "&apos;": "'",
        "&#39;": "'",
        "&quot;": '"',
        "&#34;": '"',
        "&nbsp;": " ",
        "&#160;": " ",
        "&copy;": "©",
        "&#169;": "©",
        "&reg;": "®",
        "&#174;": "®",
        "&hellip;": "…",
        "&#8230;": "…",
        "&#x2F;": "/",
        "&#47;": "/"
    },
    My = s => Dy[s],
    Ny = s => s.replace(_y, My);
let wh = {
    bindI18n: "languageChanged",
    bindI18nStore: "",
    transEmptyNodeValue: "",
    transSupportBasicHtmlNodes: !0,
    transWrapTextNodes: "",
    transKeepBasicHtmlNodesFor: ["br", "strong", "i", "p"],
    useSuspense: !0,
    unescape: Ny
};
const Uy = (s = {}) => {
        wh = { ...wh,
            ...s
        }
    },
    Ly = {
        type: "3rdParty",
        init(s) {
            Uy(s.options.react)
        }
    },
    {
        slice: Hy,
        forEach: wy
    } = [];

function By(s) {
    return wy.call(Hy.call(arguments, 1), i => {
        if (i)
            for (const c in i) s[c] === void 0 && (s[c] = i[c])
    }), s
}

function jy(s) {
    return typeof s != "string" ? !1 : [/<\s*script.*?>/i, /<\s*\/\s*script\s*>/i, /<\s*img.*?on\w+\s*=/i, /<\s*\w+\s*on\w+\s*=.*?>/i, /javascript\s*:/i, /vbscript\s*:/i, /expression\s*\(/i, /eval\s*\(/i, /alert\s*\(/i, /document\.cookie/i, /document\.write\s*\(/i, /window\.location/i, /innerHTML/i].some(c => c.test(s))
}
const Bh = /^[\u0009\u0020-\u007e\u0080-\u00ff]+$/,
    qy = function(s, i) {
        const f = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
                path: "/"
            },
            r = encodeURIComponent(i);
        let d = `${s}=${r}`;
        if (f.maxAge > 0) {
            const h = f.maxAge - 0;
            if (Number.isNaN(h)) throw new Error("maxAge should be a Number");
            d += `; Max-Age=${Math.floor(h)}`
        }
        if (f.domain) {
            if (!Bh.test(f.domain)) throw new TypeError("option domain is invalid");
            d += `; Domain=${f.domain}`
        }
        if (f.path) {
            if (!Bh.test(f.path)) throw new TypeError("option path is invalid");
            d += `; Path=${f.path}`
        }
        if (f.expires) {
            if (typeof f.expires.toUTCString != "function") throw new TypeError("option expires is invalid");
            d += `; Expires=${f.expires.toUTCString()}`
        }
        if (f.httpOnly && (d += "; HttpOnly"), f.secure && (d += "; Secure"), f.sameSite) switch (typeof f.sameSite == "string" ? f.sameSite.toLowerCase() : f.sameSite) {
            case !0:
                d += "; SameSite=Strict";
                break;
            case "lax":
                d += "; SameSite=Lax";
                break;
            case "strict":
                d += "; SameSite=Strict";
                break;
            case "none":
                d += "; SameSite=None";
                break;
            default:
                throw new TypeError("option sameSite is invalid")
        }
        return f.partitioned && (d += "; Partitioned"), d
    },
    jh = {
        create(s, i, c, f) {
            let r = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : {
                path: "/",
                sameSite: "strict"
            };
            c && (r.expires = new Date, r.expires.setTime(r.expires.getTime() + c * 60 * 1e3)), f && (r.domain = f), document.cookie = qy(s, i, r)
        },
        read(s) {
            const i = `${s}=`,
                c = document.cookie.split(";");
            for (let f = 0; f < c.length; f++) {
                let r = c[f];
                for (; r.charAt(0) === " ";) r = r.substring(1, r.length);
                if (r.indexOf(i) === 0) return r.substring(i.length, r.length)
            }
            return null
        },
        remove(s, i) {
            this.create(s, "", -1, i)
        }
    };
var Yy = {
        name: "cookie",
        lookup(s) {
            let {
                lookupCookie: i
            } = s;
            if (i && typeof document < "u") return jh.read(i) || void 0
        },
        cacheUserLanguage(s, i) {
            let {
                lookupCookie: c,
                cookieMinutes: f,
                cookieDomain: r,
                cookieOptions: d
            } = i;
            c && typeof document < "u" && jh.create(c, s, f, r, d)
        }
    },
    Gy = {
        name: "querystring",
        lookup(s) {
            let {
                lookupQuerystring: i
            } = s, c;
            if (typeof window < "u") {
                let {
                    search: f
                } = window.location;
                !window.location.search && window.location.hash ? .indexOf("?") > -1 && (f = window.location.hash.substring(window.location.hash.indexOf("?")));
                const d = f.substring(1).split("&");
                for (let h = 0; h < d.length; h++) {
                    const p = d[h].indexOf("=");
                    p > 0 && d[h].substring(0, p) === i && (c = d[h].substring(p + 1))
                }
            }
            return c
        }
    },
    Vy = {
        name: "hash",
        lookup(s) {
            let {
                lookupHash: i,
                lookupFromHashIndex: c
            } = s, f;
            if (typeof window < "u") {
                const {
                    hash: r
                } = window.location;
                if (r && r.length > 2) {
                    const d = r.substring(1);
                    if (i) {
                        const h = d.split("&");
                        for (let p = 0; p < h.length; p++) {
                            const y = h[p].indexOf("=");
                            y > 0 && h[p].substring(0, y) === i && (f = h[p].substring(y + 1))
                        }
                    }
                    if (f) return f;
                    if (!f && c > -1) {
                        const h = r.match(/\/([a-zA-Z-]*)/g);
                        return Array.isArray(h) ? h[typeof c == "number" ? c : 0] ? .replace("/", "") : void 0
                    }
                }
            }
            return f
        }
    };
let qa = null;
const qh = () => {
    if (qa !== null) return qa;
    try {
        if (qa = typeof window < "u" && window.localStorage !== null, !qa) return !1;
        const s = "i18next.translate.boo";
        window.localStorage.setItem(s, "foo"), window.localStorage.removeItem(s)
    } catch {
        qa = !1
    }
    return qa
};
var Qy = {
    name: "localStorage",
    lookup(s) {
        let {
            lookupLocalStorage: i
        } = s;
        if (i && qh()) return window.localStorage.getItem(i) || void 0
    },
    cacheUserLanguage(s, i) {
        let {
            lookupLocalStorage: c
        } = i;
        c && qh() && window.localStorage.setItem(c, s)
    }
};
let Ya = null;
const Yh = () => {
    if (Ya !== null) return Ya;
    try {
        if (Ya = typeof window < "u" && window.sessionStorage !== null, !Ya) return !1;
        const s = "i18next.translate.boo";
        window.sessionStorage.setItem(s, "foo"), window.sessionStorage.removeItem(s)
    } catch {
        Ya = !1
    }
    return Ya
};
var Xy = {
        name: "sessionStorage",
        lookup(s) {
            let {
                lookupSessionStorage: i
            } = s;
            if (i && Yh()) return window.sessionStorage.getItem(i) || void 0
        },
        cacheUserLanguage(s, i) {
            let {
                lookupSessionStorage: c
            } = i;
            c && Yh() && window.sessionStorage.setItem(c, s)
        }
    },
    Zy = {
        name: "navigator",
        lookup(s) {
            const i = [];
            if (typeof navigator < "u") {
                const {
                    languages: c,
                    userLanguage: f,
                    language: r
                } = navigator;
                if (c)
                    for (let d = 0; d < c.length; d++) i.push(c[d]);
                f && i.push(f), r && i.push(r)
            }
            return i.length > 0 ? i : void 0
        }
    },
    Ky = {
        name: "htmlTag",
        lookup(s) {
            let {
                htmlTag: i
            } = s, c;
            const f = i || (typeof document < "u" ? document.documentElement : null);
            return f && typeof f.getAttribute == "function" && (c = f.getAttribute("lang")), c
        }
    },
    Jy = {
        name: "path",
        lookup(s) {
            let {
                lookupFromPathIndex: i
            } = s;
            if (typeof window > "u") return;
            const c = window.location.pathname.match(/\/([a-zA-Z-]*)/g);
            return Array.isArray(c) ? c[typeof i == "number" ? i : 0] ? .replace("/", "") : void 0
        }
    },
    $y = {
        name: "subdomain",
        lookup(s) {
            let {
                lookupFromSubdomainIndex: i
            } = s;
            const c = typeof i == "number" ? i + 1 : 1,
                f = typeof window < "u" && window.location ? .hostname ? .match(/^(\w{2,5})\.(([a-z0-9-]{1,63}\.[a-z]{2,6})|localhost)/i);
            if (f) return f[c]
        }
    };
let nm = !1;
try {
    document.cookie, nm = !0
} catch {}
const um = ["querystring", "cookie", "localStorage", "sessionStorage", "navigator", "htmlTag"];
nm || um.splice(1, 1);
const ky = () => ({
    order: um,
    lookupQuerystring: "lng",
    lookupCookie: "i18next",
    lookupLocalStorage: "i18nextLng",
    lookupSessionStorage: "i18nextLng",
    caches: ["localStorage"],
    excludeCacheFor: ["cimode"],
    convertDetectedLanguage: s => s
});
class im {
    constructor(i) {
        let c = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        this.type = "languageDetector", this.detectors = {}, this.init(i, c)
    }
    init() {
        let i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {
                languageUtils: {}
            },
            c = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
            f = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
        this.services = i, this.options = By(c, this.options || {}, ky()), typeof this.options.convertDetectedLanguage == "string" && this.options.convertDetectedLanguage.indexOf("15897") > -1 && (this.options.convertDetectedLanguage = r => r.replace("-", "_")), this.options.lookupFromUrlIndex && (this.options.lookupFromPathIndex = this.options.lookupFromUrlIndex), this.i18nOptions = f, this.addDetector(Yy), this.addDetector(Gy), this.addDetector(Qy), this.addDetector(Xy), this.addDetector(Zy), this.addDetector(Ky), this.addDetector(Jy), this.addDetector($y), this.addDetector(Vy)
    }
    addDetector(i) {
        return this.detectors[i.name] = i, this
    }
    detect() {
        let i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : this.options.order,
            c = [];
        return i.forEach(f => {
            if (this.detectors[f]) {
                let r = this.detectors[f].lookup(this.options);
                r && typeof r == "string" && (r = [r]), r && (c = c.concat(r))
            }
        }), c = c.filter(f => f != null && !jy(f)).map(f => this.options.convertDetectedLanguage(f)), this.services && this.services.languageUtils && this.services.languageUtils.getBestMatchFromCodes ? c : c.length > 0 ? c[0] : null
    }
    cacheUserLanguage(i) {
        let c = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : this.options.caches;
        c && (this.options.excludeCacheFor && this.options.excludeCacheFor.indexOf(i) > -1 || c.forEach(f => {
            this.detectors[f] && this.detectors[f].cacheUserLanguage(i, this.options)
        }))
    }
}
im.type = "languageDetector";
const Gh = Object.assign({}),
    Gn = {};
Object.keys(Gh).forEach(s => {
    const i = s.match(/\.\/([^/]+)\/([^/]+)\.ts$/);
    if (i) {
        const [, c] = i, f = Gh[s];
        Gn[c] || (Gn[c] = {
            translation: {}
        }), f.default && (Gn[c].translation = { ...Gn[c].translation,
            ...f.default
        })
    }
});
Pt.use(im).use(Ly).init({
    lng: "en",
    fallbackLng: "en",
    debug: !1,
    resources: Gn,
    interpolation: {
        escapeValue: !1
    }
});
var Wf = {
        exports: {}
    },
    jn = {},
    Pf = {
        exports: {}
    },
    If = {};
var Vh;

function Fy() {
    return Vh || (Vh = 1, (function(s) {
        function i(D, B) {
            var $ = D.length;
            D.push(B);
            t: for (; 0 < $;) {
                var rt = $ - 1 >>> 1,
                    mt = D[rt];
                if (0 < r(mt, B)) D[rt] = B, D[$] = mt, $ = rt;
                else break t
            }
        }

        function c(D) {
            return D.length === 0 ? null : D[0]
        }

        function f(D) {
            if (D.length === 0) return null;
            var B = D[0],
                $ = D.pop();
            if ($ !== B) {
                D[0] = $;
                t: for (var rt = 0, mt = D.length, E = mt >>> 1; rt < E;) {
                    var L = 2 * (rt + 1) - 1,
                        Y = D[L],
                        Q = L + 1,
                        I = D[Q];
                    if (0 > r(Y, $)) Q < mt && 0 > r(I, Y) ? (D[rt] = I, D[Q] = $, rt = Q) : (D[rt] = Y, D[L] = $, rt = L);
                    else if (Q < mt && 0 > r(I, $)) D[rt] = I, D[Q] = $, rt = Q;
                    else break t
                }
            }
            return B
        }

        function r(D, B) {
            var $ = D.sortIndex - B.sortIndex;
            return $ !== 0 ? $ : D.id - B.id
        }
        if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
            var d = performance;
            s.unstable_now = function() {
                return d.now()
            }
        } else {
            var h = Date,
                p = h.now();
            s.unstable_now = function() {
                return h.now() - p
            }
        }
        var y = [],
            g = [],
            b = 1,
            v = null,
            T = 3,
            _ = !1,
            N = !1,
            q = !1,
            j = !1,
            V = typeof setTimeout == "function" ? setTimeout : null,
            G = typeof clearTimeout == "function" ? clearTimeout : null,
            K = typeof setImmediate < "u" ? setImmediate : null;

        function ut(D) {
            for (var B = c(g); B !== null;) {
                if (B.callback === null) f(g);
                else if (B.startTime <= D) f(g), B.sortIndex = B.expirationTime, i(y, B);
                else break;
                B = c(g)
            }
        }

        function ft(D) {
            if (q = !1, ut(D), !N)
                if (c(y) !== null) N = !0, pt || (pt = !0, Ft());
                else {
                    var B = c(g);
                    B !== null && ee(ft, B.startTime - D)
                }
        }
        var pt = !1,
            F = -1,
            zt = 5,
            Ot = -1;

        function Ct() {
            return j ? !0 : !(s.unstable_now() - Ot < zt)
        }

        function Se() {
            if (j = !1, pt) {
                var D = s.unstable_now();
                Ot = D;
                var B = !0;
                try {
                    t: {
                        N = !1,
                        q && (q = !1, G(F), F = -1),
                        _ = !0;
                        var $ = T;
                        try {
                            e: {
                                for (ut(D), v = c(y); v !== null && !(v.expirationTime > D && Ct());) {
                                    var rt = v.callback;
                                    if (typeof rt == "function") {
                                        v.callback = null, T = v.priorityLevel;
                                        var mt = rt(v.expirationTime <= D);
                                        if (D = s.unstable_now(), typeof mt == "function") {
                                            v.callback = mt, ut(D), B = !0;
                                            break e
                                        }
                                        v === c(y) && f(y), ut(D)
                                    } else f(y);
                                    v = c(y)
                                }
                                if (v !== null) B = !0;
                                else {
                                    var E = c(g);
                                    E !== null && ee(ft, E.startTime - D), B = !1
                                }
                            }
                            break t
                        }
                        finally {
                            v = null, T = $, _ = !1
                        }
                        B = void 0
                    }
                }
                finally {
                    B ? Ft() : pt = !1
                }
            }
        }
        var Ft;
        if (typeof K == "function") Ft = function() {
            K(Se)
        };
        else if (typeof MessageChannel < "u") {
            var Gt = new MessageChannel,
                Mt = Gt.port2;
            Gt.port1.onmessage = Se, Ft = function() {
                Mt.postMessage(null)
            }
        } else Ft = function() {
            V(Se, 0)
        };

        function ee(D, B) {
            F = V(function() {
                D(s.unstable_now())
            }, B)
        }
        s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(D) {
            D.callback = null
        }, s.unstable_forceFrameRate = function(D) {
            0 > D || 125 < D ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : zt = 0 < D ? Math.floor(1e3 / D) : 5
        }, s.unstable_getCurrentPriorityLevel = function() {
            return T
        }, s.unstable_next = function(D) {
            switch (T) {
                case 1:
                case 2:
                case 3:
                    var B = 3;
                    break;
                default:
                    B = T
            }
            var $ = T;
            T = B;
            try {
                return D()
            } finally {
                T = $
            }
        }, s.unstable_requestPaint = function() {
            j = !0
        }, s.unstable_runWithPriority = function(D, B) {
            switch (D) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                default:
                    D = 3
            }
            var $ = T;
            T = D;
            try {
                return B()
            } finally {
                T = $
            }
        }, s.unstable_scheduleCallback = function(D, B, $) {
            var rt = s.unstable_now();
            switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? rt + $ : rt) : $ = rt, D) {
                case 1:
                    var mt = -1;
                    break;
                case 2:
                    mt = 250;
                    break;
                case 5:
                    mt = 1073741823;
                    break;
                case 4:
                    mt = 1e4;
                    break;
                default:
                    mt = 5e3
            }
            return mt = $ + mt, D = {
                id: b++,
                callback: B,
                priorityLevel: D,
                startTime: $,
                expirationTime: mt,
                sortIndex: -1
            }, $ > rt ? (D.sortIndex = $, i(g, D), c(y) === null && D === c(g) && (q ? (G(F), F = -1) : q = !0, ee(ft, $ - rt))) : (D.sortIndex = mt, i(y, D), N || _ || (N = !0, pt || (pt = !0, Ft()))), D
        }, s.unstable_shouldYield = Ct, s.unstable_wrapCallback = function(D) {
            var B = T;
            return function() {
                var $ = T;
                T = B;
                try {
                    return D.apply(this, arguments)
                } finally {
                    T = $
                }
            }
        }
    })(If)), If
}
var Qh;

function Wy() {
    return Qh || (Qh = 1, Pf.exports = Fy()), Pf.exports
}
var ts = {
        exports: {}
    },
    Wt = {};
var Xh;

function Py() {
    if (Xh) return Wt;
    Xh = 1;
    var s = cs();

    function i(y) {
        var g = "https://react.dev/errors/" + y;
        if (1 < arguments.length) {
            g += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var b = 2; b < arguments.length; b++) g += "&args[]=" + encodeURIComponent(arguments[b])
        }
        return "Minified React error #" + y + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function c() {}
    var f = {
            d: {
                f: c,
                r: function() {
                    throw Error(i(522))
                },
                D: c,
                C: c,
                L: c,
                m: c,
                X: c,
                S: c,
                M: c
            },
            p: 0,
            findDOMNode: null
        },
        r = Symbol.for("react.portal");

    function d(y, g, b) {
        var v = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: r,
            key: v == null ? null : "" + v,
            children: y,
            containerInfo: g,
            implementation: b
        }
    }
    var h = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;

    function p(y, g) {
        if (y === "font") return "";
        if (typeof g == "string") return g === "use-credentials" ? g : ""
    }
    return Wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, Wt.createPortal = function(y, g) {
        var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11) throw Error(i(299));
        return d(y, g, null, b)
    }, Wt.flushSync = function(y) {
        var g = h.T,
            b = f.p;
        try {
            if (h.T = null, f.p = 2, y) return y()
        } finally {
            h.T = g, f.p = b, f.d.f()
        }
    }, Wt.preconnect = function(y, g) {
        typeof y == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, f.d.C(y, g))
    }, Wt.prefetchDNS = function(y) {
        typeof y == "string" && f.d.D(y)
    }, Wt.preinit = function(y, g) {
        if (typeof y == "string" && g && typeof g.as == "string") {
            var b = g.as,
                v = p(b, g.crossOrigin),
                T = typeof g.integrity == "string" ? g.integrity : void 0,
                _ = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
            b === "style" ? f.d.S(y, typeof g.precedence == "string" ? g.precedence : void 0, {
                crossOrigin: v,
                integrity: T,
                fetchPriority: _
            }) : b === "script" && f.d.X(y, {
                crossOrigin: v,
                integrity: T,
                fetchPriority: _,
                nonce: typeof g.nonce == "string" ? g.nonce : void 0
            })
        }
    }, Wt.preinitModule = function(y, g) {
        if (typeof y == "string")
            if (typeof g == "object" && g !== null) {
                if (g.as == null || g.as === "script") {
                    var b = p(g.as, g.crossOrigin);
                    f.d.M(y, {
                        crossOrigin: b,
                        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
                        nonce: typeof g.nonce == "string" ? g.nonce : void 0
                    })
                }
            } else g == null && f.d.M(y)
    }, Wt.preload = function(y, g) {
        if (typeof y == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
            var b = g.as,
                v = p(b, g.crossOrigin);
            f.d.L(y, b, {
                crossOrigin: v,
                integrity: typeof g.integrity == "string" ? g.integrity : void 0,
                nonce: typeof g.nonce == "string" ? g.nonce : void 0,
                type: typeof g.type == "string" ? g.type : void 0,
                fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
                referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
                imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
                imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
                media: typeof g.media == "string" ? g.media : void 0
            })
        }
    }, Wt.preloadModule = function(y, g) {
        if (typeof y == "string")
            if (g) {
                var b = p(g.as, g.crossOrigin);
                f.d.m(y, {
                    as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
                    crossOrigin: b,
                    integrity: typeof g.integrity == "string" ? g.integrity : void 0
                })
            } else f.d.m(y)
    }, Wt.requestFormReset = function(y) {
        f.d.r(y)
    }, Wt.unstable_batchedUpdates = function(y, g) {
        return y(g)
    }, Wt.useFormState = function(y, g, b) {
        return h.H.useFormState(y, g, b)
    }, Wt.useFormStatus = function() {
        return h.H.useHostTransitionStatus()
    }, Wt.version = "19.2.3", Wt
}
var Zh;

function Iy() {
    if (Zh) return ts.exports;
    Zh = 1;

    function s() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)
        } catch (i) {
            console.error(i)
        }
    }
    return s(), ts.exports = Py(), ts.exports
}
var Kh;

function t0() {
    if (Kh) return jn;
    Kh = 1;
    var s = Wy(),
        i = cs(),
        c = Iy();

    function f(t) {
        var e = "https://react.dev/errors/" + t;
        if (1 < arguments.length) {
            e += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var l = 2; l < arguments.length; l++) e += "&args[]=" + encodeURIComponent(arguments[l])
        }
        return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function r(t) {
        return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
    }

    function d(t) {
        var e = t,
            l = t;
        if (t.alternate)
            for (; e.return;) e = e.return;
        else {
            t = e;
            do e = t, (e.flags & 4098) !== 0 && (l = e.return), t = e.return; while (t)
        }
        return e.tag === 3 ? l : null
    }

    function h(t) {
        if (t.tag === 13) {
            var e = t.memoizedState;
            if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated
        }
        return null
    }

    function p(t) {
        if (t.tag === 31) {
            var e = t.memoizedState;
            if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated
        }
        return null
    }

    function y(t) {
        if (d(t) !== t) throw Error(f(188))
    }

    function g(t) {
        var e = t.alternate;
        if (!e) {
            if (e = d(t), e === null) throw Error(f(188));
            return e !== t ? null : t
        }
        for (var l = t, a = e;;) {
            var n = l.return;
            if (n === null) break;
            var u = n.alternate;
            if (u === null) {
                if (a = n.return, a !== null) {
                    l = a;
                    continue
                }
                break
            }
            if (n.child === u.child) {
                for (u = n.child; u;) {
                    if (u === l) return y(n), t;
                    if (u === a) return y(n), e;
                    u = u.sibling
                }
                throw Error(f(188))
            }
            if (l.return !== a.return) l = n, a = u;
            else {
                for (var o = !1, m = n.child; m;) {
                    if (m === l) {
                        o = !0, l = n, a = u;
                        break
                    }
                    if (m === a) {
                        o = !0, a = n, l = u;
                        break
                    }
                    m = m.sibling
                }
                if (!o) {
                    for (m = u.child; m;) {
                        if (m === l) {
                            o = !0, l = u, a = n;
                            break
                        }
                        if (m === a) {
                            o = !0, a = u, l = n;
                            break
                        }
                        m = m.sibling
                    }
                    if (!o) throw Error(f(189))
                }
            }
            if (l.alternate !== a) throw Error(f(190))
        }
        if (l.tag !== 3) throw Error(f(188));
        return l.stateNode.current === l ? t : e
    }

    function b(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6) return t;
        for (t = t.child; t !== null;) {
            if (e = b(t), e !== null) return e;
            t = t.sibling
        }
        return null
    }
    var v = Object.assign,
        T = Symbol.for("react.element"),
        _ = Symbol.for("react.transitional.element"),
        N = Symbol.for("react.portal"),
        q = Symbol.for("react.fragment"),
        j = Symbol.for("react.strict_mode"),
        V = Symbol.for("react.profiler"),
        G = Symbol.for("react.consumer"),
        K = Symbol.for("react.context"),
        ut = Symbol.for("react.forward_ref"),
        ft = Symbol.for("react.suspense"),
        pt = Symbol.for("react.suspense_list"),
        F = Symbol.for("react.memo"),
        zt = Symbol.for("react.lazy"),
        Ot = Symbol.for("react.activity"),
        Ct = Symbol.for("react.memo_cache_sentinel"),
        Se = Symbol.iterator;

    function Ft(t) {
        return t === null || typeof t != "object" ? null : (t = Se && t[Se] || t["@@iterator"], typeof t == "function" ? t : null)
    }
    var Gt = Symbol.for("react.client.reference");

    function Mt(t) {
        if (t == null) return null;
        if (typeof t == "function") return t.$$typeof === Gt ? null : t.displayName || t.name || null;
        if (typeof t == "string") return t;
        switch (t) {
            case q:
                return "Fragment";
            case V:
                return "Profiler";
            case j:
                return "StrictMode";
            case ft:
                return "Suspense";
            case pt:
                return "SuspenseList";
            case Ot:
                return "Activity"
        }
        if (typeof t == "object") switch (t.$$typeof) {
            case N:
                return "Portal";
            case K:
                return t.displayName || "Context";
            case G:
                return (t._context.displayName || "Context") + ".Consumer";
            case ut:
                var e = t.render;
                return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
            case F:
                return e = t.displayName || null, e !== null ? e : Mt(t.type) || "Memo";
            case zt:
                e = t._payload, t = t._init;
                try {
                    return Mt(t(e))
                } catch {}
        }
        return null
    }
    var ee = Array.isArray,
        D = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        B = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        $ = {
            pending: !1,
            data: null,
            method: null,
            action: null
        },
        rt = [],
        mt = -1;

    function E(t) {
        return {
            current: t
        }
    }

    function L(t) {
        0 > mt || (t.current = rt[mt], rt[mt] = null, mt--)
    }

    function Y(t, e) {
        mt++, rt[mt] = t.current, t.current = e
    }
    var Q = E(null),
        I = E(null),
        lt = E(null),
        gt = E(null);

    function It(t, e) {
        switch (Y(lt, e), Y(I, t), Y(Q, null), e.nodeType) {
            case 9:
            case 11:
                t = (t = e.documentElement) && (t = t.namespaceURI) ? jd(t) : 0;
                break;
            default:
                if (t = e.tagName, e = e.namespaceURI) e = jd(e), t = qd(e, t);
                else switch (t) {
                    case "svg":
                        t = 1;
                        break;
                    case "math":
                        t = 2;
                        break;
                    default:
                        t = 0
                }
        }
        L(Q), Y(Q, t)
    }

    function Nt() {
        L(Q), L(I), L(lt)
    }

    function Va(t) {
        t.memoizedState !== null && Y(gt, t);
        var e = Q.current,
            l = qd(e, t.type);
        e !== l && (Y(I, t), Y(Q, l))
    }

    function kn(t) {
        I.current === t && (L(Q), L(I)), gt.current === t && (L(gt), Nn._currentValue = $)
    }
    var Ci, hs;

    function Ll(t) {
        if (Ci === void 0) try {
            throw Error()
        } catch (l) {
            var e = l.stack.trim().match(/\n( *(at )?)/);
            Ci = e && e[1] || "", hs = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : ""
        }
        return `
` + Ci + t + hs
    }
    var _i = !1;

    function Di(t, e) {
        if (!t || _i) return "";
        _i = !0;
        var l = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var a = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (e) {
                            var w = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(w.prototype, "props", {
                                    set: function() {
                                        throw Error()
                                    }
                                }), typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(w, [])
                                } catch (C) {
                                    var A = C
                                }
                                Reflect.construct(t, [], w)
                            } else {
                                try {
                                    w.call()
                                } catch (C) {
                                    A = C
                                }
                                t.call(w.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (C) {
                                A = C
                            }(w = t()) && typeof w.catch == "function" && w.catch(function() {})
                        }
                    } catch (C) {
                        if (C && A && typeof C.stack == "string") return [C.stack, A.stack]
                    }
                    return [null, null]
                }
            };
            a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var n = Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot, "name");
            n && n.configurable && Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var u = a.DetermineComponentFrameRoot(),
                o = u[0],
                m = u[1];
            if (o && m) {
                var S = o.split(`
`),
                    z = m.split(`
`);
                for (n = a = 0; a < S.length && !S[a].includes("DetermineComponentFrameRoot");) a++;
                for (; n < z.length && !z[n].includes("DetermineComponentFrameRoot");) n++;
                if (a === S.length || n === z.length)
                    for (a = S.length - 1, n = z.length - 1; 1 <= a && 0 <= n && S[a] !== z[n];) n--;
                for (; 1 <= a && 0 <= n; a--, n--)
                    if (S[a] !== z[n]) {
                        if (a !== 1 || n !== 1)
                            do
                                if (a--, n--, 0 > n || S[a] !== z[n]) {
                                    var M = `
` + S[a].replace(" at new ", " at ");
                                    return t.displayName && M.includes("<anonymous>") && (M = M.replace("<anonymous>", t.displayName)), M
                                }
                        while (1 <= a && 0 <= n);
                        break
                    }
            }
        } finally {
            _i = !1, Error.prepareStackTrace = l
        }
        return (l = t ? t.displayName || t.name : "") ? Ll(l) : ""
    }

    function Mm(t, e) {
        switch (t.tag) {
            case 26:
            case 27:
            case 5:
                return Ll(t.type);
            case 16:
                return Ll("Lazy");
            case 13:
                return t.child !== e && e !== null ? Ll("Suspense Fallback") : Ll("Suspense");
            case 19:
                return Ll("SuspenseList");
            case 0:
            case 15:
                return Di(t.type, !1);
            case 11:
                return Di(t.type.render, !1);
            case 1:
                return Di(t.type, !0);
            case 31:
                return Ll("Activity");
            default:
                return ""
        }
    }

    function ms(t) {
        try {
            var e = "",
                l = null;
            do e += Mm(t, l), l = t, t = t.return; while (t);
            return e
        } catch (a) {
            return `
Error generating stack: ` + a.message + `
` + a.stack
        }
    }
    var Mi = Object.prototype.hasOwnProperty,
        Ni = s.unstable_scheduleCallback,
        Ui = s.unstable_cancelCallback,
        Nm = s.unstable_shouldYield,
        Um = s.unstable_requestPaint,
        se = s.unstable_now,
        Lm = s.unstable_getCurrentPriorityLevel,
        gs = s.unstable_ImmediatePriority,
        ps = s.unstable_UserBlockingPriority,
        Fn = s.unstable_NormalPriority,
        Hm = s.unstable_LowPriority,
        ys = s.unstable_IdlePriority,
        wm = s.log,
        Bm = s.unstable_setDisableYieldValue,
        Qa = null,
        re = null;

    function sl(t) {
        if (typeof wm == "function" && Bm(t), re && typeof re.setStrictMode == "function") try {
            re.setStrictMode(Qa, t)
        } catch {}
    }
    var oe = Math.clz32 ? Math.clz32 : Ym,
        jm = Math.log,
        qm = Math.LN2;

    function Ym(t) {
        return t >>>= 0, t === 0 ? 32 : 31 - (jm(t) / qm | 0) | 0
    }
    var Wn = 256,
        Pn = 262144,
        In = 4194304;

    function Hl(t) {
        var e = t & 42;
        if (e !== 0) return e;
        switch (t & -t) {
            case 1:
                return 1;
            case 2:
                return 2;
            case 4:
                return 4;
            case 8:
                return 8;
            case 16:
                return 16;
            case 32:
                return 32;
            case 64:
                return 64;
            case 128:
                return 128;
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
                return t & 261888;
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
                return t & 3932160;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                return t & 62914560;
            case 67108864:
                return 67108864;
            case 134217728:
                return 134217728;
            case 268435456:
                return 268435456;
            case 536870912:
                return 536870912;
            case 1073741824:
                return 0;
            default:
                return t
        }
    }

    function tu(t, e, l) {
        var a = t.pendingLanes;
        if (a === 0) return 0;
        var n = 0,
            u = t.suspendedLanes,
            o = t.pingedLanes;
        t = t.warmLanes;
        var m = a & 134217727;
        return m !== 0 ? (a = m & ~u, a !== 0 ? n = Hl(a) : (o &= m, o !== 0 ? n = Hl(o) : l || (l = m & ~t, l !== 0 && (n = Hl(l))))) : (m = a & ~u, m !== 0 ? n = Hl(m) : o !== 0 ? n = Hl(o) : l || (l = a & ~t, l !== 0 && (n = Hl(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n
    }

    function Xa(t, e) {
        return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0
    }

    function Gm(t, e) {
        switch (t) {
            case 1:
            case 2:
            case 4:
            case 8:
            case 64:
                return e + 250;
            case 16:
            case 32:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
                return e + 5e3;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                return -1;
            case 67108864:
            case 134217728:
            case 268435456:
            case 536870912:
            case 1073741824:
                return -1;
            default:
                return -1
        }
    }

    function vs() {
        var t = In;
        return In <<= 1, (In & 62914560) === 0 && (In = 4194304), t
    }

    function Li(t) {
        for (var e = [], l = 0; 31 > l; l++) e.push(t);
        return e
    }

    function Za(t, e) {
        t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0)
    }

    function Vm(t, e, l, a, n, u) {
        var o = t.pendingLanes;
        t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
        var m = t.entanglements,
            S = t.expirationTimes,
            z = t.hiddenUpdates;
        for (l = o & ~l; 0 < l;) {
            var M = 31 - oe(l),
                w = 1 << M;
            m[M] = 0, S[M] = -1;
            var A = z[M];
            if (A !== null)
                for (z[M] = null, M = 0; M < A.length; M++) {
                    var C = A[M];
                    C !== null && (C.lane &= -536870913)
                }
            l &= ~w
        }
        a !== 0 && Ss(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(o & ~e))
    }

    function Ss(t, e, l) {
        t.pendingLanes |= e, t.suspendedLanes &= ~e;
        var a = 31 - oe(e);
        t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930
    }

    function bs(t, e) {
        var l = t.entangledLanes |= e;
        for (t = t.entanglements; l;) {
            var a = 31 - oe(l),
                n = 1 << a;
            n & e | t[a] & e && (t[a] |= e), l &= ~n
        }
    }

    function Es(t, e) {
        var l = e & -e;
        return l = (l & 42) !== 0 ? 1 : Hi(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l
    }

    function Hi(t) {
        switch (t) {
            case 2:
                t = 1;
                break;
            case 8:
                t = 4;
                break;
            case 32:
                t = 16;
                break;
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                t = 128;
                break;
            case 268435456:
                t = 134217728;
                break;
            default:
                t = 0
        }
        return t
    }

    function wi(t) {
        return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }

    function xs() {
        var t = B.p;
        return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : fh(t.type))
    }

    function Os(t, e) {
        var l = B.p;
        try {
            return B.p = t, e()
        } finally {
            B.p = l
        }
    }
    var rl = Math.random().toString(36).slice(2),
        Zt = "__reactFiber$" + rl,
        le = "__reactProps$" + rl,
        ta = "__reactContainer$" + rl,
        Bi = "__reactEvents$" + rl,
        Qm = "__reactListeners$" + rl,
        Xm = "__reactHandles$" + rl,
        Ts = "__reactResources$" + rl,
        Ka = "__reactMarker$" + rl;

    function ji(t) {
        delete t[Zt], delete t[le], delete t[Bi], delete t[Qm], delete t[Xm]
    }

    function ea(t) {
        var e = t[Zt];
        if (e) return e;
        for (var l = t.parentNode; l;) {
            if (e = l[ta] || l[Zt]) {
                if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
                    for (t = Kd(t); t !== null;) {
                        if (l = t[Zt]) return l;
                        t = Kd(t)
                    }
                return e
            }
            t = l, l = t.parentNode
        }
        return null
    }

    function la(t) {
        if (t = t[Zt] || t[ta]) {
            var e = t.tag;
            if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3) return t
        }
        return null
    }

    function Ja(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
        throw Error(f(33))
    }

    function aa(t) {
        var e = t[Ts];
        return e || (e = t[Ts] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }), e
    }

    function Vt(t) {
        t[Ka] = !0
    }
    var Rs = new Set,
        zs = {};

    function wl(t, e) {
        na(t, e), na(t + "Capture", e)
    }

    function na(t, e) {
        for (zs[t] = e, t = 0; t < e.length; t++) Rs.add(e[t])
    }
    var Zm = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
        As = {},
        Cs = {};

    function Km(t) {
        return Mi.call(Cs, t) ? !0 : Mi.call(As, t) ? !1 : Zm.test(t) ? Cs[t] = !0 : (As[t] = !0, !1)
    }

    function eu(t, e, l) {
        if (Km(e))
            if (l === null) t.removeAttribute(e);
            else {
                switch (typeof l) {
                    case "undefined":
                    case "function":
                    case "symbol":
                        t.removeAttribute(e);
                        return;
                    case "boolean":
                        var a = e.toLowerCase().slice(0, 5);
                        if (a !== "data-" && a !== "aria-") {
                            t.removeAttribute(e);
                            return
                        }
                }
                t.setAttribute(e, "" + l)
            }
    }

    function lu(t, e, l) {
        if (l === null) t.removeAttribute(e);
        else {
            switch (typeof l) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    t.removeAttribute(e);
                    return
            }
            t.setAttribute(e, "" + l)
        }
    }

    function Ve(t, e, l, a) {
        if (a === null) t.removeAttribute(l);
        else {
            switch (typeof a) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    t.removeAttribute(l);
                    return
            }
            t.setAttributeNS(e, l, "" + a)
        }
    }

    function be(t) {
        switch (typeof t) {
            case "bigint":
            case "boolean":
            case "number":
            case "string":
            case "undefined":
                return t;
            case "object":
                return t;
            default:
                return ""
        }
    }

    function _s(t) {
        var e = t.type;
        return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio")
    }

    function Jm(t, e, l) {
        var a = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
        if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
            var n = a.get,
                u = a.set;
            return Object.defineProperty(t, e, {
                configurable: !0,
                get: function() {
                    return n.call(this)
                },
                set: function(o) {
                    l = "" + o, u.call(this, o)
                }
            }), Object.defineProperty(t, e, {
                enumerable: a.enumerable
            }), {
                getValue: function() {
                    return l
                },
                setValue: function(o) {
                    l = "" + o
                },
                stopTracking: function() {
                    t._valueTracker = null, delete t[e]
                }
            }
        }
    }

    function qi(t) {
        if (!t._valueTracker) {
            var e = _s(t) ? "checked" : "value";
            t._valueTracker = Jm(t, e, "" + t[e])
        }
    }

    function Ds(t) {
        if (!t) return !1;
        var e = t._valueTracker;
        if (!e) return !0;
        var l = e.getValue(),
            a = "";
        return t && (a = _s(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1
    }

    function au(t) {
        if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
        try {
            return t.activeElement || t.body
        } catch {
            return t.body
        }
    }
    var $m = /[\n"\\]/g;

    function Ee(t) {
        return t.replace($m, function(e) {
            return "\\" + e.charCodeAt(0).toString(16) + " "
        })
    }

    function Yi(t, e, l, a, n, u, o, m) {
        t.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.type = o : t.removeAttribute("type"), e != null ? o === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + be(e)) : t.value !== "" + be(e) && (t.value = "" + be(e)) : o !== "submit" && o !== "reset" || t.removeAttribute("value"), e != null ? Gi(t, o, be(e)) : l != null ? Gi(t, o, be(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.name = "" + be(m) : t.removeAttribute("name")
    }

    function Ms(t, e, l, a, n, u, o, m) {
        if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
            if (!(u !== "submit" && u !== "reset" || e != null)) {
                qi(t);
                return
            }
            l = l != null ? "" + be(l) : "", e = e != null ? "" + be(e) : l, m || e === t.value || (t.value = e), t.defaultValue = e
        }
        a = a ? ? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = m ? t.checked : !!a, t.defaultChecked = !!a, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.name = o), qi(t)
    }

    function Gi(t, e, l) {
        e === "number" && au(t.ownerDocument) === t || t.defaultValue === "" + l || (t.defaultValue = "" + l)
    }

    function ua(t, e, l, a) {
        if (t = t.options, e) {
            e = {};
            for (var n = 0; n < l.length; n++) e["$" + l[n]] = !0;
            for (l = 0; l < t.length; l++) n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0)
        } else {
            for (l = "" + be(l), e = null, n = 0; n < t.length; n++) {
                if (t[n].value === l) {
                    t[n].selected = !0, a && (t[n].defaultSelected = !0);
                    return
                }
                e !== null || t[n].disabled || (e = t[n])
            }
            e !== null && (e.selected = !0)
        }
    }

    function Ns(t, e, l) {
        if (e != null && (e = "" + be(e), e !== t.value && (t.value = e), l == null)) {
            t.defaultValue !== e && (t.defaultValue = e);
            return
        }
        t.defaultValue = l != null ? "" + be(l) : ""
    }

    function Us(t, e, l, a) {
        if (e == null) {
            if (a != null) {
                if (l != null) throw Error(f(92));
                if (ee(a)) {
                    if (1 < a.length) throw Error(f(93));
                    a = a[0]
                }
                l = a
            }
            l == null && (l = ""), e = l
        }
        l = be(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), qi(t)
    }

    function ia(t, e) {
        if (e) {
            var l = t.firstChild;
            if (l && l === t.lastChild && l.nodeType === 3) {
                l.nodeValue = e;
                return
            }
        }
        t.textContent = e
    }
    var km = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));

    function Ls(t, e, l) {
        var a = e.indexOf("--") === 0;
        l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || km.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px"
    }

    function Hs(t, e, l) {
        if (e != null && typeof e != "object") throw Error(f(62));
        if (t = t.style, l != null) {
            for (var a in l) !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "");
            for (var n in e) a = e[n], e.hasOwnProperty(n) && l[n] !== a && Ls(t, n, a)
        } else
            for (var u in e) e.hasOwnProperty(u) && Ls(t, u, e[u])
    }

    function Vi(t) {
        if (t.indexOf("-") === -1) return !1;
        switch (t) {
            case "annotation-xml":
            case "color-profile":
            case "font-face":
            case "font-face-src":
            case "font-face-uri":
            case "font-face-format":
            case "font-face-name":
            case "missing-glyph":
                return !1;
            default:
                return !0
        }
    }
    var Fm = new Map([
            ["acceptCharset", "accept-charset"],
            ["htmlFor", "for"],
            ["httpEquiv", "http-equiv"],
            ["crossOrigin", "crossorigin"],
            ["accentHeight", "accent-height"],
            ["alignmentBaseline", "alignment-baseline"],
            ["arabicForm", "arabic-form"],
            ["baselineShift", "baseline-shift"],
            ["capHeight", "cap-height"],
            ["clipPath", "clip-path"],
            ["clipRule", "clip-rule"],
            ["colorInterpolation", "color-interpolation"],
            ["colorInterpolationFilters", "color-interpolation-filters"],
            ["colorProfile", "color-profile"],
            ["colorRendering", "color-rendering"],
            ["dominantBaseline", "dominant-baseline"],
            ["enableBackground", "enable-background"],
            ["fillOpacity", "fill-opacity"],
            ["fillRule", "fill-rule"],
            ["floodColor", "flood-color"],
            ["floodOpacity", "flood-opacity"],
            ["fontFamily", "font-family"],
            ["fontSize", "font-size"],
            ["fontSizeAdjust", "font-size-adjust"],
            ["fontStretch", "font-stretch"],
            ["fontStyle", "font-style"],
            ["fontVariant", "font-variant"],
            ["fontWeight", "font-weight"],
            ["glyphName", "glyph-name"],
            ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
            ["glyphOrientationVertical", "glyph-orientation-vertical"],
            ["horizAdvX", "horiz-adv-x"],
            ["horizOriginX", "horiz-origin-x"],
            ["imageRendering", "image-rendering"],
            ["letterSpacing", "letter-spacing"],
            ["lightingColor", "lighting-color"],
            ["markerEnd", "marker-end"],
            ["markerMid", "marker-mid"],
            ["markerStart", "marker-start"],
            ["overlinePosition", "overline-position"],
            ["overlineThickness", "overline-thickness"],
            ["paintOrder", "paint-order"],
            ["panose-1", "panose-1"],
            ["pointerEvents", "pointer-events"],
            ["renderingIntent", "rendering-intent"],
            ["shapeRendering", "shape-rendering"],
            ["stopColor", "stop-color"],
            ["stopOpacity", "stop-opacity"],
            ["strikethroughPosition", "strikethrough-position"],
            ["strikethroughThickness", "strikethrough-thickness"],
            ["strokeDasharray", "stroke-dasharray"],
            ["strokeDashoffset", "stroke-dashoffset"],
            ["strokeLinecap", "stroke-linecap"],
            ["strokeLinejoin", "stroke-linejoin"],
            ["strokeMiterlimit", "stroke-miterlimit"],
            ["strokeOpacity", "stroke-opacity"],
            ["strokeWidth", "stroke-width"],
            ["textAnchor", "text-anchor"],
            ["textDecoration", "text-decoration"],
            ["textRendering", "text-rendering"],
            ["transformOrigin", "transform-origin"],
            ["underlinePosition", "underline-position"],
            ["underlineThickness", "underline-thickness"],
            ["unicodeBidi", "unicode-bidi"],
            ["unicodeRange", "unicode-range"],
            ["unitsPerEm", "units-per-em"],
            ["vAlphabetic", "v-alphabetic"],
            ["vHanging", "v-hanging"],
            ["vIdeographic", "v-ideographic"],
            ["vMathematical", "v-mathematical"],
            ["vectorEffect", "vector-effect"],
            ["vertAdvY", "vert-adv-y"],
            ["vertOriginX", "vert-origin-x"],
            ["vertOriginY", "vert-origin-y"],
            ["wordSpacing", "word-spacing"],
            ["writingMode", "writing-mode"],
            ["xmlnsXlink", "xmlns:xlink"],
            ["xHeight", "x-height"]
        ]),
        Wm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;

    function nu(t) {
        return Wm.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t
    }

    function Qe() {}
    var Qi = null;

    function Xi(t) {
        return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t
    }
    var ca = null,
        fa = null;

    function ws(t) {
        var e = la(t);
        if (e && (t = e.stateNode)) {
            var l = t[le] || null;
            t: switch (t = e.stateNode, e.type) {
                case "input":
                    if (Yi(t, l.value, l.defaultValue, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name), e = l.name, l.type === "radio" && e != null) {
                        for (l = t; l.parentNode;) l = l.parentNode;
                        for (l = l.querySelectorAll('input[name="' + Ee("" + e) + '"][type="radio"]'), e = 0; e < l.length; e++) {
                            var a = l[e];
                            if (a !== t && a.form === t.form) {
                                var n = a[le] || null;
                                if (!n) throw Error(f(90));
                                Yi(a, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name)
                            }
                        }
                        for (e = 0; e < l.length; e++) a = l[e], a.form === t.form && Ds(a)
                    }
                    break t;
                case "textarea":
                    Ns(t, l.value, l.defaultValue);
                    break t;
                case "select":
                    e = l.value, e != null && ua(t, !!l.multiple, e, !1)
            }
        }
    }
    var Zi = !1;

    function Bs(t, e, l) {
        if (Zi) return t(e, l);
        Zi = !0;
        try {
            var a = t(e);
            return a
        } finally {
            if (Zi = !1, (ca !== null || fa !== null) && (Zu(), ca && (e = ca, t = fa, fa = ca = null, ws(e), t)))
                for (e = 0; e < t.length; e++) ws(t[e])
        }
    }

    function $a(t, e) {
        var l = t.stateNode;
        if (l === null) return null;
        var a = l[le] || null;
        if (a === null) return null;
        l = a[e];
        t: switch (e) {
            case "onClick":
            case "onClickCapture":
            case "onDoubleClick":
            case "onDoubleClickCapture":
            case "onMouseDown":
            case "onMouseDownCapture":
            case "onMouseMove":
            case "onMouseMoveCapture":
            case "onMouseUp":
            case "onMouseUpCapture":
            case "onMouseEnter":
                (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
                break t;
            default:
                t = !1
        }
        if (t) return null;
        if (l && typeof l != "function") throw Error(f(231, e, typeof l));
        return l
    }
    var Xe = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
        Ki = !1;
    if (Xe) try {
        var ka = {};
        Object.defineProperty(ka, "passive", {
            get: function() {
                Ki = !0
            }
        }), window.addEventListener("test", ka, ka), window.removeEventListener("test", ka, ka)
    } catch {
        Ki = !1
    }
    var ol = null,
        Ji = null,
        uu = null;

    function js() {
        if (uu) return uu;
        var t, e = Ji,
            l = e.length,
            a, n = "value" in ol ? ol.value : ol.textContent,
            u = n.length;
        for (t = 0; t < l && e[t] === n[t]; t++);
        var o = l - t;
        for (a = 1; a <= o && e[l - a] === n[u - a]; a++);
        return uu = n.slice(t, 1 < a ? 1 - a : void 0)
    }

    function iu(t) {
        var e = t.keyCode;
        return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0
    }

    function cu() {
        return !0
    }

    function qs() {
        return !1
    }

    function ae(t) {
        function e(l, a, n, u, o) {
            this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = o, this.currentTarget = null;
            for (var m in t) t.hasOwnProperty(m) && (l = t[m], this[m] = l ? l(u) : u[m]);
            return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? cu : qs, this.isPropagationStopped = qs, this
        }
        return v(e.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var l = this.nativeEvent;
                l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = cu)
            },
            stopPropagation: function() {
                var l = this.nativeEvent;
                l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = cu)
            },
            persist: function() {},
            isPersistent: cu
        }), e
    }
    var Bl = {
            eventPhase: 0,
            bubbles: 0,
            cancelable: 0,
            timeStamp: function(t) {
                return t.timeStamp || Date.now()
            },
            defaultPrevented: 0,
            isTrusted: 0
        },
        fu = ae(Bl),
        Fa = v({}, Bl, {
            view: 0,
            detail: 0
        }),
        Pm = ae(Fa),
        $i, ki, Wa, su = v({}, Fa, {
            screenX: 0,
            screenY: 0,
            clientX: 0,
            clientY: 0,
            pageX: 0,
            pageY: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            getModifierState: Wi,
            button: 0,
            buttons: 0,
            relatedTarget: function(t) {
                return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget
            },
            movementX: function(t) {
                return "movementX" in t ? t.movementX : (t !== Wa && (Wa && t.type === "mousemove" ? ($i = t.screenX - Wa.screenX, ki = t.screenY - Wa.screenY) : ki = $i = 0, Wa = t), $i)
            },
            movementY: function(t) {
                return "movementY" in t ? t.movementY : ki
            }
        }),
        Ys = ae(su),
        Im = v({}, su, {
            dataTransfer: 0
        }),
        tg = ae(Im),
        eg = v({}, Fa, {
            relatedTarget: 0
        }),
        Fi = ae(eg),
        lg = v({}, Bl, {
            animationName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        }),
        ag = ae(lg),
        ng = v({}, Bl, {
            clipboardData: function(t) {
                return "clipboardData" in t ? t.clipboardData : window.clipboardData
            }
        }),
        ug = ae(ng),
        ig = v({}, Bl, {
            data: 0
        }),
        Gs = ae(ig),
        cg = {
            Esc: "Escape",
            Spacebar: " ",
            Left: "ArrowLeft",
            Up: "ArrowUp",
            Right: "ArrowRight",
            Down: "ArrowDown",
            Del: "Delete",
            Win: "OS",
            Menu: "ContextMenu",
            Apps: "ContextMenu",
            Scroll: "ScrollLock",
            MozPrintableKey: "Unidentified"
        },
        fg = {
            8: "Backspace",
            9: "Tab",
            12: "Clear",
            13: "Enter",
            16: "Shift",
            17: "Control",
            18: "Alt",
            19: "Pause",
            20: "CapsLock",
            27: "Escape",
            32: " ",
            33: "PageUp",
            34: "PageDown",
            35: "End",
            36: "Home",
            37: "ArrowLeft",
            38: "ArrowUp",
            39: "ArrowRight",
            40: "ArrowDown",
            45: "Insert",
            46: "Delete",
            112: "F1",
            113: "F2",
            114: "F3",
            115: "F4",
            116: "F5",
            117: "F6",
            118: "F7",
            119: "F8",
            120: "F9",
            121: "F10",
            122: "F11",
            123: "F12",
            144: "NumLock",
            145: "ScrollLock",
            224: "Meta"
        },
        sg = {
            Alt: "altKey",
            Control: "ctrlKey",
            Meta: "metaKey",
            Shift: "shiftKey"
        };

    function rg(t) {
        var e = this.nativeEvent;
        return e.getModifierState ? e.getModifierState(t) : (t = sg[t]) ? !!e[t] : !1
    }

    function Wi() {
        return rg
    }
    var og = v({}, Fa, {
            key: function(t) {
                if (t.key) {
                    var e = cg[t.key] || t.key;
                    if (e !== "Unidentified") return e
                }
                return t.type === "keypress" ? (t = iu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? fg[t.keyCode] || "Unidentified" : ""
            },
            code: 0,
            location: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            repeat: 0,
            locale: 0,
            getModifierState: Wi,
            charCode: function(t) {
                return t.type === "keypress" ? iu(t) : 0
            },
            keyCode: function(t) {
                return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
            },
            which: function(t) {
                return t.type === "keypress" ? iu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
            }
        }),
        dg = ae(og),
        hg = v({}, su, {
            pointerId: 0,
            width: 0,
            height: 0,
            pressure: 0,
            tangentialPressure: 0,
            tiltX: 0,
            tiltY: 0,
            twist: 0,
            pointerType: 0,
            isPrimary: 0
        }),
        Vs = ae(hg),
        mg = v({}, Fa, {
            touches: 0,
            targetTouches: 0,
            changedTouches: 0,
            altKey: 0,
            metaKey: 0,
            ctrlKey: 0,
            shiftKey: 0,
            getModifierState: Wi
        }),
        gg = ae(mg),
        pg = v({}, Bl, {
            propertyName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        }),
        yg = ae(pg),
        vg = v({}, su, {
            deltaX: function(t) {
                return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0
            },
            deltaY: function(t) {
                return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0
            },
            deltaZ: 0,
            deltaMode: 0
        }),
        Sg = ae(vg),
        bg = v({}, Bl, {
            newState: 0,
            oldState: 0
        }),
        Eg = ae(bg),
        xg = [9, 13, 27, 32],
        Pi = Xe && "CompositionEvent" in window,
        Pa = null;
    Xe && "documentMode" in document && (Pa = document.documentMode);
    var Og = Xe && "TextEvent" in window && !Pa,
        Qs = Xe && (!Pi || Pa && 8 < Pa && 11 >= Pa),
        Xs = " ",
        Zs = !1;

    function Ks(t, e) {
        switch (t) {
            case "keyup":
                return xg.indexOf(e.keyCode) !== -1;
            case "keydown":
                return e.keyCode !== 229;
            case "keypress":
            case "mousedown":
            case "focusout":
                return !0;
            default:
                return !1
        }
    }

    function Js(t) {
        return t = t.detail, typeof t == "object" && "data" in t ? t.data : null
    }
    var sa = !1;

    function Tg(t, e) {
        switch (t) {
            case "compositionend":
                return Js(e);
            case "keypress":
                return e.which !== 32 ? null : (Zs = !0, Xs);
            case "textInput":
                return t = e.data, t === Xs && Zs ? null : t;
            default:
                return null
        }
    }

    function Rg(t, e) {
        if (sa) return t === "compositionend" || !Pi && Ks(t, e) ? (t = js(), uu = Ji = ol = null, sa = !1, t) : null;
        switch (t) {
            case "paste":
                return null;
            case "keypress":
                if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
                    if (e.char && 1 < e.char.length) return e.char;
                    if (e.which) return String.fromCharCode(e.which)
                }
                return null;
            case "compositionend":
                return Qs && e.locale !== "ko" ? null : e.data;
            default:
                return null
        }
    }
    var zg = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };

    function $s(t) {
        var e = t && t.nodeName && t.nodeName.toLowerCase();
        return e === "input" ? !!zg[t.type] : e === "textarea"
    }

    function ks(t, e, l, a) {
        ca ? fa ? fa.push(a) : fa = [a] : ca = a, e = Pu(e, "onChange"), 0 < e.length && (l = new fu("onChange", "change", null, l, a), t.push({
            event: l,
            listeners: e
        }))
    }
    var Ia = null,
        tn = null;

    function Ag(t) {
        Nd(t, 0)
    }

    function ru(t) {
        var e = Ja(t);
        if (Ds(e)) return t
    }

    function Fs(t, e) {
        if (t === "change") return e
    }
    var Ws = !1;
    if (Xe) {
        var Ii;
        if (Xe) {
            var tc = "oninput" in document;
            if (!tc) {
                var Ps = document.createElement("div");
                Ps.setAttribute("oninput", "return;"), tc = typeof Ps.oninput == "function"
            }
            Ii = tc
        } else Ii = !1;
        Ws = Ii && (!document.documentMode || 9 < document.documentMode)
    }

    function Is() {
        Ia && (Ia.detachEvent("onpropertychange", tr), tn = Ia = null)
    }

    function tr(t) {
        if (t.propertyName === "value" && ru(tn)) {
            var e = [];
            ks(e, tn, t, Xi(t)), Bs(Ag, e)
        }
    }

    function Cg(t, e, l) {
        t === "focusin" ? (Is(), Ia = e, tn = l, Ia.attachEvent("onpropertychange", tr)) : t === "focusout" && Is()
    }

    function _g(t) {
        if (t === "selectionchange" || t === "keyup" || t === "keydown") return ru(tn)
    }

    function Dg(t, e) {
        if (t === "click") return ru(e)
    }

    function Mg(t, e) {
        if (t === "input" || t === "change") return ru(e)
    }

    function Ng(t, e) {
        return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e
    }
    var de = typeof Object.is == "function" ? Object.is : Ng;

    function en(t, e) {
        if (de(t, e)) return !0;
        if (typeof t != "object" || t === null || typeof e != "object" || e === null) return !1;
        var l = Object.keys(t),
            a = Object.keys(e);
        if (l.length !== a.length) return !1;
        for (a = 0; a < l.length; a++) {
            var n = l[a];
            if (!Mi.call(e, n) || !de(t[n], e[n])) return !1
        }
        return !0
    }

    function er(t) {
        for (; t && t.firstChild;) t = t.firstChild;
        return t
    }

    function lr(t, e) {
        var l = er(t);
        t = 0;
        for (var a; l;) {
            if (l.nodeType === 3) {
                if (a = t + l.textContent.length, t <= e && a >= e) return {
                    node: l,
                    offset: e - t
                };
                t = a
            }
            t: {
                for (; l;) {
                    if (l.nextSibling) {
                        l = l.nextSibling;
                        break t
                    }
                    l = l.parentNode
                }
                l = void 0
            }
            l = er(l)
        }
    }

    function ar(t, e) {
        return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? ar(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1
    }

    function nr(t) {
        t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
        for (var e = au(t.document); e instanceof t.HTMLIFrameElement;) {
            try {
                var l = typeof e.contentWindow.location.href == "string"
            } catch {
                l = !1
            }
            if (l) t = e.contentWindow;
            else break;
            e = au(t.document)
        }
        return e
    }

    function ec(t) {
        var e = t && t.nodeName && t.nodeName.toLowerCase();
        return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true")
    }
    var Ug = Xe && "documentMode" in document && 11 >= document.documentMode,
        ra = null,
        lc = null,
        ln = null,
        ac = !1;

    function ur(t, e, l) {
        var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
        ac || ra == null || ra !== au(a) || (a = ra, "selectionStart" in a && ec(a) ? a = {
            start: a.selectionStart,
            end: a.selectionEnd
        } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset
        }), ln && en(ln, a) || (ln = a, a = Pu(lc, "onSelect"), 0 < a.length && (e = new fu("onSelect", "select", null, e, l), t.push({
            event: e,
            listeners: a
        }), e.target = ra)))
    }

    function jl(t, e) {
        var l = {};
        return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l
    }
    var oa = {
            animationend: jl("Animation", "AnimationEnd"),
            animationiteration: jl("Animation", "AnimationIteration"),
            animationstart: jl("Animation", "AnimationStart"),
            transitionrun: jl("Transition", "TransitionRun"),
            transitionstart: jl("Transition", "TransitionStart"),
            transitioncancel: jl("Transition", "TransitionCancel"),
            transitionend: jl("Transition", "TransitionEnd")
        },
        nc = {},
        ir = {};
    Xe && (ir = document.createElement("div").style, "AnimationEvent" in window || (delete oa.animationend.animation, delete oa.animationiteration.animation, delete oa.animationstart.animation), "TransitionEvent" in window || delete oa.transitionend.transition);

    function ql(t) {
        if (nc[t]) return nc[t];
        if (!oa[t]) return t;
        var e = oa[t],
            l;
        for (l in e)
            if (e.hasOwnProperty(l) && l in ir) return nc[t] = e[l];
        return t
    }
    var cr = ql("animationend"),
        fr = ql("animationiteration"),
        sr = ql("animationstart"),
        Lg = ql("transitionrun"),
        Hg = ql("transitionstart"),
        wg = ql("transitioncancel"),
        rr = ql("transitionend"),
        or = new Map,
        uc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    uc.push("scrollEnd");

    function Me(t, e) {
        or.set(t, e), wl(e, [t])
    }
    var ou = typeof reportError == "function" ? reportError : function(t) {
            if (typeof window == "object" && typeof window.ErrorEvent == "function") {
                var e = new window.ErrorEvent("error", {
                    bubbles: !0,
                    cancelable: !0,
                    message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
                    error: t
                });
                if (!window.dispatchEvent(e)) return
            } else if (typeof process == "object" && typeof process.emit == "function") {
                process.emit("uncaughtException", t);
                return
            }
            console.error(t)
        },
        xe = [],
        da = 0,
        ic = 0;

    function du() {
        for (var t = da, e = ic = da = 0; e < t;) {
            var l = xe[e];
            xe[e++] = null;
            var a = xe[e];
            xe[e++] = null;
            var n = xe[e];
            xe[e++] = null;
            var u = xe[e];
            if (xe[e++] = null, a !== null && n !== null) {
                var o = a.pending;
                o === null ? n.next = n : (n.next = o.next, o.next = n), a.pending = n
            }
            u !== 0 && dr(l, n, u)
        }
    }

    function hu(t, e, l, a) {
        xe[da++] = t, xe[da++] = e, xe[da++] = l, xe[da++] = a, ic |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a)
    }

    function cc(t, e, l, a) {
        return hu(t, e, l, a), mu(t)
    }

    function Yl(t, e) {
        return hu(t, null, null, e), mu(t)
    }

    function dr(t, e, l) {
        t.lanes |= l;
        var a = t.alternate;
        a !== null && (a.lanes |= l);
        for (var n = !1, u = t.return; u !== null;) u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
        return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - oe(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null
    }

    function mu(t) {
        if (50 < Rn) throw Rn = 0, yf = null, Error(f(185));
        for (var e = t.return; e !== null;) t = e, e = t.return;
        return t.tag === 3 ? t.stateNode : null
    }
    var ha = {};

    function Bg(t, e, l, a) {
        this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
    }

    function he(t, e, l, a) {
        return new Bg(t, e, l, a)
    }

    function fc(t) {
        return t = t.prototype, !(!t || !t.isReactComponent)
    }

    function Ze(t, e) {
        var l = t.alternate;
        return l === null ? (l = he(t.tag, e, t.key, t.mode), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 65011712, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : {
            lanes: e.lanes,
            firstContext: e.firstContext
        }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l
    }

    function hr(t, e) {
        t.flags &= 65011714;
        var l = t.alternate;
        return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
            lanes: e.lanes,
            firstContext: e.firstContext
        }), t
    }

    function gu(t, e, l, a, n, u) {
        var o = 0;
        if (a = t, typeof t == "function") fc(t) && (o = 1);
        else if (typeof t == "string") o = Vp(t, l, Q.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
        else t: switch (t) {
            case Ot:
                return t = he(31, l, e, n), t.elementType = Ot, t.lanes = u, t;
            case q:
                return Gl(l.children, n, u, e);
            case j:
                o = 8, n |= 24;
                break;
            case V:
                return t = he(12, l, e, n | 2), t.elementType = V, t.lanes = u, t;
            case ft:
                return t = he(13, l, e, n), t.elementType = ft, t.lanes = u, t;
            case pt:
                return t = he(19, l, e, n), t.elementType = pt, t.lanes = u, t;
            default:
                if (typeof t == "object" && t !== null) switch (t.$$typeof) {
                    case K:
                        o = 10;
                        break t;
                    case G:
                        o = 9;
                        break t;
                    case ut:
                        o = 11;
                        break t;
                    case F:
                        o = 14;
                        break t;
                    case zt:
                        o = 16, a = null;
                        break t
                }
                o = 29, l = Error(f(130, t === null ? "null" : typeof t, "")), a = null
        }
        return e = he(o, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e
    }

    function Gl(t, e, l, a) {
        return t = he(7, t, a, e), t.lanes = l, t
    }

    function sc(t, e, l) {
        return t = he(6, t, null, e), t.lanes = l, t
    }

    function mr(t) {
        var e = he(18, null, null, 0);
        return e.stateNode = t, e
    }

    function rc(t, e, l) {
        return e = he(4, t.children !== null ? t.children : [], t.key, e), e.lanes = l, e.stateNode = {
            containerInfo: t.containerInfo,
            pendingChildren: null,
            implementation: t.implementation
        }, e
    }
    var gr = new WeakMap;

    function Oe(t, e) {
        if (typeof t == "object" && t !== null) {
            var l = gr.get(t);
            return l !== void 0 ? l : (e = {
                value: t,
                source: e,
                stack: ms(e)
            }, gr.set(t, e), e)
        }
        return {
            value: t,
            source: e,
            stack: ms(e)
        }
    }
    var ma = [],
        ga = 0,
        pu = null,
        an = 0,
        Te = [],
        Re = 0,
        dl = null,
        He = 1,
        we = "";

    function Ke(t, e) {
        ma[ga++] = an, ma[ga++] = pu, pu = t, an = e
    }

    function pr(t, e, l) {
        Te[Re++] = He, Te[Re++] = we, Te[Re++] = dl, dl = t;
        var a = He;
        t = we;
        var n = 32 - oe(a) - 1;
        a &= ~(1 << n), l += 1;
        var u = 32 - oe(e) + n;
        if (30 < u) {
            var o = n - n % 5;
            u = (a & (1 << o) - 1).toString(32), a >>= o, n -= o, He = 1 << 32 - oe(e) + n | l << n | a, we = u + t
        } else He = 1 << u | l << n | a, we = t
    }

    function oc(t) {
        t.return !== null && (Ke(t, 1), pr(t, 1, 0))
    }

    function dc(t) {
        for (; t === pu;) pu = ma[--ga], ma[ga] = null, an = ma[--ga], ma[ga] = null;
        for (; t === dl;) dl = Te[--Re], Te[Re] = null, we = Te[--Re], Te[Re] = null, He = Te[--Re], Te[Re] = null
    }

    function yr(t, e) {
        Te[Re++] = He, Te[Re++] = we, Te[Re++] = dl, He = e.id, we = e.overflow, dl = t
    }
    var Kt = null,
        Tt = null,
        st = !1,
        hl = null,
        ze = !1,
        hc = Error(f(519));

    function ml(t) {
        var e = Error(f(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
        throw nn(Oe(e, t)), hc
    }

    function vr(t) {
        var e = t.stateNode,
            l = t.type,
            a = t.memoizedProps;
        switch (e[Zt] = t, e[le] = a, l) {
            case "dialog":
                nt("cancel", e), nt("close", e);
                break;
            case "iframe":
            case "object":
            case "embed":
                nt("load", e);
                break;
            case "video":
            case "audio":
                for (l = 0; l < An.length; l++) nt(An[l], e);
                break;
            case "source":
                nt("error", e);
                break;
            case "img":
            case "image":
            case "link":
                nt("error", e), nt("load", e);
                break;
            case "details":
                nt("toggle", e);
                break;
            case "input":
                nt("invalid", e), Ms(e, a.value, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name, !0);
                break;
            case "select":
                nt("invalid", e);
                break;
            case "textarea":
                nt("invalid", e), Us(e, a.value, a.defaultValue, a.children)
        }
        l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || wd(e.textContent, l) ? (a.popover != null && (nt("beforetoggle", e), nt("toggle", e)), a.onScroll != null && nt("scroll", e), a.onScrollEnd != null && nt("scrollend", e), a.onClick != null && (e.onclick = Qe), e = !0) : e = !1, e || ml(t, !0)
    }

    function Sr(t) {
        for (Kt = t.return; Kt;) switch (Kt.tag) {
            case 5:
            case 31:
            case 13:
                ze = !1;
                return;
            case 27:
            case 3:
                ze = !0;
                return;
            default:
                Kt = Kt.return
        }
    }

    function pa(t) {
        if (t !== Kt) return !1;
        if (!st) return Sr(t), st = !0, !1;
        var e = t.tag,
            l;
        if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Nf(t.type, t.memoizedProps)), l = !l), l && Tt && ml(t), Sr(t), e === 13) {
            if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
            Tt = Zd(t)
        } else if (e === 31) {
            if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
            Tt = Zd(t)
        } else e === 27 ? (e = Tt, Cl(t.type) ? (t = Bf, Bf = null, Tt = t) : Tt = e) : Tt = Kt ? Ce(t.stateNode.nextSibling) : null;
        return !0
    }

    function Vl() {
        Tt = Kt = null, st = !1
    }

    function mc() {
        var t = hl;
        return t !== null && (ce === null ? ce = t : ce.push.apply(ce, t), hl = null), t
    }

    function nn(t) {
        hl === null ? hl = [t] : hl.push(t)
    }
    var gc = E(null),
        Ql = null,
        Je = null;

    function gl(t, e, l) {
        Y(gc, e._currentValue), e._currentValue = l
    }

    function $e(t) {
        t._currentValue = gc.current, L(gc)
    }

    function pc(t, e, l) {
        for (; t !== null;) {
            var a = t.alternate;
            if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
            t = t.return
        }
    }

    function yc(t, e, l, a) {
        var n = t.child;
        for (n !== null && (n.return = t); n !== null;) {
            var u = n.dependencies;
            if (u !== null) {
                var o = n.child;
                u = u.firstContext;
                t: for (; u !== null;) {
                    var m = u;
                    u = n;
                    for (var S = 0; S < e.length; S++)
                        if (m.context === e[S]) {
                            u.lanes |= l, m = u.alternate, m !== null && (m.lanes |= l), pc(u.return, l, t), a || (o = null);
                            break t
                        }
                    u = m.next
                }
            } else if (n.tag === 18) {
                if (o = n.return, o === null) throw Error(f(341));
                o.lanes |= l, u = o.alternate, u !== null && (u.lanes |= l), pc(o, l, t), o = null
            } else o = n.child;
            if (o !== null) o.return = n;
            else
                for (o = n; o !== null;) {
                    if (o === t) {
                        o = null;
                        break
                    }
                    if (n = o.sibling, n !== null) {
                        n.return = o.return, o = n;
                        break
                    }
                    o = o.return
                }
            n = o
        }
    }

    function ya(t, e, l, a) {
        t = null;
        for (var n = e, u = !1; n !== null;) {
            if (!u) {
                if ((n.flags & 524288) !== 0) u = !0;
                else if ((n.flags & 262144) !== 0) break
            }
            if (n.tag === 10) {
                var o = n.alternate;
                if (o === null) throw Error(f(387));
                if (o = o.memoizedProps, o !== null) {
                    var m = n.type;
                    de(n.pendingProps.value, o.value) || (t !== null ? t.push(m) : t = [m])
                }
            } else if (n === gt.current) {
                if (o = n.alternate, o === null) throw Error(f(387));
                o.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(Nn) : t = [Nn])
            }
            n = n.return
        }
        t !== null && yc(e, t, l, a), e.flags |= 262144
    }

    function yu(t) {
        for (t = t.firstContext; t !== null;) {
            if (!de(t.context._currentValue, t.memoizedValue)) return !0;
            t = t.next
        }
        return !1
    }

    function Xl(t) {
        Ql = t, Je = null, t = t.dependencies, t !== null && (t.firstContext = null)
    }

    function Jt(t) {
        return br(Ql, t)
    }

    function vu(t, e) {
        return Ql === null && Xl(t), br(t, e)
    }

    function br(t, e) {
        var l = e._currentValue;
        if (e = {
                context: e,
                memoizedValue: l,
                next: null
            }, Je === null) {
            if (t === null) throw Error(f(308));
            Je = e, t.dependencies = {
                lanes: 0,
                firstContext: e
            }, t.flags |= 524288
        } else Je = Je.next = e;
        return l
    }
    var jg = typeof AbortController < "u" ? AbortController : function() {
            var t = [],
                e = this.signal = {
                    aborted: !1,
                    addEventListener: function(l, a) {
                        t.push(a)
                    }
                };
            this.abort = function() {
                e.aborted = !0, t.forEach(function(l) {
                    return l()
                })
            }
        },
        qg = s.unstable_scheduleCallback,
        Yg = s.unstable_NormalPriority,
        Ht = {
            $$typeof: K,
            Consumer: null,
            Provider: null,
            _currentValue: null,
            _currentValue2: null,
            _threadCount: 0
        };

    function vc() {
        return {
            controller: new jg,
            data: new Map,
            refCount: 0
        }
    }

    function un(t) {
        t.refCount--, t.refCount === 0 && qg(Yg, function() {
            t.controller.abort()
        })
    }
    var cn = null,
        Sc = 0,
        va = 0,
        Sa = null;

    function Gg(t, e) {
        if (cn === null) {
            var l = cn = [];
            Sc = 0, va = Of(), Sa = {
                status: "pending",
                value: void 0,
                then: function(a) {
                    l.push(a)
                }
            }
        }
        return Sc++, e.then(Er, Er), e
    }

    function Er() {
        if (--Sc === 0 && cn !== null) {
            Sa !== null && (Sa.status = "fulfilled");
            var t = cn;
            cn = null, va = 0, Sa = null;
            for (var e = 0; e < t.length; e++)(0, t[e])()
        }
    }

    function Vg(t, e) {
        var l = [],
            a = {
                status: "pending",
                value: null,
                reason: null,
                then: function(n) {
                    l.push(n)
                }
            };
        return t.then(function() {
            a.status = "fulfilled", a.value = e;
            for (var n = 0; n < l.length; n++)(0, l[n])(e)
        }, function(n) {
            for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)(0, l[n])(void 0)
        }), a
    }
    var xr = D.S;
    D.S = function(t, e) {
        id = se(), typeof e == "object" && e !== null && typeof e.then == "function" && Gg(t, e), xr !== null && xr(t, e)
    };
    var Zl = E(null);

    function bc() {
        var t = Zl.current;
        return t !== null ? t : xt.pooledCache
    }

    function Su(t, e) {
        e === null ? Y(Zl, Zl.current) : Y(Zl, e.pool)
    }

    function Or() {
        var t = bc();
        return t === null ? null : {
            parent: Ht._currentValue,
            pool: t
        }
    }
    var ba = Error(f(460)),
        Ec = Error(f(474)),
        bu = Error(f(542)),
        Eu = {
            then: function() {}
        };

    function Tr(t) {
        return t = t.status, t === "fulfilled" || t === "rejected"
    }

    function Rr(t, e, l) {
        switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Qe, Qe), e = l), e.status) {
            case "fulfilled":
                return e.value;
            case "rejected":
                throw t = e.reason, Ar(t), t;
            default:
                if (typeof e.status == "string") e.then(Qe, Qe);
                else {
                    if (t = xt, t !== null && 100 < t.shellSuspendCounter) throw Error(f(482));
                    t = e, t.status = "pending", t.then(function(a) {
                        if (e.status === "pending") {
                            var n = e;
                            n.status = "fulfilled", n.value = a
                        }
                    }, function(a) {
                        if (e.status === "pending") {
                            var n = e;
                            n.status = "rejected", n.reason = a
                        }
                    })
                }
                switch (e.status) {
                    case "fulfilled":
                        return e.value;
                    case "rejected":
                        throw t = e.reason, Ar(t), t
                }
                throw Jl = e, ba
        }
    }

    function Kl(t) {
        try {
            var e = t._init;
            return e(t._payload)
        } catch (l) {
            throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Jl = l, ba) : l
        }
    }
    var Jl = null;

    function zr() {
        if (Jl === null) throw Error(f(459));
        var t = Jl;
        return Jl = null, t
    }

    function Ar(t) {
        if (t === ba || t === bu) throw Error(f(483))
    }
    var Ea = null,
        fn = 0;

    function xu(t) {
        var e = fn;
        return fn += 1, Ea === null && (Ea = []), Rr(Ea, t, e)
    }

    function sn(t, e) {
        e = e.props.ref, t.ref = e !== void 0 ? e : null
    }

    function Ou(t, e) {
        throw e.$$typeof === T ? Error(f(525)) : (t = Object.prototype.toString.call(e), Error(f(31, t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t)))
    }

    function Cr(t) {
        function e(O, x) {
            if (t) {
                var R = O.deletions;
                R === null ? (O.deletions = [x], O.flags |= 16) : R.push(x)
            }
        }

        function l(O, x) {
            if (!t) return null;
            for (; x !== null;) e(O, x), x = x.sibling;
            return null
        }

        function a(O) {
            for (var x = new Map; O !== null;) O.key !== null ? x.set(O.key, O) : x.set(O.index, O), O = O.sibling;
            return x
        }

        function n(O, x) {
            return O = Ze(O, x), O.index = 0, O.sibling = null, O
        }

        function u(O, x, R) {
            return O.index = R, t ? (R = O.alternate, R !== null ? (R = R.index, R < x ? (O.flags |= 67108866, x) : R) : (O.flags |= 67108866, x)) : (O.flags |= 1048576, x)
        }

        function o(O) {
            return t && O.alternate === null && (O.flags |= 67108866), O
        }

        function m(O, x, R, H) {
            return x === null || x.tag !== 6 ? (x = sc(R, O.mode, H), x.return = O, x) : (x = n(x, R), x.return = O, x)
        }

        function S(O, x, R, H) {
            var J = R.type;
            return J === q ? M(O, x, R.props.children, H, R.key) : x !== null && (x.elementType === J || typeof J == "object" && J !== null && J.$$typeof === zt && Kl(J) === x.type) ? (x = n(x, R.props), sn(x, R), x.return = O, x) : (x = gu(R.type, R.key, R.props, null, O.mode, H), sn(x, R), x.return = O, x)
        }

        function z(O, x, R, H) {
            return x === null || x.tag !== 4 || x.stateNode.containerInfo !== R.containerInfo || x.stateNode.implementation !== R.implementation ? (x = rc(R, O.mode, H), x.return = O, x) : (x = n(x, R.children || []), x.return = O, x)
        }

        function M(O, x, R, H, J) {
            return x === null || x.tag !== 7 ? (x = Gl(R, O.mode, H, J), x.return = O, x) : (x = n(x, R), x.return = O, x)
        }

        function w(O, x, R) {
            if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint") return x = sc("" + x, O.mode, R), x.return = O, x;
            if (typeof x == "object" && x !== null) {
                switch (x.$$typeof) {
                    case _:
                        return R = gu(x.type, x.key, x.props, null, O.mode, R), sn(R, x), R.return = O, R;
                    case N:
                        return x = rc(x, O.mode, R), x.return = O, x;
                    case zt:
                        return x = Kl(x), w(O, x, R)
                }
                if (ee(x) || Ft(x)) return x = Gl(x, O.mode, R, null), x.return = O, x;
                if (typeof x.then == "function") return w(O, xu(x), R);
                if (x.$$typeof === K) return w(O, vu(O, x), R);
                Ou(O, x)
            }
            return null
        }

        function A(O, x, R, H) {
            var J = x !== null ? x.key : null;
            if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint") return J !== null ? null : m(O, x, "" + R, H);
            if (typeof R == "object" && R !== null) {
                switch (R.$$typeof) {
                    case _:
                        return R.key === J ? S(O, x, R, H) : null;
                    case N:
                        return R.key === J ? z(O, x, R, H) : null;
                    case zt:
                        return R = Kl(R), A(O, x, R, H)
                }
                if (ee(R) || Ft(R)) return J !== null ? null : M(O, x, R, H, null);
                if (typeof R.then == "function") return A(O, x, xu(R), H);
                if (R.$$typeof === K) return A(O, x, vu(O, R), H);
                Ou(O, R)
            }
            return null
        }

        function C(O, x, R, H, J) {
            if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint") return O = O.get(R) || null, m(x, O, "" + H, J);
            if (typeof H == "object" && H !== null) {
                switch (H.$$typeof) {
                    case _:
                        return O = O.get(H.key === null ? R : H.key) || null, S(x, O, H, J);
                    case N:
                        return O = O.get(H.key === null ? R : H.key) || null, z(x, O, H, J);
                    case zt:
                        return H = Kl(H), C(O, x, R, H, J)
                }
                if (ee(H) || Ft(H)) return O = O.get(R) || null, M(x, O, H, J, null);
                if (typeof H.then == "function") return C(O, x, R, xu(H), J);
                if (H.$$typeof === K) return C(O, x, R, vu(x, H), J);
                Ou(x, H)
            }
            return null
        }

        function X(O, x, R, H) {
            for (var J = null, ot = null, Z = x, et = x = 0, ct = null; Z !== null && et < R.length; et++) {
                Z.index > et ? (ct = Z, Z = null) : ct = Z.sibling;
                var dt = A(O, Z, R[et], H);
                if (dt === null) {
                    Z === null && (Z = ct);
                    break
                }
                t && Z && dt.alternate === null && e(O, Z), x = u(dt, x, et), ot === null ? J = dt : ot.sibling = dt, ot = dt, Z = ct
            }
            if (et === R.length) return l(O, Z), st && Ke(O, et), J;
            if (Z === null) {
                for (; et < R.length; et++) Z = w(O, R[et], H), Z !== null && (x = u(Z, x, et), ot === null ? J = Z : ot.sibling = Z, ot = Z);
                return st && Ke(O, et), J
            }
            for (Z = a(Z); et < R.length; et++) ct = C(Z, O, et, R[et], H), ct !== null && (t && ct.alternate !== null && Z.delete(ct.key === null ? et : ct.key), x = u(ct, x, et), ot === null ? J = ct : ot.sibling = ct, ot = ct);
            return t && Z.forEach(function(Ul) {
                return e(O, Ul)
            }), st && Ke(O, et), J
        }

        function k(O, x, R, H) {
            if (R == null) throw Error(f(151));
            for (var J = null, ot = null, Z = x, et = x = 0, ct = null, dt = R.next(); Z !== null && !dt.done; et++, dt = R.next()) {
                Z.index > et ? (ct = Z, Z = null) : ct = Z.sibling;
                var Ul = A(O, Z, dt.value, H);
                if (Ul === null) {
                    Z === null && (Z = ct);
                    break
                }
                t && Z && Ul.alternate === null && e(O, Z), x = u(Ul, x, et), ot === null ? J = Ul : ot.sibling = Ul, ot = Ul, Z = ct
            }
            if (dt.done) return l(O, Z), st && Ke(O, et), J;
            if (Z === null) {
                for (; !dt.done; et++, dt = R.next()) dt = w(O, dt.value, H), dt !== null && (x = u(dt, x, et), ot === null ? J = dt : ot.sibling = dt, ot = dt);
                return st && Ke(O, et), J
            }
            for (Z = a(Z); !dt.done; et++, dt = R.next()) dt = C(Z, O, et, dt.value, H), dt !== null && (t && dt.alternate !== null && Z.delete(dt.key === null ? et : dt.key), x = u(dt, x, et), ot === null ? J = dt : ot.sibling = dt, ot = dt);
            return t && Z.forEach(function(Ip) {
                return e(O, Ip)
            }), st && Ke(O, et), J
        }

        function Et(O, x, R, H) {
            if (typeof R == "object" && R !== null && R.type === q && R.key === null && (R = R.props.children), typeof R == "object" && R !== null) {
                switch (R.$$typeof) {
                    case _:
                        t: {
                            for (var J = R.key; x !== null;) {
                                if (x.key === J) {
                                    if (J = R.type, J === q) {
                                        if (x.tag === 7) {
                                            l(O, x.sibling), H = n(x, R.props.children), H.return = O, O = H;
                                            break t
                                        }
                                    } else if (x.elementType === J || typeof J == "object" && J !== null && J.$$typeof === zt && Kl(J) === x.type) {
                                        l(O, x.sibling), H = n(x, R.props), sn(H, R), H.return = O, O = H;
                                        break t
                                    }
                                    l(O, x);
                                    break
                                } else e(O, x);
                                x = x.sibling
                            }
                            R.type === q ? (H = Gl(R.props.children, O.mode, H, R.key), H.return = O, O = H) : (H = gu(R.type, R.key, R.props, null, O.mode, H), sn(H, R), H.return = O, O = H)
                        }
                        return o(O);
                    case N:
                        t: {
                            for (J = R.key; x !== null;) {
                                if (x.key === J)
                                    if (x.tag === 4 && x.stateNode.containerInfo === R.containerInfo && x.stateNode.implementation === R.implementation) {
                                        l(O, x.sibling), H = n(x, R.children || []), H.return = O, O = H;
                                        break t
                                    } else {
                                        l(O, x);
                                        break
                                    }
                                else e(O, x);
                                x = x.sibling
                            }
                            H = rc(R, O.mode, H),
                            H.return = O,
                            O = H
                        }
                        return o(O);
                    case zt:
                        return R = Kl(R), Et(O, x, R, H)
                }
                if (ee(R)) return X(O, x, R, H);
                if (Ft(R)) {
                    if (J = Ft(R), typeof J != "function") throw Error(f(150));
                    return R = J.call(R), k(O, x, R, H)
                }
                if (typeof R.then == "function") return Et(O, x, xu(R), H);
                if (R.$$typeof === K) return Et(O, x, vu(O, R), H);
                Ou(O, R)
            }
            return typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint" ? (R = "" + R, x !== null && x.tag === 6 ? (l(O, x.sibling), H = n(x, R), H.return = O, O = H) : (l(O, x), H = sc(R, O.mode, H), H.return = O, O = H), o(O)) : l(O, x)
        }
        return function(O, x, R, H) {
            try {
                fn = 0;
                var J = Et(O, x, R, H);
                return Ea = null, J
            } catch (Z) {
                if (Z === ba || Z === bu) throw Z;
                var ot = he(29, Z, null, O.mode);
                return ot.lanes = H, ot.return = O, ot
            }
        }
    }
    var $l = Cr(!0),
        _r = Cr(!1),
        pl = !1;

    function xc(t) {
        t.updateQueue = {
            baseState: t.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }

    function Oc(t, e) {
        t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null
        })
    }

    function yl(t) {
        return {
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }

    function vl(t, e, l) {
        var a = t.updateQueue;
        if (a === null) return null;
        if (a = a.shared, (ht & 2) !== 0) {
            var n = a.pending;
            return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = mu(t), dr(t, null, l), e
        }
        return hu(t, a, e, l), mu(t)
    }

    function rn(t, e, l) {
        if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
            var a = e.lanes;
            a &= t.pendingLanes, l |= a, e.lanes = l, bs(t, l)
        }
    }

    function Tc(t, e) {
        var l = t.updateQueue,
            a = t.alternate;
        if (a !== null && (a = a.updateQueue, l === a)) {
            var n = null,
                u = null;
            if (l = l.firstBaseUpdate, l !== null) {
                do {
                    var o = {
                        lane: l.lane,
                        tag: l.tag,
                        payload: l.payload,
                        callback: null,
                        next: null
                    };
                    u === null ? n = u = o : u = u.next = o, l = l.next
                } while (l !== null);
                u === null ? n = u = e : u = u.next = e
            } else n = u = e;
            l = {
                baseState: a.baseState,
                firstBaseUpdate: n,
                lastBaseUpdate: u,
                shared: a.shared,
                callbacks: a.callbacks
            }, t.updateQueue = l;
            return
        }
        t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e
    }
    var Rc = !1;

    function on() {
        if (Rc) {
            var t = Sa;
            if (t !== null) throw t
        }
    }

    function dn(t, e, l, a) {
        Rc = !1;
        var n = t.updateQueue;
        pl = !1;
        var u = n.firstBaseUpdate,
            o = n.lastBaseUpdate,
            m = n.shared.pending;
        if (m !== null) {
            n.shared.pending = null;
            var S = m,
                z = S.next;
            S.next = null, o === null ? u = z : o.next = z, o = S;
            var M = t.alternate;
            M !== null && (M = M.updateQueue, m = M.lastBaseUpdate, m !== o && (m === null ? M.firstBaseUpdate = z : m.next = z, M.lastBaseUpdate = S))
        }
        if (u !== null) {
            var w = n.baseState;
            o = 0, M = z = S = null, m = u;
            do {
                var A = m.lane & -536870913,
                    C = A !== m.lane;
                if (C ? (it & A) === A : (a & A) === A) {
                    A !== 0 && A === va && (Rc = !0), M !== null && (M = M.next = {
                        lane: 0,
                        tag: m.tag,
                        payload: m.payload,
                        callback: null,
                        next: null
                    });
                    t: {
                        var X = t,
                            k = m;A = e;
                        var Et = l;
                        switch (k.tag) {
                            case 1:
                                if (X = k.payload, typeof X == "function") {
                                    w = X.call(Et, w, A);
                                    break t
                                }
                                w = X;
                                break t;
                            case 3:
                                X.flags = X.flags & -65537 | 128;
                            case 0:
                                if (X = k.payload, A = typeof X == "function" ? X.call(Et, w, A) : X, A == null) break t;
                                w = v({}, w, A);
                                break t;
                            case 2:
                                pl = !0
                        }
                    }
                    A = m.callback, A !== null && (t.flags |= 64, C && (t.flags |= 8192), C = n.callbacks, C === null ? n.callbacks = [A] : C.push(A))
                } else C = {
                    lane: A,
                    tag: m.tag,
                    payload: m.payload,
                    callback: m.callback,
                    next: null
                }, M === null ? (z = M = C, S = w) : M = M.next = C, o |= A;
                if (m = m.next, m === null) {
                    if (m = n.shared.pending, m === null) break;
                    C = m, m = C.next, C.next = null, n.lastBaseUpdate = C, n.shared.pending = null
                }
            } while (!0);
            M === null && (S = w), n.baseState = S, n.firstBaseUpdate = z, n.lastBaseUpdate = M, u === null && (n.shared.lanes = 0), Ol |= o, t.lanes = o, t.memoizedState = w
        }
    }

    function Dr(t, e) {
        if (typeof t != "function") throw Error(f(191, t));
        t.call(e)
    }

    function Mr(t, e) {
        var l = t.callbacks;
        if (l !== null)
            for (t.callbacks = null, t = 0; t < l.length; t++) Dr(l[t], e)
    }
    var xa = E(null),
        Tu = E(0);

    function Nr(t, e) {
        t = al, Y(Tu, t), Y(xa, e), al = t | e.baseLanes
    }

    function zc() {
        Y(Tu, al), Y(xa, xa.current)
    }

    function Ac() {
        al = Tu.current, L(xa), L(Tu)
    }
    var me = E(null),
        Ae = null;

    function Sl(t) {
        var e = t.alternate;
        Y(Ut, Ut.current & 1), Y(me, t), Ae === null && (e === null || xa.current !== null || e.memoizedState !== null) && (Ae = t)
    }

    function Cc(t) {
        Y(Ut, Ut.current), Y(me, t), Ae === null && (Ae = t)
    }

    function Ur(t) {
        t.tag === 22 ? (Y(Ut, Ut.current), Y(me, t), Ae === null && (Ae = t)) : bl()
    }

    function bl() {
        Y(Ut, Ut.current), Y(me, me.current)
    }

    function ge(t) {
        L(me), Ae === t && (Ae = null), L(Ut)
    }
    var Ut = E(0);

    function Ru(t) {
        for (var e = t; e !== null;) {
            if (e.tag === 13) {
                var l = e.memoizedState;
                if (l !== null && (l = l.dehydrated, l === null || Hf(l) || wf(l))) return e
            } else if (e.tag === 19 && (e.memoizedProps.revealOrder === "forwards" || e.memoizedProps.revealOrder === "backwards" || e.memoizedProps.revealOrder === "unstable_legacy-backwards" || e.memoizedProps.revealOrder === "together")) {
                if ((e.flags & 128) !== 0) return e
            } else if (e.child !== null) {
                e.child.return = e, e = e.child;
                continue
            }
            if (e === t) break;
            for (; e.sibling === null;) {
                if (e.return === null || e.return === t) return null;
                e = e.return
            }
            e.sibling.return = e.return, e = e.sibling
        }
        return null
    }
    var ke = 0,
        tt = null,
        St = null,
        wt = null,
        zu = !1,
        Oa = !1,
        kl = !1,
        Au = 0,
        hn = 0,
        Ta = null,
        Qg = 0;

    function _t() {
        throw Error(f(321))
    }

    function _c(t, e) {
        if (e === null) return !1;
        for (var l = 0; l < e.length && l < t.length; l++)
            if (!de(t[l], e[l])) return !1;
        return !0
    }

    function Dc(t, e, l, a, n, u) {
        return ke = u, tt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, D.H = t === null || t.memoizedState === null ? yo : Zc, kl = !1, u = l(a, n), kl = !1, Oa && (u = Hr(e, l, a, n)), Lr(t), u
    }

    function Lr(t) {
        D.H = pn;
        var e = St !== null && St.next !== null;
        if (ke = 0, wt = St = tt = null, zu = !1, hn = 0, Ta = null, e) throw Error(f(300));
        t === null || Bt || (t = t.dependencies, t !== null && yu(t) && (Bt = !0))
    }

    function Hr(t, e, l, a) {
        tt = t;
        var n = 0;
        do {
            if (Oa && (Ta = null), hn = 0, Oa = !1, 25 <= n) throw Error(f(301));
            if (n += 1, wt = St = null, t.updateQueue != null) {
                var u = t.updateQueue;
                u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0)
            }
            D.H = vo, u = e(l, a)
        } while (Oa);
        return u
    }

    function Xg() {
        var t = D.H,
            e = t.useState()[0];
        return e = typeof e.then == "function" ? mn(e) : e, t = t.useState()[0], (St !== null ? St.memoizedState : null) !== t && (tt.flags |= 1024), e
    }

    function Mc() {
        var t = Au !== 0;
        return Au = 0, t
    }

    function Nc(t, e, l) {
        e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l
    }

    function Uc(t) {
        if (zu) {
            for (t = t.memoizedState; t !== null;) {
                var e = t.queue;
                e !== null && (e.pending = null), t = t.next
            }
            zu = !1
        }
        ke = 0, wt = St = tt = null, Oa = !1, hn = Au = 0, Ta = null
    }

    function te() {
        var t = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return wt === null ? tt.memoizedState = wt = t : wt = wt.next = t, wt
    }

    function Lt() {
        if (St === null) {
            var t = tt.alternate;
            t = t !== null ? t.memoizedState : null
        } else t = St.next;
        var e = wt === null ? tt.memoizedState : wt.next;
        if (e !== null) wt = e, St = t;
        else {
            if (t === null) throw tt.alternate === null ? Error(f(467)) : Error(f(310));
            St = t, t = {
                memoizedState: St.memoizedState,
                baseState: St.baseState,
                baseQueue: St.baseQueue,
                queue: St.queue,
                next: null
            }, wt === null ? tt.memoizedState = wt = t : wt = wt.next = t
        }
        return wt
    }

    function Cu() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }

    function mn(t) {
        var e = hn;
        return hn += 1, Ta === null && (Ta = []), t = Rr(Ta, t, e), e = tt, (wt === null ? e.memoizedState : wt.next) === null && (e = e.alternate, D.H = e === null || e.memoizedState === null ? yo : Zc), t
    }

    function _u(t) {
        if (t !== null && typeof t == "object") {
            if (typeof t.then == "function") return mn(t);
            if (t.$$typeof === K) return Jt(t)
        }
        throw Error(f(438, String(t)))
    }

    function Lc(t) {
        var e = null,
            l = tt.updateQueue;
        if (l !== null && (e = l.memoCache), e == null) {
            var a = tt.alternate;
            a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
                data: a.data.map(function(n) {
                    return n.slice()
                }),
                index: 0
            })))
        }
        if (e == null && (e = {
                data: [],
                index: 0
            }), l === null && (l = Cu(), tt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
            for (l = e.data[e.index] = Array(t), a = 0; a < t; a++) l[a] = Ct;
        return e.index++, l
    }

    function Fe(t, e) {
        return typeof e == "function" ? e(t) : e
    }

    function Du(t) {
        var e = Lt();
        return Hc(e, St, t)
    }

    function Hc(t, e, l) {
        var a = t.queue;
        if (a === null) throw Error(f(311));
        a.lastRenderedReducer = l;
        var n = t.baseQueue,
            u = a.pending;
        if (u !== null) {
            if (n !== null) {
                var o = n.next;
                n.next = u.next, u.next = o
            }
            e.baseQueue = n = u, a.pending = null
        }
        if (u = t.baseState, n === null) t.memoizedState = u;
        else {
            e = n.next;
            var m = o = null,
                S = null,
                z = e,
                M = !1;
            do {
                var w = z.lane & -536870913;
                if (w !== z.lane ? (it & w) === w : (ke & w) === w) {
                    var A = z.revertLane;
                    if (A === 0) S !== null && (S = S.next = {
                        lane: 0,
                        revertLane: 0,
                        gesture: null,
                        action: z.action,
                        hasEagerState: z.hasEagerState,
                        eagerState: z.eagerState,
                        next: null
                    }), w === va && (M = !0);
                    else if ((ke & A) === A) {
                        z = z.next, A === va && (M = !0);
                        continue
                    } else w = {
                        lane: 0,
                        revertLane: z.revertLane,
                        gesture: null,
                        action: z.action,
                        hasEagerState: z.hasEagerState,
                        eagerState: z.eagerState,
                        next: null
                    }, S === null ? (m = S = w, o = u) : S = S.next = w, tt.lanes |= A, Ol |= A;
                    w = z.action, kl && l(u, w), u = z.hasEagerState ? z.eagerState : l(u, w)
                } else A = {
                    lane: w,
                    revertLane: z.revertLane,
                    gesture: z.gesture,
                    action: z.action,
                    hasEagerState: z.hasEagerState,
                    eagerState: z.eagerState,
                    next: null
                }, S === null ? (m = S = A, o = u) : S = S.next = A, tt.lanes |= w, Ol |= w;
                z = z.next
            } while (z !== null && z !== e);
            if (S === null ? o = u : S.next = m, !de(u, t.memoizedState) && (Bt = !0, M && (l = Sa, l !== null))) throw l;
            t.memoizedState = u, t.baseState = o, t.baseQueue = S, a.lastRenderedState = u
        }
        return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch]
    }

    function wc(t) {
        var e = Lt(),
            l = e.queue;
        if (l === null) throw Error(f(311));
        l.lastRenderedReducer = t;
        var a = l.dispatch,
            n = l.pending,
            u = e.memoizedState;
        if (n !== null) {
            l.pending = null;
            var o = n = n.next;
            do u = t(u, o.action), o = o.next; while (o !== n);
            de(u, e.memoizedState) || (Bt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u
        }
        return [u, a]
    }

    function wr(t, e, l) {
        var a = tt,
            n = Lt(),
            u = st;
        if (u) {
            if (l === void 0) throw Error(f(407));
            l = l()
        } else l = e();
        var o = !de((St || n).memoizedState, l);
        if (o && (n.memoizedState = l, Bt = !0), n = n.queue, qc(qr.bind(null, a, n, t), [t]), n.getSnapshot !== e || o || wt !== null && wt.memoizedState.tag & 1) {
            if (a.flags |= 2048, Ra(9, {
                    destroy: void 0
                }, jr.bind(null, a, n, l, e), null), xt === null) throw Error(f(349));
            u || (ke & 127) !== 0 || Br(a, e, l)
        }
        return l
    }

    function Br(t, e, l) {
        t.flags |= 16384, t = {
            getSnapshot: e,
            value: l
        }, e = tt.updateQueue, e === null ? (e = Cu(), tt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t))
    }

    function jr(t, e, l, a) {
        e.value = l, e.getSnapshot = a, Yr(e) && Gr(t)
    }

    function qr(t, e, l) {
        return l(function() {
            Yr(e) && Gr(t)
        })
    }

    function Yr(t) {
        var e = t.getSnapshot;
        t = t.value;
        try {
            var l = e();
            return !de(t, l)
        } catch {
            return !0
        }
    }

    function Gr(t) {
        var e = Yl(t, 2);
        e !== null && fe(e, t, 2)
    }

    function Bc(t) {
        var e = te();
        if (typeof t == "function") {
            var l = t;
            if (t = l(), kl) {
                sl(!0);
                try {
                    l()
                } finally {
                    sl(!1)
                }
            }
        }
        return e.memoizedState = e.baseState = t, e.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Fe,
            lastRenderedState: t
        }, e
    }

    function Vr(t, e, l, a) {
        return t.baseState = l, Hc(t, St, typeof a == "function" ? a : Fe)
    }

    function Zg(t, e, l, a, n) {
        if (Uu(t)) throw Error(f(485));
        if (t = e.action, t !== null) {
            var u = {
                payload: n,
                action: t,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(o) {
                    u.listeners.push(o)
                }
            };
            D.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, Qr(e, u)) : (u.next = l.next, e.pending = l.next = u)
        }
    }

    function Qr(t, e) {
        var l = e.action,
            a = e.payload,
            n = t.state;
        if (e.isTransition) {
            var u = D.T,
                o = {};
            D.T = o;
            try {
                var m = l(n, a),
                    S = D.S;
                S !== null && S(o, m), Xr(t, e, m)
            } catch (z) {
                jc(t, e, z)
            } finally {
                u !== null && o.types !== null && (u.types = o.types), D.T = u
            }
        } else try {
            u = l(n, a), Xr(t, e, u)
        } catch (z) {
            jc(t, e, z)
        }
    }

    function Xr(t, e, l) {
        l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(function(a) {
            Zr(t, e, a)
        }, function(a) {
            return jc(t, e, a)
        }) : Zr(t, e, l)
    }

    function Zr(t, e, l) {
        e.status = "fulfilled", e.value = l, Kr(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Qr(t, l)))
    }

    function jc(t, e, l) {
        var a = t.pending;
        if (t.pending = null, a !== null) {
            a = a.next;
            do e.status = "rejected", e.reason = l, Kr(e), e = e.next; while (e !== a)
        }
        t.action = null
    }

    function Kr(t) {
        t = t.listeners;
        for (var e = 0; e < t.length; e++)(0, t[e])()
    }

    function Jr(t, e) {
        return e
    }

    function $r(t, e) {
        if (st) {
            var l = xt.formState;
            if (l !== null) {
                t: {
                    var a = tt;
                    if (st) {
                        if (Tt) {
                            e: {
                                for (var n = Tt, u = ze; n.nodeType !== 8;) {
                                    if (!u) {
                                        n = null;
                                        break e
                                    }
                                    if (n = Ce(n.nextSibling), n === null) {
                                        n = null;
                                        break e
                                    }
                                }
                                u = n.data,
                                n = u === "F!" || u === "F" ? n : null
                            }
                            if (n) {
                                Tt = Ce(n.nextSibling), a = n.data === "F!";
                                break t
                            }
                        }
                        ml(a)
                    }
                    a = !1
                }
                a && (e = l[0])
            }
        }
        return l = te(), l.memoizedState = l.baseState = e, a = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Jr,
            lastRenderedState: e
        }, l.queue = a, l = mo.bind(null, tt, a), a.dispatch = l, a = Bc(!1), u = Xc.bind(null, tt, !1, a.queue), a = te(), n = {
            state: e,
            dispatch: null,
            action: t,
            pending: null
        }, a.queue = n, l = Zg.bind(null, tt, n, u, l), n.dispatch = l, a.memoizedState = t, [e, l, !1]
    }

    function kr(t) {
        var e = Lt();
        return Fr(e, St, t)
    }

    function Fr(t, e, l) {
        if (e = Hc(t, e, Jr)[0], t = Du(Fe)[0], typeof e == "object" && e !== null && typeof e.then == "function") try {
            var a = mn(e)
        } catch (o) {
            throw o === ba ? bu : o
        } else a = e;
        e = Lt();
        var n = e.queue,
            u = n.dispatch;
        return l !== e.memoizedState && (tt.flags |= 2048, Ra(9, {
            destroy: void 0
        }, Kg.bind(null, n, l), null)), [a, u, t]
    }

    function Kg(t, e) {
        t.action = e
    }

    function Wr(t) {
        var e = Lt(),
            l = St;
        if (l !== null) return Fr(e, l, t);
        Lt(), e = e.memoizedState, l = Lt();
        var a = l.queue.dispatch;
        return l.memoizedState = t, [e, a, !1]
    }

    function Ra(t, e, l, a) {
        return t = {
            tag: t,
            create: l,
            deps: a,
            inst: e,
            next: null
        }, e = tt.updateQueue, e === null && (e = Cu(), tt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t
    }

    function Pr() {
        return Lt().memoizedState
    }

    function Mu(t, e, l, a) {
        var n = te();
        tt.flags |= t, n.memoizedState = Ra(1 | e, {
            destroy: void 0
        }, l, a === void 0 ? null : a)
    }

    function Nu(t, e, l, a) {
        var n = Lt();
        a = a === void 0 ? null : a;
        var u = n.memoizedState.inst;
        St !== null && a !== null && _c(a, St.memoizedState.deps) ? n.memoizedState = Ra(e, u, l, a) : (tt.flags |= t, n.memoizedState = Ra(1 | e, u, l, a))
    }

    function Ir(t, e) {
        Mu(8390656, 8, t, e)
    }

    function qc(t, e) {
        Nu(2048, 8, t, e)
    }

    function Jg(t) {
        tt.flags |= 4;
        var e = tt.updateQueue;
        if (e === null) e = Cu(), tt.updateQueue = e, e.events = [t];
        else {
            var l = e.events;
            l === null ? e.events = [t] : l.push(t)
        }
    }

    function to(t) {
        var e = Lt().memoizedState;
        return Jg({
                ref: e,
                nextImpl: t
            }),
            function() {
                if ((ht & 2) !== 0) throw Error(f(440));
                return e.impl.apply(void 0, arguments)
            }
    }

    function eo(t, e) {
        return Nu(4, 2, t, e)
    }

    function lo(t, e) {
        return Nu(4, 4, t, e)
    }

    function ao(t, e) {
        if (typeof e == "function") {
            t = t();
            var l = e(t);
            return function() {
                typeof l == "function" ? l() : e(null)
            }
        }
        if (e != null) return t = t(), e.current = t,
            function() {
                e.current = null
            }
    }

    function no(t, e, l) {
        l = l != null ? l.concat([t]) : null, Nu(4, 4, ao.bind(null, e, t), l)
    }

    function Yc() {}

    function uo(t, e) {
        var l = Lt();
        e = e === void 0 ? null : e;
        var a = l.memoizedState;
        return e !== null && _c(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t)
    }

    function io(t, e) {
        var l = Lt();
        e = e === void 0 ? null : e;
        var a = l.memoizedState;
        if (e !== null && _c(e, a[1])) return a[0];
        if (a = t(), kl) {
            sl(!0);
            try {
                t()
            } finally {
                sl(!1)
            }
        }
        return l.memoizedState = [a, e], a
    }

    function Gc(t, e, l) {
        return l === void 0 || (ke & 1073741824) !== 0 && (it & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = fd(), tt.lanes |= t, Ol |= t, l)
    }

    function co(t, e, l, a) {
        return de(l, e) ? l : xa.current !== null ? (t = Gc(t, l, a), de(t, e) || (Bt = !0), t) : (ke & 42) === 0 || (ke & 1073741824) !== 0 && (it & 261930) === 0 ? (Bt = !0, t.memoizedState = l) : (t = fd(), tt.lanes |= t, Ol |= t, e)
    }

    function fo(t, e, l, a, n) {
        var u = B.p;
        B.p = u !== 0 && 8 > u ? u : 8;
        var o = D.T,
            m = {};
        D.T = m, Xc(t, !1, e, l);
        try {
            var S = n(),
                z = D.S;
            if (z !== null && z(m, S), S !== null && typeof S == "object" && typeof S.then == "function") {
                var M = Vg(S, a);
                gn(t, e, M, ve(t))
            } else gn(t, e, a, ve(t))
        } catch (w) {
            gn(t, e, {
                then: function() {},
                status: "rejected",
                reason: w
            }, ve())
        } finally {
            B.p = u, o !== null && m.types !== null && (o.types = m.types), D.T = o
        }
    }

    function $g() {}

    function Vc(t, e, l, a) {
        if (t.tag !== 5) throw Error(f(476));
        var n = so(t).queue;
        fo(t, n, e, $, l === null ? $g : function() {
            return ro(t), l(a)
        })
    }

    function so(t) {
        var e = t.memoizedState;
        if (e !== null) return e;
        e = {
            memoizedState: $,
            baseState: $,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Fe,
                lastRenderedState: $
            },
            next: null
        };
        var l = {};
        return e.next = {
            memoizedState: l,
            baseState: l,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Fe,
                lastRenderedState: l
            },
            next: null
        }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e
    }

    function ro(t) {
        var e = so(t);
        e.next === null && (e = t.alternate.memoizedState), gn(t, e.next.queue, {}, ve())
    }

    function Qc() {
        return Jt(Nn)
    }

    function oo() {
        return Lt().memoizedState
    }

    function ho() {
        return Lt().memoizedState
    }

    function kg(t) {
        for (var e = t.return; e !== null;) {
            switch (e.tag) {
                case 24:
                case 3:
                    var l = ve();
                    t = yl(l);
                    var a = vl(e, t, l);
                    a !== null && (fe(a, e, l), rn(a, e, l)), e = {
                        cache: vc()
                    }, t.payload = e;
                    return
            }
            e = e.return
        }
    }

    function Fg(t, e, l) {
        var a = ve();
        l = {
            lane: a,
            revertLane: 0,
            gesture: null,
            action: l,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, Uu(t) ? go(e, l) : (l = cc(t, e, l, a), l !== null && (fe(l, t, a), po(l, e, a)))
    }

    function mo(t, e, l) {
        var a = ve();
        gn(t, e, l, a)
    }

    function gn(t, e, l, a) {
        var n = {
            lane: a,
            revertLane: 0,
            gesture: null,
            action: l,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (Uu(t)) go(e, n);
        else {
            var u = t.alternate;
            if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null)) try {
                var o = e.lastRenderedState,
                    m = u(o, l);
                if (n.hasEagerState = !0, n.eagerState = m, de(m, o)) return hu(t, e, n, 0), xt === null && du(), !1
            } catch {}
            if (l = cc(t, e, n, a), l !== null) return fe(l, t, a), po(l, e, a), !0
        }
        return !1
    }

    function Xc(t, e, l, a) {
        if (a = {
                lane: 2,
                revertLane: Of(),
                gesture: null,
                action: a,
                hasEagerState: !1,
                eagerState: null,
                next: null
            }, Uu(t)) {
            if (e) throw Error(f(479))
        } else e = cc(t, l, a, 2), e !== null && fe(e, t, 2)
    }

    function Uu(t) {
        var e = t.alternate;
        return t === tt || e !== null && e === tt
    }

    function go(t, e) {
        Oa = zu = !0;
        var l = t.pending;
        l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e
    }

    function po(t, e, l) {
        if ((l & 4194048) !== 0) {
            var a = e.lanes;
            a &= t.pendingLanes, l |= a, e.lanes = l, bs(t, l)
        }
    }
    var pn = {
        readContext: Jt,
        use: _u,
        useCallback: _t,
        useContext: _t,
        useEffect: _t,
        useImperativeHandle: _t,
        useLayoutEffect: _t,
        useInsertionEffect: _t,
        useMemo: _t,
        useReducer: _t,
        useRef: _t,
        useState: _t,
        useDebugValue: _t,
        useDeferredValue: _t,
        useTransition: _t,
        useSyncExternalStore: _t,
        useId: _t,
        useHostTransitionStatus: _t,
        useFormState: _t,
        useActionState: _t,
        useOptimistic: _t,
        useMemoCache: _t,
        useCacheRefresh: _t
    };
    pn.useEffectEvent = _t;
    var yo = {
            readContext: Jt,
            use: _u,
            useCallback: function(t, e) {
                return te().memoizedState = [t, e === void 0 ? null : e], t
            },
            useContext: Jt,
            useEffect: Ir,
            useImperativeHandle: function(t, e, l) {
                l = l != null ? l.concat([t]) : null, Mu(4194308, 4, ao.bind(null, e, t), l)
            },
            useLayoutEffect: function(t, e) {
                return Mu(4194308, 4, t, e)
            },
            useInsertionEffect: function(t, e) {
                Mu(4, 2, t, e)
            },
            useMemo: function(t, e) {
                var l = te();
                e = e === void 0 ? null : e;
                var a = t();
                if (kl) {
                    sl(!0);
                    try {
                        t()
                    } finally {
                        sl(!1)
                    }
                }
                return l.memoizedState = [a, e], a
            },
            useReducer: function(t, e, l) {
                var a = te();
                if (l !== void 0) {
                    var n = l(e);
                    if (kl) {
                        sl(!0);
                        try {
                            l(e)
                        } finally {
                            sl(!1)
                        }
                    }
                } else n = e;
                return a.memoizedState = a.baseState = n, t = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: t,
                    lastRenderedState: n
                }, a.queue = t, t = t.dispatch = Fg.bind(null, tt, t), [a.memoizedState, t]
            },
            useRef: function(t) {
                var e = te();
                return t = {
                    current: t
                }, e.memoizedState = t
            },
            useState: function(t) {
                t = Bc(t);
                var e = t.queue,
                    l = mo.bind(null, tt, e);
                return e.dispatch = l, [t.memoizedState, l]
            },
            useDebugValue: Yc,
            useDeferredValue: function(t, e) {
                var l = te();
                return Gc(l, t, e)
            },
            useTransition: function() {
                var t = Bc(!1);
                return t = fo.bind(null, tt, t.queue, !0, !1), te().memoizedState = t, [!1, t]
            },
            useSyncExternalStore: function(t, e, l) {
                var a = tt,
                    n = te();
                if (st) {
                    if (l === void 0) throw Error(f(407));
                    l = l()
                } else {
                    if (l = e(), xt === null) throw Error(f(349));
                    (it & 127) !== 0 || Br(a, e, l)
                }
                n.memoizedState = l;
                var u = {
                    value: l,
                    getSnapshot: e
                };
                return n.queue = u, Ir(qr.bind(null, a, u, t), [t]), a.flags |= 2048, Ra(9, {
                    destroy: void 0
                }, jr.bind(null, a, u, l, e), null), l
            },
            useId: function() {
                var t = te(),
                    e = xt.identifierPrefix;
                if (st) {
                    var l = we,
                        a = He;
                    l = (a & ~(1 << 32 - oe(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Au++, 0 < l && (e += "H" + l.toString(32)), e += "_"
                } else l = Qg++, e = "_" + e + "r_" + l.toString(32) + "_";
                return t.memoizedState = e
            },
            useHostTransitionStatus: Qc,
            useFormState: $r,
            useActionState: $r,
            useOptimistic: function(t) {
                var e = te();
                e.memoizedState = e.baseState = t;
                var l = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: null,
                    lastRenderedState: null
                };
                return e.queue = l, e = Xc.bind(null, tt, !0, l), l.dispatch = e, [t, e]
            },
            useMemoCache: Lc,
            useCacheRefresh: function() {
                return te().memoizedState = kg.bind(null, tt)
            },
            useEffectEvent: function(t) {
                var e = te(),
                    l = {
                        impl: t
                    };
                return e.memoizedState = l,
                    function() {
                        if ((ht & 2) !== 0) throw Error(f(440));
                        return l.impl.apply(void 0, arguments)
                    }
            }
        },
        Zc = {
            readContext: Jt,
            use: _u,
            useCallback: uo,
            useContext: Jt,
            useEffect: qc,
            useImperativeHandle: no,
            useInsertionEffect: eo,
            useLayoutEffect: lo,
            useMemo: io,
            useReducer: Du,
            useRef: Pr,
            useState: function() {
                return Du(Fe)
            },
            useDebugValue: Yc,
            useDeferredValue: function(t, e) {
                var l = Lt();
                return co(l, St.memoizedState, t, e)
            },
            useTransition: function() {
                var t = Du(Fe)[0],
                    e = Lt().memoizedState;
                return [typeof t == "boolean" ? t : mn(t), e]
            },
            useSyncExternalStore: wr,
            useId: oo,
            useHostTransitionStatus: Qc,
            useFormState: kr,
            useActionState: kr,
            useOptimistic: function(t, e) {
                var l = Lt();
                return Vr(l, St, t, e)
            },
            useMemoCache: Lc,
            useCacheRefresh: ho
        };
    Zc.useEffectEvent = to;
    var vo = {
        readContext: Jt,
        use: _u,
        useCallback: uo,
        useContext: Jt,
        useEffect: qc,
        useImperativeHandle: no,
        useInsertionEffect: eo,
        useLayoutEffect: lo,
        useMemo: io,
        useReducer: wc,
        useRef: Pr,
        useState: function() {
            return wc(Fe)
        },
        useDebugValue: Yc,
        useDeferredValue: function(t, e) {
            var l = Lt();
            return St === null ? Gc(l, t, e) : co(l, St.memoizedState, t, e)
        },
        useTransition: function() {
            var t = wc(Fe)[0],
                e = Lt().memoizedState;
            return [typeof t == "boolean" ? t : mn(t), e]
        },
        useSyncExternalStore: wr,
        useId: oo,
        useHostTransitionStatus: Qc,
        useFormState: Wr,
        useActionState: Wr,
        useOptimistic: function(t, e) {
            var l = Lt();
            return St !== null ? Vr(l, St, t, e) : (l.baseState = t, [t, l.queue.dispatch])
        },
        useMemoCache: Lc,
        useCacheRefresh: ho
    };
    vo.useEffectEvent = to;

    function Kc(t, e, l, a) {
        e = t.memoizedState, l = l(a, e), l = l == null ? e : v({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l)
    }
    var Jc = {
        enqueueSetState: function(t, e, l) {
            t = t._reactInternals;
            var a = ve(),
                n = yl(a);
            n.payload = e, l != null && (n.callback = l), e = vl(t, n, a), e !== null && (fe(e, t, a), rn(e, t, a))
        },
        enqueueReplaceState: function(t, e, l) {
            t = t._reactInternals;
            var a = ve(),
                n = yl(a);
            n.tag = 1, n.payload = e, l != null && (n.callback = l), e = vl(t, n, a), e !== null && (fe(e, t, a), rn(e, t, a))
        },
        enqueueForceUpdate: function(t, e) {
            t = t._reactInternals;
            var l = ve(),
                a = yl(l);
            a.tag = 2, e != null && (a.callback = e), e = vl(t, a, l), e !== null && (fe(e, t, l), rn(e, t, l))
        }
    };

    function So(t, e, l, a, n, u, o) {
        return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, o) : e.prototype && e.prototype.isPureReactComponent ? !en(l, a) || !en(n, u) : !0
    }

    function bo(t, e, l, a) {
        t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && Jc.enqueueReplaceState(e, e.state, null)
    }

    function Fl(t, e) {
        var l = e;
        if ("ref" in e) {
            l = {};
            for (var a in e) a !== "ref" && (l[a] = e[a])
        }
        if (t = t.defaultProps) {
            l === e && (l = v({}, l));
            for (var n in t) l[n] === void 0 && (l[n] = t[n])
        }
        return l
    }

    function Eo(t) {
        ou(t)
    }

    function xo(t) {
        console.error(t)
    }

    function Oo(t) {
        ou(t)
    }

    function Lu(t, e) {
        try {
            var l = t.onUncaughtError;
            l(e.value, {
                componentStack: e.stack
            })
        } catch (a) {
            setTimeout(function() {
                throw a
            })
        }
    }

    function To(t, e, l) {
        try {
            var a = t.onCaughtError;
            a(l.value, {
                componentStack: l.stack,
                errorBoundary: e.tag === 1 ? e.stateNode : null
            })
        } catch (n) {
            setTimeout(function() {
                throw n
            })
        }
    }

    function $c(t, e, l) {
        return l = yl(l), l.tag = 3, l.payload = {
            element: null
        }, l.callback = function() {
            Lu(t, e)
        }, l
    }

    function Ro(t) {
        return t = yl(t), t.tag = 3, t
    }

    function zo(t, e, l, a) {
        var n = l.type.getDerivedStateFromError;
        if (typeof n == "function") {
            var u = a.value;
            t.payload = function() {
                return n(u)
            }, t.callback = function() {
                To(e, l, a)
            }
        }
        var o = l.stateNode;
        o !== null && typeof o.componentDidCatch == "function" && (t.callback = function() {
            To(e, l, a), typeof n != "function" && (Tl === null ? Tl = new Set([this]) : Tl.add(this));
            var m = a.stack;
            this.componentDidCatch(a.value, {
                componentStack: m !== null ? m : ""
            })
        })
    }

    function Wg(t, e, l, a, n) {
        if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
            if (e = l.alternate, e !== null && ya(e, l, n, !0), l = me.current, l !== null) {
                switch (l.tag) {
                    case 31:
                    case 13:
                        return Ae === null ? Ku() : l.alternate === null && Dt === 0 && (Dt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Eu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = new Set([a]) : e.add(a), bf(t, a, n)), !1;
                    case 22:
                        return l.flags |= 65536, a === Eu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
                            transitions: null,
                            markerInstances: null,
                            retryQueue: new Set([a])
                        }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = new Set([a]) : l.add(a)), bf(t, a, n)), !1
                }
                throw Error(f(435, l.tag))
            }
            return bf(t, a, n), Ku(), !1
        }
        if (st) return e = me.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== hc && (t = Error(f(422), {
            cause: a
        }), nn(Oe(t, l)))) : (a !== hc && (e = Error(f(423), {
            cause: a
        }), nn(Oe(e, l))), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Oe(a, l), n = $c(t.stateNode, a, n), Tc(t, n), Dt !== 4 && (Dt = 2)), !1;
        var u = Error(f(520), {
            cause: a
        });
        if (u = Oe(u, l), Tn === null ? Tn = [u] : Tn.push(u), Dt !== 4 && (Dt = 2), e === null) return !0;
        a = Oe(a, l), l = e;
        do {
            switch (l.tag) {
                case 3:
                    return l.flags |= 65536, t = n & -n, l.lanes |= t, t = $c(l.stateNode, a, t), Tc(l, t), !1;
                case 1:
                    if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Tl === null || !Tl.has(u)))) return l.flags |= 65536, n &= -n, l.lanes |= n, n = Ro(n), zo(n, t, l, a), Tc(l, n), !1
            }
            l = l.return
        } while (l !== null);
        return !1
    }
    var kc = Error(f(461)),
        Bt = !1;

    function $t(t, e, l, a) {
        e.child = t === null ? _r(e, null, l, a) : $l(e, t.child, l, a)
    }

    function Ao(t, e, l, a, n) {
        l = l.render;
        var u = e.ref;
        if ("ref" in a) {
            var o = {};
            for (var m in a) m !== "ref" && (o[m] = a[m])
        } else o = a;
        return Xl(e), a = Dc(t, e, l, o, u, n), m = Mc(), t !== null && !Bt ? (Nc(t, e, n), We(t, e, n)) : (st && m && oc(e), e.flags |= 1, $t(t, e, a, n), e.child)
    }

    function Co(t, e, l, a, n) {
        if (t === null) {
            var u = l.type;
            return typeof u == "function" && !fc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, _o(t, e, u, a, n)) : (t = gu(l.type, null, a, e, e.mode, n), t.ref = e.ref, t.return = e, e.child = t)
        }
        if (u = t.child, !af(t, n)) {
            var o = u.memoizedProps;
            if (l = l.compare, l = l !== null ? l : en, l(o, a) && t.ref === e.ref) return We(t, e, n)
        }
        return e.flags |= 1, t = Ze(u, a), t.ref = e.ref, t.return = e, e.child = t
    }

    function _o(t, e, l, a, n) {
        if (t !== null) {
            var u = t.memoizedProps;
            if (en(u, a) && t.ref === e.ref)
                if (Bt = !1, e.pendingProps = a = u, af(t, n))(t.flags & 131072) !== 0 && (Bt = !0);
                else return e.lanes = t.lanes, We(t, e, n)
        }
        return Fc(t, e, l, a, n)
    }

    function Do(t, e, l, a) {
        var n = a.children,
            u = t !== null ? t.memoizedState : null;
        if (t === null && e.stateNode === null && (e.stateNode = {
                _visibility: 1,
                _pendingMarkers: null,
                _retryCache: null,
                _transitions: null
            }), a.mode === "hidden") {
            if ((e.flags & 128) !== 0) {
                if (u = u !== null ? u.baseLanes | l : l, t !== null) {
                    for (a = e.child = t.child, n = 0; a !== null;) n = n | a.lanes | a.childLanes, a = a.sibling;
                    a = n & ~u
                } else a = 0, e.child = null;
                return Mo(t, e, u, l, a)
            }
            if ((l & 536870912) !== 0) e.memoizedState = {
                baseLanes: 0,
                cachePool: null
            }, t !== null && Su(e, u !== null ? u.cachePool : null), u !== null ? Nr(e, u) : zc(), Ur(e);
            else return a = e.lanes = 536870912, Mo(t, e, u !== null ? u.baseLanes | l : l, l, a)
        } else u !== null ? (Su(e, u.cachePool), Nr(e, u), bl(), e.memoizedState = null) : (t !== null && Su(e, null), zc(), bl());
        return $t(t, e, n, l), e.child
    }

    function yn(t, e) {
        return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }), e.sibling
    }

    function Mo(t, e, l, a, n) {
        var u = bc();
        return u = u === null ? null : {
            parent: Ht._currentValue,
            pool: u
        }, e.memoizedState = {
            baseLanes: l,
            cachePool: u
        }, t !== null && Su(e, null), zc(), Ur(e), t !== null && ya(t, e, a, !0), e.childLanes = n, null
    }

    function Hu(t, e) {
        return e = Bu({
            mode: e.mode,
            children: e.children
        }, t.mode), e.ref = t.ref, t.child = e, e.return = t, e
    }

    function No(t, e, l) {
        return $l(e, t.child, null, l), t = Hu(e, e.pendingProps), t.flags |= 2, ge(e), e.memoizedState = null, t
    }

    function Pg(t, e, l) {
        var a = e.pendingProps,
            n = (e.flags & 128) !== 0;
        if (e.flags &= -129, t === null) {
            if (st) {
                if (a.mode === "hidden") return t = Hu(e, a), e.lanes = 536870912, yn(null, t);
                if (Cc(e), (t = Tt) ? (t = Xd(t, ze), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
                        dehydrated: t,
                        treeContext: dl !== null ? {
                            id: He,
                            overflow: we
                        } : null,
                        retryLane: 536870912,
                        hydrationErrors: null
                    }, l = mr(t), l.return = e, e.child = l, Kt = e, Tt = null)) : t = null, t === null) throw ml(e);
                return e.lanes = 536870912, null
            }
            return Hu(e, a)
        }
        var u = t.memoizedState;
        if (u !== null) {
            var o = u.dehydrated;
            if (Cc(e), n)
                if (e.flags & 256) e.flags &= -257, e = No(t, e, l);
                else if (e.memoizedState !== null) e.child = t.child, e.flags |= 128, e = null;
            else throw Error(f(558));
            else if (Bt || ya(t, e, l, !1), n = (l & t.childLanes) !== 0, Bt || n) {
                if (a = xt, a !== null && (o = Es(a, l), o !== 0 && o !== u.retryLane)) throw u.retryLane = o, Yl(t, o), fe(a, t, o), kc;
                Ku(), e = No(t, e, l)
            } else t = u.treeContext, Tt = Ce(o.nextSibling), Kt = e, st = !0, hl = null, ze = !1, t !== null && yr(e, t), e = Hu(e, a), e.flags |= 4096;
            return e
        }
        return t = Ze(t.child, {
            mode: a.mode,
            children: a.children
        }), t.ref = e.ref, e.child = t, t.return = e, t
    }

    function wu(t, e) {
        var l = e.ref;
        if (l === null) t !== null && t.ref !== null && (e.flags |= 4194816);
        else {
            if (typeof l != "function" && typeof l != "object") throw Error(f(284));
            (t === null || t.ref !== l) && (e.flags |= 4194816)
        }
    }

    function Fc(t, e, l, a, n) {
        return Xl(e), l = Dc(t, e, l, a, void 0, n), a = Mc(), t !== null && !Bt ? (Nc(t, e, n), We(t, e, n)) : (st && a && oc(e), e.flags |= 1, $t(t, e, l, n), e.child)
    }

    function Uo(t, e, l, a, n, u) {
        return Xl(e), e.updateQueue = null, l = Hr(e, a, l, n), Lr(t), a = Mc(), t !== null && !Bt ? (Nc(t, e, u), We(t, e, u)) : (st && a && oc(e), e.flags |= 1, $t(t, e, l, u), e.child)
    }

    function Lo(t, e, l, a, n) {
        if (Xl(e), e.stateNode === null) {
            var u = ha,
                o = l.contextType;
            typeof o == "object" && o !== null && (u = Jt(o)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Jc, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, xc(e), o = l.contextType, u.context = typeof o == "object" && o !== null ? Jt(o) : ha, u.state = e.memoizedState, o = l.getDerivedStateFromProps, typeof o == "function" && (Kc(e, l, o, a), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (o = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), o !== u.state && Jc.enqueueReplaceState(u, u.state, null), dn(e, a, u, n), on(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0
        } else if (t === null) {
            u = e.stateNode;
            var m = e.memoizedProps,
                S = Fl(l, m);
            u.props = S;
            var z = u.context,
                M = l.contextType;
            o = ha, typeof M == "object" && M !== null && (o = Jt(M));
            var w = l.getDerivedStateFromProps;
            M = typeof w == "function" || typeof u.getSnapshotBeforeUpdate == "function", m = e.pendingProps !== m, M || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (m || z !== o) && bo(e, u, a, o), pl = !1;
            var A = e.memoizedState;
            u.state = A, dn(e, a, u, n), on(), z = e.memoizedState, m || A !== z || pl ? (typeof w == "function" && (Kc(e, l, w, a), z = e.memoizedState), (S = pl || So(e, l, S, a, A, z, o)) ? (M || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = z), u.props = a, u.state = z, u.context = o, a = S) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1)
        } else {
            u = e.stateNode, Oc(t, e), o = e.memoizedProps, M = Fl(l, o), u.props = M, w = e.pendingProps, A = u.context, z = l.contextType, S = ha, typeof z == "object" && z !== null && (S = Jt(z)), m = l.getDerivedStateFromProps, (z = typeof m == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o !== w || A !== S) && bo(e, u, a, S), pl = !1, A = e.memoizedState, u.state = A, dn(e, a, u, n), on();
            var C = e.memoizedState;
            o !== w || A !== C || pl || t !== null && t.dependencies !== null && yu(t.dependencies) ? (typeof m == "function" && (Kc(e, l, m, a), C = e.memoizedState), (M = pl || So(e, l, M, a, A, C, S) || t !== null && t.dependencies !== null && yu(t.dependencies)) ? (z || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, C, S), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(a, C, S)), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || o === t.memoizedProps && A === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && A === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = C), u.props = a, u.state = C, u.context = S, a = M) : (typeof u.componentDidUpdate != "function" || o === t.memoizedProps && A === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && A === t.memoizedState || (e.flags |= 1024), a = !1)
        }
        return u = a, wu(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = $l(e, t.child, null, n), e.child = $l(e, null, l, n)) : $t(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = We(t, e, n), t
    }

    function Ho(t, e, l, a) {
        return Vl(), e.flags |= 256, $t(t, e, l, a), e.child
    }
    var Wc = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };

    function Pc(t) {
        return {
            baseLanes: t,
            cachePool: Or()
        }
    }

    function Ic(t, e, l) {
        return t = t !== null ? t.childLanes & ~l : 0, e && (t |= ye), t
    }

    function wo(t, e, l) {
        var a = e.pendingProps,
            n = !1,
            u = (e.flags & 128) !== 0,
            o;
        if ((o = u) || (o = t !== null && t.memoizedState === null ? !1 : (Ut.current & 2) !== 0), o && (n = !0, e.flags &= -129), o = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
            if (st) {
                if (n ? Sl(e) : bl(), (t = Tt) ? (t = Xd(t, ze), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
                        dehydrated: t,
                        treeContext: dl !== null ? {
                            id: He,
                            overflow: we
                        } : null,
                        retryLane: 536870912,
                        hydrationErrors: null
                    }, l = mr(t), l.return = e, e.child = l, Kt = e, Tt = null)) : t = null, t === null) throw ml(e);
                return wf(t) ? e.lanes = 32 : e.lanes = 536870912, null
            }
            var m = a.children;
            return a = a.fallback, n ? (bl(), n = e.mode, m = Bu({
                mode: "hidden",
                children: m
            }, n), a = Gl(a, n, l, null), m.return = e, a.return = e, m.sibling = a, e.child = m, a = e.child, a.memoizedState = Pc(l), a.childLanes = Ic(t, o, l), e.memoizedState = Wc, yn(null, a)) : (Sl(e), tf(e, m))
        }
        var S = t.memoizedState;
        if (S !== null && (m = S.dehydrated, m !== null)) {
            if (u) e.flags & 256 ? (Sl(e), e.flags &= -257, e = ef(t, e, l)) : e.memoizedState !== null ? (bl(), e.child = t.child, e.flags |= 128, e = null) : (bl(), m = a.fallback, n = e.mode, a = Bu({
                mode: "visible",
                children: a.children
            }, n), m = Gl(m, n, l, null), m.flags |= 2, a.return = e, m.return = e, a.sibling = m, e.child = a, $l(e, t.child, null, l), a = e.child, a.memoizedState = Pc(l), a.childLanes = Ic(t, o, l), e.memoizedState = Wc, e = yn(null, a));
            else if (Sl(e), wf(m)) {
                if (o = m.nextSibling && m.nextSibling.dataset, o) var z = o.dgst;
                o = z, a = Error(f(419)), a.stack = "", a.digest = o, nn({
                    value: a,
                    source: null,
                    stack: null
                }), e = ef(t, e, l)
            } else if (Bt || ya(t, e, l, !1), o = (l & t.childLanes) !== 0, Bt || o) {
                if (o = xt, o !== null && (a = Es(o, l), a !== 0 && a !== S.retryLane)) throw S.retryLane = a, Yl(t, a), fe(o, t, a), kc;
                Hf(m) || Ku(), e = ef(t, e, l)
            } else Hf(m) ? (e.flags |= 192, e.child = t.child, e = null) : (t = S.treeContext, Tt = Ce(m.nextSibling), Kt = e, st = !0, hl = null, ze = !1, t !== null && yr(e, t), e = tf(e, a.children), e.flags |= 4096);
            return e
        }
        return n ? (bl(), m = a.fallback, n = e.mode, S = t.child, z = S.sibling, a = Ze(S, {
            mode: "hidden",
            children: a.children
        }), a.subtreeFlags = S.subtreeFlags & 65011712, z !== null ? m = Ze(z, m) : (m = Gl(m, n, l, null), m.flags |= 2), m.return = e, a.return = e, a.sibling = m, e.child = a, yn(null, a), a = e.child, m = t.child.memoizedState, m === null ? m = Pc(l) : (n = m.cachePool, n !== null ? (S = Ht._currentValue, n = n.parent !== S ? {
            parent: S,
            pool: S
        } : n) : n = Or(), m = {
            baseLanes: m.baseLanes | l,
            cachePool: n
        }), a.memoizedState = m, a.childLanes = Ic(t, o, l), e.memoizedState = Wc, yn(t.child, a)) : (Sl(e), l = t.child, t = l.sibling, l = Ze(l, {
            mode: "visible",
            children: a.children
        }), l.return = e, l.sibling = null, t !== null && (o = e.deletions, o === null ? (e.deletions = [t], e.flags |= 16) : o.push(t)), e.child = l, e.memoizedState = null, l)
    }

    function tf(t, e) {
        return e = Bu({
            mode: "visible",
            children: e
        }, t.mode), e.return = t, t.child = e
    }

    function Bu(t, e) {
        return t = he(22, t, null, e), t.lanes = 0, t
    }

    function ef(t, e, l) {
        return $l(e, t.child, null, l), t = tf(e, e.pendingProps.children), t.flags |= 2, e.memoizedState = null, t
    }

    function Bo(t, e, l) {
        t.lanes |= e;
        var a = t.alternate;
        a !== null && (a.lanes |= e), pc(t.return, e, l)
    }

    function lf(t, e, l, a, n, u) {
        var o = t.memoizedState;
        o === null ? t.memoizedState = {
            isBackwards: e,
            rendering: null,
            renderingStartTime: 0,
            last: a,
            tail: l,
            tailMode: n,
            treeForkCount: u
        } : (o.isBackwards = e, o.rendering = null, o.renderingStartTime = 0, o.last = a, o.tail = l, o.tailMode = n, o.treeForkCount = u)
    }

    function jo(t, e, l) {
        var a = e.pendingProps,
            n = a.revealOrder,
            u = a.tail;
        a = a.children;
        var o = Ut.current,
            m = (o & 2) !== 0;
        if (m ? (o = o & 1 | 2, e.flags |= 128) : o &= 1, Y(Ut, o), $t(t, e, a, l), a = st ? an : 0, !m && t !== null && (t.flags & 128) !== 0) t: for (t = e.child; t !== null;) {
            if (t.tag === 13) t.memoizedState !== null && Bo(t, l, e);
            else if (t.tag === 19) Bo(t, l, e);
            else if (t.child !== null) {
                t.child.return = t, t = t.child;
                continue
            }
            if (t === e) break t;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === e) break t;
                t = t.return
            }
            t.sibling.return = t.return, t = t.sibling
        }
        switch (n) {
            case "forwards":
                for (l = e.child, n = null; l !== null;) t = l.alternate, t !== null && Ru(t) === null && (n = l), l = l.sibling;
                l = n, l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), lf(e, !1, n, l, u, a);
                break;
            case "backwards":
            case "unstable_legacy-backwards":
                for (l = null, n = e.child, e.child = null; n !== null;) {
                    if (t = n.alternate, t !== null && Ru(t) === null) {
                        e.child = n;
                        break
                    }
                    t = n.sibling, n.sibling = l, l = n, n = t
                }
                lf(e, !0, l, null, u, a);
                break;
            case "together":
                lf(e, !1, null, null, void 0, a);
                break;
            default:
                e.memoizedState = null
        }
        return e.child
    }

    function We(t, e, l) {
        if (t !== null && (e.dependencies = t.dependencies), Ol |= e.lanes, (l & e.childLanes) === 0)
            if (t !== null) {
                if (ya(t, e, l, !1), (l & e.childLanes) === 0) return null
            } else return null;
        if (t !== null && e.child !== t.child) throw Error(f(153));
        if (e.child !== null) {
            for (t = e.child, l = Ze(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null;) t = t.sibling, l = l.sibling = Ze(t, t.pendingProps), l.return = e;
            l.sibling = null
        }
        return e.child
    }

    function af(t, e) {
        return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && yu(t)))
    }

    function Ig(t, e, l) {
        switch (e.tag) {
            case 3:
                It(e, e.stateNode.containerInfo), gl(e, Ht, t.memoizedState.cache), Vl();
                break;
            case 27:
            case 5:
                Va(e);
                break;
            case 4:
                It(e, e.stateNode.containerInfo);
                break;
            case 10:
                gl(e, e.type, e.memoizedProps.value);
                break;
            case 31:
                if (e.memoizedState !== null) return e.flags |= 128, Cc(e), null;
                break;
            case 13:
                var a = e.memoizedState;
                if (a !== null) return a.dehydrated !== null ? (Sl(e), e.flags |= 128, null) : (l & e.child.childLanes) !== 0 ? wo(t, e, l) : (Sl(e), t = We(t, e, l), t !== null ? t.sibling : null);
                Sl(e);
                break;
            case 19:
                var n = (t.flags & 128) !== 0;
                if (a = (l & e.childLanes) !== 0, a || (ya(t, e, l, !1), a = (l & e.childLanes) !== 0), n) {
                    if (a) return jo(t, e, l);
                    e.flags |= 128
                }
                if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Y(Ut, Ut.current), a) break;
                return null;
            case 22:
                return e.lanes = 0, Do(t, e, l, e.pendingProps);
            case 24:
                gl(e, Ht, t.memoizedState.cache)
        }
        return We(t, e, l)
    }

    function qo(t, e, l) {
        if (t !== null)
            if (t.memoizedProps !== e.pendingProps) Bt = !0;
            else {
                if (!af(t, l) && (e.flags & 128) === 0) return Bt = !1, Ig(t, e, l);
                Bt = (t.flags & 131072) !== 0
            }
        else Bt = !1, st && (e.flags & 1048576) !== 0 && pr(e, an, e.index);
        switch (e.lanes = 0, e.tag) {
            case 16:
                t: {
                    var a = e.pendingProps;
                    if (t = Kl(e.elementType), e.type = t, typeof t == "function") fc(t) ? (a = Fl(t, a), e.tag = 1, e = Lo(null, e, t, a, l)) : (e.tag = 0, e = Fc(null, e, t, a, l));
                    else {
                        if (t != null) {
                            var n = t.$$typeof;
                            if (n === ut) {
                                e.tag = 11, e = Ao(null, e, t, a, l);
                                break t
                            } else if (n === F) {
                                e.tag = 14, e = Co(null, e, t, a, l);
                                break t
                            }
                        }
                        throw e = Mt(t) || t, Error(f(306, e, ""))
                    }
                }
                return e;
            case 0:
                return Fc(t, e, e.type, e.pendingProps, l);
            case 1:
                return a = e.type, n = Fl(a, e.pendingProps), Lo(t, e, a, n, l);
            case 3:
                t: {
                    if (It(e, e.stateNode.containerInfo), t === null) throw Error(f(387));a = e.pendingProps;
                    var u = e.memoizedState;n = u.element,
                    Oc(t, e),
                    dn(e, a, null, l);
                    var o = e.memoizedState;
                    if (a = o.cache, gl(e, Ht, a), a !== u.cache && yc(e, [Ht], l, !0), on(), a = o.element, u.isDehydrated)
                        if (u = {
                                element: a,
                                isDehydrated: !1,
                                cache: o.cache
                            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
                            e = Ho(t, e, a, l);
                            break t
                        } else if (a !== n) {
                        n = Oe(Error(f(424)), e), nn(n), e = Ho(t, e, a, l);
                        break t
                    } else
                        for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Tt = Ce(t.firstChild), Kt = e, st = !0, hl = null, ze = !0, l = _r(e, null, a, l), e.child = l; l;) l.flags = l.flags & -3 | 4096, l = l.sibling;
                    else {
                        if (Vl(), a === n) {
                            e = We(t, e, l);
                            break t
                        }
                        $t(t, e, a, l)
                    }
                    e = e.child
                }
                return e;
            case 26:
                return wu(t, e), t === null ? (l = Fd(e.type, null, e.pendingProps, null)) ? e.memoizedState = l : st || (l = e.type, t = e.pendingProps, a = Iu(lt.current).createElement(l), a[Zt] = e, a[le] = t, kt(a, l, t), Vt(a), e.stateNode = a) : e.memoizedState = Fd(e.type, t.memoizedProps, e.pendingProps, t.memoizedState), null;
            case 27:
                return Va(e), t === null && st && (a = e.stateNode = Jd(e.type, e.pendingProps, lt.current), Kt = e, ze = !0, n = Tt, Cl(e.type) ? (Bf = n, Tt = Ce(a.firstChild)) : Tt = n), $t(t, e, e.pendingProps.children, l), wu(t, e), t === null && (e.flags |= 4194304), e.child;
            case 5:
                return t === null && st && ((n = a = Tt) && (a = _p(a, e.type, e.pendingProps, ze), a !== null ? (e.stateNode = a, Kt = e, Tt = Ce(a.firstChild), ze = !1, n = !0) : n = !1), n || ml(e)), Va(e), n = e.type, u = e.pendingProps, o = t !== null ? t.memoizedProps : null, a = u.children, Nf(n, u) ? a = null : o !== null && Nf(n, o) && (e.flags |= 32), e.memoizedState !== null && (n = Dc(t, e, Xg, null, null, l), Nn._currentValue = n), wu(t, e), $t(t, e, a, l), e.child;
            case 6:
                return t === null && st && ((t = l = Tt) && (l = Dp(l, e.pendingProps, ze), l !== null ? (e.stateNode = l, Kt = e, Tt = null, t = !0) : t = !1), t || ml(e)), null;
            case 13:
                return wo(t, e, l);
            case 4:
                return It(e, e.stateNode.containerInfo), a = e.pendingProps, t === null ? e.child = $l(e, null, a, l) : $t(t, e, a, l), e.child;
            case 11:
                return Ao(t, e, e.type, e.pendingProps, l);
            case 7:
                return $t(t, e, e.pendingProps, l), e.child;
            case 8:
                return $t(t, e, e.pendingProps.children, l), e.child;
            case 12:
                return $t(t, e, e.pendingProps.children, l), e.child;
            case 10:
                return a = e.pendingProps, gl(e, e.type, a.value), $t(t, e, a.children, l), e.child;
            case 9:
                return n = e.type._context, a = e.pendingProps.children, Xl(e), n = Jt(n), a = a(n), e.flags |= 1, $t(t, e, a, l), e.child;
            case 14:
                return Co(t, e, e.type, e.pendingProps, l);
            case 15:
                return _o(t, e, e.type, e.pendingProps, l);
            case 19:
                return jo(t, e, l);
            case 31:
                return Pg(t, e, l);
            case 22:
                return Do(t, e, l, e.pendingProps);
            case 24:
                return Xl(e), a = Jt(Ht), t === null ? (n = bc(), n === null && (n = xt, u = vc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = {
                    parent: a,
                    cache: n
                }, xc(e), gl(e, Ht, n)) : ((t.lanes & l) !== 0 && (Oc(t, e), dn(e, null, null, l), on()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = {
                    parent: a,
                    cache: a
                }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), gl(e, Ht, a)) : (a = u.cache, gl(e, Ht, a), a !== n.cache && yc(e, [Ht], l, !0))), $t(t, e, e.pendingProps.children, l), e.child;
            case 29:
                throw e.pendingProps
        }
        throw Error(f(156, e.tag))
    }

    function Pe(t) {
        t.flags |= 4
    }

    function nf(t, e, l, a, n) {
        if ((e = (t.mode & 32) !== 0) && (e = !1), e) {
            if (t.flags |= 16777216, (n & 335544128) === n)
                if (t.stateNode.complete) t.flags |= 8192;
                else if (dd()) t.flags |= 8192;
            else throw Jl = Eu, Ec
        } else t.flags &= -16777217
    }

    function Yo(t, e) {
        if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0) t.flags &= -16777217;
        else if (t.flags |= 16777216, !eh(e))
            if (dd()) t.flags |= 8192;
            else throw Jl = Eu, Ec
    }

    function ju(t, e) {
        e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? vs() : 536870912, t.lanes |= e, _a |= e)
    }

    function vn(t, e) {
        if (!st) switch (t.tailMode) {
            case "hidden":
                e = t.tail;
                for (var l = null; e !== null;) e.alternate !== null && (l = e), e = e.sibling;
                l === null ? t.tail = null : l.sibling = null;
                break;
            case "collapsed":
                l = t.tail;
                for (var a = null; l !== null;) l.alternate !== null && (a = l), l = l.sibling;
                a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null
        }
    }

    function Rt(t) {
        var e = t.alternate !== null && t.alternate.child === t.child,
            l = 0,
            a = 0;
        if (e)
            for (var n = t.child; n !== null;) l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 65011712, a |= n.flags & 65011712, n.return = t, n = n.sibling;
        else
            for (n = t.child; n !== null;) l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
        return t.subtreeFlags |= a, t.childLanes = l, e
    }

    function tp(t, e, l) {
        var a = e.pendingProps;
        switch (dc(e), e.tag) {
            case 16:
            case 15:
            case 0:
            case 11:
            case 7:
            case 8:
            case 12:
            case 9:
            case 14:
                return Rt(e), null;
            case 1:
                return Rt(e), null;
            case 3:
                return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), $e(Ht), Nt(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (pa(e) ? Pe(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, mc())), Rt(e), null;
            case 26:
                var n = e.type,
                    u = e.memoizedState;
                return t === null ? (Pe(e), u !== null ? (Rt(e), Yo(e, u)) : (Rt(e), nf(e, n, null, a, l))) : u ? u !== t.memoizedState ? (Pe(e), Rt(e), Yo(e, u)) : (Rt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Pe(e), Rt(e), nf(e, n, t, a, l)), null;
            case 27:
                if (kn(e), l = lt.current, n = e.type, t !== null && e.stateNode != null) t.memoizedProps !== a && Pe(e);
                else {
                    if (!a) {
                        if (e.stateNode === null) throw Error(f(166));
                        return Rt(e), null
                    }
                    t = Q.current, pa(e) ? vr(e) : (t = Jd(n, a, l), e.stateNode = t, Pe(e))
                }
                return Rt(e), null;
            case 5:
                if (kn(e), n = e.type, t !== null && e.stateNode != null) t.memoizedProps !== a && Pe(e);
                else {
                    if (!a) {
                        if (e.stateNode === null) throw Error(f(166));
                        return Rt(e), null
                    }
                    if (u = Q.current, pa(e)) vr(e);
                    else {
                        var o = Iu(lt.current);
                        switch (u) {
                            case 1:
                                u = o.createElementNS("http://www.w3.org/2000/svg", n);
                                break;
                            case 2:
                                u = o.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                                break;
                            default:
                                switch (n) {
                                    case "svg":
                                        u = o.createElementNS("http://www.w3.org/2000/svg", n);
                                        break;
                                    case "math":
                                        u = o.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                                        break;
                                    case "script":
                                        u = o.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(u.firstChild);
                                        break;
                                    case "select":
                                        u = typeof a.is == "string" ? o.createElement("select", {
                                            is: a.is
                                        }) : o.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                                        break;
                                    default:
                                        u = typeof a.is == "string" ? o.createElement(n, {
                                            is: a.is
                                        }) : o.createElement(n)
                                }
                        }
                        u[Zt] = e, u[le] = a;
                        t: for (o = e.child; o !== null;) {
                            if (o.tag === 5 || o.tag === 6) u.appendChild(o.stateNode);
                            else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                                o.child.return = o, o = o.child;
                                continue
                            }
                            if (o === e) break t;
                            for (; o.sibling === null;) {
                                if (o.return === null || o.return === e) break t;
                                o = o.return
                            }
                            o.sibling.return = o.return, o = o.sibling
                        }
                        e.stateNode = u;
                        t: switch (kt(u, n, a), n) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                a = !!a.autoFocus;
                                break t;
                            case "img":
                                a = !0;
                                break t;
                            default:
                                a = !1
                        }
                        a && Pe(e)
                    }
                }
                return Rt(e), nf(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, l), null;
            case 6:
                if (t && e.stateNode != null) t.memoizedProps !== a && Pe(e);
                else {
                    if (typeof a != "string" && e.stateNode === null) throw Error(f(166));
                    if (t = lt.current, pa(e)) {
                        if (t = e.stateNode, l = e.memoizedProps, a = null, n = Kt, n !== null) switch (n.tag) {
                            case 27:
                            case 5:
                                a = n.memoizedProps
                        }
                        t[Zt] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || wd(t.nodeValue, l)), t || ml(e, !0)
                    } else t = Iu(t).createTextNode(a), t[Zt] = e, e.stateNode = t
                }
                return Rt(e), null;
            case 31:
                if (l = e.memoizedState, t === null || t.memoizedState !== null) {
                    if (a = pa(e), l !== null) {
                        if (t === null) {
                            if (!a) throw Error(f(318));
                            if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
                            t[Zt] = e
                        } else Vl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
                        Rt(e), t = !1
                    } else l = mc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
                    if (!t) return e.flags & 256 ? (ge(e), e) : (ge(e), null);
                    if ((e.flags & 128) !== 0) throw Error(f(558))
                }
                return Rt(e), null;
            case 13:
                if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
                    if (n = pa(e), a !== null && a.dehydrated !== null) {
                        if (t === null) {
                            if (!n) throw Error(f(318));
                            if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(f(317));
                            n[Zt] = e
                        } else Vl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
                        Rt(e), n = !1
                    } else n = mc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
                    if (!n) return e.flags & 256 ? (ge(e), e) : (ge(e), null)
                }
                return ge(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), ju(e, e.updateQueue), Rt(e), null);
            case 4:
                return Nt(), t === null && Af(e.stateNode.containerInfo), Rt(e), null;
            case 10:
                return $e(e.type), Rt(e), null;
            case 19:
                if (L(Ut), a = e.memoizedState, a === null) return Rt(e), null;
                if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
                    if (n) vn(a, !1);
                    else {
                        if (Dt !== 0 || t !== null && (t.flags & 128) !== 0)
                            for (t = e.child; t !== null;) {
                                if (u = Ru(t), u !== null) {
                                    for (e.flags |= 128, vn(a, !1), t = u.updateQueue, e.updateQueue = t, ju(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null;) hr(l, t), l = l.sibling;
                                    return Y(Ut, Ut.current & 1 | 2), st && Ke(e, a.treeForkCount), e.child
                                }
                                t = t.sibling
                            }
                        a.tail !== null && se() > Qu && (e.flags |= 128, n = !0, vn(a, !1), e.lanes = 4194304)
                    }
                else {
                    if (!n)
                        if (t = Ru(u), t !== null) {
                            if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, ju(e, t), vn(a, !0), a.tail === null && a.tailMode === "hidden" && !u.alternate && !st) return Rt(e), null
                        } else 2 * se() - a.renderingStartTime > Qu && l !== 536870912 && (e.flags |= 128, n = !0, vn(a, !1), e.lanes = 4194304);
                    a.isBackwards ? (u.sibling = e.child, e.child = u) : (t = a.last, t !== null ? t.sibling = u : e.child = u, a.last = u)
                }
                return a.tail !== null ? (t = a.tail, a.rendering = t, a.tail = t.sibling, a.renderingStartTime = se(), t.sibling = null, l = Ut.current, Y(Ut, n ? l & 1 | 2 : l & 1), st && Ke(e, a.treeForkCount), t) : (Rt(e), null);
            case 22:
            case 23:
                return ge(e), Ac(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Rt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Rt(e), l = e.updateQueue, l !== null && ju(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && L(Zl), null;
            case 24:
                return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), $e(Ht), Rt(e), null;
            case 25:
                return null;
            case 30:
                return null
        }
        throw Error(f(156, e.tag))
    }

    function ep(t, e) {
        switch (dc(e), e.tag) {
            case 1:
                return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
            case 3:
                return $e(Ht), Nt(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
            case 26:
            case 27:
            case 5:
                return kn(e), null;
            case 31:
                if (e.memoizedState !== null) {
                    if (ge(e), e.alternate === null) throw Error(f(340));
                    Vl()
                }
                return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
            case 13:
                if (ge(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
                    if (e.alternate === null) throw Error(f(340));
                    Vl()
                }
                return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
            case 19:
                return L(Ut), null;
            case 4:
                return Nt(), null;
            case 10:
                return $e(e.type), null;
            case 22:
            case 23:
                return ge(e), Ac(), t !== null && L(Zl), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
            case 24:
                return $e(Ht), null;
            case 25:
                return null;
            default:
                return null
        }
    }

    function Go(t, e) {
        switch (dc(e), e.tag) {
            case 3:
                $e(Ht), Nt();
                break;
            case 26:
            case 27:
            case 5:
                kn(e);
                break;
            case 4:
                Nt();
                break;
            case 31:
                e.memoizedState !== null && ge(e);
                break;
            case 13:
                ge(e);
                break;
            case 19:
                L(Ut);
                break;
            case 10:
                $e(e.type);
                break;
            case 22:
            case 23:
                ge(e), Ac(), t !== null && L(Zl);
                break;
            case 24:
                $e(Ht)
        }
    }

    function Sn(t, e) {
        try {
            var l = e.updateQueue,
                a = l !== null ? l.lastEffect : null;
            if (a !== null) {
                var n = a.next;
                l = n;
                do {
                    if ((l.tag & t) === t) {
                        a = void 0;
                        var u = l.create,
                            o = l.inst;
                        a = u(), o.destroy = a
                    }
                    l = l.next
                } while (l !== n)
            }
        } catch (m) {
            vt(e, e.return, m)
        }
    }

    function El(t, e, l) {
        try {
            var a = e.updateQueue,
                n = a !== null ? a.lastEffect : null;
            if (n !== null) {
                var u = n.next;
                a = u;
                do {
                    if ((a.tag & t) === t) {
                        var o = a.inst,
                            m = o.destroy;
                        if (m !== void 0) {
                            o.destroy = void 0, n = e;
                            var S = l,
                                z = m;
                            try {
                                z()
                            } catch (M) {
                                vt(n, S, M)
                            }
                        }
                    }
                    a = a.next
                } while (a !== u)
            }
        } catch (M) {
            vt(e, e.return, M)
        }
    }

    function Vo(t) {
        var e = t.updateQueue;
        if (e !== null) {
            var l = t.stateNode;
            try {
                Mr(e, l)
            } catch (a) {
                vt(t, t.return, a)
            }
        }
    }

    function Qo(t, e, l) {
        l.props = Fl(t.type, t.memoizedProps), l.state = t.memoizedState;
        try {
            l.componentWillUnmount()
        } catch (a) {
            vt(t, e, a)
        }
    }

    function bn(t, e) {
        try {
            var l = t.ref;
            if (l !== null) {
                switch (t.tag) {
                    case 26:
                    case 27:
                    case 5:
                        var a = t.stateNode;
                        break;
                    case 30:
                        a = t.stateNode;
                        break;
                    default:
                        a = t.stateNode
                }
                typeof l == "function" ? t.refCleanup = l(a) : l.current = a
            }
        } catch (n) {
            vt(t, e, n)
        }
    }

    function Be(t, e) {
        var l = t.ref,
            a = t.refCleanup;
        if (l !== null)
            if (typeof a == "function") try {
                a()
            } catch (n) {
                vt(t, e, n)
            } finally {
                t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null)
            } else if (typeof l == "function") try {
                l(null)
            } catch (n) {
                vt(t, e, n)
            } else l.current = null
    }

    function Xo(t) {
        var e = t.type,
            l = t.memoizedProps,
            a = t.stateNode;
        try {
            t: switch (e) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                    l.autoFocus && a.focus();
                    break t;
                case "img":
                    l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet)
            }
        }
        catch (n) {
            vt(t, t.return, n)
        }
    }

    function uf(t, e, l) {
        try {
            var a = t.stateNode;
            Op(a, t.type, l, e), a[le] = e
        } catch (n) {
            vt(t, t.return, n)
        }
    }

    function Zo(t) {
        return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Cl(t.type) || t.tag === 4
    }

    function cf(t) {
        t: for (;;) {
            for (; t.sibling === null;) {
                if (t.return === null || Zo(t.return)) return null;
                t = t.return
            }
            for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18;) {
                if (t.tag === 27 && Cl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
                t.child.return = t, t = t.child
            }
            if (!(t.flags & 2)) return t.stateNode
        }
    }

    function ff(t, e, l) {
        var a = t.tag;
        if (a === 5 || a === 6) t = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(t, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(t), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Qe));
        else if (a !== 4 && (a === 27 && Cl(t.type) && (l = t.stateNode, e = null), t = t.child, t !== null))
            for (ff(t, e, l), t = t.sibling; t !== null;) ff(t, e, l), t = t.sibling
    }

    function qu(t, e, l) {
        var a = t.tag;
        if (a === 5 || a === 6) t = t.stateNode, e ? l.insertBefore(t, e) : l.appendChild(t);
        else if (a !== 4 && (a === 27 && Cl(t.type) && (l = t.stateNode), t = t.child, t !== null))
            for (qu(t, e, l), t = t.sibling; t !== null;) qu(t, e, l), t = t.sibling
    }

    function Ko(t) {
        var e = t.stateNode,
            l = t.memoizedProps;
        try {
            for (var a = t.type, n = e.attributes; n.length;) e.removeAttributeNode(n[0]);
            kt(e, a, l), e[Zt] = t, e[le] = l
        } catch (u) {
            vt(t, t.return, u)
        }
    }
    var Ie = !1,
        jt = !1,
        sf = !1,
        Jo = typeof WeakSet == "function" ? WeakSet : Set,
        Qt = null;

    function lp(t, e) {
        if (t = t.containerInfo, Df = ii, t = nr(t), ec(t)) {
            if ("selectionStart" in t) var l = {
                start: t.selectionStart,
                end: t.selectionEnd
            };
            else t: {
                l = (l = t.ownerDocument) && l.defaultView || window;
                var a = l.getSelection && l.getSelection();
                if (a && a.rangeCount !== 0) {
                    l = a.anchorNode;
                    var n = a.anchorOffset,
                        u = a.focusNode;
                    a = a.focusOffset;
                    try {
                        l.nodeType, u.nodeType
                    } catch {
                        l = null;
                        break t
                    }
                    var o = 0,
                        m = -1,
                        S = -1,
                        z = 0,
                        M = 0,
                        w = t,
                        A = null;
                    e: for (;;) {
                        for (var C; w !== l || n !== 0 && w.nodeType !== 3 || (m = o + n), w !== u || a !== 0 && w.nodeType !== 3 || (S = o + a), w.nodeType === 3 && (o += w.nodeValue.length), (C = w.firstChild) !== null;) A = w, w = C;
                        for (;;) {
                            if (w === t) break e;
                            if (A === l && ++z === n && (m = o), A === u && ++M === a && (S = o), (C = w.nextSibling) !== null) break;
                            w = A, A = w.parentNode
                        }
                        w = C
                    }
                    l = m === -1 || S === -1 ? null : {
                        start: m,
                        end: S
                    }
                } else l = null
            }
            l = l || {
                start: 0,
                end: 0
            }
        } else l = null;
        for (Mf = {
                focusedElem: t,
                selectionRange: l
            }, ii = !1, Qt = e; Qt !== null;)
            if (e = Qt, t = e.child, (e.subtreeFlags & 1028) !== 0 && t !== null) t.return = e, Qt = t;
            else
                for (; Qt !== null;) {
                    switch (e = Qt, u = e.alternate, t = e.flags, e.tag) {
                        case 0:
                            if ((t & 4) !== 0 && (t = e.updateQueue, t = t !== null ? t.events : null, t !== null))
                                for (l = 0; l < t.length; l++) n = t[l], n.ref.impl = n.nextImpl;
                            break;
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if ((t & 1024) !== 0 && u !== null) {
                                t = void 0, l = e, n = u.memoizedProps, u = u.memoizedState, a = l.stateNode;
                                try {
                                    var X = Fl(l.type, n);
                                    t = a.getSnapshotBeforeUpdate(X, u), a.__reactInternalSnapshotBeforeUpdate = t
                                } catch (k) {
                                    vt(l, l.return, k)
                                }
                            }
                            break;
                        case 3:
                            if ((t & 1024) !== 0) {
                                if (t = e.stateNode.containerInfo, l = t.nodeType, l === 9) Lf(t);
                                else if (l === 1) switch (t.nodeName) {
                                    case "HEAD":
                                    case "HTML":
                                    case "BODY":
                                        Lf(t);
                                        break;
                                    default:
                                        t.textContent = ""
                                }
                            }
                            break;
                        case 5:
                        case 26:
                        case 27:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            if ((t & 1024) !== 0) throw Error(f(163))
                    }
                    if (t = e.sibling, t !== null) {
                        t.return = e.return, Qt = t;
                        break
                    }
                    Qt = e.return
                }
    }

    function $o(t, e, l) {
        var a = l.flags;
        switch (l.tag) {
            case 0:
            case 11:
            case 15:
                el(t, l), a & 4 && Sn(5, l);
                break;
            case 1:
                if (el(t, l), a & 4)
                    if (t = l.stateNode, e === null) try {
                        t.componentDidMount()
                    } catch (o) {
                        vt(l, l.return, o)
                    } else {
                        var n = Fl(l.type, e.memoizedProps);
                        e = e.memoizedState;
                        try {
                            t.componentDidUpdate(n, e, t.__reactInternalSnapshotBeforeUpdate)
                        } catch (o) {
                            vt(l, l.return, o)
                        }
                    }
                a & 64 && Vo(l), a & 512 && bn(l, l.return);
                break;
            case 3:
                if (el(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
                    if (e = null, l.child !== null) switch (l.child.tag) {
                        case 27:
                        case 5:
                            e = l.child.stateNode;
                            break;
                        case 1:
                            e = l.child.stateNode
                    }
                    try {
                        Mr(t, e)
                    } catch (o) {
                        vt(l, l.return, o)
                    }
                }
                break;
            case 27:
                e === null && a & 4 && Ko(l);
            case 26:
            case 5:
                el(t, l), e === null && a & 4 && Xo(l), a & 512 && bn(l, l.return);
                break;
            case 12:
                el(t, l);
                break;
            case 31:
                el(t, l), a & 4 && Wo(t, l);
                break;
            case 13:
                el(t, l), a & 4 && Po(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = op.bind(null, l), Mp(t, l))));
                break;
            case 22:
                if (a = l.memoizedState !== null || Ie, !a) {
                    e = e !== null && e.memoizedState !== null || jt, n = Ie;
                    var u = jt;
                    Ie = a, (jt = e) && !u ? ll(t, l, (l.subtreeFlags & 8772) !== 0) : el(t, l), Ie = n, jt = u
                }
                break;
            case 30:
                break;
            default:
                el(t, l)
        }
    }

    function ko(t) {
        var e = t.alternate;
        e !== null && (t.alternate = null, ko(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && ji(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null
    }
    var At = null,
        ne = !1;

    function tl(t, e, l) {
        for (l = l.child; l !== null;) Fo(t, e, l), l = l.sibling
    }

    function Fo(t, e, l) {
        if (re && typeof re.onCommitFiberUnmount == "function") try {
            re.onCommitFiberUnmount(Qa, l)
        } catch {}
        switch (l.tag) {
            case 26:
                jt || Be(l, e), tl(t, e, l), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
                break;
            case 27:
                jt || Be(l, e);
                var a = At,
                    n = ne;
                Cl(l.type) && (At = l.stateNode, ne = !1), tl(t, e, l), _n(l.stateNode), At = a, ne = n;
                break;
            case 5:
                jt || Be(l, e);
            case 6:
                if (a = At, n = ne, At = null, tl(t, e, l), At = a, ne = n, At !== null)
                    if (ne) try {
                        (At.nodeType === 9 ? At.body : At.nodeName === "HTML" ? At.ownerDocument.body : At).removeChild(l.stateNode)
                    } catch (u) {
                        vt(l, e, u)
                    } else try {
                        At.removeChild(l.stateNode)
                    } catch (u) {
                        vt(l, e, u)
                    }
                break;
            case 18:
                At !== null && (ne ? (t = At, Vd(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, l.stateNode), Ba(t)) : Vd(At, l.stateNode));
                break;
            case 4:
                a = At, n = ne, At = l.stateNode.containerInfo, ne = !0, tl(t, e, l), At = a, ne = n;
                break;
            case 0:
            case 11:
            case 14:
            case 15:
                El(2, l, e), jt || El(4, l, e), tl(t, e, l);
                break;
            case 1:
                jt || (Be(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Qo(l, e, a)), tl(t, e, l);
                break;
            case 21:
                tl(t, e, l);
                break;
            case 22:
                jt = (a = jt) || l.memoizedState !== null, tl(t, e, l), jt = a;
                break;
            default:
                tl(t, e, l)
        }
    }

    function Wo(t, e) {
        if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
            t = t.dehydrated;
            try {
                Ba(t)
            } catch (l) {
                vt(e, e.return, l)
            }
        }
    }

    function Po(t, e) {
        if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null)))) try {
            Ba(t)
        } catch (l) {
            vt(e, e.return, l)
        }
    }

    function ap(t) {
        switch (t.tag) {
            case 31:
            case 13:
            case 19:
                var e = t.stateNode;
                return e === null && (e = t.stateNode = new Jo), e;
            case 22:
                return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Jo), e;
            default:
                throw Error(f(435, t.tag))
        }
    }

    function Yu(t, e) {
        var l = ap(t);
        e.forEach(function(a) {
            if (!l.has(a)) {
                l.add(a);
                var n = dp.bind(null, t, a);
                a.then(n, n)
            }
        })
    }

    function ue(t, e) {
        var l = e.deletions;
        if (l !== null)
            for (var a = 0; a < l.length; a++) {
                var n = l[a],
                    u = t,
                    o = e,
                    m = o;
                t: for (; m !== null;) {
                    switch (m.tag) {
                        case 27:
                            if (Cl(m.type)) {
                                At = m.stateNode, ne = !1;
                                break t
                            }
                            break;
                        case 5:
                            At = m.stateNode, ne = !1;
                            break t;
                        case 3:
                        case 4:
                            At = m.stateNode.containerInfo, ne = !0;
                            break t
                    }
                    m = m.return
                }
                if (At === null) throw Error(f(160));
                Fo(u, o, n), At = null, ne = !1, u = n.alternate, u !== null && (u.return = null), n.return = null
            }
        if (e.subtreeFlags & 13886)
            for (e = e.child; e !== null;) Io(e, t), e = e.sibling
    }
    var Ne = null;

    function Io(t, e) {
        var l = t.alternate,
            a = t.flags;
        switch (t.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                ue(e, t), ie(t), a & 4 && (El(3, t, t.return), Sn(3, t), El(5, t, t.return));
                break;
            case 1:
                ue(e, t), ie(t), a & 512 && (jt || l === null || Be(l, l.return)), a & 64 && Ie && (t = t.updateQueue, t !== null && (a = t.callbacks, a !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
                break;
            case 26:
                var n = Ne;
                if (ue(e, t), ie(t), a & 512 && (jt || l === null || Be(l, l.return)), a & 4) {
                    var u = l !== null ? l.memoizedState : null;
                    if (a = t.memoizedState, l === null)
                        if (a === null)
                            if (t.stateNode === null) {
                                t: {
                                    a = t.type,
                                    l = t.memoizedProps,
                                    n = n.ownerDocument || n;e: switch (a) {
                                        case "title":
                                            u = n.getElementsByTagName("title")[0], (!u || u[Ka] || u[Zt] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = n.createElement(a), n.head.insertBefore(u, n.querySelector("head > title"))), kt(u, a, l), u[Zt] = t, Vt(u), a = u;
                                            break t;
                                        case "link":
                                            var o = Id("link", "href", n).get(a + (l.href || ""));
                                            if (o) {
                                                for (var m = 0; m < o.length; m++)
                                                    if (u = o[m], u.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && u.getAttribute("rel") === (l.rel == null ? null : l.rel) && u.getAttribute("title") === (l.title == null ? null : l.title) && u.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                                                        o.splice(m, 1);
                                                        break e
                                                    }
                                            }
                                            u = n.createElement(a), kt(u, a, l), n.head.appendChild(u);
                                            break;
                                        case "meta":
                                            if (o = Id("meta", "content", n).get(a + (l.content || ""))) {
                                                for (m = 0; m < o.length; m++)
                                                    if (u = o[m], u.getAttribute("content") === (l.content == null ? null : "" + l.content) && u.getAttribute("name") === (l.name == null ? null : l.name) && u.getAttribute("property") === (l.property == null ? null : l.property) && u.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && u.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                                                        o.splice(m, 1);
                                                        break e
                                                    }
                                            }
                                            u = n.createElement(a), kt(u, a, l), n.head.appendChild(u);
                                            break;
                                        default:
                                            throw Error(f(468, a))
                                    }
                                    u[Zt] = t,
                                    Vt(u),
                                    a = u
                                }
                                t.stateNode = a
                            }
                    else th(n, t.type, t.stateNode);
                    else t.stateNode = Pd(n, a, t.memoizedProps);
                    else u !== a ? (u === null ? l.stateNode !== null && (l = l.stateNode, l.parentNode.removeChild(l)) : u.count--, a === null ? th(n, t.type, t.stateNode) : Pd(n, a, t.memoizedProps)) : a === null && t.stateNode !== null && uf(t, t.memoizedProps, l.memoizedProps)
                }
                break;
            case 27:
                ue(e, t), ie(t), a & 512 && (jt || l === null || Be(l, l.return)), l !== null && a & 4 && uf(t, t.memoizedProps, l.memoizedProps);
                break;
            case 5:
                if (ue(e, t), ie(t), a & 512 && (jt || l === null || Be(l, l.return)), t.flags & 32) {
                    n = t.stateNode;
                    try {
                        ia(n, "")
                    } catch (X) {
                        vt(t, t.return, X)
                    }
                }
                a & 4 && t.stateNode != null && (n = t.memoizedProps, uf(t, n, l !== null ? l.memoizedProps : n)), a & 1024 && (sf = !0);
                break;
            case 6:
                if (ue(e, t), ie(t), a & 4) {
                    if (t.stateNode === null) throw Error(f(162));
                    a = t.memoizedProps, l = t.stateNode;
                    try {
                        l.nodeValue = a
                    } catch (X) {
                        vt(t, t.return, X)
                    }
                }
                break;
            case 3:
                if (li = null, n = Ne, Ne = ti(e.containerInfo), ue(e, t), Ne = n, ie(t), a & 4 && l !== null && l.memoizedState.isDehydrated) try {
                    Ba(e.containerInfo)
                } catch (X) {
                    vt(t, t.return, X)
                }
                sf && (sf = !1, td(t));
                break;
            case 4:
                a = Ne, Ne = ti(t.stateNode.containerInfo), ue(e, t), ie(t), Ne = a;
                break;
            case 12:
                ue(e, t), ie(t);
                break;
            case 31:
                ue(e, t), ie(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Yu(t, a)));
                break;
            case 13:
                ue(e, t), ie(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Vu = se()), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Yu(t, a)));
                break;
            case 22:
                n = t.memoizedState !== null;
                var S = l !== null && l.memoizedState !== null,
                    z = Ie,
                    M = jt;
                if (Ie = z || n, jt = M || S, ue(e, t), jt = M, Ie = z, ie(t), a & 8192) t: for (e = t.stateNode, e._visibility = n ? e._visibility & -2 : e._visibility | 1, n && (l === null || S || Ie || jt || Wl(t)), l = null, e = t;;) {
                    if (e.tag === 5 || e.tag === 26) {
                        if (l === null) {
                            S = l = e;
                            try {
                                if (u = S.stateNode, n) o = u.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none";
                                else {
                                    m = S.stateNode;
                                    var w = S.memoizedProps.style,
                                        A = w != null && w.hasOwnProperty("display") ? w.display : null;
                                    m.style.display = A == null || typeof A == "boolean" ? "" : ("" + A).trim()
                                }
                            } catch (X) {
                                vt(S, S.return, X)
                            }
                        }
                    } else if (e.tag === 6) {
                        if (l === null) {
                            S = e;
                            try {
                                S.stateNode.nodeValue = n ? "" : S.memoizedProps
                            } catch (X) {
                                vt(S, S.return, X)
                            }
                        }
                    } else if (e.tag === 18) {
                        if (l === null) {
                            S = e;
                            try {
                                var C = S.stateNode;
                                n ? Qd(C, !0) : Qd(S.stateNode, !1)
                            } catch (X) {
                                vt(S, S.return, X)
                            }
                        }
                    } else if ((e.tag !== 22 && e.tag !== 23 || e.memoizedState === null || e === t) && e.child !== null) {
                        e.child.return = e, e = e.child;
                        continue
                    }
                    if (e === t) break t;
                    for (; e.sibling === null;) {
                        if (e.return === null || e.return === t) break t;
                        l === e && (l = null), e = e.return
                    }
                    l === e && (l = null), e.sibling.return = e.return, e = e.sibling
                }
                a & 4 && (a = t.updateQueue, a !== null && (l = a.retryQueue, l !== null && (a.retryQueue = null, Yu(t, l))));
                break;
            case 19:
                ue(e, t), ie(t), a & 4 && (a = t.updateQueue, a !== null && (t.updateQueue = null, Yu(t, a)));
                break;
            case 30:
                break;
            case 21:
                break;
            default:
                ue(e, t), ie(t)
        }
    }

    function ie(t) {
        var e = t.flags;
        if (e & 2) {
            try {
                for (var l, a = t.return; a !== null;) {
                    if (Zo(a)) {
                        l = a;
                        break
                    }
                    a = a.return
                }
                if (l == null) throw Error(f(160));
                switch (l.tag) {
                    case 27:
                        var n = l.stateNode,
                            u = cf(t);
                        qu(t, u, n);
                        break;
                    case 5:
                        var o = l.stateNode;
                        l.flags & 32 && (ia(o, ""), l.flags &= -33);
                        var m = cf(t);
                        qu(t, m, o);
                        break;
                    case 3:
                    case 4:
                        var S = l.stateNode.containerInfo,
                            z = cf(t);
                        ff(t, z, S);
                        break;
                    default:
                        throw Error(f(161))
                }
            } catch (M) {
                vt(t, t.return, M)
            }
            t.flags &= -3
        }
        e & 4096 && (t.flags &= -4097)
    }

    function td(t) {
        if (t.subtreeFlags & 1024)
            for (t = t.child; t !== null;) {
                var e = t;
                td(e), e.tag === 5 && e.flags & 1024 && e.stateNode.reset(), t = t.sibling
            }
    }

    function el(t, e) {
        if (e.subtreeFlags & 8772)
            for (e = e.child; e !== null;) $o(t, e.alternate, e), e = e.sibling
    }

    function Wl(t) {
        for (t = t.child; t !== null;) {
            var e = t;
            switch (e.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                    El(4, e, e.return), Wl(e);
                    break;
                case 1:
                    Be(e, e.return);
                    var l = e.stateNode;
                    typeof l.componentWillUnmount == "function" && Qo(e, e.return, l), Wl(e);
                    break;
                case 27:
                    _n(e.stateNode);
                case 26:
                case 5:
                    Be(e, e.return), Wl(e);
                    break;
                case 22:
                    e.memoizedState === null && Wl(e);
                    break;
                case 30:
                    Wl(e);
                    break;
                default:
                    Wl(e)
            }
            t = t.sibling
        }
    }

    function ll(t, e, l) {
        for (l = l && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null;) {
            var a = e.alternate,
                n = t,
                u = e,
                o = u.flags;
            switch (u.tag) {
                case 0:
                case 11:
                case 15:
                    ll(n, u, l), Sn(4, u);
                    break;
                case 1:
                    if (ll(n, u, l), a = u, n = a.stateNode, typeof n.componentDidMount == "function") try {
                        n.componentDidMount()
                    } catch (z) {
                        vt(a, a.return, z)
                    }
                    if (a = u, n = a.updateQueue, n !== null) {
                        var m = a.stateNode;
                        try {
                            var S = n.shared.hiddenCallbacks;
                            if (S !== null)
                                for (n.shared.hiddenCallbacks = null, n = 0; n < S.length; n++) Dr(S[n], m)
                        } catch (z) {
                            vt(a, a.return, z)
                        }
                    }
                    l && o & 64 && Vo(u), bn(u, u.return);
                    break;
                case 27:
                    Ko(u);
                case 26:
                case 5:
                    ll(n, u, l), l && a === null && o & 4 && Xo(u), bn(u, u.return);
                    break;
                case 12:
                    ll(n, u, l);
                    break;
                case 31:
                    ll(n, u, l), l && o & 4 && Wo(n, u);
                    break;
                case 13:
                    ll(n, u, l), l && o & 4 && Po(n, u);
                    break;
                case 22:
                    u.memoizedState === null && ll(n, u, l), bn(u, u.return);
                    break;
                case 30:
                    break;
                default:
                    ll(n, u, l)
            }
            e = e.sibling
        }
    }

    function rf(t, e) {
        var l = null;
        t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && un(l))
    }

    function of (t, e) {
        t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && un(t))
    }

    function Ue(t, e, l, a) {
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null;) ed(t, e, l, a), e = e.sibling
    }

    function ed(t, e, l, a) {
        var n = e.flags;
        switch (e.tag) {
            case 0:
            case 11:
            case 15:
                Ue(t, e, l, a), n & 2048 && Sn(9, e);
                break;
            case 1:
                Ue(t, e, l, a);
                break;
            case 3:
                Ue(t, e, l, a), n & 2048 && (t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && un(t)));
                break;
            case 12:
                if (n & 2048) {
                    Ue(t, e, l, a), t = e.stateNode;
                    try {
                        var u = e.memoizedProps,
                            o = u.id,
                            m = u.onPostCommit;
                        typeof m == "function" && m(o, e.alternate === null ? "mount" : "update", t.passiveEffectDuration, -0)
                    } catch (S) {
                        vt(e, e.return, S)
                    }
                } else Ue(t, e, l, a);
                break;
            case 31:
                Ue(t, e, l, a);
                break;
            case 13:
                Ue(t, e, l, a);
                break;
            case 23:
                break;
            case 22:
                u = e.stateNode, o = e.alternate, e.memoizedState !== null ? u._visibility & 2 ? Ue(t, e, l, a) : En(t, e) : u._visibility & 2 ? Ue(t, e, l, a) : (u._visibility |= 2, za(t, e, l, a, (e.subtreeFlags & 10256) !== 0 || !1)), n & 2048 && rf(o, e);
                break;
            case 24:
                Ue(t, e, l, a), n & 2048 && of (e.alternate, e);
                break;
            default:
                Ue(t, e, l, a)
        }
    }

    function za(t, e, l, a, n) {
        for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null;) {
            var u = t,
                o = e,
                m = l,
                S = a,
                z = o.flags;
            switch (o.tag) {
                case 0:
                case 11:
                case 15:
                    za(u, o, m, S, n), Sn(8, o);
                    break;
                case 23:
                    break;
                case 22:
                    var M = o.stateNode;
                    o.memoizedState !== null ? M._visibility & 2 ? za(u, o, m, S, n) : En(u, o) : (M._visibility |= 2, za(u, o, m, S, n)), n && z & 2048 && rf(o.alternate, o);
                    break;
                case 24:
                    za(u, o, m, S, n), n && z & 2048 && of (o.alternate, o);
                    break;
                default:
                    za(u, o, m, S, n)
            }
            e = e.sibling
        }
    }

    function En(t, e) {
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null;) {
                var l = t,
                    a = e,
                    n = a.flags;
                switch (a.tag) {
                    case 22:
                        En(l, a), n & 2048 && rf(a.alternate, a);
                        break;
                    case 24:
                        En(l, a), n & 2048 && of (a.alternate, a);
                        break;
                    default:
                        En(l, a)
                }
                e = e.sibling
            }
    }
    var xn = 8192;

    function Aa(t, e, l) {
        if (t.subtreeFlags & xn)
            for (t = t.child; t !== null;) ld(t, e, l), t = t.sibling
    }

    function ld(t, e, l) {
        switch (t.tag) {
            case 26:
                Aa(t, e, l), t.flags & xn && t.memoizedState !== null && Qp(l, Ne, t.memoizedState, t.memoizedProps);
                break;
            case 5:
                Aa(t, e, l);
                break;
            case 3:
            case 4:
                var a = Ne;
                Ne = ti(t.stateNode.containerInfo), Aa(t, e, l), Ne = a;
                break;
            case 22:
                t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = xn, xn = 16777216, Aa(t, e, l), xn = a) : Aa(t, e, l));
                break;
            default:
                Aa(t, e, l)
        }
    }

    function ad(t) {
        var e = t.alternate;
        if (e !== null && (t = e.child, t !== null)) {
            e.child = null;
            do e = t.sibling, t.sibling = null, t = e; while (t !== null)
        }
    }

    function On(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (e !== null)
                for (var l = 0; l < e.length; l++) {
                    var a = e[l];
                    Qt = a, ud(a, t)
                }
            ad(t)
        }
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null;) nd(t), t = t.sibling
    }

    function nd(t) {
        switch (t.tag) {
            case 0:
            case 11:
            case 15:
                On(t), t.flags & 2048 && El(9, t, t.return);
                break;
            case 3:
                On(t);
                break;
            case 12:
                On(t);
                break;
            case 22:
                var e = t.stateNode;
                t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Gu(t)) : On(t);
                break;
            default:
                On(t)
        }
    }

    function Gu(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (e !== null)
                for (var l = 0; l < e.length; l++) {
                    var a = e[l];
                    Qt = a, ud(a, t)
                }
            ad(t)
        }
        for (t = t.child; t !== null;) {
            switch (e = t, e.tag) {
                case 0:
                case 11:
                case 15:
                    El(8, e, e.return), Gu(e);
                    break;
                case 22:
                    l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Gu(e));
                    break;
                default:
                    Gu(e)
            }
            t = t.sibling
        }
    }

    function ud(t, e) {
        for (; Qt !== null;) {
            var l = Qt;
            switch (l.tag) {
                case 0:
                case 11:
                case 15:
                    El(8, l, e);
                    break;
                case 23:
                case 22:
                    if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
                        var a = l.memoizedState.cachePool.pool;
                        a != null && a.refCount++
                    }
                    break;
                case 24:
                    un(l.memoizedState.cache)
            }
            if (a = l.child, a !== null) a.return = l, Qt = a;
            else t: for (l = t; Qt !== null;) {
                a = Qt;
                var n = a.sibling,
                    u = a.return;
                if (ko(a), a === l) {
                    Qt = null;
                    break t
                }
                if (n !== null) {
                    n.return = u, Qt = n;
                    break t
                }
                Qt = u
            }
        }
    }
    var np = {
            getCacheForType: function(t) {
                var e = Jt(Ht),
                    l = e.data.get(t);
                return l === void 0 && (l = t(), e.data.set(t, l)), l
            },
            cacheSignal: function() {
                return Jt(Ht).controller.signal
            }
        },
        up = typeof WeakMap == "function" ? WeakMap : Map,
        ht = 0,
        xt = null,
        at = null,
        it = 0,
        yt = 0,
        pe = null,
        xl = !1,
        Ca = !1,
        df = !1,
        al = 0,
        Dt = 0,
        Ol = 0,
        Pl = 0,
        hf = 0,
        ye = 0,
        _a = 0,
        Tn = null,
        ce = null,
        mf = !1,
        Vu = 0,
        id = 0,
        Qu = 1 / 0,
        Xu = null,
        Tl = null,
        qt = 0,
        Rl = null,
        Da = null,
        nl = 0,
        gf = 0,
        pf = null,
        cd = null,
        Rn = 0,
        yf = null;

    function ve() {
        return (ht & 2) !== 0 && it !== 0 ? it & -it : D.T !== null ? Of() : xs()
    }

    function fd() {
        if (ye === 0)
            if ((it & 536870912) === 0 || st) {
                var t = Pn;
                Pn <<= 1, (Pn & 3932160) === 0 && (Pn = 262144), ye = t
            } else ye = 536870912;
        return t = me.current, t !== null && (t.flags |= 32), ye
    }

    function fe(t, e, l) {
        (t === xt && (yt === 2 || yt === 9) || t.cancelPendingCommit !== null) && (Ma(t, 0), zl(t, it, ye, !1)), Za(t, l), ((ht & 2) === 0 || t !== xt) && (t === xt && ((ht & 2) === 0 && (Pl |= l), Dt === 4 && zl(t, it, ye, !1)), je(t))
    }

    function sd(t, e, l) {
        if ((ht & 6) !== 0) throw Error(f(327));
        var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Xa(t, e),
            n = a ? fp(t, e) : Sf(t, e, !0),
            u = a;
        do {
            if (n === 0) {
                Ca && !a && zl(t, e, 0, !1);
                break
            } else {
                if (l = t.current.alternate, u && !ip(l)) {
                    n = Sf(t, e, !1), u = !1;
                    continue
                }
                if (n === 2) {
                    if (u = e, t.errorRecoveryDisabledLanes & u) var o = 0;
                    else o = t.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
                    if (o !== 0) {
                        e = o;
                        t: {
                            var m = t;n = Tn;
                            var S = m.current.memoizedState.isDehydrated;
                            if (S && (Ma(m, o).flags |= 256), o = Sf(m, o, !1), o !== 2) {
                                if (df && !S) {
                                    m.errorRecoveryDisabledLanes |= u, Pl |= u, n = 4;
                                    break t
                                }
                                u = ce, ce = n, u !== null && (ce === null ? ce = u : ce.push.apply(ce, u))
                            }
                            n = o
                        }
                        if (u = !1, n !== 2) continue
                    }
                }
                if (n === 1) {
                    Ma(t, 0), zl(t, e, 0, !0);
                    break
                }
                t: {
                    switch (a = t, u = n, u) {
                        case 0:
                        case 1:
                            throw Error(f(345));
                        case 4:
                            if ((e & 4194048) !== e) break;
                        case 6:
                            zl(a, e, ye, !xl);
                            break t;
                        case 2:
                            ce = null;
                            break;
                        case 3:
                        case 5:
                            break;
                        default:
                            throw Error(f(329))
                    }
                    if ((e & 62914560) === e && (n = Vu + 300 - se(), 10 < n)) {
                        if (zl(a, e, ye, !xl), tu(a, 0, !0) !== 0) break t;
                        nl = e, a.timeoutHandle = Yd(rd.bind(null, a, l, ce, Xu, mf, e, ye, Pl, _a, xl, u, "Throttled", -0, 0), n);
                        break t
                    }
                    rd(a, l, ce, Xu, mf, e, ye, Pl, _a, xl, u, null, -0, 0)
                }
            }
            break
        } while (!0);
        je(t)
    }

    function rd(t, e, l, a, n, u, o, m, S, z, M, w, A, C) {
        if (t.timeoutHandle = -1, w = e.subtreeFlags, w & 8192 || (w & 16785408) === 16785408) {
            w = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: Qe
            }, ld(e, u, w);
            var X = (u & 62914560) === u ? Vu - se() : (u & 4194048) === u ? id - se() : 0;
            if (X = Xp(w, X), X !== null) {
                nl = u, t.cancelPendingCommit = X(vd.bind(null, t, e, u, l, a, n, o, m, S, M, w, null, A, C)), zl(t, u, o, !z);
                return
            }
        }
        vd(t, e, u, l, a, n, o, m, S)
    }

    function ip(t) {
        for (var e = t;;) {
            var l = e.tag;
            if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
                for (var a = 0; a < l.length; a++) {
                    var n = l[a],
                        u = n.getSnapshot;
                    n = n.value;
                    try {
                        if (!de(u(), n)) return !1
                    } catch {
                        return !1
                    }
                }
            if (l = e.child, e.subtreeFlags & 16384 && l !== null) l.return = e, e = l;
            else {
                if (e === t) break;
                for (; e.sibling === null;) {
                    if (e.return === null || e.return === t) return !0;
                    e = e.return
                }
                e.sibling.return = e.return, e = e.sibling
            }
        }
        return !0
    }

    function zl(t, e, l, a) {
        e &= ~hf, e &= ~Pl, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
        for (var n = e; 0 < n;) {
            var u = 31 - oe(n),
                o = 1 << u;
            a[u] = -1, n &= ~o
        }
        l !== 0 && Ss(t, l, e)
    }

    function Zu() {
        return (ht & 6) === 0 ? (zn(0), !1) : !0
    }

    function vf() {
        if (at !== null) {
            if (yt === 0) var t = at.return;
            else t = at, Je = Ql = null, Uc(t), Ea = null, fn = 0, t = at;
            for (; t !== null;) Go(t.alternate, t), t = t.return;
            at = null
        }
    }

    function Ma(t, e) {
        var l = t.timeoutHandle;
        l !== -1 && (t.timeoutHandle = -1, zp(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), nl = 0, vf(), xt = t, at = l = Ze(t.current, null), it = e, yt = 0, pe = null, xl = !1, Ca = Xa(t, e), df = !1, _a = ye = hf = Pl = Ol = Dt = 0, ce = Tn = null, mf = !1, (e & 8) !== 0 && (e |= e & 32);
        var a = t.entangledLanes;
        if (a !== 0)
            for (t = t.entanglements, a &= e; 0 < a;) {
                var n = 31 - oe(a),
                    u = 1 << n;
                e |= t[n], a &= ~u
            }
        return al = e, du(), l
    }

    function od(t, e) {
        tt = null, D.H = pn, e === ba || e === bu ? (e = zr(), yt = 3) : e === Ec ? (e = zr(), yt = 4) : yt = e === kc ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, pe = e, at === null && (Dt = 1, Lu(t, Oe(e, t.current)))
    }

    function dd() {
        var t = me.current;
        return t === null ? !0 : (it & 4194048) === it ? Ae === null : (it & 62914560) === it || (it & 536870912) !== 0 ? t === Ae : !1
    }

    function hd() {
        var t = D.H;
        return D.H = pn, t === null ? pn : t
    }

    function md() {
        var t = D.A;
        return D.A = np, t
    }

    function Ku() {
        Dt = 4, xl || (it & 4194048) !== it && me.current !== null || (Ca = !0), (Ol & 134217727) === 0 && (Pl & 134217727) === 0 || xt === null || zl(xt, it, ye, !1)
    }

    function Sf(t, e, l) {
        var a = ht;
        ht |= 2;
        var n = hd(),
            u = md();
        (xt !== t || it !== e) && (Xu = null, Ma(t, e)), e = !1;
        var o = Dt;
        t: do try {
                if (yt !== 0 && at !== null) {
                    var m = at,
                        S = pe;
                    switch (yt) {
                        case 8:
                            vf(), o = 6;
                            break t;
                        case 3:
                        case 2:
                        case 9:
                        case 6:
                            me.current === null && (e = !0);
                            var z = yt;
                            if (yt = 0, pe = null, Na(t, m, S, z), l && Ca) {
                                o = 0;
                                break t
                            }
                            break;
                        default:
                            z = yt, yt = 0, pe = null, Na(t, m, S, z)
                    }
                }
                cp(), o = Dt;
                break
            } catch (M) {
                od(t, M)
            }
            while (!0);
            return e && t.shellSuspendCounter++, Je = Ql = null, ht = a, D.H = n, D.A = u, at === null && (xt = null, it = 0, du()), o
    }

    function cp() {
        for (; at !== null;) gd(at)
    }

    function fp(t, e) {
        var l = ht;
        ht |= 2;
        var a = hd(),
            n = md();
        xt !== t || it !== e ? (Xu = null, Qu = se() + 500, Ma(t, e)) : Ca = Xa(t, e);
        t: do try {
                if (yt !== 0 && at !== null) {
                    e = at;
                    var u = pe;
                    e: switch (yt) {
                        case 1:
                            yt = 0, pe = null, Na(t, e, u, 1);
                            break;
                        case 2:
                        case 9:
                            if (Tr(u)) {
                                yt = 0, pe = null, pd(e);
                                break
                            }
                            e = function() {
                                yt !== 2 && yt !== 9 || xt !== t || (yt = 7), je(t)
                            }, u.then(e, e);
                            break t;
                        case 3:
                            yt = 7;
                            break t;
                        case 4:
                            yt = 5;
                            break t;
                        case 7:
                            Tr(u) ? (yt = 0, pe = null, pd(e)) : (yt = 0, pe = null, Na(t, e, u, 7));
                            break;
                        case 5:
                            var o = null;
                            switch (at.tag) {
                                case 26:
                                    o = at.memoizedState;
                                case 5:
                                case 27:
                                    var m = at;
                                    if (o ? eh(o) : m.stateNode.complete) {
                                        yt = 0, pe = null;
                                        var S = m.sibling;
                                        if (S !== null) at = S;
                                        else {
                                            var z = m.return;
                                            z !== null ? (at = z, Ju(z)) : at = null
                                        }
                                        break e
                                    }
                            }
                            yt = 0, pe = null, Na(t, e, u, 5);
                            break;
                        case 6:
                            yt = 0, pe = null, Na(t, e, u, 6);
                            break;
                        case 8:
                            vf(), Dt = 6;
                            break t;
                        default:
                            throw Error(f(462))
                    }
                }
                sp();
                break
            } catch (M) {
                od(t, M)
            }
            while (!0);
            return Je = Ql = null, D.H = a, D.A = n, ht = l, at !== null ? 0 : (xt = null, it = 0, du(), Dt)
    }

    function sp() {
        for (; at !== null && !Nm();) gd(at)
    }

    function gd(t) {
        var e = qo(t.alternate, t, al);
        t.memoizedProps = t.pendingProps, e === null ? Ju(t) : at = e
    }

    function pd(t) {
        var e = t,
            l = e.alternate;
        switch (e.tag) {
            case 15:
            case 0:
                e = Uo(l, e, e.pendingProps, e.type, void 0, it);
                break;
            case 11:
                e = Uo(l, e, e.pendingProps, e.type.render, e.ref, it);
                break;
            case 5:
                Uc(e);
            default:
                Go(l, e), e = at = hr(e, al), e = qo(l, e, al)
        }
        t.memoizedProps = t.pendingProps, e === null ? Ju(t) : at = e
    }

    function Na(t, e, l, a) {
        Je = Ql = null, Uc(e), Ea = null, fn = 0;
        var n = e.return;
        try {
            if (Wg(t, n, e, l, it)) {
                Dt = 1, Lu(t, Oe(l, t.current)), at = null;
                return
            }
        } catch (u) {
            if (n !== null) throw at = n, u;
            Dt = 1, Lu(t, Oe(l, t.current)), at = null;
            return
        }
        e.flags & 32768 ? (st || a === 1 ? t = !0 : Ca || (it & 536870912) !== 0 ? t = !1 : (xl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = me.current, a !== null && a.tag === 13 && (a.flags |= 16384))), yd(e, t)) : Ju(e)
    }

    function Ju(t) {
        var e = t;
        do {
            if ((e.flags & 32768) !== 0) {
                yd(e, xl);
                return
            }
            t = e.return;
            var l = tp(e.alternate, e, al);
            if (l !== null) {
                at = l;
                return
            }
            if (e = e.sibling, e !== null) {
                at = e;
                return
            }
            at = e = t
        } while (e !== null);
        Dt === 0 && (Dt = 5)
    }

    function yd(t, e) {
        do {
            var l = ep(t.alternate, t);
            if (l !== null) {
                l.flags &= 32767, at = l;
                return
            }
            if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
                at = t;
                return
            }
            at = t = l
        } while (t !== null);
        Dt = 6, at = null
    }

    function vd(t, e, l, a, n, u, o, m, S) {
        t.cancelPendingCommit = null;
        do $u(); while (qt !== 0);
        if ((ht & 6) !== 0) throw Error(f(327));
        if (e !== null) {
            if (e === t.current) throw Error(f(177));
            if (u = e.lanes | e.childLanes, u |= ic, Vm(t, l, u, o, m, S), t === xt && (at = xt = null, it = 0), Da = e, Rl = t, nl = l, gf = u, pf = n, cd = a, (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, hp(Fn, function() {
                    return Od(), null
                })) : (t.callbackNode = null, t.callbackPriority = 0), a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
                a = D.T, D.T = null, n = B.p, B.p = 2, o = ht, ht |= 4;
                try {
                    lp(t, e, l)
                } finally {
                    ht = o, B.p = n, D.T = a
                }
            }
            qt = 1, Sd(), bd(), Ed()
        }
    }

    function Sd() {
        if (qt === 1) {
            qt = 0;
            var t = Rl,
                e = Da,
                l = (e.flags & 13878) !== 0;
            if ((e.subtreeFlags & 13878) !== 0 || l) {
                l = D.T, D.T = null;
                var a = B.p;
                B.p = 2;
                var n = ht;
                ht |= 4;
                try {
                    Io(e, t);
                    var u = Mf,
                        o = nr(t.containerInfo),
                        m = u.focusedElem,
                        S = u.selectionRange;
                    if (o !== m && m && m.ownerDocument && ar(m.ownerDocument.documentElement, m)) {
                        if (S !== null && ec(m)) {
                            var z = S.start,
                                M = S.end;
                            if (M === void 0 && (M = z), "selectionStart" in m) m.selectionStart = z, m.selectionEnd = Math.min(M, m.value.length);
                            else {
                                var w = m.ownerDocument || document,
                                    A = w && w.defaultView || window;
                                if (A.getSelection) {
                                    var C = A.getSelection(),
                                        X = m.textContent.length,
                                        k = Math.min(S.start, X),
                                        Et = S.end === void 0 ? k : Math.min(S.end, X);
                                    !C.extend && k > Et && (o = Et, Et = k, k = o);
                                    var O = lr(m, k),
                                        x = lr(m, Et);
                                    if (O && x && (C.rangeCount !== 1 || C.anchorNode !== O.node || C.anchorOffset !== O.offset || C.focusNode !== x.node || C.focusOffset !== x.offset)) {
                                        var R = w.createRange();
                                        R.setStart(O.node, O.offset), C.removeAllRanges(), k > Et ? (C.addRange(R), C.extend(x.node, x.offset)) : (R.setEnd(x.node, x.offset), C.addRange(R))
                                    }
                                }
                            }
                        }
                        for (w = [], C = m; C = C.parentNode;) C.nodeType === 1 && w.push({
                            element: C,
                            left: C.scrollLeft,
                            top: C.scrollTop
                        });
                        for (typeof m.focus == "function" && m.focus(), m = 0; m < w.length; m++) {
                            var H = w[m];
                            H.element.scrollLeft = H.left, H.element.scrollTop = H.top
                        }
                    }
                    ii = !!Df, Mf = Df = null
                } finally {
                    ht = n, B.p = a, D.T = l
                }
            }
            t.current = e, qt = 2
        }
    }

    function bd() {
        if (qt === 2) {
            qt = 0;
            var t = Rl,
                e = Da,
                l = (e.flags & 8772) !== 0;
            if ((e.subtreeFlags & 8772) !== 0 || l) {
                l = D.T, D.T = null;
                var a = B.p;
                B.p = 2;
                var n = ht;
                ht |= 4;
                try {
                    $o(t, e.alternate, e)
                } finally {
                    ht = n, B.p = a, D.T = l
                }
            }
            qt = 3
        }
    }

    function Ed() {
        if (qt === 4 || qt === 3) {
            qt = 0, Um();
            var t = Rl,
                e = Da,
                l = nl,
                a = cd;
            (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? qt = 5 : (qt = 0, Da = Rl = null, xd(t, t.pendingLanes));
            var n = t.pendingLanes;
            if (n === 0 && (Tl = null), wi(l), e = e.stateNode, re && typeof re.onCommitFiberRoot == "function") try {
                re.onCommitFiberRoot(Qa, e, void 0, (e.current.flags & 128) === 128)
            } catch {}
            if (a !== null) {
                e = D.T, n = B.p, B.p = 2, D.T = null;
                try {
                    for (var u = t.onRecoverableError, o = 0; o < a.length; o++) {
                        var m = a[o];
                        u(m.value, {
                            componentStack: m.stack
                        })
                    }
                } finally {
                    D.T = e, B.p = n
                }
            }(nl & 3) !== 0 && $u(), je(t), n = t.pendingLanes, (l & 261930) !== 0 && (n & 42) !== 0 ? t === yf ? Rn++ : (Rn = 0, yf = t) : Rn = 0, zn(0)
        }
    }

    function xd(t, e) {
        (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, un(e)))
    }

    function $u() {
        return Sd(), bd(), Ed(), Od()
    }

    function Od() {
        if (qt !== 5) return !1;
        var t = Rl,
            e = gf;
        gf = 0;
        var l = wi(nl),
            a = D.T,
            n = B.p;
        try {
            B.p = 32 > l ? 32 : l, D.T = null, l = pf, pf = null;
            var u = Rl,
                o = nl;
            if (qt = 0, Da = Rl = null, nl = 0, (ht & 6) !== 0) throw Error(f(331));
            var m = ht;
            if (ht |= 4, nd(u.current), ed(u, u.current, o, l), ht = m, zn(0, !1), re && typeof re.onPostCommitFiberRoot == "function") try {
                re.onPostCommitFiberRoot(Qa, u)
            } catch {}
            return !0
        } finally {
            B.p = n, D.T = a, xd(t, e)
        }
    }

    function Td(t, e, l) {
        e = Oe(l, e), e = $c(t.stateNode, e, 2), t = vl(t, e, 2), t !== null && (Za(t, 2), je(t))
    }

    function vt(t, e, l) {
        if (t.tag === 3) Td(t, t, l);
        else
            for (; e !== null;) {
                if (e.tag === 3) {
                    Td(e, t, l);
                    break
                } else if (e.tag === 1) {
                    var a = e.stateNode;
                    if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Tl === null || !Tl.has(a))) {
                        t = Oe(l, t), l = Ro(2), a = vl(e, l, 2), a !== null && (zo(l, a, e, t), Za(a, 2), je(a));
                        break
                    }
                }
                e = e.return
            }
    }

    function bf(t, e, l) {
        var a = t.pingCache;
        if (a === null) {
            a = t.pingCache = new up;
            var n = new Set;
            a.set(e, n)
        } else n = a.get(e), n === void 0 && (n = new Set, a.set(e, n));
        n.has(l) || (df = !0, n.add(l), t = rp.bind(null, t, e, l), e.then(t, t))
    }

    function rp(t, e, l) {
        var a = t.pingCache;
        a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, xt === t && (it & l) === l && (Dt === 4 || Dt === 3 && (it & 62914560) === it && 300 > se() - Vu ? (ht & 2) === 0 && Ma(t, 0) : hf |= l, _a === it && (_a = 0)), je(t)
    }

    function Rd(t, e) {
        e === 0 && (e = vs()), t = Yl(t, e), t !== null && (Za(t, e), je(t))
    }

    function op(t) {
        var e = t.memoizedState,
            l = 0;
        e !== null && (l = e.retryLane), Rd(t, l)
    }

    function dp(t, e) {
        var l = 0;
        switch (t.tag) {
            case 31:
            case 13:
                var a = t.stateNode,
                    n = t.memoizedState;
                n !== null && (l = n.retryLane);
                break;
            case 19:
                a = t.stateNode;
                break;
            case 22:
                a = t.stateNode._retryCache;
                break;
            default:
                throw Error(f(314))
        }
        a !== null && a.delete(e), Rd(t, l)
    }

    function hp(t, e) {
        return Ni(t, e)
    }
    var ku = null,
        Ua = null,
        Ef = !1,
        Fu = !1,
        xf = !1,
        Al = 0;

    function je(t) {
        t !== Ua && t.next === null && (Ua === null ? ku = Ua = t : Ua = Ua.next = t), Fu = !0, Ef || (Ef = !0, gp())
    }

    function zn(t, e) {
        if (!xf && Fu) {
            xf = !0;
            do
                for (var l = !1, a = ku; a !== null;) {
                    if (t !== 0) {
                        var n = a.pendingLanes;
                        if (n === 0) var u = 0;
                        else {
                            var o = a.suspendedLanes,
                                m = a.pingedLanes;
                            u = (1 << 31 - oe(42 | t) + 1) - 1, u &= n & ~(o & ~m), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0
                        }
                        u !== 0 && (l = !0, _d(a, u))
                    } else u = it, u = tu(a, a === xt ? u : 0, a.cancelPendingCommit !== null || a.timeoutHandle !== -1), (u & 3) === 0 || Xa(a, u) || (l = !0, _d(a, u));
                    a = a.next
                }
            while (l);
            xf = !1
        }
    }

    function mp() {
        zd()
    }

    function zd() {
        Fu = Ef = !1;
        var t = 0;
        Al !== 0 && Rp() && (t = Al);
        for (var e = se(), l = null, a = ku; a !== null;) {
            var n = a.next,
                u = Ad(a, e);
            u === 0 ? (a.next = null, l === null ? ku = n : l.next = n, n === null && (Ua = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Fu = !0)), a = n
        }
        qt !== 0 && qt !== 5 || zn(t), Al !== 0 && (Al = 0)
    }

    function Ad(t, e) {
        for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u;) {
            var o = 31 - oe(u),
                m = 1 << o,
                S = n[o];
            S === -1 ? ((m & l) === 0 || (m & a) !== 0) && (n[o] = Gm(m, e)) : S <= e && (t.expiredLanes |= m), u &= ~m
        }
        if (e = xt, l = it, l = tu(t, t === e ? l : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), a = t.callbackNode, l === 0 || t === e && (yt === 2 || yt === 9) || t.cancelPendingCommit !== null) return a !== null && a !== null && Ui(a), t.callbackNode = null, t.callbackPriority = 0;
        if ((l & 3) === 0 || Xa(t, l)) {
            if (e = l & -l, e === t.callbackPriority) return e;
            switch (a !== null && Ui(a), wi(l)) {
                case 2:
                case 8:
                    l = ps;
                    break;
                case 32:
                    l = Fn;
                    break;
                case 268435456:
                    l = ys;
                    break;
                default:
                    l = Fn
            }
            return a = Cd.bind(null, t), l = Ni(l, a), t.callbackPriority = e, t.callbackNode = l, e
        }
        return a !== null && a !== null && Ui(a), t.callbackPriority = 2, t.callbackNode = null, 2
    }

    function Cd(t, e) {
        if (qt !== 0 && qt !== 5) return t.callbackNode = null, t.callbackPriority = 0, null;
        var l = t.callbackNode;
        if ($u() && t.callbackNode !== l) return null;
        var a = it;
        return a = tu(t, t === xt ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), a === 0 ? null : (sd(t, a, e), Ad(t, se()), t.callbackNode != null && t.callbackNode === l ? Cd.bind(null, t) : null)
    }

    function _d(t, e) {
        if ($u()) return null;
        sd(t, e, !0)
    }

    function gp() {
        Ap(function() {
            (ht & 6) !== 0 ? Ni(gs, mp) : zd()
        })
    }

    function Of() {
        if (Al === 0) {
            var t = va;
            t === 0 && (t = Wn, Wn <<= 1, (Wn & 261888) === 0 && (Wn = 256)), Al = t
        }
        return Al
    }

    function Dd(t) {
        return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : nu("" + t)
    }

    function Md(t, e) {
        var l = e.ownerDocument.createElement("input");
        return l.name = e.name, l.value = e.value, t.id && l.setAttribute("form", t.id), e.parentNode.insertBefore(l, e), t = new FormData(t), l.parentNode.removeChild(l), t
    }

    function pp(t, e, l, a, n) {
        if (e === "submit" && l && l.stateNode === n) {
            var u = Dd((n[le] || null).action),
                o = a.submitter;
            o && (e = (e = o[le] || null) ? Dd(e.formAction) : o.getAttribute("formAction"), e !== null && (u = e, o = null));
            var m = new fu("action", "action", null, a, n);
            t.push({
                event: m,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (a.defaultPrevented) {
                            if (Al !== 0) {
                                var S = o ? Md(n, o) : new FormData(n);
                                Vc(l, {
                                    pending: !0,
                                    data: S,
                                    method: n.method,
                                    action: u
                                }, null, S)
                            }
                        } else typeof u == "function" && (m.preventDefault(), S = o ? Md(n, o) : new FormData(n), Vc(l, {
                            pending: !0,
                            data: S,
                            method: n.method,
                            action: u
                        }, u, S))
                    },
                    currentTarget: n
                }]
            })
        }
    }
    for (var Tf = 0; Tf < uc.length; Tf++) {
        var Rf = uc[Tf],
            yp = Rf.toLowerCase(),
            vp = Rf[0].toUpperCase() + Rf.slice(1);
        Me(yp, "on" + vp)
    }
    Me(cr, "onAnimationEnd"), Me(fr, "onAnimationIteration"), Me(sr, "onAnimationStart"), Me("dblclick", "onDoubleClick"), Me("focusin", "onFocus"), Me("focusout", "onBlur"), Me(Lg, "onTransitionRun"), Me(Hg, "onTransitionStart"), Me(wg, "onTransitionCancel"), Me(rr, "onTransitionEnd"), na("onMouseEnter", ["mouseout", "mouseover"]), na("onMouseLeave", ["mouseout", "mouseover"]), na("onPointerEnter", ["pointerout", "pointerover"]), na("onPointerLeave", ["pointerout", "pointerover"]), wl("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), wl("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), wl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), wl("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), wl("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), wl("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var An = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
        Sp = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(An));

    function Nd(t, e) {
        e = (e & 4) !== 0;
        for (var l = 0; l < t.length; l++) {
            var a = t[l],
                n = a.event;
            a = a.listeners;
            t: {
                var u = void 0;
                if (e)
                    for (var o = a.length - 1; 0 <= o; o--) {
                        var m = a[o],
                            S = m.instance,
                            z = m.currentTarget;
                        if (m = m.listener, S !== u && n.isPropagationStopped()) break t;
                        u = m, n.currentTarget = z;
                        try {
                            u(n)
                        } catch (M) {
                            ou(M)
                        }
                        n.currentTarget = null, u = S
                    } else
                        for (o = 0; o < a.length; o++) {
                            if (m = a[o], S = m.instance, z = m.currentTarget, m = m.listener, S !== u && n.isPropagationStopped()) break t;
                            u = m, n.currentTarget = z;
                            try {
                                u(n)
                            } catch (M) {
                                ou(M)
                            }
                            n.currentTarget = null, u = S
                        }
            }
        }
    }

    function nt(t, e) {
        var l = e[Bi];
        l === void 0 && (l = e[Bi] = new Set);
        var a = t + "__bubble";
        l.has(a) || (Ud(e, t, 2, !1), l.add(a))
    }

    function zf(t, e, l) {
        var a = 0;
        e && (a |= 4), Ud(l, t, a, e)
    }
    var Wu = "_reactListening" + Math.random().toString(36).slice(2);

    function Af(t) {
        if (!t[Wu]) {
            t[Wu] = !0, Rs.forEach(function(l) {
                l !== "selectionchange" && (Sp.has(l) || zf(l, !1, t), zf(l, !0, t))
            });
            var e = t.nodeType === 9 ? t : t.ownerDocument;
            e === null || e[Wu] || (e[Wu] = !0, zf("selectionchange", !1, e))
        }
    }

    function Ud(t, e, l, a) {
        switch (fh(e)) {
            case 2:
                var n = Jp;
                break;
            case 8:
                n = $p;
                break;
            default:
                n = Vf
        }
        l = n.bind(null, e, l, t), n = void 0, !Ki || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
            capture: !0,
            passive: n
        }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
            passive: n
        }) : t.addEventListener(e, l, !1)
    }

    function Cf(t, e, l, a, n) {
        var u = a;
        if ((e & 1) === 0 && (e & 2) === 0 && a !== null) t: for (;;) {
            if (a === null) return;
            var o = a.tag;
            if (o === 3 || o === 4) {
                var m = a.stateNode.containerInfo;
                if (m === n) break;
                if (o === 4)
                    for (o = a.return; o !== null;) {
                        var S = o.tag;
                        if ((S === 3 || S === 4) && o.stateNode.containerInfo === n) return;
                        o = o.return
                    }
                for (; m !== null;) {
                    if (o = ea(m), o === null) return;
                    if (S = o.tag, S === 5 || S === 6 || S === 26 || S === 27) {
                        a = u = o;
                        continue t
                    }
                    m = m.parentNode
                }
            }
            a = a.return
        }
        Bs(function() {
            var z = u,
                M = Xi(l),
                w = [];
            t: {
                var A = or.get(t);
                if (A !== void 0) {
                    var C = fu,
                        X = t;
                    switch (t) {
                        case "keypress":
                            if (iu(l) === 0) break t;
                        case "keydown":
                        case "keyup":
                            C = dg;
                            break;
                        case "focusin":
                            X = "focus", C = Fi;
                            break;
                        case "focusout":
                            X = "blur", C = Fi;
                            break;
                        case "beforeblur":
                        case "afterblur":
                            C = Fi;
                            break;
                        case "click":
                            if (l.button === 2) break t;
                        case "auxclick":
                        case "dblclick":
                        case "mousedown":
                        case "mousemove":
                        case "mouseup":
                        case "mouseout":
                        case "mouseover":
                        case "contextmenu":
                            C = Ys;
                            break;
                        case "drag":
                        case "dragend":
                        case "dragenter":
                        case "dragexit":
                        case "dragleave":
                        case "dragover":
                        case "dragstart":
                        case "drop":
                            C = tg;
                            break;
                        case "touchcancel":
                        case "touchend":
                        case "touchmove":
                        case "touchstart":
                            C = gg;
                            break;
                        case cr:
                        case fr:
                        case sr:
                            C = ag;
                            break;
                        case rr:
                            C = yg;
                            break;
                        case "scroll":
                        case "scrollend":
                            C = Pm;
                            break;
                        case "wheel":
                            C = Sg;
                            break;
                        case "copy":
                        case "cut":
                        case "paste":
                            C = ug;
                            break;
                        case "gotpointercapture":
                        case "lostpointercapture":
                        case "pointercancel":
                        case "pointerdown":
                        case "pointermove":
                        case "pointerout":
                        case "pointerover":
                        case "pointerup":
                            C = Vs;
                            break;
                        case "toggle":
                        case "beforetoggle":
                            C = Eg
                    }
                    var k = (e & 4) !== 0,
                        Et = !k && (t === "scroll" || t === "scrollend"),
                        O = k ? A !== null ? A + "Capture" : null : A;
                    k = [];
                    for (var x = z, R; x !== null;) {
                        var H = x;
                        if (R = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || R === null || O === null || (H = $a(x, O), H != null && k.push(Cn(x, H, R))), Et) break;
                        x = x.return
                    }
                    0 < k.length && (A = new C(A, X, null, l, M), w.push({
                        event: A,
                        listeners: k
                    }))
                }
            }
            if ((e & 7) === 0) {
                t: {
                    if (A = t === "mouseover" || t === "pointerover", C = t === "mouseout" || t === "pointerout", A && l !== Qi && (X = l.relatedTarget || l.fromElement) && (ea(X) || X[ta])) break t;
                    if ((C || A) && (A = M.window === M ? M : (A = M.ownerDocument) ? A.defaultView || A.parentWindow : window, C ? (X = l.relatedTarget || l.toElement, C = z, X = X ? ea(X) : null, X !== null && (Et = d(X), k = X.tag, X !== Et || k !== 5 && k !== 27 && k !== 6) && (X = null)) : (C = null, X = z), C !== X)) {
                        if (k = Ys, H = "onMouseLeave", O = "onMouseEnter", x = "mouse", (t === "pointerout" || t === "pointerover") && (k = Vs, H = "onPointerLeave", O = "onPointerEnter", x = "pointer"), Et = C == null ? A : Ja(C), R = X == null ? A : Ja(X), A = new k(H, x + "leave", C, l, M), A.target = Et, A.relatedTarget = R, H = null, ea(M) === z && (k = new k(O, x + "enter", X, l, M), k.target = R, k.relatedTarget = Et, H = k), Et = H, C && X) e: {
                            for (k = bp, O = C, x = X, R = 0, H = O; H; H = k(H)) R++;H = 0;
                            for (var J = x; J; J = k(J)) H++;
                            for (; 0 < R - H;) O = k(O),
                            R--;
                            for (; 0 < H - R;) x = k(x),
                            H--;
                            for (; R--;) {
                                if (O === x || x !== null && O === x.alternate) {
                                    k = O;
                                    break e
                                }
                                O = k(O), x = k(x)
                            }
                            k = null
                        }
                        else k = null;
                        C !== null && Ld(w, A, C, k, !1), X !== null && Et !== null && Ld(w, Et, X, k, !0)
                    }
                }
                t: {
                    if (A = z ? Ja(z) : window, C = A.nodeName && A.nodeName.toLowerCase(), C === "select" || C === "input" && A.type === "file") var ot = Fs;
                    else if ($s(A))
                        if (Ws) ot = Mg;
                        else {
                            ot = _g;
                            var Z = Cg
                        }
                    else C = A.nodeName,
                    !C || C.toLowerCase() !== "input" || A.type !== "checkbox" && A.type !== "radio" ? z && Vi(z.elementType) && (ot = Fs) : ot = Dg;
                    if (ot && (ot = ot(t, z))) {
                        ks(w, ot, l, M);
                        break t
                    }
                    Z && Z(t, A, z),
                    t === "focusout" && z && A.type === "number" && z.memoizedProps.value != null && Gi(A, "number", A.value)
                }
                switch (Z = z ? Ja(z) : window, t) {
                    case "focusin":
                        ($s(Z) || Z.contentEditable === "true") && (ra = Z, lc = z, ln = null);
                        break;
                    case "focusout":
                        ln = lc = ra = null;
                        break;
                    case "mousedown":
                        ac = !0;
                        break;
                    case "contextmenu":
                    case "mouseup":
                    case "dragend":
                        ac = !1, ur(w, l, M);
                        break;
                    case "selectionchange":
                        if (Ug) break;
                    case "keydown":
                    case "keyup":
                        ur(w, l, M)
                }
                var et;
                if (Pi) t: {
                    switch (t) {
                        case "compositionstart":
                            var ct = "onCompositionStart";
                            break t;
                        case "compositionend":
                            ct = "onCompositionEnd";
                            break t;
                        case "compositionupdate":
                            ct = "onCompositionUpdate";
                            break t
                    }
                    ct = void 0
                }
                else sa ? Ks(t, l) && (ct = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (ct = "onCompositionStart");ct && (Qs && l.locale !== "ko" && (sa || ct !== "onCompositionStart" ? ct === "onCompositionEnd" && sa && (et = js()) : (ol = M, Ji = "value" in ol ? ol.value : ol.textContent, sa = !0)), Z = Pu(z, ct), 0 < Z.length && (ct = new Gs(ct, t, null, l, M), w.push({
                    event: ct,
                    listeners: Z
                }), et ? ct.data = et : (et = Js(l), et !== null && (ct.data = et)))),
                (et = Og ? Tg(t, l) : Rg(t, l)) && (ct = Pu(z, "onBeforeInput"), 0 < ct.length && (Z = new Gs("onBeforeInput", "beforeinput", null, l, M), w.push({
                    event: Z,
                    listeners: ct
                }), Z.data = et)),
                pp(w, t, z, l, M)
            }
            Nd(w, e)
        })
    }

    function Cn(t, e, l) {
        return {
            instance: t,
            listener: e,
            currentTarget: l
        }
    }

    function Pu(t, e) {
        for (var l = e + "Capture", a = []; t !== null;) {
            var n = t,
                u = n.stateNode;
            if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = $a(t, l), n != null && a.unshift(Cn(t, n, u)), n = $a(t, e), n != null && a.push(Cn(t, n, u))), t.tag === 3) return a;
            t = t.return
        }
        return []
    }

    function bp(t) {
        if (t === null) return null;
        do t = t.return; while (t && t.tag !== 5 && t.tag !== 27);
        return t || null
    }

    function Ld(t, e, l, a, n) {
        for (var u = e._reactName, o = []; l !== null && l !== a;) {
            var m = l,
                S = m.alternate,
                z = m.stateNode;
            if (m = m.tag, S !== null && S === a) break;
            m !== 5 && m !== 26 && m !== 27 || z === null || (S = z, n ? (z = $a(l, u), z != null && o.unshift(Cn(l, z, S))) : n || (z = $a(l, u), z != null && o.push(Cn(l, z, S)))), l = l.return
        }
        o.length !== 0 && t.push({
            event: e,
            listeners: o
        })
    }
    var Ep = /\r\n?/g,
        xp = /\u0000|\uFFFD/g;

    function Hd(t) {
        return (typeof t == "string" ? t : "" + t).replace(Ep, `
`).replace(xp, "")
    }

    function wd(t, e) {
        return e = Hd(e), Hd(t) === e
    }

    function bt(t, e, l, a, n, u) {
        switch (l) {
            case "children":
                typeof a == "string" ? e === "body" || e === "textarea" && a === "" || ia(t, a) : (typeof a == "number" || typeof a == "bigint") && e !== "body" && ia(t, "" + a);
                break;
            case "className":
                lu(t, "class", a);
                break;
            case "tabIndex":
                lu(t, "tabindex", a);
                break;
            case "dir":
            case "role":
            case "viewBox":
            case "width":
            case "height":
                lu(t, l, a);
                break;
            case "style":
                Hs(t, a, u);
                break;
            case "data":
                if (e !== "object") {
                    lu(t, "data", a);
                    break
                }
            case "src":
            case "href":
                if (a === "" && (e !== "a" || l !== "href")) {
                    t.removeAttribute(l);
                    break
                }
                if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
                    t.removeAttribute(l);
                    break
                }
                a = nu("" + a), t.setAttribute(l, a);
                break;
            case "action":
            case "formAction":
                if (typeof a == "function") {
                    t.setAttribute(l, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                    break
                } else typeof u == "function" && (l === "formAction" ? (e !== "input" && bt(t, e, "name", n.name, n, null), bt(t, e, "formEncType", n.formEncType, n, null), bt(t, e, "formMethod", n.formMethod, n, null), bt(t, e, "formTarget", n.formTarget, n, null)) : (bt(t, e, "encType", n.encType, n, null), bt(t, e, "method", n.method, n, null), bt(t, e, "target", n.target, n, null)));
                if (a == null || typeof a == "symbol" || typeof a == "boolean") {
                    t.removeAttribute(l);
                    break
                }
                a = nu("" + a), t.setAttribute(l, a);
                break;
            case "onClick":
                a != null && (t.onclick = Qe);
                break;
            case "onScroll":
                a != null && nt("scroll", t);
                break;
            case "onScrollEnd":
                a != null && nt("scrollend", t);
                break;
            case "dangerouslySetInnerHTML":
                if (a != null) {
                    if (typeof a != "object" || !("__html" in a)) throw Error(f(61));
                    if (l = a.__html, l != null) {
                        if (n.children != null) throw Error(f(60));
                        t.innerHTML = l
                    }
                }
                break;
            case "multiple":
                t.multiple = a && typeof a != "function" && typeof a != "symbol";
                break;
            case "muted":
                t.muted = a && typeof a != "function" && typeof a != "symbol";
                break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "defaultValue":
            case "defaultChecked":
            case "innerHTML":
            case "ref":
                break;
            case "autoFocus":
                break;
            case "xlinkHref":
                if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
                    t.removeAttribute("xlink:href");
                    break
                }
                l = nu("" + a), t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l);
                break;
            case "contentEditable":
            case "spellCheck":
            case "draggable":
            case "value":
            case "autoReverse":
            case "externalResourcesRequired":
            case "focusable":
            case "preserveAlpha":
                a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "" + a) : t.removeAttribute(l);
                break;
            case "inert":
            case "allowFullScreen":
            case "async":
            case "autoPlay":
            case "controls":
            case "default":
            case "defer":
            case "disabled":
            case "disablePictureInPicture":
            case "disableRemotePlayback":
            case "formNoValidate":
            case "hidden":
            case "loop":
            case "noModule":
            case "noValidate":
            case "open":
            case "playsInline":
            case "readOnly":
            case "required":
            case "reversed":
            case "scoped":
            case "seamless":
            case "itemScope":
                a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
                break;
            case "capture":
            case "download":
                a === !0 ? t.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
                break;
            case "cols":
            case "rows":
            case "size":
            case "span":
                a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(l, a) : t.removeAttribute(l);
                break;
            case "rowSpan":
            case "start":
                a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(l) : t.setAttribute(l, a);
                break;
            case "popover":
                nt("beforetoggle", t), nt("toggle", t), eu(t, "popover", a);
                break;
            case "xlinkActuate":
                Ve(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
                break;
            case "xlinkArcrole":
                Ve(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
                break;
            case "xlinkRole":
                Ve(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
                break;
            case "xlinkShow":
                Ve(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
                break;
            case "xlinkTitle":
                Ve(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
                break;
            case "xlinkType":
                Ve(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
                break;
            case "xmlBase":
                Ve(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
                break;
            case "xmlLang":
                Ve(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
                break;
            case "xmlSpace":
                Ve(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
                break;
            case "is":
                eu(t, "is", a);
                break;
            case "innerText":
            case "textContent":
                break;
            default:
                (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = Fm.get(l) || l, eu(t, l, a))
        }
    }

    function _f(t, e, l, a, n, u) {
        switch (l) {
            case "style":
                Hs(t, a, u);
                break;
            case "dangerouslySetInnerHTML":
                if (a != null) {
                    if (typeof a != "object" || !("__html" in a)) throw Error(f(61));
                    if (l = a.__html, l != null) {
                        if (n.children != null) throw Error(f(60));
                        t.innerHTML = l
                    }
                }
                break;
            case "children":
                typeof a == "string" ? ia(t, a) : (typeof a == "number" || typeof a == "bigint") && ia(t, "" + a);
                break;
            case "onScroll":
                a != null && nt("scroll", t);
                break;
            case "onScrollEnd":
                a != null && nt("scrollend", t);
                break;
            case "onClick":
                a != null && (t.onclick = Qe);
                break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "innerHTML":
            case "ref":
                break;
            case "innerText":
            case "textContent":
                break;
            default:
                if (!zs.hasOwnProperty(l)) t: {
                    if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), e = l.slice(2, n ? l.length - 7 : void 0), u = t[le] || null, u = u != null ? u[l] : null, typeof u == "function" && t.removeEventListener(e, u, n), typeof a == "function")) {
                        typeof u != "function" && u !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(e, a, n);
                        break t
                    }
                    l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : eu(t, l, a)
                }
        }
    }

    function kt(t, e, l) {
        switch (e) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
                break;
            case "img":
                nt("error", t), nt("load", t);
                var a = !1,
                    n = !1,
                    u;
                for (u in l)
                    if (l.hasOwnProperty(u)) {
                        var o = l[u];
                        if (o != null) switch (u) {
                            case "src":
                                a = !0;
                                break;
                            case "srcSet":
                                n = !0;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                throw Error(f(137, e));
                            default:
                                bt(t, e, u, o, l, null)
                        }
                    }
                n && bt(t, e, "srcSet", l.srcSet, l, null), a && bt(t, e, "src", l.src, l, null);
                return;
            case "input":
                nt("invalid", t);
                var m = u = o = n = null,
                    S = null,
                    z = null;
                for (a in l)
                    if (l.hasOwnProperty(a)) {
                        var M = l[a];
                        if (M != null) switch (a) {
                            case "name":
                                n = M;
                                break;
                            case "type":
                                o = M;
                                break;
                            case "checked":
                                S = M;
                                break;
                            case "defaultChecked":
                                z = M;
                                break;
                            case "value":
                                u = M;
                                break;
                            case "defaultValue":
                                m = M;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                if (M != null) throw Error(f(137, e));
                                break;
                            default:
                                bt(t, e, a, M, l, null)
                        }
                    }
                Ms(t, u, m, S, z, o, n, !1);
                return;
            case "select":
                nt("invalid", t), a = o = u = null;
                for (n in l)
                    if (l.hasOwnProperty(n) && (m = l[n], m != null)) switch (n) {
                        case "value":
                            u = m;
                            break;
                        case "defaultValue":
                            o = m;
                            break;
                        case "multiple":
                            a = m;
                        default:
                            bt(t, e, n, m, l, null)
                    }
                e = u, l = o, t.multiple = !!a, e != null ? ua(t, !!a, e, !1) : l != null && ua(t, !!a, l, !0);
                return;
            case "textarea":
                nt("invalid", t), u = n = a = null;
                for (o in l)
                    if (l.hasOwnProperty(o) && (m = l[o], m != null)) switch (o) {
                        case "value":
                            a = m;
                            break;
                        case "defaultValue":
                            n = m;
                            break;
                        case "children":
                            u = m;
                            break;
                        case "dangerouslySetInnerHTML":
                            if (m != null) throw Error(f(91));
                            break;
                        default:
                            bt(t, e, o, m, l, null)
                    }
                Us(t, a, n, u);
                return;
            case "option":
                for (S in l) l.hasOwnProperty(S) && (a = l[S], a != null) && (S === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : bt(t, e, S, a, l, null));
                return;
            case "dialog":
                nt("beforetoggle", t), nt("toggle", t), nt("cancel", t), nt("close", t);
                break;
            case "iframe":
            case "object":
                nt("load", t);
                break;
            case "video":
            case "audio":
                for (a = 0; a < An.length; a++) nt(An[a], t);
                break;
            case "image":
                nt("error", t), nt("load", t);
                break;
            case "details":
                nt("toggle", t);
                break;
            case "embed":
            case "source":
            case "link":
                nt("error", t), nt("load", t);
            case "area":
            case "base":
            case "br":
            case "col":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "track":
            case "wbr":
            case "menuitem":
                for (z in l)
                    if (l.hasOwnProperty(z) && (a = l[z], a != null)) switch (z) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(f(137, e));
                        default:
                            bt(t, e, z, a, l, null)
                    }
                return;
            default:
                if (Vi(e)) {
                    for (M in l) l.hasOwnProperty(M) && (a = l[M], a !== void 0 && _f(t, e, M, a, l, void 0));
                    return
                }
        }
        for (m in l) l.hasOwnProperty(m) && (a = l[m], a != null && bt(t, e, m, a, l, null))
    }

    function Op(t, e, l, a) {
        switch (e) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
                break;
            case "input":
                var n = null,
                    u = null,
                    o = null,
                    m = null,
                    S = null,
                    z = null,
                    M = null;
                for (C in l) {
                    var w = l[C];
                    if (l.hasOwnProperty(C) && w != null) switch (C) {
                        case "checked":
                            break;
                        case "value":
                            break;
                        case "defaultValue":
                            S = w;
                        default:
                            a.hasOwnProperty(C) || bt(t, e, C, null, a, w)
                    }
                }
                for (var A in a) {
                    var C = a[A];
                    if (w = l[A], a.hasOwnProperty(A) && (C != null || w != null)) switch (A) {
                        case "type":
                            u = C;
                            break;
                        case "name":
                            n = C;
                            break;
                        case "checked":
                            z = C;
                            break;
                        case "defaultChecked":
                            M = C;
                            break;
                        case "value":
                            o = C;
                            break;
                        case "defaultValue":
                            m = C;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (C != null) throw Error(f(137, e));
                            break;
                        default:
                            C !== w && bt(t, e, A, C, a, w)
                    }
                }
                Yi(t, o, m, S, z, M, u, n);
                return;
            case "select":
                C = o = m = A = null;
                for (u in l)
                    if (S = l[u], l.hasOwnProperty(u) && S != null) switch (u) {
                        case "value":
                            break;
                        case "multiple":
                            C = S;
                        default:
                            a.hasOwnProperty(u) || bt(t, e, u, null, a, S)
                    }
                for (n in a)
                    if (u = a[n], S = l[n], a.hasOwnProperty(n) && (u != null || S != null)) switch (n) {
                        case "value":
                            A = u;
                            break;
                        case "defaultValue":
                            m = u;
                            break;
                        case "multiple":
                            o = u;
                        default:
                            u !== S && bt(t, e, n, u, a, S)
                    }
                e = m, l = o, a = C, A != null ? ua(t, !!l, A, !1) : !!a != !!l && (e != null ? ua(t, !!l, e, !0) : ua(t, !!l, l ? [] : "", !1));
                return;
            case "textarea":
                C = A = null;
                for (m in l)
                    if (n = l[m], l.hasOwnProperty(m) && n != null && !a.hasOwnProperty(m)) switch (m) {
                        case "value":
                            break;
                        case "children":
                            break;
                        default:
                            bt(t, e, m, null, a, n)
                    }
                for (o in a)
                    if (n = a[o], u = l[o], a.hasOwnProperty(o) && (n != null || u != null)) switch (o) {
                        case "value":
                            A = n;
                            break;
                        case "defaultValue":
                            C = n;
                            break;
                        case "children":
                            break;
                        case "dangerouslySetInnerHTML":
                            if (n != null) throw Error(f(91));
                            break;
                        default:
                            n !== u && bt(t, e, o, n, a, u)
                    }
                Ns(t, A, C);
                return;
            case "option":
                for (var X in l) A = l[X], l.hasOwnProperty(X) && A != null && !a.hasOwnProperty(X) && (X === "selected" ? t.selected = !1 : bt(t, e, X, null, a, A));
                for (S in a) A = a[S], C = l[S], a.hasOwnProperty(S) && A !== C && (A != null || C != null) && (S === "selected" ? t.selected = A && typeof A != "function" && typeof A != "symbol" : bt(t, e, S, A, a, C));
                return;
            case "img":
            case "link":
            case "area":
            case "base":
            case "br":
            case "col":
            case "embed":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "source":
            case "track":
            case "wbr":
            case "menuitem":
                for (var k in l) A = l[k], l.hasOwnProperty(k) && A != null && !a.hasOwnProperty(k) && bt(t, e, k, null, a, A);
                for (z in a)
                    if (A = a[z], C = l[z], a.hasOwnProperty(z) && A !== C && (A != null || C != null)) switch (z) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (A != null) throw Error(f(137, e));
                            break;
                        default:
                            bt(t, e, z, A, a, C)
                    }
                return;
            default:
                if (Vi(e)) {
                    for (var Et in l) A = l[Et], l.hasOwnProperty(Et) && A !== void 0 && !a.hasOwnProperty(Et) && _f(t, e, Et, void 0, a, A);
                    for (M in a) A = a[M], C = l[M], !a.hasOwnProperty(M) || A === C || A === void 0 && C === void 0 || _f(t, e, M, A, a, C);
                    return
                }
        }
        for (var O in l) A = l[O], l.hasOwnProperty(O) && A != null && !a.hasOwnProperty(O) && bt(t, e, O, null, a, A);
        for (w in a) A = a[w], C = l[w], !a.hasOwnProperty(w) || A === C || A == null && C == null || bt(t, e, w, A, a, C)
    }

    function Bd(t) {
        switch (t) {
            case "css":
            case "script":
            case "font":
            case "img":
            case "image":
            case "input":
            case "link":
                return !0;
            default:
                return !1
        }
    }

    function Tp() {
        if (typeof performance.getEntriesByType == "function") {
            for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
                var n = l[a],
                    u = n.transferSize,
                    o = n.initiatorType,
                    m = n.duration;
                if (u && m && Bd(o)) {
                    for (o = 0, m = n.responseEnd, a += 1; a < l.length; a++) {
                        var S = l[a],
                            z = S.startTime;
                        if (z > m) break;
                        var M = S.transferSize,
                            w = S.initiatorType;
                        M && Bd(w) && (S = S.responseEnd, o += M * (S < m ? 1 : (m - z) / (S - z)))
                    }
                    if (--a, e += 8 * (u + o) / (n.duration / 1e3), t++, 10 < t) break
                }
            }
            if (0 < t) return e / t / 1e6
        }
        return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5
    }
    var Df = null,
        Mf = null;

    function Iu(t) {
        return t.nodeType === 9 ? t : t.ownerDocument
    }

    function jd(t) {
        switch (t) {
            case "http://www.w3.org/2000/svg":
                return 1;
            case "http://www.w3.org/1998/Math/MathML":
                return 2;
            default:
                return 0
        }
    }

    function qd(t, e) {
        if (t === 0) switch (e) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
        }
        return t === 1 && e === "foreignObject" ? 0 : t
    }

    function Nf(t, e) {
        return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null
    }
    var Uf = null;

    function Rp() {
        var t = window.event;
        return t && t.type === "popstate" ? t === Uf ? !1 : (Uf = t, !0) : (Uf = null, !1)
    }
    var Yd = typeof setTimeout == "function" ? setTimeout : void 0,
        zp = typeof clearTimeout == "function" ? clearTimeout : void 0,
        Gd = typeof Promise == "function" ? Promise : void 0,
        Ap = typeof queueMicrotask == "function" ? queueMicrotask : typeof Gd < "u" ? function(t) {
            return Gd.resolve(null).then(t).catch(Cp)
        } : Yd;

    function Cp(t) {
        setTimeout(function() {
            throw t
        })
    }

    function Cl(t) {
        return t === "head"
    }

    function Vd(t, e) {
        var l = e,
            a = 0;
        do {
            var n = l.nextSibling;
            if (t.removeChild(l), n && n.nodeType === 8)
                if (l = n.data, l === "/$" || l === "/&") {
                    if (a === 0) {
                        t.removeChild(n), Ba(e);
                        return
                    }
                    a--
                } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&") a++;
            else if (l === "html") _n(t.ownerDocument.documentElement);
            else if (l === "head") {
                l = t.ownerDocument.head, _n(l);
                for (var u = l.firstChild; u;) {
                    var o = u.nextSibling,
                        m = u.nodeName;
                    u[Ka] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = o
                }
            } else l === "body" && _n(t.ownerDocument.body);
            l = n
        } while (l);
        Ba(e)
    }

    function Qd(t, e) {
        var l = t;
        t = 0;
        do {
            var a = l.nextSibling;
            if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
                if (l = a.data, l === "/$") {
                    if (t === 0) break;
                    t--
                } else l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
            l = a
        } while (l)
    }

    function Lf(t) {
        var e = t.firstChild;
        for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
            var l = e;
            switch (e = e.nextSibling, l.nodeName) {
                case "HTML":
                case "HEAD":
                case "BODY":
                    Lf(l), ji(l);
                    continue;
                case "SCRIPT":
                case "STYLE":
                    continue;
                case "LINK":
                    if (l.rel.toLowerCase() === "stylesheet") continue
            }
            t.removeChild(l)
        }
    }

    function _p(t, e, l, a) {
        for (; t.nodeType === 1;) {
            var n = l;
            if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
                if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden")) break
            } else if (a) {
                if (!t[Ka]) switch (e) {
                    case "meta":
                        if (!t.hasAttribute("itemprop")) break;
                        return t;
                    case "link":
                        if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence")) break;
                        if (u !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title)) break;
                        return t;
                    case "style":
                        if (t.hasAttribute("data-precedence")) break;
                        return t;
                    case "script":
                        if (u = t.getAttribute("src"), (u !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop")) break;
                        return t;
                    default:
                        return t
                }
            } else if (e === "input" && t.type === "hidden") {
                var u = n.name == null ? null : "" + n.name;
                if (n.type === "hidden" && t.getAttribute("name") === u) return t
            } else return t;
            if (t = Ce(t.nextSibling), t === null) break
        }
        return null
    }

    function Dp(t, e, l) {
        if (e === "") return null;
        for (; t.nodeType !== 3;)
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Ce(t.nextSibling), t === null)) return null;
        return t
    }

    function Xd(t, e) {
        for (; t.nodeType !== 8;)
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ce(t.nextSibling), t === null)) return null;
        return t
    }

    function Hf(t) {
        return t.data === "$?" || t.data === "$~"
    }

    function wf(t) {
        return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading"
    }

    function Mp(t, e) {
        var l = t.ownerDocument;
        if (t.data === "$~") t._reactRetry = e;
        else if (t.data !== "$?" || l.readyState !== "loading") e();
        else {
            var a = function() {
                e(), l.removeEventListener("DOMContentLoaded", a)
            };
            l.addEventListener("DOMContentLoaded", a), t._reactRetry = a
        }
    }

    function Ce(t) {
        for (; t != null; t = t.nextSibling) {
            var e = t.nodeType;
            if (e === 1 || e === 3) break;
            if (e === 8) {
                if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F") break;
                if (e === "/$" || e === "/&") return null
            }
        }
        return t
    }
    var Bf = null;

    function Zd(t) {
        t = t.nextSibling;
        for (var e = 0; t;) {
            if (t.nodeType === 8) {
                var l = t.data;
                if (l === "/$" || l === "/&") {
                    if (e === 0) return Ce(t.nextSibling);
                    e--
                } else l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++
            }
            t = t.nextSibling
        }
        return null
    }

    function Kd(t) {
        t = t.previousSibling;
        for (var e = 0; t;) {
            if (t.nodeType === 8) {
                var l = t.data;
                if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
                    if (e === 0) return t;
                    e--
                } else l !== "/$" && l !== "/&" || e++
            }
            t = t.previousSibling
        }
        return null
    }

    function Jd(t, e, l) {
        switch (e = Iu(l), t) {
            case "html":
                if (t = e.documentElement, !t) throw Error(f(452));
                return t;
            case "head":
                if (t = e.head, !t) throw Error(f(453));
                return t;
            case "body":
                if (t = e.body, !t) throw Error(f(454));
                return t;
            default:
                throw Error(f(451))
        }
    }

    function _n(t) {
        for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
        ji(t)
    }
    var _e = new Map,
        $d = new Set;

    function ti(t) {
        return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument
    }
    var ul = B.d;
    B.d = {
        f: Np,
        r: Up,
        D: Lp,
        C: Hp,
        L: wp,
        m: Bp,
        X: qp,
        S: jp,
        M: Yp
    };

    function Np() {
        var t = ul.f(),
            e = Zu();
        return t || e
    }

    function Up(t) {
        var e = la(t);
        e !== null && e.tag === 5 && e.type === "form" ? ro(e) : ul.r(t)
    }
    var La = typeof document > "u" ? null : document;

    function kd(t, e, l) {
        var a = La;
        if (a && typeof e == "string" && e) {
            var n = Ee(e);
            n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), $d.has(n) || ($d.add(n), t = {
                rel: t,
                crossOrigin: l,
                href: e
            }, a.querySelector(n) === null && (e = a.createElement("link"), kt(e, "link", t), Vt(e), a.head.appendChild(e)))
        }
    }

    function Lp(t) {
        ul.D(t), kd("dns-prefetch", t, null)
    }

    function Hp(t, e) {
        ul.C(t, e), kd("preconnect", t, e)
    }

    function wp(t, e, l) {
        ul.L(t, e, l);
        var a = La;
        if (a && t && e) {
            var n = 'link[rel="preload"][as="' + Ee(e) + '"]';
            e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Ee(l.imageSrcSet) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Ee(l.imageSizes) + '"]')) : n += '[href="' + Ee(t) + '"]';
            var u = n;
            switch (e) {
                case "style":
                    u = Ha(t);
                    break;
                case "script":
                    u = wa(t)
            }
            _e.has(u) || (t = v({
                rel: "preload",
                href: e === "image" && l && l.imageSrcSet ? void 0 : t,
                as: e
            }, l), _e.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(Dn(u)) || e === "script" && a.querySelector(Mn(u)) || (e = a.createElement("link"), kt(e, "link", t), Vt(e), a.head.appendChild(e)))
        }
    }

    function Bp(t, e) {
        ul.m(t, e);
        var l = La;
        if (l && t) {
            var a = e && typeof e.as == "string" ? e.as : "script",
                n = 'link[rel="modulepreload"][as="' + Ee(a) + '"][href="' + Ee(t) + '"]',
                u = n;
            switch (a) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    u = wa(t)
            }
            if (!_e.has(u) && (t = v({
                    rel: "modulepreload",
                    href: t
                }, e), _e.set(u, t), l.querySelector(n) === null)) {
                switch (a) {
                    case "audioworklet":
                    case "paintworklet":
                    case "serviceworker":
                    case "sharedworker":
                    case "worker":
                    case "script":
                        if (l.querySelector(Mn(u))) return
                }
                a = l.createElement("link"), kt(a, "link", t), Vt(a), l.head.appendChild(a)
            }
        }
    }

    function jp(t, e, l) {
        ul.S(t, e, l);
        var a = La;
        if (a && t) {
            var n = aa(a).hoistableStyles,
                u = Ha(t);
            e = e || "default";
            var o = n.get(u);
            if (!o) {
                var m = {
                    loading: 0,
                    preload: null
                };
                if (o = a.querySelector(Dn(u))) m.loading = 5;
                else {
                    t = v({
                        rel: "stylesheet",
                        href: t,
                        "data-precedence": e
                    }, l), (l = _e.get(u)) && jf(t, l);
                    var S = o = a.createElement("link");
                    Vt(S), kt(S, "link", t), S._p = new Promise(function(z, M) {
                        S.onload = z, S.onerror = M
                    }), S.addEventListener("load", function() {
                        m.loading |= 1
                    }), S.addEventListener("error", function() {
                        m.loading |= 2
                    }), m.loading |= 4, ei(o, e, a)
                }
                o = {
                    type: "stylesheet",
                    instance: o,
                    count: 1,
                    state: m
                }, n.set(u, o)
            }
        }
    }

    function qp(t, e) {
        ul.X(t, e);
        var l = La;
        if (l && t) {
            var a = aa(l).hoistableScripts,
                n = wa(t),
                u = a.get(n);
            u || (u = l.querySelector(Mn(n)), u || (t = v({
                src: t,
                async: !0
            }, e), (e = _e.get(n)) && qf(t, e), u = l.createElement("script"), Vt(u), kt(u, "link", t), l.head.appendChild(u)), u = {
                type: "script",
                instance: u,
                count: 1,
                state: null
            }, a.set(n, u))
        }
    }

    function Yp(t, e) {
        ul.M(t, e);
        var l = La;
        if (l && t) {
            var a = aa(l).hoistableScripts,
                n = wa(t),
                u = a.get(n);
            u || (u = l.querySelector(Mn(n)), u || (t = v({
                src: t,
                async: !0,
                type: "module"
            }, e), (e = _e.get(n)) && qf(t, e), u = l.createElement("script"), Vt(u), kt(u, "link", t), l.head.appendChild(u)), u = {
                type: "script",
                instance: u,
                count: 1,
                state: null
            }, a.set(n, u))
        }
    }

    function Fd(t, e, l, a) {
        var n = (n = lt.current) ? ti(n) : null;
        if (!n) throw Error(f(446));
        switch (t) {
            case "meta":
            case "title":
                return null;
            case "style":
                return typeof l.precedence == "string" && typeof l.href == "string" ? (e = Ha(l.href), l = aa(n).hoistableStyles, a = l.get(e), a || (a = {
                    type: "style",
                    instance: null,
                    count: 0,
                    state: null
                }, l.set(e, a)), a) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            case "link":
                if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
                    t = Ha(l.href);
                    var u = aa(n).hoistableStyles,
                        o = u.get(t);
                    if (o || (n = n.ownerDocument || n, o = {
                            type: "stylesheet",
                            instance: null,
                            count: 0,
                            state: {
                                loading: 0,
                                preload: null
                            }
                        }, u.set(t, o), (u = n.querySelector(Dn(t))) && !u._p && (o.instance = u, o.state.loading = 5), _e.has(t) || (l = {
                            rel: "preload",
                            as: "style",
                            href: l.href,
                            crossOrigin: l.crossOrigin,
                            integrity: l.integrity,
                            media: l.media,
                            hrefLang: l.hrefLang,
                            referrerPolicy: l.referrerPolicy
                        }, _e.set(t, l), u || Gp(n, t, l, o.state))), e && a === null) throw Error(f(528, ""));
                    return o
                }
                if (e && a !== null) throw Error(f(529, ""));
                return null;
            case "script":
                return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (e = wa(l), l = aa(n).hoistableScripts, a = l.get(e), a || (a = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null
                }, l.set(e, a)), a) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            default:
                throw Error(f(444, t))
        }
    }

    function Ha(t) {
        return 'href="' + Ee(t) + '"'
    }

    function Dn(t) {
        return 'link[rel="stylesheet"][' + t + "]"
    }

    function Wd(t) {
        return v({}, t, {
            "data-precedence": t.precedence,
            precedence: null
        })
    }

    function Gp(t, e, l, a) {
        t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? a.loading = 1 : (e = t.createElement("link"), a.preload = e, e.addEventListener("load", function() {
            return a.loading |= 1
        }), e.addEventListener("error", function() {
            return a.loading |= 2
        }), kt(e, "link", l), Vt(e), t.head.appendChild(e))
    }

    function wa(t) {
        return '[src="' + Ee(t) + '"]'
    }

    function Mn(t) {
        return "script[async]" + t
    }

    function Pd(t, e, l) {
        if (e.count++, e.instance === null) switch (e.type) {
            case "style":
                var a = t.querySelector('style[data-href~="' + Ee(l.href) + '"]');
                if (a) return e.instance = a, Vt(a), a;
                var n = v({}, l, {
                    "data-href": l.href,
                    "data-precedence": l.precedence,
                    href: null,
                    precedence: null
                });
                return a = (t.ownerDocument || t).createElement("style"), Vt(a), kt(a, "style", n), ei(a, l.precedence, t), e.instance = a;
            case "stylesheet":
                n = Ha(l.href);
                var u = t.querySelector(Dn(n));
                if (u) return e.state.loading |= 4, e.instance = u, Vt(u), u;
                a = Wd(l), (n = _e.get(n)) && jf(a, n), u = (t.ownerDocument || t).createElement("link"), Vt(u);
                var o = u;
                return o._p = new Promise(function(m, S) {
                    o.onload = m, o.onerror = S
                }), kt(u, "link", a), e.state.loading |= 4, ei(u, l.precedence, t), e.instance = u;
            case "script":
                return u = wa(l.src), (n = t.querySelector(Mn(u))) ? (e.instance = n, Vt(n), n) : (a = l, (n = _e.get(u)) && (a = v({}, l), qf(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Vt(n), kt(n, "link", a), t.head.appendChild(n), e.instance = n);
            case "void":
                return null;
            default:
                throw Error(f(443, e.type))
        } else e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, ei(a, l.precedence, t));
        return e.instance
    }

    function ei(t, e, l) {
        for (var a = l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), n = a.length ? a[a.length - 1] : null, u = n, o = 0; o < a.length; o++) {
            var m = a[o];
            if (m.dataset.precedence === e) u = m;
            else if (u !== n) break
        }
        u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild))
    }

    function jf(t, e) {
        t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title)
    }

    function qf(t, e) {
        t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity)
    }
    var li = null;

    function Id(t, e, l) {
        if (li === null) {
            var a = new Map,
                n = li = new Map;
            n.set(l, a)
        } else n = li, a = n.get(l), a || (a = new Map, n.set(l, a));
        if (a.has(t)) return a;
        for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
            var u = l[n];
            if (!(u[Ka] || u[Zt] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
                var o = u.getAttribute(e) || "";
                o = t + o;
                var m = a.get(o);
                m ? m.push(u) : a.set(o, [u])
            }
        }
        return a
    }

    function th(t, e, l) {
        t = t.ownerDocument || t, t.head.insertBefore(l, e === "title" ? t.querySelector("head > title") : null)
    }

    function Vp(t, e, l) {
        if (l === 1 || e.itemProp != null) return !1;
        switch (t) {
            case "meta":
            case "title":
                return !0;
            case "style":
                if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "") break;
                return !0;
            case "link":
                if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError) break;
                return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
            case "script":
                if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string") return !0
        }
        return !1
    }

    function eh(t) {
        return !(t.type === "stylesheet" && (t.state.loading & 3) === 0)
    }

    function Qp(t, e, l, a) {
        if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
            if (l.instance === null) {
                var n = Ha(a.href),
                    u = e.querySelector(Dn(n));
                if (u) {
                    e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = ai.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Vt(u);
                    return
                }
                u = e.ownerDocument || e, a = Wd(a), (n = _e.get(n)) && jf(a, n), u = u.createElement("link"), Vt(u);
                var o = u;
                o._p = new Promise(function(m, S) {
                    o.onload = m, o.onerror = S
                }), kt(u, "link", a), l.instance = u
            }
            t.stylesheets === null && (t.stylesheets = new Map), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = ai.bind(t), e.addEventListener("load", l), e.addEventListener("error", l))
        }
    }
    var Yf = 0;

    function Xp(t, e) {
        return t.stylesheets && t.count === 0 && ui(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
            var a = setTimeout(function() {
                if (t.stylesheets && ui(t, t.stylesheets), t.unsuspend) {
                    var u = t.unsuspend;
                    t.unsuspend = null, u()
                }
            }, 6e4 + e);
            0 < t.imgBytes && Yf === 0 && (Yf = 62500 * Tp());
            var n = setTimeout(function() {
                if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && ui(t, t.stylesheets), t.unsuspend)) {
                    var u = t.unsuspend;
                    t.unsuspend = null, u()
                }
            }, (t.imgBytes > Yf ? 50 : 800) + e);
            return t.unsuspend = l,
                function() {
                    t.unsuspend = null, clearTimeout(a), clearTimeout(n)
                }
        } : null
    }

    function ai() {
        if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
            if (this.stylesheets) ui(this, this.stylesheets);
            else if (this.unsuspend) {
                var t = this.unsuspend;
                this.unsuspend = null, t()
            }
        }
    }
    var ni = null;

    function ui(t, e) {
        t.stylesheets = null, t.unsuspend !== null && (t.count++, ni = new Map, e.forEach(Zp, t), ni = null, ai.call(t))
    }

    function Zp(t, e) {
        if (!(e.state.loading & 4)) {
            var l = ni.get(t);
            if (l) var a = l.get(null);
            else {
                l = new Map, ni.set(t, l);
                for (var n = t.querySelectorAll("link[data-precedence],style[data-precedence]"), u = 0; u < n.length; u++) {
                    var o = n[u];
                    (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (l.set(o.dataset.precedence, o), a = o)
                }
                a && l.set(null, a)
            }
            n = e.instance, o = n.getAttribute("data-precedence"), u = l.get(o) || a, u === a && l.set(null, n), l.set(o, n), this.count++, a = ai.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4
        }
    }
    var Nn = {
        $$typeof: K,
        Provider: null,
        Consumer: null,
        _currentValue: $,
        _currentValue2: $,
        _threadCount: 0
    };

    function Kp(t, e, l, a, n, u, o, m, S) {
        this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Li(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Li(0), this.hiddenUpdates = Li(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = S, this.incompleteTransitions = new Map
    }

    function lh(t, e, l, a, n, u, o, m, S, z, M, w) {
        return t = new Kp(t, e, l, o, S, z, M, w, m), e = 1, u === !0 && (e |= 24), u = he(3, null, null, e), t.current = u, u.stateNode = t, e = vc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
            element: a,
            isDehydrated: l,
            cache: e
        }, xc(u), t
    }

    function ah(t) {
        return t ? (t = ha, t) : ha
    }

    function nh(t, e, l, a, n, u) {
        n = ah(n), a.context === null ? a.context = n : a.pendingContext = n, a = yl(e), a.payload = {
            element: l
        }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = vl(t, a, e), l !== null && (fe(l, t, e), rn(l, t, e))
    }

    function uh(t, e) {
        if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
            var l = t.retryLane;
            t.retryLane = l !== 0 && l < e ? l : e
        }
    }

    function Gf(t, e) {
        uh(t, e), (t = t.alternate) && uh(t, e)
    }

    function ih(t) {
        if (t.tag === 13 || t.tag === 31) {
            var e = Yl(t, 67108864);
            e !== null && fe(e, t, 67108864), Gf(t, 67108864)
        }
    }

    function ch(t) {
        if (t.tag === 13 || t.tag === 31) {
            var e = ve();
            e = Hi(e);
            var l = Yl(t, e);
            l !== null && fe(l, t, e), Gf(t, e)
        }
    }
    var ii = !0;

    function Jp(t, e, l, a) {
        var n = D.T;
        D.T = null;
        var u = B.p;
        try {
            B.p = 2, Vf(t, e, l, a)
        } finally {
            B.p = u, D.T = n
        }
    }

    function $p(t, e, l, a) {
        var n = D.T;
        D.T = null;
        var u = B.p;
        try {
            B.p = 8, Vf(t, e, l, a)
        } finally {
            B.p = u, D.T = n
        }
    }

    function Vf(t, e, l, a) {
        if (ii) {
            var n = Qf(a);
            if (n === null) Cf(t, e, a, ci, l), sh(t, a);
            else if (Fp(n, t, e, l, a)) a.stopPropagation();
            else if (sh(t, a), e & 4 && -1 < kp.indexOf(t)) {
                for (; n !== null;) {
                    var u = la(n);
                    if (u !== null) switch (u.tag) {
                        case 3:
                            if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                                var o = Hl(u.pendingLanes);
                                if (o !== 0) {
                                    var m = u;
                                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; o;) {
                                        var S = 1 << 31 - oe(o);
                                        m.entanglements[1] |= S, o &= ~S
                                    }
                                    je(u), (ht & 6) === 0 && (Qu = se() + 500, zn(0))
                                }
                            }
                            break;
                        case 31:
                        case 13:
                            m = Yl(u, 2), m !== null && fe(m, u, 2), Zu(), Gf(u, 2)
                    }
                    if (u = Qf(a), u === null && Cf(t, e, a, ci, l), u === n) break;
                    n = u
                }
                n !== null && a.stopPropagation()
            } else Cf(t, e, a, null, l)
        }
    }

    function Qf(t) {
        return t = Xi(t), Xf(t)
    }
    var ci = null;

    function Xf(t) {
        if (ci = null, t = ea(t), t !== null) {
            var e = d(t);
            if (e === null) t = null;
            else {
                var l = e.tag;
                if (l === 13) {
                    if (t = h(e), t !== null) return t;
                    t = null
                } else if (l === 31) {
                    if (t = p(e), t !== null) return t;
                    t = null
                } else if (l === 3) {
                    if (e.stateNode.current.memoizedState.isDehydrated) return e.tag === 3 ? e.stateNode.containerInfo : null;
                    t = null
                } else e !== t && (t = null)
            }
        }
        return ci = t, null
    }

    function fh(t) {
        switch (t) {
            case "beforetoggle":
            case "cancel":
            case "click":
            case "close":
            case "contextmenu":
            case "copy":
            case "cut":
            case "auxclick":
            case "dblclick":
            case "dragend":
            case "dragstart":
            case "drop":
            case "focusin":
            case "focusout":
            case "input":
            case "invalid":
            case "keydown":
            case "keypress":
            case "keyup":
            case "mousedown":
            case "mouseup":
            case "paste":
            case "pause":
            case "play":
            case "pointercancel":
            case "pointerdown":
            case "pointerup":
            case "ratechange":
            case "reset":
            case "resize":
            case "seeked":
            case "submit":
            case "toggle":
            case "touchcancel":
            case "touchend":
            case "touchstart":
            case "volumechange":
            case "change":
            case "selectionchange":
            case "textInput":
            case "compositionstart":
            case "compositionend":
            case "compositionupdate":
            case "beforeblur":
            case "afterblur":
            case "beforeinput":
            case "blur":
            case "fullscreenchange":
            case "focus":
            case "hashchange":
            case "popstate":
            case "select":
            case "selectstart":
                return 2;
            case "drag":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "mousemove":
            case "mouseout":
            case "mouseover":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "scroll":
            case "touchmove":
            case "wheel":
            case "mouseenter":
            case "mouseleave":
            case "pointerenter":
            case "pointerleave":
                return 8;
            case "message":
                switch (Lm()) {
                    case gs:
                        return 2;
                    case ps:
                        return 8;
                    case Fn:
                    case Hm:
                        return 32;
                    case ys:
                        return 268435456;
                    default:
                        return 32
                }
            default:
                return 32
        }
    }
    var Zf = !1,
        _l = null,
        Dl = null,
        Ml = null,
        Un = new Map,
        Ln = new Map,
        Nl = [],
        kp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");

    function sh(t, e) {
        switch (t) {
            case "focusin":
            case "focusout":
                _l = null;
                break;
            case "dragenter":
            case "dragleave":
                Dl = null;
                break;
            case "mouseover":
            case "mouseout":
                Ml = null;
                break;
            case "pointerover":
            case "pointerout":
                Un.delete(e.pointerId);
                break;
            case "gotpointercapture":
            case "lostpointercapture":
                Ln.delete(e.pointerId)
        }
    }

    function Hn(t, e, l, a, n, u) {
        return t === null || t.nativeEvent !== u ? (t = {
            blockedOn: e,
            domEventName: l,
            eventSystemFlags: a,
            nativeEvent: u,
            targetContainers: [n]
        }, e !== null && (e = la(e), e !== null && ih(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t)
    }

    function Fp(t, e, l, a, n) {
        switch (e) {
            case "focusin":
                return _l = Hn(_l, t, e, l, a, n), !0;
            case "dragenter":
                return Dl = Hn(Dl, t, e, l, a, n), !0;
            case "mouseover":
                return Ml = Hn(Ml, t, e, l, a, n), !0;
            case "pointerover":
                var u = n.pointerId;
                return Un.set(u, Hn(Un.get(u) || null, t, e, l, a, n)), !0;
            case "gotpointercapture":
                return u = n.pointerId, Ln.set(u, Hn(Ln.get(u) || null, t, e, l, a, n)), !0
        }
        return !1
    }

    function rh(t) {
        var e = ea(t.target);
        if (e !== null) {
            var l = d(e);
            if (l !== null) {
                if (e = l.tag, e === 13) {
                    if (e = h(l), e !== null) {
                        t.blockedOn = e, Os(t.priority, function() {
                            ch(l)
                        });
                        return
                    }
                } else if (e === 31) {
                    if (e = p(l), e !== null) {
                        t.blockedOn = e, Os(t.priority, function() {
                            ch(l)
                        });
                        return
                    }
                } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
                    t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
                    return
                }
            }
        }
        t.blockedOn = null
    }

    function fi(t) {
        if (t.blockedOn !== null) return !1;
        for (var e = t.targetContainers; 0 < e.length;) {
            var l = Qf(t.nativeEvent);
            if (l === null) {
                l = t.nativeEvent;
                var a = new l.constructor(l.type, l);
                Qi = a, l.target.dispatchEvent(a), Qi = null
            } else return e = la(l), e !== null && ih(e), t.blockedOn = l, !1;
            e.shift()
        }
        return !0
    }

    function oh(t, e, l) {
        fi(t) && l.delete(e)
    }

    function Wp() {
        Zf = !1, _l !== null && fi(_l) && (_l = null), Dl !== null && fi(Dl) && (Dl = null), Ml !== null && fi(Ml) && (Ml = null), Un.forEach(oh), Ln.forEach(oh)
    }

    function si(t, e) {
        t.blockedOn === e && (t.blockedOn = null, Zf || (Zf = !0, s.unstable_scheduleCallback(s.unstable_NormalPriority, Wp)))
    }
    var ri = null;

    function dh(t) {
        ri !== t && (ri = t, s.unstable_scheduleCallback(s.unstable_NormalPriority, function() {
            ri === t && (ri = null);
            for (var e = 0; e < t.length; e += 3) {
                var l = t[e],
                    a = t[e + 1],
                    n = t[e + 2];
                if (typeof a != "function") {
                    if (Xf(a || l) === null) continue;
                    break
                }
                var u = la(l);
                u !== null && (t.splice(e, 3), e -= 3, Vc(u, {
                    pending: !0,
                    data: n,
                    method: l.method,
                    action: a
                }, a, n))
            }
        }))
    }

    function Ba(t) {
        function e(S) {
            return si(S, t)
        }
        _l !== null && si(_l, t), Dl !== null && si(Dl, t), Ml !== null && si(Ml, t), Un.forEach(e), Ln.forEach(e);
        for (var l = 0; l < Nl.length; l++) {
            var a = Nl[l];
            a.blockedOn === t && (a.blockedOn = null)
        }
        for (; 0 < Nl.length && (l = Nl[0], l.blockedOn === null);) rh(l), l.blockedOn === null && Nl.shift();
        if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
            for (a = 0; a < l.length; a += 3) {
                var n = l[a],
                    u = l[a + 1],
                    o = n[le] || null;
                if (typeof u == "function") o || dh(l);
                else if (o) {
                    var m = null;
                    if (u && u.hasAttribute("formAction")) {
                        if (n = u, o = u[le] || null) m = o.formAction;
                        else if (Xf(n) !== null) continue
                    } else m = o.action;
                    typeof m == "function" ? l[a + 1] = m : (l.splice(a, 3), a -= 3), dh(l)
                }
            }
    }

    function hh() {
        function t(u) {
            u.canIntercept && u.info === "react-transition" && u.intercept({
                handler: function() {
                    return new Promise(function(o) {
                        return n = o
                    })
                },
                focusReset: "manual",
                scroll: "manual"
            })
        }

        function e() {
            n !== null && (n(), n = null), a || setTimeout(l, 20)
        }

        function l() {
            if (!a && !navigation.transition) {
                var u = navigation.currentEntry;
                u && u.url != null && navigation.navigate(u.url, {
                    state: u.getState(),
                    info: "react-transition",
                    history: "replace"
                })
            }
        }
        if (typeof navigation == "object") {
            var a = !1,
                n = null;
            return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100),
                function() {
                    a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), n !== null && (n(), n = null)
                }
        }
    }

    function Kf(t) {
        this._internalRoot = t
    }
    oi.prototype.render = Kf.prototype.render = function(t) {
        var e = this._internalRoot;
        if (e === null) throw Error(f(409));
        var l = e.current,
            a = ve();
        nh(l, a, t, e, null, null)
    }, oi.prototype.unmount = Kf.prototype.unmount = function() {
        var t = this._internalRoot;
        if (t !== null) {
            this._internalRoot = null;
            var e = t.containerInfo;
            nh(t.current, 2, null, t, null, null), Zu(), e[ta] = null
        }
    };

    function oi(t) {
        this._internalRoot = t
    }
    oi.prototype.unstable_scheduleHydration = function(t) {
        if (t) {
            var e = xs();
            t = {
                blockedOn: null,
                target: t,
                priority: e
            };
            for (var l = 0; l < Nl.length && e !== 0 && e < Nl[l].priority; l++);
            Nl.splice(l, 0, t), l === 0 && rh(t)
        }
    };
    var mh = i.version;
    if (mh !== "19.2.3") throw Error(f(527, mh, "19.2.3"));
    B.findDOMNode = function(t) {
        var e = t._reactInternals;
        if (e === void 0) throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
        return t = g(e), t = t !== null ? b(t) : null, t = t === null ? null : t.stateNode, t
    };
    var Pp = {
        bundleType: 0,
        version: "19.2.3",
        rendererPackageName: "react-dom",
        currentDispatcherRef: D,
        reconcilerVersion: "19.2.3"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var di = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!di.isDisabled && di.supportsFiber) try {
            Qa = di.inject(Pp), re = di
        } catch {}
    }
    return jn.createRoot = function(t, e) {
        if (!r(t)) throw Error(f(299));
        var l = !1,
            a = "",
            n = Eo,
            u = xo,
            o = Oo;
        return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (o = e.onRecoverableError)), e = lh(t, 1, !1, null, null, l, a, null, n, u, o, hh), t[ta] = e.current, Af(t), new Kf(e)
    }, jn.hydrateRoot = function(t, e, l) {
        if (!r(t)) throw Error(f(299));
        var a = !1,
            n = "",
            u = Eo,
            o = xo,
            m = Oo,
            S = null;
        return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (o = l.onCaughtError), l.onRecoverableError !== void 0 && (m = l.onRecoverableError), l.formState !== void 0 && (S = l.formState)), e = lh(t, 1, !0, e, l ? ? null, a, n, S, u, o, m, hh), e.context = ah(null), l = e.current, a = ve(), a = Hi(a), n = yl(a), n.callback = null, vl(l, n, a), l = a, e.current.lanes = l, Za(e, l), je(e), t[ta] = e.current, Af(t), new oi(e)
    }, jn.version = "19.2.3", jn
}
var Jh;

function e0() {
    if (Jh) return Wf.exports;
    Jh = 1;

    function s() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)
        } catch (i) {
            console.error(i)
        }
    }
    return s(), Wf.exports = t0(), Wf.exports
}
var l0 = e0();
var $h = "popstate";

function a0(s = {}) {
    function i(f, r) {
        let {
            pathname: d,
            search: h,
            hash: p
        } = f.location;
        return is("", {
            pathname: d,
            search: h,
            hash: p
        }, r.state && r.state.usr || null, r.state && r.state.key || "default")
    }

    function c(f, r) {
        return typeof r == "string" ? r : Zn(r)
    }
    return u0(i, c, null, s)
}

function Yt(s, i) {
    if (s === !1 || s === null || typeof s > "u") throw new Error(i)
}

function Le(s, i) {
    if (!s) {
        typeof console < "u" && console.warn(i);
        try {
            throw new Error(i)
        } catch {}
    }
}

function n0() {
    return Math.random().toString(36).substring(2, 10)
}

function kh(s, i) {
    return {
        usr: s.state,
        key: s.key,
        idx: i
    }
}

function is(s, i, c = null, f) {
    return {
        pathname: typeof s == "string" ? s : s.pathname,
        search: "",
        hash: "",
        ...typeof i == "string" ? Kn(i) : i,
        state: c,
        key: i && i.key || f || n0()
    }
}

function Zn({
    pathname: s = "/",
    search: i = "",
    hash: c = ""
}) {
    return i && i !== "?" && (s += i.charAt(0) === "?" ? i : "?" + i), c && c !== "#" && (s += c.charAt(0) === "#" ? c : "#" + c), s
}

function Kn(s) {
    let i = {};
    if (s) {
        let c = s.indexOf("#");
        c >= 0 && (i.hash = s.substring(c), s = s.substring(0, c));
        let f = s.indexOf("?");
        f >= 0 && (i.search = s.substring(f), s = s.substring(0, f)), s && (i.pathname = s)
    }
    return i
}

function u0(s, i, c, f = {}) {
    let {
        window: r = document.defaultView,
        v5Compat: d = !1
    } = f, h = r.history, p = "POP", y = null, g = b();
    g == null && (g = 0, h.replaceState({ ...h.state,
        idx: g
    }, ""));

    function b() {
        return (h.state || {
            idx: null
        }).idx
    }

    function v() {
        p = "POP";
        let j = b(),
            V = j == null ? null : j - g;
        g = j, y && y({
            action: p,
            location: q.location,
            delta: V
        })
    }

    function T(j, V) {
        p = "PUSH";
        let G = is(q.location, j, V);
        g = b() + 1;
        let K = kh(G, g),
            ut = q.createHref(G);
        try {
            h.pushState(K, "", ut)
        } catch (ft) {
            if (ft instanceof DOMException && ft.name === "DataCloneError") throw ft;
            r.location.assign(ut)
        }
        d && y && y({
            action: p,
            location: q.location,
            delta: 1
        })
    }

    function _(j, V) {
        p = "REPLACE";
        let G = is(q.location, j, V);
        g = b();
        let K = kh(G, g),
            ut = q.createHref(G);
        h.replaceState(K, "", ut), d && y && y({
            action: p,
            location: q.location,
            delta: 0
        })
    }

    function N(j) {
        return i0(j)
    }
    let q = {
        get action() {
            return p
        },
        get location() {
            return s(r, h)
        },
        listen(j) {
            if (y) throw new Error("A history only accepts one active listener");
            return r.addEventListener($h, v), y = j, () => {
                r.removeEventListener($h, v), y = null
            }
        },
        createHref(j) {
            return i(r, j)
        },
        createURL: N,
        encodeLocation(j) {
            let V = N(j);
            return {
                pathname: V.pathname,
                search: V.search,
                hash: V.hash
            }
        },
        push: T,
        replace: _,
        go(j) {
            return h.go(j)
        }
    };
    return q
}

function i0(s, i = !1) {
    let c = "http://localhost";
    typeof window < "u" && (c = window.location.origin !== "null" ? window.location.origin : window.location.href), Yt(c, "No window.location.(origin|href) available to create URL");
    let f = typeof s == "string" ? s : Zn(s);
    return f = f.replace(/ $/, "%20"), !i && f.startsWith("//") && (f = c + f), new URL(f, c)
}

function cm(s, i, c = "/") {
    return c0(s, i, c, !1)
}

function c0(s, i, c, f) {
    let r = typeof i == "string" ? Kn(i) : i,
        d = cl(r.pathname || "/", c);
    if (d == null) return null;
    let h = fm(s);
    f0(h);
    let p = null;
    for (let y = 0; p == null && y < h.length; ++y) {
        let g = S0(d);
        p = y0(h[y], g, f)
    }
    return p
}

function fm(s, i = [], c = [], f = "", r = !1) {
    let d = (h, p, y = r, g) => {
        let b = {
            relativePath: g === void 0 ? h.path || "" : g,
            caseSensitive: h.caseSensitive === !0,
            childrenIndex: p,
            route: h
        };
        if (b.relativePath.startsWith("/")) {
            if (!b.relativePath.startsWith(f) && y) return;
            Yt(b.relativePath.startsWith(f), `Absolute route path "${b.relativePath}" nested under path "${f}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`), b.relativePath = b.relativePath.slice(f.length)
        }
        let v = il([f, b.relativePath]),
            T = c.concat(b);
        h.children && h.children.length > 0 && (Yt(h.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${v}".`), fm(h.children, i, T, v, y)), !(h.path == null && !h.index) && i.push({
            path: v,
            score: g0(v, h.index),
            routesMeta: T
        })
    };
    return s.forEach((h, p) => {
        if (h.path === "" || !h.path ? .includes("?")) d(h, p);
        else
            for (let y of sm(h.path)) d(h, p, !0, y)
    }), i
}

function sm(s) {
    let i = s.split("/");
    if (i.length === 0) return [];
    let [c, ...f] = i, r = c.endsWith("?"), d = c.replace(/\?$/, "");
    if (f.length === 0) return r ? [d, ""] : [d];
    let h = sm(f.join("/")),
        p = [];
    return p.push(...h.map(y => y === "" ? d : [d, y].join("/"))), r && p.push(...h), p.map(y => s.startsWith("/") && y === "" ? "/" : y)
}

function f0(s) {
    s.sort((i, c) => i.score !== c.score ? c.score - i.score : p0(i.routesMeta.map(f => f.childrenIndex), c.routesMeta.map(f => f.childrenIndex)))
}
var s0 = /^:[\w-]+$/,
    r0 = 3,
    o0 = 2,
    d0 = 1,
    h0 = 10,
    m0 = -2,
    Fh = s => s === "*";

function g0(s, i) {
    let c = s.split("/"),
        f = c.length;
    return c.some(Fh) && (f += m0), i && (f += o0), c.filter(r => !Fh(r)).reduce((r, d) => r + (s0.test(d) ? r0 : d === "" ? d0 : h0), f)
}

function p0(s, i) {
    return s.length === i.length && s.slice(0, -1).every((f, r) => f === i[r]) ? s[s.length - 1] - i[i.length - 1] : 0
}

function y0(s, i, c = !1) {
    let {
        routesMeta: f
    } = s, r = {}, d = "/", h = [];
    for (let p = 0; p < f.length; ++p) {
        let y = f[p],
            g = p === f.length - 1,
            b = d === "/" ? i : i.slice(d.length) || "/",
            v = xi({
                path: y.relativePath,
                caseSensitive: y.caseSensitive,
                end: g
            }, b),
            T = y.route;
        if (!v && g && c && !f[f.length - 1].route.index && (v = xi({
                path: y.relativePath,
                caseSensitive: y.caseSensitive,
                end: !1
            }, b)), !v) return null;
        Object.assign(r, v.params), h.push({
            params: r,
            pathname: il([d, v.pathname]),
            pathnameBase: O0(il([d, v.pathnameBase])),
            route: T
        }), v.pathnameBase !== "/" && (d = il([d, v.pathnameBase]))
    }
    return h
}

function xi(s, i) {
    typeof s == "string" && (s = {
        path: s,
        caseSensitive: !1,
        end: !0
    });
    let [c, f] = v0(s.path, s.caseSensitive, s.end), r = i.match(c);
    if (!r) return null;
    let d = r[0],
        h = d.replace(/(.)\/+$/, "$1"),
        p = r.slice(1);
    return {
        params: f.reduce((g, {
            paramName: b,
            isOptional: v
        }, T) => {
            if (b === "*") {
                let N = p[T] || "";
                h = d.slice(0, d.length - N.length).replace(/(.)\/+$/, "$1")
            }
            const _ = p[T];
            return v && !_ ? g[b] = void 0 : g[b] = (_ || "").replace(/%2F/g, "/"), g
        }, {}),
        pathname: d,
        pathnameBase: h,
        pattern: s
    }
}

function v0(s, i = !1, c = !0) {
    Le(s === "*" || !s.endsWith("*") || s.endsWith("/*"), `Route path "${s}" will be treated as if it were "${s.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${s.replace(/\*$/,"/*")}".`);
    let f = [],
        r = "^" + s.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (h, p, y) => (f.push({
            paramName: p,
            isOptional: y != null
        }), y ? "/?([^\\/]+)?" : "/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
    return s.endsWith("*") ? (f.push({
        paramName: "*"
    }), r += s === "*" || s === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : c ? r += "\\/*$" : s !== "" && s !== "/" && (r += "(?:(?=\\/|$))"), [new RegExp(r, i ? void 0 : "i"), f]
}

function S0(s) {
    try {
        return s.split("/").map(i => decodeURIComponent(i).replace(/\//g, "%2F")).join("/")
    } catch (i) {
        return Le(!1, `The URL path "${s}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${i}).`), s
    }
}

function cl(s, i) {
    if (i === "/") return s;
    if (!s.toLowerCase().startsWith(i.toLowerCase())) return null;
    let c = i.endsWith("/") ? i.length - 1 : i.length,
        f = s.charAt(c);
    return f && f !== "/" ? null : s.slice(c) || "/"
}
var rm = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
    b0 = s => rm.test(s);

function E0(s, i = "/") {
    let {
        pathname: c,
        search: f = "",
        hash: r = ""
    } = typeof s == "string" ? Kn(s) : s, d;
    if (c)
        if (b0(c)) d = c;
        else {
            if (c.includes("//")) {
                let h = c;
                c = c.replace(/\/\/+/g, "/"), Le(!1, `Pathnames cannot have embedded double slashes - normalizing ${h} -> ${c}`)
            }
            c.startsWith("/") ? d = Wh(c.substring(1), "/") : d = Wh(c, i)
        }
    else d = i;
    return {
        pathname: d,
        search: T0(f),
        hash: R0(r)
    }
}

function Wh(s, i) {
    let c = i.replace(/\/+$/, "").split("/");
    return s.split("/").forEach(r => {
        r === ".." ? c.length > 1 && c.pop() : r !== "." && c.push(r)
    }), c.length > 1 ? c.join("/") : "/"
}

function es(s, i, c, f) {
    return `Cannot include a '${s}' character in a manually specified \`to.${i}\` field [${JSON.stringify(f)}].  Please separate it out to the \`to.${c}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
}

function x0(s) {
    return s.filter((i, c) => c === 0 || i.route.path && i.route.path.length > 0)
}

function om(s) {
    let i = x0(s);
    return i.map((c, f) => f === i.length - 1 ? c.pathname : c.pathnameBase)
}

function dm(s, i, c, f = !1) {
    let r;
    typeof s == "string" ? r = Kn(s) : (r = { ...s
    }, Yt(!r.pathname || !r.pathname.includes("?"), es("?", "pathname", "search", r)), Yt(!r.pathname || !r.pathname.includes("#"), es("#", "pathname", "hash", r)), Yt(!r.search || !r.search.includes("#"), es("#", "search", "hash", r)));
    let d = s === "" || r.pathname === "",
        h = d ? "/" : r.pathname,
        p;
    if (h == null) p = c;
    else {
        let v = i.length - 1;
        if (!f && h.startsWith("..")) {
            let T = h.split("/");
            for (; T[0] === "..";) T.shift(), v -= 1;
            r.pathname = T.join("/")
        }
        p = v >= 0 ? i[v] : "/"
    }
    let y = E0(r, p),
        g = h && h !== "/" && h.endsWith("/"),
        b = (d || h === ".") && c.endsWith("/");
    return !y.pathname.endsWith("/") && (g || b) && (y.pathname += "/"), y
}
var il = s => s.join("/").replace(/\/\/+/g, "/"),
    O0 = s => s.replace(/\/+$/, "").replace(/^\/*/, "/"),
    T0 = s => !s || s === "?" ? "" : s.startsWith("?") ? s : "?" + s,
    R0 = s => !s || s === "#" ? "" : s.startsWith("#") ? s : "#" + s,
    z0 = class {
        constructor(s, i, c, f = !1) {
            this.status = s, this.statusText = i || "", this.internal = f, c instanceof Error ? (this.data = c.toString(), this.error = c) : this.data = c
        }
    };

function A0(s) {
    return s != null && typeof s.status == "number" && typeof s.statusText == "string" && typeof s.internal == "boolean" && "data" in s
}

function C0(s) {
    return s.map(i => i.route.path).filter(Boolean).join("/").replace(/\/\/*/g, "/") || "/"
}
var hm = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";

function mm(s, i) {
    let c = s;
    if (typeof c != "string" || !rm.test(c)) return {
        absoluteURL: void 0,
        isExternal: !1,
        to: c
    };
    let f = c,
        r = !1;
    if (hm) try {
        let d = new URL(window.location.href),
            h = c.startsWith("//") ? new URL(d.protocol + c) : new URL(c),
            p = cl(h.pathname, i);
        h.origin === d.origin && p != null ? c = p + h.search + h.hash : r = !0
    } catch {
        Le(!1, `<Link to="${c}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)
    }
    return {
        absoluteURL: f,
        isExternal: r,
        to: c
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var gm = ["POST", "PUT", "PATCH", "DELETE"];
new Set(gm);
var _0 = ["GET", ...gm];
new Set(_0);
var Ga = U.createContext(null);
Ga.displayName = "DataRouter";
var Ti = U.createContext(null);
Ti.displayName = "DataRouterState";
var D0 = U.createContext(!1),
    pm = U.createContext({
        isTransitioning: !1
    });
pm.displayName = "ViewTransition";
var M0 = U.createContext(new Map);
M0.displayName = "Fetchers";
var N0 = U.createContext(null);
N0.displayName = "Await";
var De = U.createContext(null);
De.displayName = "Navigation";
var Ri = U.createContext(null);
Ri.displayName = "Location";
var fl = U.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
});
fl.displayName = "Route";
var fs = U.createContext(null);
fs.displayName = "RouteError";
var ym = "REACT_ROUTER_ERROR",
    U0 = "REDIRECT",
    L0 = "ROUTE_ERROR_RESPONSE";

function H0(s) {
    if (s.startsWith(`${ym}:${U0}:{`)) try {
        let i = JSON.parse(s.slice(28));
        if (typeof i == "object" && i && typeof i.status == "number" && typeof i.statusText == "string" && typeof i.location == "string" && typeof i.reloadDocument == "boolean" && typeof i.replace == "boolean") return i
    } catch {}
}

function w0(s) {
    if (s.startsWith(`${ym}:${L0}:{`)) try {
        let i = JSON.parse(s.slice(40));
        if (typeof i == "object" && i && typeof i.status == "number" && typeof i.statusText == "string") return new z0(i.status, i.statusText, i.data)
    } catch {}
}

function B0(s, {
    relative: i
} = {}) {
    Yt(Jn(), "useHref() may be used only in the context of a <Router> component.");
    let {
        basename: c,
        navigator: f
    } = U.useContext(De), {
        hash: r,
        pathname: d,
        search: h
    } = $n(s, {
        relative: i
    }), p = d;
    return c !== "/" && (p = d === "/" ? c : il([c, d])), f.createHref({
        pathname: p,
        search: h,
        hash: r
    })
}

function Jn() {
    return U.useContext(Ri) != null
}

function Il() {
    return Yt(Jn(), "useLocation() may be used only in the context of a <Router> component."), U.useContext(Ri).location
}
var vm = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";

function Sm(s) {
    U.useContext(De).static || U.useLayoutEffect(s)
}

function bm() {
    let {
        isDataRoute: s
    } = U.useContext(fl);
    return s ? F0() : j0()
}

function j0() {
    Yt(Jn(), "useNavigate() may be used only in the context of a <Router> component.");
    let s = U.useContext(Ga),
        {
            basename: i,
            navigator: c
        } = U.useContext(De),
        {
            matches: f
        } = U.useContext(fl),
        {
            pathname: r
        } = Il(),
        d = JSON.stringify(om(f)),
        h = U.useRef(!1);
    return Sm(() => {
        h.current = !0
    }), U.useCallback((y, g = {}) => {
        if (Le(h.current, vm), !h.current) return;
        if (typeof y == "number") {
            c.go(y);
            return
        }
        let b = dm(y, JSON.parse(d), r, g.relative === "path");
        s == null && i !== "/" && (b.pathname = b.pathname === "/" ? i : il([i, b.pathname])), (g.replace ? c.replace : c.push)(b, g.state, g)
    }, [i, c, d, r, s])
}
U.createContext(null);

function $n(s, {
    relative: i
} = {}) {
    let {
        matches: c
    } = U.useContext(fl), {
        pathname: f
    } = Il(), r = JSON.stringify(om(c));
    return U.useMemo(() => dm(s, JSON.parse(r), f, i === "path"), [s, r, f, i])
}

function q0(s, i) {
    return Em(s)
}

function Em(s, i, c, f, r) {
    Yt(Jn(), "useRoutes() may be used only in the context of a <Router> component.");
    let {
        navigator: d
    } = U.useContext(De), {
        matches: h
    } = U.useContext(fl), p = h[h.length - 1], y = p ? p.params : {}, g = p ? p.pathname : "/", b = p ? p.pathnameBase : "/", v = p && p.route; {
        let G = v && v.path || "";
        Om(g, !v || G.endsWith("*") || G.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${g}" (under <Route path="${G}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${G}"> to <Route path="${G==="/"?"*":`${G}/*`}">.`)
    }
    let T = Il(),
        _;
    _ = T;
    let N = _.pathname || "/",
        q = N;
    if (b !== "/") {
        let G = b.replace(/^\//, "").split("/");
        q = "/" + N.replace(/^\//, "").split("/").slice(G.length).join("/")
    }
    let j = cm(s, {
        pathname: q
    });
    return Le(v || j != null, `No routes matched location "${_.pathname}${_.search}${_.hash}" `), Le(j == null || j[j.length - 1].route.element !== void 0 || j[j.length - 1].route.Component !== void 0 || j[j.length - 1].route.lazy !== void 0, `Matched leaf route at location "${_.pathname}${_.search}${_.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`), X0(j && j.map(G => Object.assign({}, G, {
        params: Object.assign({}, y, G.params),
        pathname: il([b, d.encodeLocation ? d.encodeLocation(G.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : G.pathname]),
        pathnameBase: G.pathnameBase === "/" ? b : il([b, d.encodeLocation ? d.encodeLocation(G.pathnameBase.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : G.pathnameBase])
    })), h, c, f, r)
}

function Y0() {
    let s = k0(),
        i = A0(s) ? `${s.status} ${s.statusText}` : s instanceof Error ? s.message : JSON.stringify(s),
        c = s instanceof Error ? s.stack : null,
        f = "rgba(200,200,200, 0.5)",
        r = {
            padding: "0.5rem",
            backgroundColor: f
        },
        d = {
            padding: "2px 4px",
            backgroundColor: f
        },
        h = null;
    return console.error("Error handled by React Router default ErrorBoundary:", s), h = U.createElement(U.Fragment, null, U.createElement("p", null, "💿 Hey developer 👋"), U.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", U.createElement("code", {
        style: d
    }, "ErrorBoundary"), " or", " ", U.createElement("code", {
        style: d
    }, "errorElement"), " prop on your route.")), U.createElement(U.Fragment, null, U.createElement("h2", null, "Unexpected Application Error!"), U.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, i), c ? U.createElement("pre", {
        style: r
    }, c) : null, h)
}
var G0 = U.createElement(Y0, null),
    xm = class extends U.Component {
        constructor(s) {
            super(s), this.state = {
                location: s.location,
                revalidation: s.revalidation,
                error: s.error
            }
        }
        static getDerivedStateFromError(s) {
            return {
                error: s
            }
        }
        static getDerivedStateFromProps(s, i) {
            return i.location !== s.location || i.revalidation !== "idle" && s.revalidation === "idle" ? {
                error: s.error,
                location: s.location,
                revalidation: s.revalidation
            } : {
                error: s.error !== void 0 ? s.error : i.error,
                location: i.location,
                revalidation: s.revalidation || i.revalidation
            }
        }
        componentDidCatch(s, i) {
            this.props.onError ? this.props.onError(s, i) : console.error("React Router caught the following error during render", s)
        }
        render() {
            let s = this.state.error;
            if (this.context && typeof s == "object" && s && "digest" in s && typeof s.digest == "string") {
                const c = w0(s.digest);
                c && (s = c)
            }
            let i = s !== void 0 ? U.createElement(fl.Provider, {
                value: this.props.routeContext
            }, U.createElement(fs.Provider, {
                value: s,
                children: this.props.component
            })) : this.props.children;
            return this.context ? U.createElement(V0, {
                error: s
            }, i) : i
        }
    };
xm.contextType = D0;
var ls = new WeakMap;

function V0({
    children: s,
    error: i
}) {
    let {
        basename: c
    } = U.useContext(De);
    if (typeof i == "object" && i && "digest" in i && typeof i.digest == "string") {
        let f = H0(i.digest);
        if (f) {
            let r = ls.get(i);
            if (r) throw r;
            let d = mm(f.location, c);
            if (hm && !ls.get(i))
                if (d.isExternal || f.reloadDocument) window.location.href = d.absoluteURL || d.to;
                else {
                    const h = Promise.resolve().then(() => window.__reactRouterDataRouter.navigate(d.to, {
                        replace: f.replace
                    }));
                    throw ls.set(i, h), h
                }
            return U.createElement("meta", {
                httpEquiv: "refresh",
                content: `0;url=${d.absoluteURL||d.to}`
            })
        }
    }
    return s
}

function Q0({
    routeContext: s,
    match: i,
    children: c
}) {
    let f = U.useContext(Ga);
    return f && f.static && f.staticContext && (i.route.errorElement || i.route.ErrorBoundary) && (f.staticContext._deepestRenderedBoundaryId = i.route.id), U.createElement(fl.Provider, {
        value: s
    }, c)
}

function X0(s, i = [], c = null, f = null, r = null) {
    if (s == null) {
        if (!c) return null;
        if (c.errors) s = c.matches;
        else if (i.length === 0 && !c.initialized && c.matches.length > 0) s = c.matches;
        else return null
    }
    let d = s,
        h = c ? .errors;
    if (h != null) {
        let b = d.findIndex(v => v.route.id && h ? .[v.route.id] !== void 0);
        Yt(b >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(h).join(",")}`), d = d.slice(0, Math.min(d.length, b + 1))
    }
    let p = !1,
        y = -1;
    if (c)
        for (let b = 0; b < d.length; b++) {
            let v = d[b];
            if ((v.route.HydrateFallback || v.route.hydrateFallbackElement) && (y = b), v.route.id) {
                let {
                    loaderData: T,
                    errors: _
                } = c, N = v.route.loader && !T.hasOwnProperty(v.route.id) && (!_ || _[v.route.id] === void 0);
                if (v.route.lazy || N) {
                    p = !0, y >= 0 ? d = d.slice(0, y + 1) : d = [d[0]];
                    break
                }
            }
        }
    let g = c && f ? (b, v) => {
        f(b, {
            location: c.location,
            params: c.matches ? .[0] ? .params ? ? {},
            unstable_pattern: C0(c.matches),
            errorInfo: v
        })
    } : void 0;
    return d.reduceRight((b, v, T) => {
        let _, N = !1,
            q = null,
            j = null;
        c && (_ = h && v.route.id ? h[v.route.id] : void 0, q = v.route.errorElement || G0, p && (y < 0 && T === 0 ? (Om("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"), N = !0, j = null) : y === T && (N = !0, j = v.route.hydrateFallbackElement || null)));
        let V = i.concat(d.slice(0, T + 1)),
            G = () => {
                let K;
                return _ ? K = q : N ? K = j : v.route.Component ? K = U.createElement(v.route.Component, null) : v.route.element ? K = v.route.element : K = b, U.createElement(Q0, {
                    match: v,
                    routeContext: {
                        outlet: b,
                        matches: V,
                        isDataRoute: c != null
                    },
                    children: K
                })
            };
        return c && (v.route.ErrorBoundary || v.route.errorElement || T === 0) ? U.createElement(xm, {
            location: c.location,
            revalidation: c.revalidation,
            component: q,
            error: _,
            children: G(),
            routeContext: {
                outlet: null,
                matches: V,
                isDataRoute: !0
            },
            onError: g
        }) : G()
    }, null)
}

function ss(s) {
    return `${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}

function Z0(s) {
    let i = U.useContext(Ga);
    return Yt(i, ss(s)), i
}

function K0(s) {
    let i = U.useContext(Ti);
    return Yt(i, ss(s)), i
}

function J0(s) {
    let i = U.useContext(fl);
    return Yt(i, ss(s)), i
}

function rs(s) {
    let i = J0(s),
        c = i.matches[i.matches.length - 1];
    return Yt(c.route.id, `${s} can only be used on routes that contain a unique "id"`), c.route.id
}

function $0() {
    return rs("useRouteId")
}

function k0() {
    let s = U.useContext(fs),
        i = K0("useRouteError"),
        c = rs("useRouteError");
    return s !== void 0 ? s : i.errors ? .[c]
}

function F0() {
    let {
        router: s
    } = Z0("useNavigate"), i = rs("useNavigate"), c = U.useRef(!1);
    return Sm(() => {
        c.current = !0
    }), U.useCallback(async (r, d = {}) => {
        Le(c.current, vm), c.current && (typeof r == "number" ? await s.navigate(r) : await s.navigate(r, {
            fromRouteId: i,
            ...d
        }))
    }, [s, i])
}
var Ph = {};

function Om(s, i, c) {
    !i && !Ph[s] && (Ph[s] = !0, Le(!1, c))
}
U.memo(W0);

function W0({
    routes: s,
    future: i,
    state: c,
    onError: f
}) {
    return Em(s, void 0, c, f, i)
}

function P0({
    basename: s = "/",
    children: i = null,
    location: c,
    navigationType: f = "POP",
    navigator: r,
    static: d = !1,
    unstable_useTransitions: h
}) {
    Yt(!Jn(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
    let p = s.replace(/^\/*/, "/"),
        y = U.useMemo(() => ({
            basename: p,
            navigator: r,
            static: d,
            unstable_useTransitions: h,
            future: {}
        }), [p, r, d, h]);
    typeof c == "string" && (c = Kn(c));
    let {
        pathname: g = "/",
        search: b = "",
        hash: v = "",
        state: T = null,
        key: _ = "default"
    } = c, N = U.useMemo(() => {
        let q = cl(g, p);
        return q == null ? null : {
            location: {
                pathname: q,
                search: b,
                hash: v,
                state: T,
                key: _
            },
            navigationType: f
        }
    }, [p, g, b, v, T, _, f]);
    return Le(N != null, `<Router basename="${p}"> is not able to match the URL "${g}${b}${v}" because it does not start with the basename, so the <Router> won't render anything.`), N == null ? null : U.createElement(De.Provider, {
        value: y
    }, U.createElement(Ri.Provider, {
        children: i,
        value: N
    }))
}
var yi = "get",
    vi = "application/x-www-form-urlencoded";

function zi(s) {
    return typeof HTMLElement < "u" && s instanceof HTMLElement
}

function I0(s) {
    return zi(s) && s.tagName.toLowerCase() === "button"
}

function tv(s) {
    return zi(s) && s.tagName.toLowerCase() === "form"
}

function ev(s) {
    return zi(s) && s.tagName.toLowerCase() === "input"
}

function lv(s) {
    return !!(s.metaKey || s.altKey || s.ctrlKey || s.shiftKey)
}

function av(s, i) {
    return s.button === 0 && (!i || i === "_self") && !lv(s)
}
var pi = null;

function nv() {
    if (pi === null) try {
        new FormData(document.createElement("form"), 0), pi = !1
    } catch {
        pi = !0
    }
    return pi
}
var uv = new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);

function as(s) {
    return s != null && !uv.has(s) ? (Le(!1, `"${s}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${vi}"`), null) : s
}

function iv(s, i) {
    let c, f, r, d, h;
    if (tv(s)) {
        let p = s.getAttribute("action");
        f = p ? cl(p, i) : null, c = s.getAttribute("method") || yi, r = as(s.getAttribute("enctype")) || vi, d = new FormData(s)
    } else if (I0(s) || ev(s) && (s.type === "submit" || s.type === "image")) {
        let p = s.form;
        if (p == null) throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
        let y = s.getAttribute("formaction") || p.getAttribute("action");
        if (f = y ? cl(y, i) : null, c = s.getAttribute("formmethod") || p.getAttribute("method") || yi, r = as(s.getAttribute("formenctype")) || as(p.getAttribute("enctype")) || vi, d = new FormData(p, s), !nv()) {
            let {
                name: g,
                type: b,
                value: v
            } = s;
            if (b === "image") {
                let T = g ? `${g}.` : "";
                d.append(`${T}x`, "0"), d.append(`${T}y`, "0")
            } else g && d.append(g, v)
        }
    } else {
        if (zi(s)) throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
        c = yi, f = null, r = vi, h = s
    }
    return d && r === "text/plain" && (h = d, d = void 0), {
        action: f,
        method: c.toLowerCase(),
        encType: r,
        formData: d,
        body: h
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");

function os(s, i) {
    if (s === !1 || s === null || typeof s > "u") throw new Error(i)
}

function cv(s, i, c) {
    let f = typeof s == "string" ? new URL(s, typeof window > "u" ? "server://singlefetch/" : window.location.origin) : s;
    return f.pathname === "/" ? f.pathname = `_root.${c}` : i && cl(f.pathname, i) === "/" ? f.pathname = `${i.replace(/\/$/,"")}/_root.${c}` : f.pathname = `${f.pathname.replace(/\/$/,"")}.${c}`, f
}
async function fv(s, i) {
    if (s.id in i) return i[s.id];
    try {
        let c = await
        import (s.module);
        return i[s.id] = c, c
    } catch (c) {
        return console.error(`Error loading route module \`${s.module}\`, reloading page...`), console.error(c), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {})
    }
}

function sv(s) {
    return s == null ? !1 : s.href == null ? s.rel === "preload" && typeof s.imageSrcSet == "string" && typeof s.imageSizes == "string" : typeof s.rel == "string" && typeof s.href == "string"
}
async function rv(s, i, c) {
    let f = await Promise.all(s.map(async r => {
        let d = i.routes[r.route.id];
        if (d) {
            let h = await fv(d, c);
            return h.links ? h.links() : []
        }
        return []
    }));
    return mv(f.flat(1).filter(sv).filter(r => r.rel === "stylesheet" || r.rel === "preload").map(r => r.rel === "stylesheet" ? { ...r,
        rel: "prefetch",
        as: "style"
    } : { ...r,
        rel: "prefetch"
    }))
}

function Ih(s, i, c, f, r, d) {
    let h = (y, g) => c[g] ? y.route.id !== c[g].route.id : !0,
        p = (y, g) => c[g].pathname !== y.pathname || c[g].route.path ? .endsWith("*") && c[g].params["*"] !== y.params["*"];
    return d === "assets" ? i.filter((y, g) => h(y, g) || p(y, g)) : d === "data" ? i.filter((y, g) => {
        let b = f.routes[y.route.id];
        if (!b || !b.hasLoader) return !1;
        if (h(y, g) || p(y, g)) return !0;
        if (y.route.shouldRevalidate) {
            let v = y.route.shouldRevalidate({
                currentUrl: new URL(r.pathname + r.search + r.hash, window.origin),
                currentParams: c[0] ? .params || {},
                nextUrl: new URL(s, window.origin),
                nextParams: y.params,
                defaultShouldRevalidate: !0
            });
            if (typeof v == "boolean") return v
        }
        return !0
    }) : []
}

function ov(s, i, {
    includeHydrateFallback: c
} = {}) {
    return dv(s.map(f => {
        let r = i.routes[f.route.id];
        if (!r) return [];
        let d = [r.module];
        return r.clientActionModule && (d = d.concat(r.clientActionModule)), r.clientLoaderModule && (d = d.concat(r.clientLoaderModule)), c && r.hydrateFallbackModule && (d = d.concat(r.hydrateFallbackModule)), r.imports && (d = d.concat(r.imports)), d
    }).flat(1))
}

function dv(s) {
    return [...new Set(s)]
}

function hv(s) {
    let i = {},
        c = Object.keys(s).sort();
    for (let f of c) i[f] = s[f];
    return i
}

function mv(s, i) {
    let c = new Set;
    return new Set(i), s.reduce((f, r) => {
        let d = JSON.stringify(hv(r));
        return c.has(d) || (c.add(d), f.push({
            key: d,
            link: r
        })), f
    }, [])
}

function Tm() {
    let s = U.useContext(Ga);
    return os(s, "You must render this element inside a <DataRouterContext.Provider> element"), s
}

function gv() {
    let s = U.useContext(Ti);
    return os(s, "You must render this element inside a <DataRouterStateContext.Provider> element"), s
}
var ds = U.createContext(void 0);
ds.displayName = "FrameworkContext";

function Rm() {
    let s = U.useContext(ds);
    return os(s, "You must render this element inside a <HydratedRouter> element"), s
}

function pv(s, i) {
    let c = U.useContext(ds),
        [f, r] = U.useState(!1),
        [d, h] = U.useState(!1),
        {
            onFocus: p,
            onBlur: y,
            onMouseEnter: g,
            onMouseLeave: b,
            onTouchStart: v
        } = i,
        T = U.useRef(null);
    U.useEffect(() => {
        if (s === "render" && h(!0), s === "viewport") {
            let q = V => {
                    V.forEach(G => {
                        h(G.isIntersecting)
                    })
                },
                j = new IntersectionObserver(q, {
                    threshold: .5
                });
            return T.current && j.observe(T.current), () => {
                j.disconnect()
            }
        }
    }, [s]), U.useEffect(() => {
        if (f) {
            let q = setTimeout(() => {
                h(!0)
            }, 100);
            return () => {
                clearTimeout(q)
            }
        }
    }, [f]);
    let _ = () => {
            r(!0)
        },
        N = () => {
            r(!1), h(!1)
        };
    return c ? s !== "intent" ? [d, T, {}] : [d, T, {
        onFocus: qn(p, _),
        onBlur: qn(y, N),
        onMouseEnter: qn(g, _),
        onMouseLeave: qn(b, N),
        onTouchStart: qn(v, _)
    }] : [!1, T, {}]
}

function qn(s, i) {
    return c => {
        s && s(c), c.defaultPrevented || i(c)
    }
}

function yv({
    page: s,
    ...i
}) {
    let {
        router: c
    } = Tm(), f = U.useMemo(() => cm(c.routes, s, c.basename), [c.routes, s, c.basename]);
    return f ? U.createElement(Sv, {
        page: s,
        matches: f,
        ...i
    }) : null
}

function vv(s) {
    let {
        manifest: i,
        routeModules: c
    } = Rm(), [f, r] = U.useState([]);
    return U.useEffect(() => {
        let d = !1;
        return rv(s, i, c).then(h => {
            d || r(h)
        }), () => {
            d = !0
        }
    }, [s, i, c]), f
}

function Sv({
    page: s,
    matches: i,
    ...c
}) {
    let f = Il(),
        {
            manifest: r,
            routeModules: d
        } = Rm(),
        {
            basename: h
        } = Tm(),
        {
            loaderData: p,
            matches: y
        } = gv(),
        g = U.useMemo(() => Ih(s, i, y, r, f, "data"), [s, i, y, r, f]),
        b = U.useMemo(() => Ih(s, i, y, r, f, "assets"), [s, i, y, r, f]),
        v = U.useMemo(() => {
            if (s === f.pathname + f.search + f.hash) return [];
            let N = new Set,
                q = !1;
            if (i.forEach(V => {
                    let G = r.routes[V.route.id];
                    !G || !G.hasLoader || (!g.some(K => K.route.id === V.route.id) && V.route.id in p && d[V.route.id] ? .shouldRevalidate || G.hasClientLoader ? q = !0 : N.add(V.route.id))
                }), N.size === 0) return [];
            let j = cv(s, h, "data");
            return q && N.size > 0 && j.searchParams.set("_routes", i.filter(V => N.has(V.route.id)).map(V => V.route.id).join(",")), [j.pathname + j.search]
        }, [h, p, f, r, g, i, s, d]),
        T = U.useMemo(() => ov(b, r), [b, r]),
        _ = vv(b);
    return U.createElement(U.Fragment, null, v.map(N => U.createElement("link", {
        key: N,
        rel: "prefetch",
        as: "fetch",
        href: N,
        ...c
    })), T.map(N => U.createElement("link", {
        key: N,
        rel: "modulepreload",
        href: N,
        ...c
    })), _.map(({
        key: N,
        link: q
    }) => U.createElement("link", {
        key: N,
        nonce: c.nonce,
        ...q
    })))
}

function bv(...s) {
    return i => {
        s.forEach(c => {
            typeof c == "function" ? c(i) : c != null && (c.current = i)
        })
    }
}
var Ev = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
    Ev && (window.__reactRouterVersion = "7.11.0")
} catch {}

function xv({
    basename: s,
    children: i,
    unstable_useTransitions: c,
    window: f
}) {
    let r = U.useRef();
    r.current == null && (r.current = a0({
        window: f,
        v5Compat: !0
    }));
    let d = r.current,
        [h, p] = U.useState({
            action: d.action,
            location: d.location
        }),
        y = U.useCallback(g => {
            c === !1 ? p(g) : U.startTransition(() => p(g))
        }, [c]);
    return U.useLayoutEffect(() => d.listen(y), [d, y]), U.createElement(P0, {
        basename: s,
        children: i,
        location: h.location,
        navigationType: h.action,
        navigator: d,
        unstable_useTransitions: c
    })
}
var zm = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
    Am = U.forwardRef(function({
        onClick: i,
        discover: c = "render",
        prefetch: f = "none",
        relative: r,
        reloadDocument: d,
        replace: h,
        state: p,
        target: y,
        to: g,
        preventScrollReset: b,
        viewTransition: v,
        unstable_defaultShouldRevalidate: T,
        ..._
    }, N) {
        let {
            basename: q,
            unstable_useTransitions: j
        } = U.useContext(De), V = typeof g == "string" && zm.test(g), G = mm(g, q);
        g = G.to;
        let K = B0(g, {
                relative: r
            }),
            [ut, ft, pt] = pv(f, _),
            F = zv(g, {
                replace: h,
                state: p,
                target: y,
                preventScrollReset: b,
                relative: r,
                viewTransition: v,
                unstable_defaultShouldRevalidate: T,
                unstable_useTransitions: j
            });

        function zt(Ct) {
            i && i(Ct), Ct.defaultPrevented || F(Ct)
        }
        let Ot = U.createElement("a", { ..._,
            ...pt,
            href: G.absoluteURL || K,
            onClick: G.isExternal || d ? i : zt,
            ref: bv(N, ft),
            target: y,
            "data-discover": !V && c === "render" ? "true" : void 0
        });
        return ut && !V ? U.createElement(U.Fragment, null, Ot, U.createElement(yv, {
            page: K
        })) : Ot
    });
Am.displayName = "Link";
var Ov = U.forwardRef(function({
    "aria-current": i = "page",
    caseSensitive: c = !1,
    className: f = "",
    end: r = !1,
    style: d,
    to: h,
    viewTransition: p,
    children: y,
    ...g
}, b) {
    let v = $n(h, {
            relative: g.relative
        }),
        T = Il(),
        _ = U.useContext(Ti),
        {
            navigator: N,
            basename: q
        } = U.useContext(De),
        j = _ != null && Mv(v) && p === !0,
        V = N.encodeLocation ? N.encodeLocation(v).pathname : v.pathname,
        G = T.pathname,
        K = _ && _.navigation && _.navigation.location ? _.navigation.location.pathname : null;
    c || (G = G.toLowerCase(), K = K ? K.toLowerCase() : null, V = V.toLowerCase()), K && q && (K = cl(K, q) || K);
    const ut = V !== "/" && V.endsWith("/") ? V.length - 1 : V.length;
    let ft = G === V || !r && G.startsWith(V) && G.charAt(ut) === "/",
        pt = K != null && (K === V || !r && K.startsWith(V) && K.charAt(V.length) === "/"),
        F = {
            isActive: ft,
            isPending: pt,
            isTransitioning: j
        },
        zt = ft ? i : void 0,
        Ot;
    typeof f == "function" ? Ot = f(F) : Ot = [f, ft ? "active" : null, pt ? "pending" : null, j ? "transitioning" : null].filter(Boolean).join(" ");
    let Ct = typeof d == "function" ? d(F) : d;
    return U.createElement(Am, { ...g,
        "aria-current": zt,
        className: Ot,
        ref: b,
        style: Ct,
        to: h,
        viewTransition: p
    }, typeof y == "function" ? y(F) : y)
});
Ov.displayName = "NavLink";
var Tv = U.forwardRef(({
    discover: s = "render",
    fetcherKey: i,
    navigate: c,
    reloadDocument: f,
    replace: r,
    state: d,
    method: h = yi,
    action: p,
    onSubmit: y,
    relative: g,
    preventScrollReset: b,
    viewTransition: v,
    unstable_defaultShouldRevalidate: T,
    ..._
}, N) => {
    let {
        unstable_useTransitions: q
    } = U.useContext(De), j = _v(), V = Dv(p, {
        relative: g
    }), G = h.toLowerCase() === "get" ? "get" : "post", K = typeof p == "string" && zm.test(p), ut = ft => {
        if (y && y(ft), ft.defaultPrevented) return;
        ft.preventDefault();
        let pt = ft.nativeEvent.submitter,
            F = pt ? .getAttribute("formmethod") || h,
            zt = () => j(pt || ft.currentTarget, {
                fetcherKey: i,
                method: F,
                navigate: c,
                replace: r,
                state: d,
                relative: g,
                preventScrollReset: b,
                viewTransition: v,
                unstable_defaultShouldRevalidate: T
            });
        q && c !== !1 ? U.startTransition(() => zt()) : zt()
    };
    return U.createElement("form", {
        ref: N,
        method: G,
        action: V,
        onSubmit: f ? y : ut,
        ..._,
        "data-discover": !K && s === "render" ? "true" : void 0
    })
});
Tv.displayName = "Form";

function Rv(s) {
    return `${s} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}

function Cm(s) {
    let i = U.useContext(Ga);
    return Yt(i, Rv(s)), i
}

function zv(s, {
    target: i,
    replace: c,
    state: f,
    preventScrollReset: r,
    relative: d,
    viewTransition: h,
    unstable_defaultShouldRevalidate: p,
    unstable_useTransitions: y
} = {}) {
    let g = bm(),
        b = Il(),
        v = $n(s, {
            relative: d
        });
    return U.useCallback(T => {
        if (av(T, i)) {
            T.preventDefault();
            let _ = c !== void 0 ? c : Zn(b) === Zn(v),
                N = () => g(s, {
                    replace: _,
                    state: f,
                    preventScrollReset: r,
                    relative: d,
                    viewTransition: h,
                    unstable_defaultShouldRevalidate: p
                });
            y ? U.startTransition(() => N()) : N()
        }
    }, [b, g, v, c, f, i, s, r, d, h, p, y])
}
var Av = 0,
    Cv = () => `__${String(++Av)}__`;

function _v() {
    let {
        router: s
    } = Cm("useSubmit"), {
        basename: i
    } = U.useContext(De), c = $0(), f = s.fetch, r = s.navigate;
    return U.useCallback(async (d, h = {}) => {
        let {
            action: p,
            method: y,
            encType: g,
            formData: b,
            body: v
        } = iv(d, i);
        if (h.navigate === !1) {
            let T = h.fetcherKey || Cv();
            await f(T, c, h.action || p, {
                unstable_defaultShouldRevalidate: h.unstable_defaultShouldRevalidate,
                preventScrollReset: h.preventScrollReset,
                formData: b,
                body: v,
                formMethod: h.method || y,
                formEncType: h.encType || g,
                flushSync: h.flushSync
            })
        } else await r(h.action || p, {
            unstable_defaultShouldRevalidate: h.unstable_defaultShouldRevalidate,
            preventScrollReset: h.preventScrollReset,
            formData: b,
            body: v,
            formMethod: h.method || y,
            formEncType: h.encType || g,
            replace: h.replace,
            state: h.state,
            fromRouteId: c,
            flushSync: h.flushSync,
            viewTransition: h.viewTransition
        })
    }, [f, r, i, c])
}

function Dv(s, {
    relative: i
} = {}) {
    let {
        basename: c
    } = U.useContext(De), f = U.useContext(fl);
    Yt(f, "useFormAction must be used inside a RouteContext");
    let [r] = f.matches.slice(-1), d = { ...$n(s || ".", {
            relative: i
        })
    }, h = Il();
    if (s == null) {
        d.search = h.search;
        let p = new URLSearchParams(d.search),
            y = p.getAll("index");
        if (y.some(b => b === "")) {
            p.delete("index"), y.filter(v => v).forEach(v => p.append("index", v));
            let b = p.toString();
            d.search = b ? `?${b}` : ""
        }
    }
    return (!s || s === ".") && r.route.index && (d.search = d.search ? d.search.replace(/^\?/, "?index&") : "?index"), c !== "/" && (d.pathname = d.pathname === "/" ? c : il([c, d.pathname])), Zn(d)
}

function Mv(s, {
    relative: i
} = {}) {
    let c = U.useContext(pm);
    Yt(c != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
    let {
        basename: f
    } = Cm("useViewTransitionState"), r = $n(s, {
        relative: i
    });
    if (!c.isTransitioning) return !1;
    let d = cl(c.currentLocation.pathname, f) || c.currentLocation.pathname,
        h = cl(c.nextLocation.pathname, f) || c.nextLocation.pathname;
    return xi(r.pathname, h) != null || xi(r.pathname, d) != null
}
const Nv = "modulepreload",
    Uv = function(s) {
        return "/" + s
    },
    tm = {},
    Ai = function(i, c, f) {
        let r = Promise.resolve();
        if (c && c.length > 0) {
            let y = function(g) {
                return Promise.all(g.map(b => Promise.resolve(b).then(v => ({
                    status: "fulfilled",
                    value: v
                }), v => ({
                    status: "rejected",
                    reason: v
                }))))
            };
            document.getElementsByTagName("link");
            const h = document.querySelector("meta[property=csp-nonce]"),
                p = h ? .nonce || h ? .getAttribute("nonce");
            r = y(c.map(g => {
                if (g = Uv(g), g in tm) return;
                tm[g] = !0;
                const b = g.endsWith(".css"),
                    v = b ? '[rel="stylesheet"]' : "";
                if (document.querySelector(`link[href="${g}"]${v}`)) return;
                const T = document.createElement("link");
                if (T.rel = b ? "stylesheet" : Nv, b || (T.as = "script"), T.crossOrigin = "", T.href = g, p && T.setAttribute("nonce", p), document.head.appendChild(T), b) return new Promise((_, N) => {
                    T.addEventListener("load", _), T.addEventListener("error", () => N(new Error(`Unable to preload CSS for ${g}`)))
                })
            }))
        }

        function d(h) {
            const p = new Event("vite:preloadError", {
                cancelable: !0
            });
            if (p.payload = h, window.dispatchEvent(p), !p.defaultPrevented) throw h
        }
        return r.then(h => {
            for (const p of h || []) p.status === "rejected" && d(p.reason);
            return i().catch(d)
        })
    },
    Lv = U.lazy(() => Ai(() =>
        import ("./page-CMxgIUym.js"), [])),
    Hv = U.lazy(() => Ai(() =>
        import ("./page-C3l3m2F0.js"), [])),
    wv = U.lazy(() => Ai(() =>
        import ("./page-CFVmHjZV.js"), [])),
    Bv = U.lazy(() => Ai(() =>
        import ("./NotFound-DR66WhTb.js"), [])),
    jv = [{
        path: "/",
        element: Ye.jsx(Lv, {})
    }, {
        path: "/order",
        element: Ye.jsx(Hv, {})
    }, {
        path: "/discount-codes",
        element: Ye.jsx(wv, {})
    }, {
        path: "*",
        element: Ye.jsx(Bv, {})
    }];
let _m;
new Promise(s => {
    _m = s
});

function qv() {
    const s = q0(jv),
        i = bm();
    return U.useEffect(() => {
        window.REACT_APP_NAVIGATE = i, _m(window.REACT_APP_NAVIGATE)
    }), s
}
const Dm = U.createContext(void 0);

function Yv({
    children: s
}) {
    const [i, c] = U.useState(() => {
        const g = localStorage.getItem("cart");
        return g ? JSON.parse(g) : []
    });
    U.useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(i))
    }, [i]);
    const f = g => {
            c(b => b.find(T => T.id === g.id) ? b.map(T => T.id === g.id ? { ...T,
                quantity: T.quantity + 1
            } : T) : [...b, { ...g,
                quantity: 1
            }])
        },
        r = g => {
            c(b => b.filter(v => v.id !== g))
        },
        d = (g, b) => {
            if (b <= 0) {
                r(g);
                return
            }
            c(v => v.map(T => T.id === g ? { ...T,
                quantity: b
            } : T))
        },
        h = () => {
            c([])
        },
        p = () => i.reduce((g, b) => g + b.quantity, 0),
        y = () => i.reduce((g, b) => g + b.price * b.quantity, 0);
    return Ye.jsx(Dm.Provider, {
        value: {
            cart: i,
            addToCart: f,
            removeFromCart: r,
            updateQuantity: d,
            clearCart: h,
            getTotalItems: p,
            getTotalPrice: y
        },
        children: s
    })
}

function Vv() {
    const s = U.useContext(Dm);
    if (s === void 0) throw new Error("useCart must be used within a CartProvider");
    return s
}

function Gv() {
    return Ye.jsx(xv, {
        basename: "/",
        children: Ye.jsx(Yv, {
            children: Ye.jsx(qv, {})
        })
    })
}
l0.createRoot(document.getElementById("root")).render(Ye.jsx(U.StrictMode, {
    children: Ye.jsx(Gv, {})
}));
export {
    bm as a, Il as b, Ye as j, U as r, Vv as u
};
//# sourceMappingURL=index-kCeIywrK.js.map