(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/nextjs-app/app/blog/BlogPostsGrid.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>BlogPostsGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/nextjs-app/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/nextjs-app/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/nextjs-app/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$app$2f$blog$2f$posts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/nextjs-app/app/blog/posts.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$app$2f$blog$2f$localPosts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/nextjs-app/app/blog/localPosts.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function BlogPostsGrid({ initialPosts }) {
    _s();
    const { posts, hasLocalChanges, error } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$app$2f$blog$2f$localPosts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalBlogPosts"])(initialPosts);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            hasLocalChanges && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "blog-preview-note",
                children: [
                    "Showing local browser edits. Download ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                        children: "posts.json"
                    }, void 0, false, {
                        fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
                        lineNumber: 15,
                        columnNumber: 49
                    }, this),
                    " from the local editor and redeploy to publish them."
                ]
            }, void 0, true, {
                fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
                lineNumber: 14,
                columnNumber: 9
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "blog-preview-error",
                role: "alert",
                children: error
            }, void 0, false, {
                fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
                lineNumber: 18,
                columnNumber: 17
            }, this),
            posts.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "No blog posts are available yet."
            }, void 0, false, {
                fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
                lineNumber: 19,
                columnNumber: 29
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "blog-grid",
                children: posts.map((post, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: `/blog/${post.slug}/`,
                        className: "blog-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "blog-card-image",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    src: post.image,
                                    alt: post.imageAlt,
                                    width: 1200,
                                    height: 675,
                                    loading: index === 0 ? 'eager' : 'lazy'
                                }, void 0, false, {
                                    fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
                                    lineNumber: 24,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
                                lineNumber: 23,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "blog-card-content",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "blog-meta",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                            dateTime: post.date,
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$app$2f$blog$2f$posts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["formatPostDate"])(post.date)
                                        }, void 0, false, {
                                            fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
                                            lineNumber: 33,
                                            columnNumber: 42
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
                                        lineNumber: 33,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: post.title
                                    }, void 0, false, {
                                        fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
                                        lineNumber: 34,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: post.excerpt
                                    }, void 0, false, {
                                        fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
                                        lineNumber: 35,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "blog-read-more",
                                        children: "Read article →"
                                    }, void 0, false, {
                                        fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
                                        lineNumber: 36,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
                                lineNumber: 32,
                                columnNumber: 15
                            }, this)
                        ]
                    }, post.slug, true, {
                        fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
                        lineNumber: 22,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
                lineNumber: 20,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/nextjs-app/app/blog/BlogPostsGrid.jsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
_s(BlogPostsGrid, "AmZltiGjEoAjDLZybQgDrEK5zVU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$app$2f$blog$2f$localPosts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalBlogPosts"]
    ];
});
_c = BlogPostsGrid;
var _c;
__turbopack_context__.k.register(_c, "BlogPostsGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/nextjs-app/app/blog/localPosts.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "clearLocalBlogPosts",
    ()=>clearLocalBlogPosts,
    "saveLocalBlogPosts",
    ()=>saveLocalBlogPosts,
    "useLocalBlogPosts",
    ()=>useLocalBlogPosts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/nextjs-app/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
const STORAGE_KEY = 'boericke-blog-editor-posts';
const STORAGE_EVENT = 'boericke-blog-editor-update';
const STORAGE_READ_ERROR = '__boericke_blog_storage_read_error__';
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
function getSavedPostsSnapshot() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        return window.localStorage.getItem(STORAGE_KEY);
    } catch  {
        return STORAGE_READ_ERROR;
    }
}
function subscribeToSavedPosts(callback) {
    window.addEventListener('storage', callback);
    window.addEventListener(STORAGE_EVENT, callback);
    return ()=>{
        window.removeEventListener('storage', callback);
        window.removeEventListener(STORAGE_EVENT, callback);
    };
}
function isValidDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}
function isValidPost(post) {
    return post && typeof post.slug === 'string' && slugPattern.test(post.slug) && typeof post.title === 'string' && post.title.trim() && isValidDate(post.date) && typeof post.excerpt === 'string' && post.excerpt.trim() && typeof post.image === 'string' && post.image.startsWith('/blog/') && typeof post.imageAlt === 'string' && post.imageAlt.trim() && Array.isArray(post.paragraphs) && post.paragraphs.length > 0 && post.paragraphs.every((paragraph)=>typeof paragraph === 'string' && paragraph.trim());
}
function useLocalBlogPosts(initialPosts) {
    _s();
    const savedPosts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribeToSavedPosts, getSavedPostsSnapshot, {
        "useLocalBlogPosts.useSyncExternalStore[savedPosts]": ()=>null
    }["useLocalBlogPosts.useSyncExternalStore[savedPosts]"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useLocalBlogPosts.useMemo": ()=>{
            if (savedPosts === null) return {
                posts: initialPosts,
                hasLocalChanges: false,
                error: ''
            };
            if (savedPosts === STORAGE_READ_ERROR) {
                return {
                    posts: initialPosts,
                    hasLocalChanges: false,
                    error: 'Could not read saved posts from this browser.'
                };
            }
            try {
                const parsed = JSON.parse(savedPosts);
                if (!Array.isArray(parsed) || parsed.some({
                    "useLocalBlogPosts.useMemo": (post)=>!isValidPost(post)
                }["useLocalBlogPosts.useMemo"])) {
                    throw new Error('Saved blog data has an invalid format.');
                }
                return {
                    posts: parsed,
                    hasLocalChanges: true,
                    error: ''
                };
            } catch (storageError) {
                const detail = storageError instanceof Error ? storageError.message : String(storageError);
                return {
                    posts: initialPosts,
                    hasLocalChanges: false,
                    error: `Could not load saved browser data: ${detail}`
                };
            }
        }
    }["useLocalBlogPosts.useMemo"], [
        initialPosts,
        savedPosts
    ]);
}
_s(useLocalBlogPosts, "PSEmDb7v3HIgdbzC5sEgCvVE3wk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
function saveLocalBlogPosts(posts) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    window.dispatchEvent(new Event(STORAGE_EVENT));
}
function clearLocalBlogPosts() {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event(STORAGE_EVENT));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/nextjs-app/app/blog/posts.js [app-client] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([
    "formatPostDate",
    ()=>formatPostDate,
    "getPostBySlug",
    ()=>getPostBySlug
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$app$2f$blog$2f$posts$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/nextjs-app/app/blog/posts.json.[json].cjs [app-client] (ecmascript)");
;
;
function getPostBySlug(slug) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$nextjs$2d$app$2f$app$2f$blog$2f$posts$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].find((post)=>post.slug === slug);
}
function formatPostDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        dateStyle: 'long',
        timeZone: 'UTC'
    }).format(new Date(`${date}T00:00:00Z`));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]})(),"[project]/nextjs-app/app/blog/posts.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "slug": "welcome-to-our-blog",
        "title": "Welcome to the Boericke & Taxon Labs Blog",
        "date": "2026-12-12",
        "excerpt": "Company announcements, catalogue updates, and general information from Boericke & Taxon Labs.",
        "image": "/blog/company-updates.svg",
        "imageAlt": "Green and purple illustration representing company updates",
        "paragraphs": [
            "Welcome to our blog. This space is for company announcements, catalogue updates, and general information from Boericke & Taxon Labs.",
            "Explore the product range from the Our Products menu, or contact us if you have a question about the information on this website.",
            "Information on this website is for general awareness and is not medical advice. Consult a qualified practitioner before using any medicine, and read the product label."
        ]
    },
    {
        "slug": "exploring-our-product-catalogue",
        "title": "Exploring Our Product Catalogue",
        "date": "2026-12-12",
        "excerpt": "A quick guide to browsing the product categories and catalogue on our website.",
        "image": "/blog/product-catalogue.svg",
        "imageAlt": "Illustration of a catalogue with green and purple pages",
        "paragraphs": [
            "The Our Products section groups the catalogue into categories, making it easier to browse the range available on this website.",
            "Open a category to see its listed products and catalogue details. For questions about a product, please use the Contact Us page.",
            "Product information is provided for general awareness. Always read the product label and consult a qualified practitioner before using any medicine."
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);

//# sourceMappingURL=nextjs-app_app_blog_0ha2knelp_0h9._.js.map