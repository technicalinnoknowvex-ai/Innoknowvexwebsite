(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[hmr-entry]/hmr-entry.js { ENTRY => \"[project]/src/pages/_app\" }", (function(__turbopack_context__){
"use strict";

__turbopack_context__.r("[next]/entry/page-loader.ts { PAGE => \"[project]/src/pages/_app.jsx [client] (ecmascript)\" } [client] (ecmascript)");
}),
"[next]/entry/page-loader.ts { PAGE => \"[project]/src/pages/_app.jsx [client] (ecmascript)\" } [client] (ecmascript)", ((__turbopack_context__, module, exports) => {

const PAGE_PATH = "/_app";
(window.__NEXT_P = window.__NEXT_P || []).push([
    PAGE_PATH,
    ()=>{
        return __turbopack_context__.r("[project]/src/pages/_app.jsx [client] (ecmascript)");
    }
]);
// @ts-expect-error module.hot exists
if ("TURBOPACK compile-time truthy", 1) {
    // @ts-expect-error module.hot exists
    module.hot.dispose(function() {
        window.__NEXT_P.push([
            PAGE_PATH
        ]);
    });
}
}),
"[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ChristmasTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/src/components/common/ChristmasTheme/ChristmasTheme.module.css [client] (css module)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const SLEIGH_CLIP_START = 0.95;
const MAX_SLEIGH_HEIGHT = 270;
const GREETING_SESSION_KEY = "innoknowvex_christmas_greeting_shown";
const emptySubscribe = ()=>()=>{};
let hasShownGreetingThisLoad = false;
function hasSeenGreetingInSession() {
    if (hasShownGreetingThisLoad) return true;
    try {
        return window.sessionStorage.getItem(GREETING_SESSION_KEY) === "1";
    } catch  {
        return false;
    }
}
function markGreetingSeenInSession() {
    hasShownGreetingThisLoad = true;
    try {
        window.sessionStorage.setItem(GREETING_SESSION_KEY, "1");
    } catch  {
    // Ignore storage errors in restricted browser contexts
    }
}
const SNOWFLAKES = [
    {
        id: 1,
        left: "2%",
        size: 11,
        duration: "12.5s",
        delay: "-2s",
        drift: "18px",
        depth: "near",
        glyph: "❄"
    },
    {
        id: 2,
        left: "5%",
        size: 5,
        duration: "15.5s",
        delay: "-6s",
        drift: "-14px",
        depth: "far",
        glyph: "dot"
    },
    {
        id: 3,
        left: "9%",
        size: 8,
        duration: "11.5s",
        delay: "-9s",
        drift: "20px",
        depth: "near",
        glyph: "dot"
    },
    {
        id: 4,
        left: "13%",
        size: 6,
        duration: "10.8s",
        delay: "-1s",
        drift: "-16px",
        depth: "mid",
        glyph: "dot"
    },
    {
        id: 5,
        left: "17%",
        size: 10,
        duration: "14.8s",
        delay: "-11s",
        drift: "15px",
        depth: "mid",
        glyph: "❅"
    },
    {
        id: 6,
        left: "21%",
        size: 4,
        duration: "16.8s",
        delay: "-4s",
        drift: "-18px",
        depth: "far",
        glyph: "dot"
    },
    {
        id: 7,
        left: "25%",
        size: 9,
        duration: "13.2s",
        delay: "-8s",
        drift: "22px",
        depth: "near",
        glyph: "dot"
    },
    {
        id: 8,
        left: "29%",
        size: 6,
        duration: "12.2s",
        delay: "-3s",
        drift: "-12px",
        depth: "mid",
        glyph: "dot"
    },
    {
        id: 9,
        left: "34%",
        size: 12,
        duration: "13.6s",
        delay: "-10s",
        drift: "16px",
        depth: "mid",
        glyph: "❆"
    },
    {
        id: 10,
        left: "38%",
        size: 5,
        duration: "14.2s",
        delay: "-5s",
        drift: "-14px",
        depth: "far",
        glyph: "dot"
    },
    {
        id: 11,
        left: "42%",
        size: 8,
        duration: "11.8s",
        delay: "-7s",
        drift: "19px",
        depth: "near",
        glyph: "dot"
    },
    {
        id: 12,
        left: "46%",
        size: 7,
        duration: "12.6s",
        delay: "-12s",
        drift: "-16px",
        depth: "mid",
        glyph: "dot"
    },
    {
        id: 13,
        left: "50%",
        size: 13,
        duration: "15s",
        delay: "-2.5s",
        drift: "15px",
        depth: "near",
        glyph: "❄"
    },
    {
        id: 14,
        left: "54%",
        size: 5,
        duration: "15.8s",
        delay: "-6.5s",
        drift: "-14px",
        depth: "far",
        glyph: "dot"
    },
    {
        id: 15,
        left: "58%",
        size: 9,
        duration: "12.2s",
        delay: "-9.5s",
        drift: "20px",
        depth: "near",
        glyph: "dot"
    },
    {
        id: 16,
        left: "62%",
        size: 6,
        duration: "13s",
        delay: "-4.5s",
        drift: "-17px",
        depth: "mid",
        glyph: "dot"
    },
    {
        id: 17,
        left: "66%",
        size: 11,
        duration: "14.4s",
        delay: "-8.5s",
        drift: "14px",
        depth: "mid",
        glyph: "❅"
    },
    {
        id: 18,
        left: "70%",
        size: 4,
        duration: "16.4s",
        delay: "-1.5s",
        drift: "-13px",
        depth: "far",
        glyph: "dot"
    },
    {
        id: 19,
        left: "74%",
        size: 8,
        duration: "12.5s",
        delay: "-5.2s",
        drift: "18px",
        depth: "near",
        glyph: "dot"
    },
    {
        id: 20,
        left: "78%",
        size: 6,
        duration: "11.6s",
        delay: "-9.1s",
        drift: "-15px",
        depth: "mid",
        glyph: "dot"
    },
    {
        id: 21,
        left: "82%",
        size: 10,
        duration: "14.8s",
        delay: "-3.4s",
        drift: "16px",
        depth: "mid",
        glyph: "❆"
    },
    {
        id: 22,
        left: "86%",
        size: 7,
        duration: "12.9s",
        delay: "-7.6s",
        drift: "-18px",
        depth: "mid",
        glyph: "dot"
    },
    {
        id: 23,
        left: "90%",
        size: 9,
        duration: "13.4s",
        delay: "-10.4s",
        drift: "17px",
        depth: "near",
        glyph: "dot"
    },
    {
        id: 24,
        left: "94%",
        size: 5,
        duration: "15.4s",
        delay: "-2.8s",
        drift: "-14px",
        depth: "far",
        glyph: "dot"
    },
    {
        id: 25,
        left: "97%",
        size: 7,
        duration: "14s",
        delay: "-6.2s",
        drift: "-16px",
        depth: "mid",
        glyph: "dot"
    },
    {
        id: 26,
        left: "48%",
        size: 10,
        duration: "13.8s",
        delay: "-13s",
        drift: "21px",
        depth: "near",
        glyph: "dot"
    }
];
const LIGHT_BULBS = [
    "gold",
    "red",
    "emerald",
    "cyan",
    "gold",
    "red",
    "emerald",
    "cyan",
    "gold",
    "red",
    "emerald",
    "cyan",
    "gold",
    "red",
    "emerald",
    "cyan",
    "gold",
    "red",
    "emerald",
    "cyan",
    "gold",
    "red",
    "emerald",
    "cyan"
];
function SantaClausIllustration() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].santaSvg,
        viewBox: "0 0 128 110",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "64",
                cy: "54",
                r: "46",
                fill: "url(#santaAura)"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 76,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("radialGradient", {
                    id: "santaAura",
                    cx: "50%",
                    cy: "50%",
                    r: "50%",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                            offset: "0%",
                            stopColor: "#ffe27a",
                            stopOpacity: "0.45"
                        }, void 0, false, {
                            fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                            offset: "100%",
                            stopColor: "#ffe27a",
                            stopOpacity: "0"
                        }, void 0, false, {
                            fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                            lineNumber: 80,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                    lineNumber: 78,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 77,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M26 102c3-22 18-32 38-32s35 10 38 32H26Z",
                fill: "#d72638"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 85,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M56 70h16v32H56z",
                fill: "#fff7ec"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 86,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "30",
                y: "92",
                width: "68",
                height: "7",
                rx: "3.5",
                fill: "#182230"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 87,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "57",
                y: "90",
                width: "14",
                height: "11",
                rx: "2.5",
                fill: "#f7c844",
                stroke: "#9f7014",
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 88,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "64",
                cy: "48",
                r: "21",
                fill: "#ffd4b8"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 91,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "54",
                cy: "51",
                r: "3.6",
                fill: "#ff8f8f",
                opacity: "0.65"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 92,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "74",
                cy: "51",
                r: "3.6",
                fill: "#ff8f8f",
                opacity: "0.65"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 93,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M42 50c0 16 10 30 22 30s22-14 22-30c-5 5-13 7-22 7s-17-2-22-7Z",
                fill: "#ffffff"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 96,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M51 54c4-3 9-2 13 1 4-3 9-4 13-1-2 5-8 6-13 3-5 3-11 2-13-3Z",
                fill: "#f3f6fb"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 100,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "64",
                cy: "50",
                r: "3.4",
                fill: "#ff7474"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "56",
                cy: "44",
                r: "2.3",
                fill: "#172438"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 104,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "72",
                cy: "44",
                r: "2.3",
                fill: "#172438"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "55.2",
                cy: "43.2",
                r: "0.8",
                fill: "#ffffff"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "71.2",
                cy: "43.2",
                r: "0.8",
                fill: "#ffffff"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 107,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M51 39c2.5-1.5 6.5-1.5 9 0",
                stroke: "#ffffff",
                strokeWidth: "2.5",
                strokeLinecap: "round",
                fill: "none"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 108,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M68 39c2.5-1.5 6.5-1.5 9 0",
                stroke: "#ffffff",
                strokeWidth: "2.5",
                strokeLinecap: "round",
                fill: "none"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 109,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M41 37c4-18 19-28 36-24 10 2 18 10 19 20-8-4-16-2-20 4H41Z",
                fill: "#d72638"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 112,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "40",
                y: "33",
                width: "48",
                height: "9",
                rx: "4.5",
                fill: "#ffffff"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 113,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "96",
                cy: "34",
                r: "6.5",
                fill: "#ffffff"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 114,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "84",
                y: "64",
                width: "24",
                height: "20",
                rx: "3.5",
                fill: "#16a34a",
                stroke: "#ffd86b",
                strokeWidth: "1.5"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 117,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "94",
                y: "64",
                width: "4",
                height: "20",
                fill: "#ffd86b"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 118,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "84",
                y: "72",
                width: "24",
                height: "4",
                fill: "#ffd86b"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 119,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M96 64c-4-5-8-1-4 0h4Zm0 0c4-5 8-1 4 0h-4Z",
                fill: "#ffd86b"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 120,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "84",
                cy: "77",
                r: "5",
                fill: "#ffd4b8"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 121,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "29",
                cy: "64",
                r: "5.5",
                fill: "#ffffff"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "28",
                cy: "59",
                r: "5",
                fill: "#ffd4b8"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 125,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
        lineNumber: 70,
        columnNumber: 5
    }, this);
}
_c = SantaClausIllustration;
function createSleighStudioKeyer(displayCanvas) {
    const displayCtx = displayCanvas.getContext("2d", {
        alpha: true
    });
    const workCanvas = document.createElement("canvas");
    const workCtx = workCanvas.getContext("2d", {
        willReadFrequently: true
    });
    if (!displayCtx || !workCtx) return null;
    let bgMask = new Uint8Array(0);
    let queue = new Int32Array(0);
    return {
        render (video) {
            const vw = video.videoWidth;
            const vh = video.videoHeight;
            if (!vw || !vh) return;
            const scale = vh > MAX_SLEIGH_HEIGHT ? MAX_SLEIGH_HEIGHT / vh : 1;
            const width = Math.max(1, Math.round(vw * scale));
            const height = Math.max(1, Math.round(vh * scale));
            const total = width * height;
            if (workCanvas.width !== width || workCanvas.height !== height) {
                workCanvas.width = width;
                workCanvas.height = height;
                displayCanvas.width = width;
                displayCanvas.height = height;
                bgMask = new Uint8Array(total);
                queue = new Int32Array(total);
            }
            workCtx.drawImage(video, 0, 0, width, height);
            const frame = workCtx.getImageData(0, 0, width, height);
            const pixels = frame.data;
            bgMask.fill(0);
            let head = 0;
            let tail = 0;
            // Protect Santa's head/beard and gift ribbons from cream/pocket sweeps while
            // letting pure-white BFS clear all sky around his hat and gift stack.
            const santaMinX = Math.floor(width * 0.2);
            const santaMaxX = Math.floor(width * 0.43);
            const santaMinY = Math.floor(height * 0.14);
            const santaMaxY = Math.floor(height * 0.52);
            const isProtectedSantaArea = (x, y)=>x >= santaMinX && x <= santaMaxX && y >= santaMinY && y <= santaMaxY;
            const isOuterBackdropOrCream = (idx, x, y)=>{
                const p = idx * 4;
                const r = pixels[p];
                const g = pixels[p + 1];
                const b = pixels[p + 2];
                const minC = Math.min(r, g, b);
                const maxC = Math.max(r, g, b);
                const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
                if (luma >= 228 && maxC - minC <= 18 && minC >= 216) {
                    return true;
                }
                if (isProtectedSantaArea(x, y)) {
                    return false;
                }
                return luma >= 204 && minC >= 152 && r >= 210 && g >= 198;
            };
            const trySeed = (idx, x, y)=>{
                if (bgMask[idx] === 0 && isOuterBackdropOrCream(idx, x, y)) {
                    bgMask[idx] = 1;
                    queue[tail++] = idx;
                }
            };
            for(let x = 0; x < width; x++){
                trySeed(x, x, 0);
                trySeed((height - 1) * width + x, x, height - 1);
            }
            for(let y = 1; y < height - 1; y++){
                trySeed(y * width, 0, y);
                trySeed(y * width + (width - 1), width - 1, y);
            }
            while(head < tail){
                const current = queue[head++];
                const x = current % width;
                const y = (current - x) / width;
                if (x > 0) trySeed(current - 1, x - 1, y);
                if (x + 1 < width) trySeed(current + 1, x + 1, y);
                if (y > 0) trySeed(current - width, x, y - 1);
                if (y + 1 < height) trySeed(current + width, x, y + 1);
            }
            // Also clear trapped white/cream sky between reindeer legs, antlers, reins, and runners
            for(let y = 0; y < height; y++){
                const rowOffset = y * width;
                for(let x = 0; x < width; x++){
                    const idx = rowOffset + x;
                    if (bgMask[idx] === 1 || isProtectedSantaArea(x, y)) continue;
                    const p = idx * 4;
                    const r = pixels[p];
                    const g = pixels[p + 1];
                    const b = pixels[p + 2];
                    const minC = Math.min(r, g, b);
                    const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
                    if (luma >= 212 && minC >= 162 && r >= 216 && g >= 204) {
                        bgMask[idx] = 1;
                    }
                }
            }
            const markStartX = Math.floor(width * 0.87);
            const markStartY = Math.floor(height * 0.88);
            for(let y = 0; y < height; y++){
                const rowOffset = y * width;
                for(let x = 0; x < width; x++){
                    const idx = rowOffset + x;
                    const p = idx * 4;
                    if (bgMask[idx] === 1 || x >= markStartX && y >= markStartY) {
                        pixels[p + 3] = 0;
                        continue;
                    }
                    const touchesBg = x > 0 && bgMask[idx - 1] === 1 || x + 1 < width && bgMask[idx + 1] === 1 || y > 0 && bgMask[idx - width] === 1 || y + 1 < height && bgMask[idx + width] === 1;
                    if (touchesBg && !isProtectedSantaArea(x, y)) {
                        const r = pixels[p];
                        const g = pixels[p + 1];
                        const b = pixels[p + 2];
                        const minC = Math.min(r, g, b);
                        const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
                        if (luma > 184 && minC > 136) {
                            const alphaScale = Math.max(0, Math.min(1, (214 - luma) / 30));
                            pixels[p + 3] = Math.round(alphaScale * 255);
                        }
                    }
                }
            }
            displayCtx.putImageData(frame, 0, 0);
        }
    };
}
function SantaSleighFlyby() {
    _s();
    const videoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isReady, setIsReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SantaSleighFlyby.useEffect": ()=>{
            const video = videoRef.current;
            const canvas = canvasRef.current;
            if (!video || !canvas) return undefined;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                return undefined;
            }
            const keyer = createSleighStudioKeyer(canvas);
            if (!keyer) return undefined;
            let rafId = null;
            let vfcId = null;
            let isDisposed = false;
            let hasPaintedFirstFrame = false;
            let lastDrawTime = 0;
            const drawFrame = {
                "SantaSleighFlyby.useEffect.drawFrame": ()=>{
                    if (isDisposed || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
                    if (video.currentTime < SLEIGH_CLIP_START - 0.04) {
                        if (!video.seeking) {
                            video.currentTime = SLEIGH_CLIP_START;
                        }
                        return;
                    }
                    if (Number.isFinite(video.duration) && video.currentTime >= video.duration - 0.06) {
                        video.currentTime = SLEIGH_CLIP_START;
                    }
                    keyer.render(video);
                    if (!hasPaintedFirstFrame) {
                        hasPaintedFirstFrame = true;
                        setIsReady(true);
                    }
                }
            }["SantaSleighFlyby.useEffect.drawFrame"];
            const startPlayback = {
                "SantaSleighFlyby.useEffect.startPlayback": ()=>{
                    if (isDisposed || document.visibilityState === "hidden") return;
                    if (video.readyState >= HTMLMediaElement.HAVE_METADATA && video.currentTime < SLEIGH_CLIP_START - 0.04) {
                        video.currentTime = SLEIGH_CLIP_START;
                    }
                    if (video.paused) {
                        video.play().catch({
                            "SantaSleighFlyby.useEffect.startPlayback": ()=>{}
                        }["SantaSleighFlyby.useEffect.startPlayback"]);
                    }
                }
            }["SantaSleighFlyby.useEffect.startPlayback"];
            const stopLoop = {
                "SantaSleighFlyby.useEffect.stopLoop": ()=>{
                    if (rafId !== null) {
                        window.cancelAnimationFrame(rafId);
                        rafId = null;
                    }
                    if (vfcId !== null && typeof video.cancelVideoFrameCallback === "function") {
                        video.cancelVideoFrameCallback(vfcId);
                        vfcId = null;
                    }
                }
            }["SantaSleighFlyby.useEffect.stopLoop"];
            const scheduleNextFrame = {
                "SantaSleighFlyby.useEffect.scheduleNextFrame": ()=>{
                    if (isDisposed) return;
                    if (typeof video.requestVideoFrameCallback === "function") {
                        vfcId = video.requestVideoFrameCallback({
                            "SantaSleighFlyby.useEffect.scheduleNextFrame": ()=>{
                                drawFrame();
                                scheduleNextFrame();
                            }
                        }["SantaSleighFlyby.useEffect.scheduleNextFrame"]);
                        return;
                    }
                    rafId = window.requestAnimationFrame({
                        "SantaSleighFlyby.useEffect.scheduleNextFrame": (timestamp)=>{
                            if (timestamp - lastDrawTime >= 1000 / 28) {
                                lastDrawTime = timestamp;
                                drawFrame();
                            }
                            scheduleNextFrame();
                        }
                    }["SantaSleighFlyby.useEffect.scheduleNextFrame"]);
                }
            }["SantaSleighFlyby.useEffect.scheduleNextFrame"];
            const handleLoadedMetadata = {
                "SantaSleighFlyby.useEffect.handleLoadedMetadata": ()=>{
                    if (video.currentTime < SLEIGH_CLIP_START) {
                        video.currentTime = SLEIGH_CLIP_START;
                    }
                }
            }["SantaSleighFlyby.useEffect.handleLoadedMetadata"];
            const handleLoadedData = {
                "SantaSleighFlyby.useEffect.handleLoadedData": ()=>{
                    if (video.currentTime < SLEIGH_CLIP_START - 0.04) {
                        video.currentTime = SLEIGH_CLIP_START;
                        return;
                    }
                    drawFrame();
                    startPlayback();
                }
            }["SantaSleighFlyby.useEffect.handleLoadedData"];
            const handleSeeked = {
                "SantaSleighFlyby.useEffect.handleSeeked": ()=>{
                    drawFrame();
                    startPlayback();
                }
            }["SantaSleighFlyby.useEffect.handleSeeked"];
            const handleEnded = {
                "SantaSleighFlyby.useEffect.handleEnded": ()=>{
                    video.currentTime = SLEIGH_CLIP_START;
                    startPlayback();
                }
            }["SantaSleighFlyby.useEffect.handleEnded"];
            const handleVisibility = {
                "SantaSleighFlyby.useEffect.handleVisibility": ()=>{
                    if (document.visibilityState === "visible") {
                        startPlayback();
                    } else {
                        video.pause();
                    }
                }
            }["SantaSleighFlyby.useEffect.handleVisibility"];
            video.addEventListener("loadedmetadata", handleLoadedMetadata);
            video.addEventListener("loadeddata", handleLoadedData);
            video.addEventListener("seeked", handleSeeked);
            video.addEventListener("ended", handleEnded);
            document.addEventListener("visibilitychange", handleVisibility);
            if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
                handleLoadedMetadata();
            }
            startPlayback();
            scheduleNextFrame();
            return ({
                "SantaSleighFlyby.useEffect": ()=>{
                    isDisposed = true;
                    video.removeEventListener("loadedmetadata", handleLoadedMetadata);
                    video.removeEventListener("loadeddata", handleLoadedData);
                    video.removeEventListener("seeked", handleSeeked);
                    video.removeEventListener("ended", handleEnded);
                    document.removeEventListener("visibilitychange", handleVisibility);
                    stopLoop();
                }
            })["SantaSleighFlyby.useEffect"];
        }
    }["SantaSleighFlyby.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].sleighTrack,
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].sleighRig,
            "data-ready": isReady,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                    ref: videoRef,
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].sleighVideoSource,
                    controlsList: "nodownload noremoteplayback",
                    disablePictureInPicture: true,
                    muted: true,
                    playsInline: true,
                    preload: "auto",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
                        src: "/christmas/santa-sleigh.mp4",
                        type: "video/mp4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                        lineNumber: 430,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                    lineNumber: 421,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                    ref: canvasRef,
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].sleighCanvas,
                    height: "270",
                    width: "480"
                }, void 0, false, {
                    fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                    lineNumber: 432,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
            lineNumber: 420,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
        lineNumber: 419,
        columnNumber: 5
    }, this);
}
_s(SantaSleighFlyby, "HLx3+kG9o90esa4CefZ4jC86FWE=");
_c1 = SantaSleighFlyby;
function SnowBank() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].snowBankWrap,
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].snowBankSvg,
            viewBox: "0 0 1440 36",
            preserveAspectRatio: "none",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M0,22 C160,11 310,27 490,17 C670,8 840,26 1020,16 C1190,8 1330,22 1440,14 L1440,36 L0,36 Z",
                    fill: "#dcedff",
                    opacity: "0.82"
                }, void 0, false, {
                    fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                    lineNumber: 452,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M0,26 C140,17 280,29 450,21 C630,14 790,28 970,20 C1140,13 1300,27 1440,19 L1440,36 L0,36 Z",
                    fill: "#f2f8ff",
                    opacity: "0.94"
                }, void 0, false, {
                    fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                    lineNumber: 458,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M0,29 C130,22 270,32 430,25 C610,18 770,31 940,24 C1120,18 1280,30 1440,23 L1440,36 L0,36 Z",
                    fill: "#ffffff"
                }, void 0, false, {
                    fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                    lineNumber: 464,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
            lineNumber: 446,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
        lineNumber: 445,
        columnNumber: 5
    }, this);
}
_c2 = SnowBank;
function ChristmasTheme() {
    _s1();
    const isClientMounted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(emptySubscribe, {
        "ChristmasTheme.useSyncExternalStore[isClientMounted]": ()=>true
    }["ChristmasTheme.useSyncExternalStore[isClientMounted]"], {
        "ChristmasTheme.useSyncExternalStore[isClientMounted]": ()=>false
    }["ChristmasTheme.useSyncExternalStore[isClientMounted]"]);
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const activePath = pathname ?? (isClientMounted ? window.location.pathname : "");
    const isUtilityRoute = activePath.startsWith("/checkout") || activePath.startsWith("/auth/admin");
    const [greetingVisible, setGreetingVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isClosing, setIsClosing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const dismissGreeting = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ChristmasTheme.useCallback[dismissGreeting]": ()=>{
            markGreetingSeenInSession();
            setIsClosing(true);
            window.setTimeout({
                "ChristmasTheme.useCallback[dismissGreeting]": ()=>{
                    setGreetingVisible(false);
                }
            }["ChristmasTheme.useCallback[dismissGreeting]"], 340);
        }
    }["ChristmasTheme.useCallback[dismissGreeting]"], []);
    const openGreeting = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ChristmasTheme.useCallback[openGreeting]": ()=>{
            setIsClosing(false);
            setGreetingVisible(true);
        }
    }["ChristmasTheme.useCallback[openGreeting]"], []);
    // Show the Merry Christmas wishes card once per browser session when the visitor opens the website
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ChristmasTheme.useEffect": ()=>{
            if (!isClientMounted || isUtilityRoute || hasSeenGreetingInSession()) {
                return undefined;
            }
            const showTimer = window.setTimeout({
                "ChristmasTheme.useEffect.showTimer": ()=>{
                    markGreetingSeenInSession();
                    setIsClosing(false);
                    setGreetingVisible(true);
                }
            }["ChristmasTheme.useEffect.showTimer"], 300);
            return ({
                "ChristmasTheme.useEffect": ()=>window.clearTimeout(showTimer)
            })["ChristmasTheme.useEffect"];
        }
    }["ChristmasTheme.useEffect"], [
        isClientMounted,
        isUtilityRoute
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ChristmasTheme.useEffect": ()=>{
            if (!greetingVisible) return undefined;
            const onKeyDown = {
                "ChristmasTheme.useEffect.onKeyDown": (event)=>{
                    if (event.key === "Escape") {
                        dismissGreeting();
                    }
                }
            }["ChristmasTheme.useEffect.onKeyDown"];
            window.addEventListener("keydown", onKeyDown);
            return ({
                "ChristmasTheme.useEffect": ()=>window.removeEventListener("keydown", onKeyDown)
            })["ChristmasTheme.useEffect"];
        }
    }["ChristmasTheme.useEffect"], [
        dismissGreeting,
        greetingVisible
    ]);
    if (!isClientMounted) {
        return null;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].overlay,
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].lightsStrand,
                        children: LIGHT_BULBS.map((color, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].bulb,
                                "data-color": color,
                                style: {
                                    animationDelay: `${index % 6 * 0.25}s`
                                }
                            }, `${color}-${index}`, false, {
                                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                                lineNumber: 537,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                        lineNumber: 535,
                        columnNumber: 9
                    }, this),
                    !isUtilityRoute && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SantaSleighFlyby, {}, void 0, false, {
                        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                        lineNumber: 546,
                        columnNumber: 29
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].snowField,
                        children: SNOWFLAKES.map((flake)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: flake.glyph === "dot" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].snowDot : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].snowGlyph,
                                "data-depth": flake.depth,
                                style: {
                                    left: flake.left,
                                    fontSize: `${flake.size}px`,
                                    width: flake.glyph === "dot" ? `${flake.size}px` : undefined,
                                    height: flake.glyph === "dot" ? `${flake.size}px` : undefined,
                                    animationDuration: flake.duration,
                                    animationDelay: flake.delay,
                                    "--snow-drift": flake.drift
                                },
                                children: flake.glyph === "dot" ? null : flake.glyph
                            }, flake.id, false, {
                                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                                lineNumber: 550,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                        lineNumber: 548,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 534,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SnowBank, {}, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 571,
                columnNumber: 7
            }, this),
            !isUtilityRoute && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                "aria-label": "Show Merry Christmas wishes",
                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].sideTag,
                onClick: openGreeting,
                type: "button",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].sideTagEmoji,
                        "aria-hidden": "true",
                        children: "🎄"
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                        lineNumber: 581,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].sideTagText,
                        children: "Merry Christmas"
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                        lineNumber: 582,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 575,
                columnNumber: 9
            }, this),
            !isUtilityRoute && greetingVisible && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].greetingBackdrop} ${isClosing ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].greetingBackdropExit : ""}`,
                onClick: dismissGreeting,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    "aria-label": "Merry Christmas wishes from Innoknowvex",
                    className: `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].greetingWrap} ${isClosing ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].greetingExit : ""}`,
                    onClick: (event)=>event.stopPropagation(),
                    role: "dialog",
                    "aria-modal": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].greetingCard,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                "aria-label": "Close Merry Christmas greeting",
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].closeBtn,
                                onClick: dismissGreeting,
                                type: "button",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 16
                                }, void 0, false, {
                                    fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                                    lineNumber: 606,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                                lineNumber: 600,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].santaBadgeWrap,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SantaClausIllustration, {}, void 0, false, {
                                    fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                                    lineNumber: 610,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                                lineNumber: 609,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].ornamentRow,
                                "aria-hidden": "true",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].ornamentLine
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                                        lineNumber: 614,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].seasonEyebrow,
                                        children: "SEASON'S GREETINGS FROM INNOKNOWVEX"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                                        lineNumber: 615,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].ornamentLine
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                                        lineNumber: 616,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                                lineNumber: 613,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].greetingTitle,
                                children: "Merry Christmas!"
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                                lineNumber: 619,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$module$2e$css__$5b$client$5d$__$28$css__module$29$__["default"].greetingCopy,
                                children: [
                                    "Wishing you a joyful Merry Christmas! May this festive season unwrap",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "future-ready skills"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                                        lineNumber: 622,
                                        columnNumber: 17
                                    }, this),
                                    ", real-world internships & bright career success."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                                lineNumber: 620,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                        lineNumber: 599,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                    lineNumber: 592,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
                lineNumber: 588,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx",
        lineNumber: 532,
        columnNumber: 5
    }, this);
}
_s1(ChristmasTheme, "dLKKbGvNN11nvEbi4wPTCW0qrQY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c3 = ChristmasTheme;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "SantaClausIllustration");
__turbopack_context__.k.register(_c1, "SantaSleighFlyby");
__turbopack_context__.k.register(_c2, "SnowBank");
__turbopack_context__.k.register(_c3, "ChristmasTheme");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/common/ChristmasTheme/ChristmasTheme.module.css [client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "bulb": "ChristmasTheme-module__DexBQG__bulb",
  "bulbTwinkle": "ChristmasTheme-module__DexBQG__bulbTwinkle",
  "cardEnter": "ChristmasTheme-module__DexBQG__cardEnter",
  "cardExit": "ChristmasTheme-module__DexBQG__cardExit",
  "closeBtn": "ChristmasTheme-module__DexBQG__closeBtn",
  "greetingBackdrop": "ChristmasTheme-module__DexBQG__greetingBackdrop",
  "greetingBackdropExit": "ChristmasTheme-module__DexBQG__greetingBackdropExit",
  "greetingCard": "ChristmasTheme-module__DexBQG__greetingCard",
  "greetingCopy": "ChristmasTheme-module__DexBQG__greetingCopy",
  "greetingExit": "ChristmasTheme-module__DexBQG__greetingExit",
  "greetingTitle": "ChristmasTheme-module__DexBQG__greetingTitle",
  "greetingWrap": "ChristmasTheme-module__DexBQG__greetingWrap",
  "lightsStrand": "ChristmasTheme-module__DexBQG__lightsStrand",
  "ornamentLine": "ChristmasTheme-module__DexBQG__ornamentLine",
  "ornamentRow": "ChristmasTheme-module__DexBQG__ornamentRow",
  "overlay": "ChristmasTheme-module__DexBQG__overlay",
  "santaBadgeWrap": "ChristmasTheme-module__DexBQG__santaBadgeWrap",
  "santaFloat": "ChristmasTheme-module__DexBQG__santaFloat",
  "santaSvg": "ChristmasTheme-module__DexBQG__santaSvg",
  "seasonEyebrow": "ChristmasTheme-module__DexBQG__seasonEyebrow",
  "sideTag": "ChristmasTheme-module__DexBQG__sideTag",
  "sideTagEmoji": "ChristmasTheme-module__DexBQG__sideTagEmoji",
  "sideTagGlow": "ChristmasTheme-module__DexBQG__sideTagGlow",
  "sideTagText": "ChristmasTheme-module__DexBQG__sideTagText",
  "sleighCanvas": "ChristmasTheme-module__DexBQG__sleighCanvas",
  "sleighFly": "ChristmasTheme-module__DexBQG__sleighFly",
  "sleighRig": "ChristmasTheme-module__DexBQG__sleighRig",
  "sleighTrack": "ChristmasTheme-module__DexBQG__sleighTrack",
  "sleighVideoSource": "ChristmasTheme-module__DexBQG__sleighVideoSource",
  "snowAccumulate": "ChristmasTheme-module__DexBQG__snowAccumulate",
  "snowBankSvg": "ChristmasTheme-module__DexBQG__snowBankSvg",
  "snowBankWrap": "ChristmasTheme-module__DexBQG__snowBankWrap",
  "snowDot": "ChristmasTheme-module__DexBQG__snowDot",
  "snowField": "ChristmasTheme-module__DexBQG__snowField",
  "snowGlyph": "ChristmasTheme-module__DexBQG__snowGlyph",
  "snowfall": "ChristmasTheme-module__DexBQG__snowfall",
});
}),
"[project]/src/pages/_app.jsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>App
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/head.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$jsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/ChristmasTheme/ChristmasTheme.jsx [client] (ecmascript)");
;
;
;
;
function App({ Component, pageProps }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("link", {
                        rel: "icon",
                        href: "/3d.png"
                    }, void 0, false, {
                        fileName: "[project]/src/pages/_app.jsx",
                        lineNumber: 9,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("link", {
                        rel: "shortcut icon",
                        href: "/3d.png"
                    }, void 0, false, {
                        fileName: "[project]/src/pages/_app.jsx",
                        lineNumber: 10,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("link", {
                        rel: "apple-touch-icon",
                        href: "/3d.png"
                    }, void 0, false, {
                        fileName: "[project]/src/pages/_app.jsx",
                        lineNumber: 11,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/pages/_app.jsx",
                lineNumber: 8,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$ChristmasTheme$2f$ChristmasTheme$2e$jsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/pages/_app.jsx",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Component, {
                ...pageProps
            }, void 0, false, {
                fileName: "[project]/src/pages/_app.jsx",
                lineNumber: 14,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/pages/_app.jsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = App;
var _c;
__turbopack_context__.k.register(_c, "App");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[turbopack]/browser/dev/hmr-client/hmr-client.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/// <reference path="../../../shared/runtime/runtime-types.d.ts" />
/// <reference path="../../../shared/runtime/dev-globals.d.ts" />
/// <reference path="../../../shared/runtime/dev-protocol.d.ts" />
/// <reference path="../../../shared/runtime/dev-extensions.ts" />
__turbopack_context__.s([
    "connect",
    ()=>connect,
    "setHooks",
    ()=>setHooks,
    "subscribeToUpdate",
    ()=>subscribeToUpdate
]);
function connect({ addMessageListener, sendMessage, onUpdateError = console.error }) {
    addMessageListener((msg)=>{
        switch(msg.type){
            case 'turbopack-connected':
                handleSocketConnected(sendMessage);
                break;
            default:
                try {
                    if (Array.isArray(msg.data)) {
                        for(let i = 0; i < msg.data.length; i++){
                            handleSocketMessage(msg.data[i]);
                        }
                    } else {
                        handleSocketMessage(msg.data);
                    }
                    applyAggregatedUpdates();
                } catch (e) {
                    console.warn('[Fast Refresh] performing full reload\n\n' + "Fast Refresh will perform a full reload when you edit a file that's imported by modules outside of the React rendering tree.\n" + 'You might have a file which exports a React component but also exports a value that is imported by a non-React component file.\n' + 'Consider migrating the non-React component export to a separate file and importing it into both files.\n\n' + 'It is also possible the parent component of the component you edited is a class component, which disables Fast Refresh.\n' + 'Fast Refresh requires at least one parent function component in your React tree.');
                    onUpdateError(e);
                    location.reload();
                }
                break;
        }
    });
    const queued = globalThis.TURBOPACK_CHUNK_UPDATE_LISTENERS;
    if (queued != null && !Array.isArray(queued)) {
        throw new Error('A separate HMR handler was already registered');
    }
    globalThis.TURBOPACK_CHUNK_UPDATE_LISTENERS = {
        push: ([chunkPath, callback])=>{
            subscribeToChunkUpdate(chunkPath, sendMessage, callback);
        }
    };
    if (Array.isArray(queued)) {
        for (const [chunkPath, callback] of queued){
            subscribeToChunkUpdate(chunkPath, sendMessage, callback);
        }
    }
}
const updateCallbackSets = new Map();
function sendJSON(sendMessage, message) {
    sendMessage(JSON.stringify(message));
}
function resourceKey(resource) {
    return JSON.stringify({
        path: resource.path,
        headers: resource.headers || null
    });
}
function subscribeToUpdates(sendMessage, resource) {
    sendJSON(sendMessage, {
        type: 'turbopack-subscribe',
        ...resource
    });
    return ()=>{
        sendJSON(sendMessage, {
            type: 'turbopack-unsubscribe',
            ...resource
        });
    };
}
function handleSocketConnected(sendMessage) {
    for (const key of updateCallbackSets.keys()){
        subscribeToUpdates(sendMessage, JSON.parse(key));
    }
}
// we aggregate all pending updates until the issues are resolved
const chunkListsWithPendingUpdates = new Map();
function aggregateUpdates(msg) {
    const key = resourceKey(msg.resource);
    let aggregated = chunkListsWithPendingUpdates.get(key);
    if (aggregated) {
        aggregated.instruction = mergeChunkListUpdates(aggregated.instruction, msg.instruction);
    } else {
        chunkListsWithPendingUpdates.set(key, msg);
    }
}
function applyAggregatedUpdates() {
    if (chunkListsWithPendingUpdates.size === 0) return;
    hooks.beforeRefresh();
    for (const msg of chunkListsWithPendingUpdates.values()){
        triggerUpdate(msg);
    }
    chunkListsWithPendingUpdates.clear();
    finalizeUpdate();
}
function mergeChunkListUpdates(updateA, updateB) {
    let chunks;
    if (updateA.chunks != null) {
        if (updateB.chunks == null) {
            chunks = updateA.chunks;
        } else {
            chunks = mergeChunkListChunks(updateA.chunks, updateB.chunks);
        }
    } else if (updateB.chunks != null) {
        chunks = updateB.chunks;
    }
    let merged;
    if (updateA.merged != null) {
        if (updateB.merged == null) {
            merged = updateA.merged;
        } else {
            // Since `merged` is an array of updates, we need to merge them all into
            // one, consistent update.
            // Since there can only be `EcmascriptMergeUpdates` in the array, there is
            // no need to key on the `type` field.
            let update = updateA.merged[0];
            for(let i = 1; i < updateA.merged.length; i++){
                update = mergeChunkListEcmascriptMergedUpdates(update, updateA.merged[i]);
            }
            for(let i = 0; i < updateB.merged.length; i++){
                update = mergeChunkListEcmascriptMergedUpdates(update, updateB.merged[i]);
            }
            merged = [
                update
            ];
        }
    } else if (updateB.merged != null) {
        merged = updateB.merged;
    }
    return {
        type: 'ChunkListUpdate',
        chunks,
        merged
    };
}
function mergeChunkListChunks(chunksA, chunksB) {
    const chunks = {};
    for (const [chunkPath, chunkUpdateA] of Object.entries(chunksA)){
        const chunkUpdateB = chunksB[chunkPath];
        if (chunkUpdateB != null) {
            const mergedUpdate = mergeChunkUpdates(chunkUpdateA, chunkUpdateB);
            if (mergedUpdate != null) {
                chunks[chunkPath] = mergedUpdate;
            }
        } else {
            chunks[chunkPath] = chunkUpdateA;
        }
    }
    for (const [chunkPath, chunkUpdateB] of Object.entries(chunksB)){
        if (chunks[chunkPath] == null) {
            chunks[chunkPath] = chunkUpdateB;
        }
    }
    return chunks;
}
function mergeChunkUpdates(updateA, updateB) {
    if (updateA.type === 'added' && updateB.type === 'deleted' || updateA.type === 'deleted' && updateB.type === 'added') {
        return undefined;
    }
    if (updateB.type === 'total') {
        // A total update replaces the entire chunk, so it supersedes any prior update.
        return updateB;
    }
    if (updateA.type === 'partial') {
        invariant(updateA.instruction, 'Partial updates are unsupported');
    }
    if (updateB.type === 'partial') {
        invariant(updateB.instruction, 'Partial updates are unsupported');
    }
    return undefined;
}
function mergeChunkListEcmascriptMergedUpdates(mergedA, mergedB) {
    const entries = mergeEcmascriptChunkEntries(mergedA.entries, mergedB.entries);
    const chunks = mergeEcmascriptChunksUpdates(mergedA.chunks, mergedB.chunks);
    return {
        type: 'EcmascriptMergedUpdate',
        entries,
        chunks
    };
}
function mergeEcmascriptChunkEntries(entriesA, entriesB) {
    return {
        ...entriesA,
        ...entriesB
    };
}
function mergeEcmascriptChunksUpdates(chunksA, chunksB) {
    if (chunksA == null) {
        return chunksB;
    }
    if (chunksB == null) {
        return chunksA;
    }
    const chunks = {};
    for (const [chunkPath, chunkUpdateA] of Object.entries(chunksA)){
        const chunkUpdateB = chunksB[chunkPath];
        if (chunkUpdateB != null) {
            const mergedUpdate = mergeEcmascriptChunkUpdates(chunkUpdateA, chunkUpdateB);
            if (mergedUpdate != null) {
                chunks[chunkPath] = mergedUpdate;
            }
        } else {
            chunks[chunkPath] = chunkUpdateA;
        }
    }
    for (const [chunkPath, chunkUpdateB] of Object.entries(chunksB)){
        if (chunks[chunkPath] == null) {
            chunks[chunkPath] = chunkUpdateB;
        }
    }
    if (Object.keys(chunks).length === 0) {
        return undefined;
    }
    return chunks;
}
function mergeEcmascriptChunkUpdates(updateA, updateB) {
    if (updateA.type === 'added' && updateB.type === 'deleted') {
        // These two completely cancel each other out.
        return undefined;
    }
    if (updateA.type === 'deleted' && updateB.type === 'added') {
        const added = [];
        const deleted = [];
        const deletedModules = new Set(updateA.modules ?? []);
        const addedModules = new Set(updateB.modules ?? []);
        for (const moduleId of addedModules){
            if (!deletedModules.has(moduleId)) {
                added.push(moduleId);
            }
        }
        for (const moduleId of deletedModules){
            if (!addedModules.has(moduleId)) {
                deleted.push(moduleId);
            }
        }
        if (added.length === 0 && deleted.length === 0) {
            return undefined;
        }
        return {
            type: 'partial',
            added,
            deleted
        };
    }
    if (updateA.type === 'partial' && updateB.type === 'partial') {
        const added = new Set([
            ...updateA.added ?? [],
            ...updateB.added ?? []
        ]);
        const deleted = new Set([
            ...updateA.deleted ?? [],
            ...updateB.deleted ?? []
        ]);
        if (updateB.added != null) {
            for (const moduleId of updateB.added){
                deleted.delete(moduleId);
            }
        }
        if (updateB.deleted != null) {
            for (const moduleId of updateB.deleted){
                added.delete(moduleId);
            }
        }
        return {
            type: 'partial',
            added: [
                ...added
            ],
            deleted: [
                ...deleted
            ]
        };
    }
    if (updateA.type === 'added' && updateB.type === 'partial') {
        const modules = new Set([
            ...updateA.modules ?? [],
            ...updateB.added ?? []
        ]);
        for (const moduleId of updateB.deleted ?? []){
            modules.delete(moduleId);
        }
        return {
            type: 'added',
            modules: [
                ...modules
            ]
        };
    }
    if (updateA.type === 'partial' && updateB.type === 'deleted') {
        // We could eagerly return `updateB` here, but this would potentially be
        // incorrect if `updateA` has added modules.
        const modules = new Set(updateB.modules ?? []);
        if (updateA.added != null) {
            for (const moduleId of updateA.added){
                modules.delete(moduleId);
            }
        }
        return {
            type: 'deleted',
            modules: [
                ...modules
            ]
        };
    }
    // Any other update combination is invalid.
    return undefined;
}
function invariant(_, message) {
    throw new Error(`Invariant: ${message}`);
}
const CRITICAL = [
    'bug',
    'error',
    'fatal'
];
function compareByList(list, a, b) {
    const aI = list.indexOf(a) + 1 || list.length;
    const bI = list.indexOf(b) + 1 || list.length;
    return aI - bI;
}
const chunksWithIssues = new Map();
function emitIssues() {
    const issues = [];
    const deduplicationSet = new Set();
    for (const [_, chunkIssues] of chunksWithIssues){
        for (const chunkIssue of chunkIssues){
            if (deduplicationSet.has(chunkIssue.formatted)) continue;
            issues.push(chunkIssue);
            deduplicationSet.add(chunkIssue.formatted);
        }
    }
    sortIssues(issues);
    hooks.issues(issues);
}
function handleIssues(msg) {
    const key = resourceKey(msg.resource);
    let hasCriticalIssues = false;
    for (const issue of msg.issues){
        if (CRITICAL.includes(issue.severity)) {
            hasCriticalIssues = true;
        }
    }
    if (msg.issues.length > 0) {
        chunksWithIssues.set(key, msg.issues);
    } else if (chunksWithIssues.has(key)) {
        chunksWithIssues.delete(key);
    }
    emitIssues();
    return hasCriticalIssues;
}
const SEVERITY_ORDER = [
    'bug',
    'fatal',
    'error',
    'warning',
    'info',
    'log'
];
const CATEGORY_ORDER = [
    'parse',
    'resolve',
    'code generation',
    'rendering',
    'typescript',
    'other'
];
function sortIssues(issues) {
    issues.sort((a, b)=>{
        const first = compareByList(SEVERITY_ORDER, a.severity, b.severity);
        if (first !== 0) return first;
        return compareByList(CATEGORY_ORDER, a.category, b.category);
    });
}
const hooks = {
    beforeRefresh: ()=>{},
    refresh: ()=>{},
    buildOk: ()=>{},
    issues: (_issues)=>{}
};
function setHooks(newHooks) {
    Object.assign(hooks, newHooks);
}
function handleSocketMessage(msg) {
    sortIssues(msg.issues);
    handleIssues(msg);
    switch(msg.type){
        case 'issues':
            break;
        case 'partial':
            // aggregate updates
            aggregateUpdates(msg);
            break;
        default:
            // run single update
            const runHooks = chunkListsWithPendingUpdates.size === 0;
            if (runHooks) hooks.beforeRefresh();
            triggerUpdate(msg);
            if (runHooks) finalizeUpdate();
            break;
    }
}
function finalizeUpdate() {
    hooks.refresh();
    hooks.buildOk();
    // This is used by the Next.js integration test suite to notify it when HMR
    // updates have been completed.
    // TODO: Only run this in test environments (gate by `process.env.__NEXT_TEST_MODE`)
    if (globalThis.__NEXT_HMR_CB) {
        globalThis.__NEXT_HMR_CB();
        globalThis.__NEXT_HMR_CB = null;
    }
}
function subscribeToChunkUpdate(chunkListPath, sendMessage, callback) {
    return subscribeToUpdate({
        path: chunkListPath
    }, sendMessage, callback);
}
function subscribeToUpdate(resource, sendMessage, callback) {
    const key = resourceKey(resource);
    let callbackSet;
    const existingCallbackSet = updateCallbackSets.get(key);
    if (!existingCallbackSet) {
        callbackSet = {
            callbacks: new Set([
                callback
            ]),
            unsubscribe: subscribeToUpdates(sendMessage, resource)
        };
        updateCallbackSets.set(key, callbackSet);
    } else {
        existingCallbackSet.callbacks.add(callback);
        callbackSet = existingCallbackSet;
    }
    return ()=>{
        callbackSet.callbacks.delete(callback);
        if (callbackSet.callbacks.size === 0) {
            callbackSet.unsubscribe();
            updateCallbackSets.delete(key);
        }
    };
}
function triggerUpdate(msg) {
    const key = resourceKey(msg.resource);
    const callbackSet = updateCallbackSets.get(key);
    if (!callbackSet) {
        return;
    }
    for (const callback of callbackSet.callbacks){
        callback(msg);
    }
    if (msg.type === 'notFound') {
        // This indicates that the resource which we subscribed to either does not exist or
        // has been deleted. In either case, we should clear all update callbacks, so if a
        // new subscription is created for the same resource, it will send a new "subscribe"
        // message to the server.
        // No need to send an "unsubscribe" message to the server, it will have already
        // dropped the update stream before sending the "notFound" message.
        updateCallbackSets.delete(key);
    }
}
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__0arlsms._.js.map