module.exports = [
"[project]/Local Sites/headlessnext/nextjs-fe/app/favicon.ico.mjs { IMAGE => \"[project]/Local Sites/headlessnext/nextjs-fe/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/app/favicon.ico.mjs { IMAGE => \"[project]/Local Sites/headlessnext/nextjs-fe/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)"));
}),
"[project]/Local Sites/headlessnext/nextjs-fe/app/twitter-image.jpeg.mjs { IMAGE => \"[project]/Local Sites/headlessnext/nextjs-fe/app/twitter-image.jpeg (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/app/twitter-image.jpeg.mjs { IMAGE => \"[project]/Local Sites/headlessnext/nextjs-fe/app/twitter-image.jpeg (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)"));
}),
"[project]/Local Sites/headlessnext/nextjs-fe/app/opengraph-image.jpeg.mjs { IMAGE => \"[project]/Local Sites/headlessnext/nextjs-fe/app/opengraph-image.jpeg (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/app/opengraph-image.jpeg.mjs { IMAGE => \"[project]/Local Sites/headlessnext/nextjs-fe/app/opengraph-image.jpeg (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)"));
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/Local Sites/headlessnext/nextjs-fe/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/Local Sites/headlessnext/nextjs-fe/app/not-found.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/app/not-found.tsx [app-rsc] (ecmascript)"));
}),
"[project]/Local Sites/headlessnext/nextjs-fe/lib/wordpress.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WordPressAPIError",
    ()=>WordPressAPIError,
    "getAllAuthors",
    ()=>getAllAuthors,
    "getAllCategories",
    ()=>getAllCategories,
    "getAllPages",
    ()=>getAllPages,
    "getAllPostSlugs",
    ()=>getAllPostSlugs,
    "getAllPostsForSitemap",
    ()=>getAllPostsForSitemap,
    "getAllTags",
    ()=>getAllTags,
    "getAuthorById",
    ()=>getAuthorById,
    "getAuthorBySlug",
    ()=>getAuthorBySlug,
    "getCategoryById",
    ()=>getCategoryById,
    "getCategoryBySlug",
    ()=>getCategoryBySlug,
    "getFeaturedMediaById",
    ()=>getFeaturedMediaById,
    "getPageById",
    ()=>getPageById,
    "getPageBySlug",
    ()=>getPageBySlug,
    "getPostById",
    ()=>getPostById,
    "getPostBySlug",
    ()=>getPostBySlug,
    "getPostsByAuthor",
    ()=>getPostsByAuthor,
    "getPostsByAuthorPaginated",
    ()=>getPostsByAuthorPaginated,
    "getPostsByAuthorSlug",
    ()=>getPostsByAuthorSlug,
    "getPostsByCategory",
    ()=>getPostsByCategory,
    "getPostsByCategoryPaginated",
    ()=>getPostsByCategoryPaginated,
    "getPostsByCategorySlug",
    ()=>getPostsByCategorySlug,
    "getPostsByTag",
    ()=>getPostsByTag,
    "getPostsByTagPaginated",
    ()=>getPostsByTagPaginated,
    "getPostsByTagSlug",
    ()=>getPostsByTagSlug,
    "getPostsPaginated",
    ()=>getPostsPaginated,
    "getRecentPosts",
    ()=>getRecentPosts,
    "getTagById",
    ()=>getTagById,
    "getTagBySlug",
    ()=>getTagBySlug,
    "getTagsByPost",
    ()=>getTagsByPost,
    "searchAuthors",
    ()=>searchAuthors,
    "searchCategories",
    ()=>searchCategories,
    "searchTags",
    ()=>searchTags
]);
// Description: WordPress API functions
// Used to fetch data from a WordPress site using the WordPress REST API
// Types are imported from `wp.d.ts`
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$query$2d$string$40$9$2e$3$2e$1$2f$node_modules$2f$query$2d$string$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/query-string@9.3.1/node_modules/query-string/index.js [app-rsc] (ecmascript)");
;
// Single source of truth for WordPress configuration
const baseUrl = process.env.WORDPRESS_URL;
const isConfigured = Boolean(baseUrl);
if (!isConfigured) {
    console.warn("WORDPRESS_URL environment variable is not defined - WordPress features will be unavailable");
}
class WordPressAPIError extends Error {
    status;
    endpoint;
    constructor(message, status, endpoint){
        super(message), this.status = status, this.endpoint = endpoint;
        this.name = "WordPressAPIError";
    }
}
const USER_AGENT = "Next.js WordPress Client";
const CACHE_TTL = 3600; // 1 hour
// Core fetch - throws on error (for functions that require data)
async function wordpressFetch(path, query, tags = [
    "wordpress"
]) {
    if (!baseUrl) {
        throw new Error("WordPress URL not configured");
    }
    const url = `${baseUrl}${path}${query ? `?${__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$query$2d$string$40$9$2e$3$2e$1$2f$node_modules$2f$query$2d$string$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].stringify(query)}` : ""}`;
    const response = await fetch(url, {
        headers: {
            "User-Agent": USER_AGENT
        },
        next: {
            tags,
            revalidate: CACHE_TTL
        }
    });
    if (!response.ok) {
        throw new WordPressAPIError(`WordPress API request failed: ${response.statusText}`, response.status, url);
    }
    return response.json();
}
// Graceful fetch - returns fallback when WordPress unavailable or on error
async function wordpressFetchGraceful(path, fallback, query, tags = [
    "wordpress"
]) {
    if (!isConfigured) return fallback;
    try {
        return await wordpressFetch(path, query, tags);
    } catch  {
        console.warn(`WordPress fetch failed for ${path}`);
        return fallback;
    }
}
// Paginated fetch - returns response with headers
async function wordpressFetchPaginated(path, query, tags = [
    "wordpress"
]) {
    if (!baseUrl) {
        throw new Error("WordPress URL not configured");
    }
    const url = `${baseUrl}${path}${query ? `?${__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$query$2d$string$40$9$2e$3$2e$1$2f$node_modules$2f$query$2d$string$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].stringify(query)}` : ""}`;
    const response = await fetch(url, {
        headers: {
            "User-Agent": USER_AGENT
        },
        next: {
            tags,
            revalidate: CACHE_TTL
        }
    });
    if (!response.ok) {
        throw new WordPressAPIError(`WordPress API request failed: ${response.statusText}`, response.status, url);
    }
    return {
        data: await response.json(),
        headers: {
            total: parseInt(response.headers.get("X-WP-Total") || "0", 10),
            totalPages: parseInt(response.headers.get("X-WP-TotalPages") || "0", 10)
        }
    };
}
// Graceful paginated fetch - returns empty response when unavailable
async function wordpressFetchPaginatedGraceful(path, query, tags = [
    "wordpress"
]) {
    const emptyResponse = {
        data: [],
        headers: {
            total: 0,
            totalPages: 0
        }
    };
    if (!isConfigured) return emptyResponse;
    try {
        return await wordpressFetchPaginated(path, query, tags);
    } catch  {
        console.warn(`WordPress paginated fetch failed for ${path}`);
        return emptyResponse;
    }
}
async function getPostsPaginated(page = 1, perPage = 9, filterParams) {
    const query = {
        _embed: true,
        per_page: perPage,
        page
    };
    // Build cache tags based on filters
    const cacheTags = [
        "wordpress",
        "posts",
        `posts-page-${page}`
    ];
    if (filterParams?.search) {
        query.search = filterParams.search;
        cacheTags.push("posts-search");
    }
    if (filterParams?.author) {
        query.author = filterParams.author;
        cacheTags.push(`posts-author-${filterParams.author}`);
    }
    if (filterParams?.tag) {
        query.tags = filterParams.tag;
        cacheTags.push(`posts-tag-${filterParams.tag}`);
    }
    if (filterParams?.category) {
        query.categories = filterParams.category;
        cacheTags.push(`posts-category-${filterParams.category}`);
    }
    return wordpressFetchPaginatedGraceful("/wp-json/wp/v2/posts", query, cacheTags);
}
async function getRecentPosts(filterParams) {
    const query = {
        _embed: true,
        per_page: 100
    };
    if (filterParams?.search) query.search = filterParams.search;
    if (filterParams?.author) query.author = filterParams.author;
    if (filterParams?.tag) query.tags = filterParams.tag;
    if (filterParams?.category) query.categories = filterParams.category;
    return wordpressFetchGraceful("/wp-json/wp/v2/posts", [], query, [
        "wordpress",
        "posts"
    ]);
}
async function getPostById(id) {
    return wordpressFetch(`/wp-json/wp/v2/posts/${id}`);
}
async function getPostBySlug(slug) {
    const posts = await wordpressFetchGraceful("/wp-json/wp/v2/posts", [], {
        slug
    });
    return posts[0];
}
async function getAllCategories() {
    return wordpressFetchGraceful("/wp-json/wp/v2/categories", [], {
        per_page: 100
    }, [
        "wordpress",
        "categories"
    ]);
}
async function getCategoryById(id) {
    return wordpressFetch(`/wp-json/wp/v2/categories/${id}`);
}
async function getCategoryBySlug(slug) {
    return wordpressFetch("/wp-json/wp/v2/categories", {
        slug
    }).then((categories)=>categories[0]);
}
async function getPostsByCategory(categoryId) {
    return wordpressFetch("/wp-json/wp/v2/posts", {
        categories: categoryId
    });
}
async function getPostsByTag(tagId) {
    return wordpressFetch("/wp-json/wp/v2/posts", {
        tags: tagId
    });
}
async function getTagsByPost(postId) {
    return wordpressFetch("/wp-json/wp/v2/tags", {
        post: postId
    });
}
async function getAllTags() {
    return wordpressFetchGraceful("/wp-json/wp/v2/tags", [], {
        per_page: 100
    }, [
        "wordpress",
        "tags"
    ]);
}
async function getTagById(id) {
    return wordpressFetch(`/wp-json/wp/v2/tags/${id}`);
}
async function getTagBySlug(slug) {
    return wordpressFetch("/wp-json/wp/v2/tags", {
        slug
    }).then((tags)=>tags[0]);
}
async function getAllPages() {
    return wordpressFetchGraceful("/wp-json/wp/v2/pages", [], {
        per_page: 100
    }, [
        "wordpress",
        "pages"
    ]);
}
async function getPageById(id) {
    return wordpressFetch(`/wp-json/wp/v2/pages/${id}`);
}
async function getPageBySlug(slug) {
    const pages = await wordpressFetchGraceful("/wp-json/wp/v2/pages", [], {
        slug
    });
    return pages[0];
}
async function getAllAuthors() {
    return wordpressFetchGraceful("/wp-json/wp/v2/users", [], {
        per_page: 100
    }, [
        "wordpress",
        "authors"
    ]);
}
async function getAuthorById(id) {
    return wordpressFetch(`/wp-json/wp/v2/users/${id}`);
}
async function getAuthorBySlug(slug) {
    return wordpressFetch("/wp-json/wp/v2/users", {
        slug
    }).then((users)=>users[0]);
}
async function getPostsByAuthor(authorId) {
    return wordpressFetch("/wp-json/wp/v2/posts", {
        author: authorId
    });
}
async function getPostsByAuthorSlug(authorSlug) {
    const author = await getAuthorBySlug(authorSlug);
    return wordpressFetch("/wp-json/wp/v2/posts", {
        author: author.id
    });
}
async function getPostsByCategorySlug(categorySlug) {
    const category = await getCategoryBySlug(categorySlug);
    return wordpressFetch("/wp-json/wp/v2/posts", {
        categories: category.id
    });
}
async function getPostsByTagSlug(tagSlug) {
    const tag = await getTagBySlug(tagSlug);
    return wordpressFetch("/wp-json/wp/v2/posts", {
        tags: tag.id
    });
}
async function getFeaturedMediaById(id) {
    return wordpressFetch(`/wp-json/wp/v2/media/${id}`);
}
async function searchCategories(query) {
    return wordpressFetchGraceful("/wp-json/wp/v2/categories", [], {
        search: query,
        per_page: 100
    });
}
async function searchTags(query) {
    return wordpressFetchGraceful("/wp-json/wp/v2/tags", [], {
        search: query,
        per_page: 100
    });
}
async function searchAuthors(query) {
    return wordpressFetchGraceful("/wp-json/wp/v2/users", [], {
        search: query,
        per_page: 100
    });
}
async function getAllPostSlugs() {
    if (!isConfigured) return [];
    try {
        const allSlugs = [];
        let page = 1;
        let hasMore = true;
        while(hasMore){
            const response = await wordpressFetchPaginated("/wp-json/wp/v2/posts", {
                per_page: 100,
                page,
                _fields: "slug"
            });
            allSlugs.push(...response.data.map((post)=>({
                    slug: post.slug
                })));
            hasMore = page < response.headers.totalPages;
            page++;
        }
        return allSlugs;
    } catch  {
        console.warn("WordPress unavailable, skipping static generation for posts");
        return [];
    }
}
async function getAllPostsForSitemap() {
    if (!isConfigured) return [];
    try {
        const allPosts = [];
        let page = 1;
        let hasMore = true;
        while(hasMore){
            const response = await wordpressFetchPaginated("/wp-json/wp/v2/posts", {
                per_page: 100,
                page,
                _fields: "slug,modified"
            });
            allPosts.push(...response.data.map((post)=>({
                    slug: post.slug,
                    modified: post.modified
                })));
            hasMore = page < response.headers.totalPages;
            page++;
        }
        return allPosts;
    } catch  {
        console.warn("WordPress unavailable, skipping sitemap generation");
        return [];
    }
}
async function getPostsByCategoryPaginated(categoryId, page = 1, perPage = 9) {
    return wordpressFetchPaginatedGraceful("/wp-json/wp/v2/posts", {
        _embed: true,
        per_page: perPage,
        page,
        categories: categoryId
    });
}
async function getPostsByTagPaginated(tagId, page = 1, perPage = 9) {
    return wordpressFetchPaginatedGraceful("/wp-json/wp/v2/posts", {
        _embed: true,
        per_page: perPage,
        page,
        tags: tagId
    });
}
async function getPostsByAuthorPaginated(authorId, page = 1, perPage = 9) {
    return wordpressFetchPaginatedGraceful("/wp-json/wp/v2/posts", {
        _embed: true,
        per_page: perPage,
        page,
        author: authorId
    });
}
;
}),
"[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Pagination",
    ()=>Pagination,
    "PaginationContent",
    ()=>PaginationContent,
    "PaginationEllipsis",
    ()=>PaginationEllipsis,
    "PaginationItem",
    ()=>PaginationItem,
    "PaginationLink",
    ()=>PaginationLink,
    "PaginationNext",
    ()=>PaginationNext,
    "PaginationPrevious",
    ()=>PaginationPrevious
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$469$2e$0_react$40$19$2e$1$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/lucide-react@0.469.0_react@19.1.0/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-rsc] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$469$2e$0_react$40$19$2e$1$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/lucide-react@0.469.0_react@19.1.0/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-rsc] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$469$2e$0_react$40$19$2e$1$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ellipsis$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__MoreHorizontal$3e$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/lucide-react@0.469.0_react@19.1.0/node_modules/lucide-react/dist/esm/icons/ellipsis.js [app-rsc] (ecmascript) <export default as MoreHorizontal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/lib/utils.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/ui/button.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
const Pagination = ({ className, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        role: "navigation",
        "aria-label": "pagination",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cn"])("mx-auto flex w-full justify-center", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx",
        lineNumber: 8,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
Pagination.displayName = "Pagination";
const PaginationContent = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cn"])("flex flex-row items-center gap-1", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx",
        lineNumber: 21,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
PaginationContent.displayName = "PaginationContent";
const PaginationItem = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cn"])("", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx",
        lineNumber: 33,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
PaginationItem.displayName = "PaginationItem";
const PaginationLink = ({ className, isActive, size = "icon", ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        "aria-current": isActive ? "page" : undefined,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cn"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["buttonVariants"])({
            variant: isActive ? "outline" : "ghost",
            size
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx",
        lineNumber: 48,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
PaginationLink.displayName = "PaginationLink";
const PaginationPrevious = ({ className, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(PaginationLink, {
        "aria-label": "Go to previous page",
        size: "default",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cn"])("gap-1 pl-2.5", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$469$2e$0_react$40$19$2e$1$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                className: "h-4 w-4"
            }, void 0, false, {
                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx",
                lineNumber: 72,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "Previous"
            }, void 0, false, {
                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx",
                lineNumber: 73,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx",
        lineNumber: 66,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
PaginationPrevious.displayName = "PaginationPrevious";
const PaginationNext = ({ className, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(PaginationLink, {
        "aria-label": "Go to next page",
        size: "default",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cn"])("gap-1 pr-2.5", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "Next"
            }, void 0, false, {
                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx",
                lineNumber: 88,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$469$2e$0_react$40$19$2e$1$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                className: "h-4 w-4"
            }, void 0, false, {
                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx",
                lineNumber: 89,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx",
        lineNumber: 82,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
PaginationNext.displayName = "PaginationNext";
const PaginationEllipsis = ({ className, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        "aria-hidden": true,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cn"])("flex h-9 w-9 items-center justify-center", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$0$2e$469$2e$0_react$40$19$2e$1$2e$0$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ellipsis$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__MoreHorizontal$3e$__["MoreHorizontal"], {
                className: "h-4 w-4"
            }, void 0, false, {
                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx",
                lineNumber: 103,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: "More pages"
            }, void 0, false, {
                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx",
                lineNumber: 104,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx",
        lineNumber: 98,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
PaginationEllipsis.displayName = "PaginationEllipsis";
;
}),
"[project]/Local Sites/headlessnext/nextjs-fe/lib/metadata.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateContentMetadata",
    ()=>generateContentMetadata,
    "stripHtml",
    ()=>stripHtml,
    "truncateHtml",
    ()=>truncateHtml
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$site$2e$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/site.config.ts [app-rsc] (ecmascript)");
;
function generateContentMetadata({ title, description, slug, basePath }) {
    const ogUrl = new URL(`${__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$site$2e$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"].site_domain}/api/og`);
    ogUrl.searchParams.append("title", title);
    ogUrl.searchParams.append("description", description);
    return {
        title,
        description,
        openGraph: {
            title,
            description,
            type: "article",
            url: `${__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$site$2e$config$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteConfig"].site_domain}/${basePath}/${slug}`,
            images: [
                {
                    url: ogUrl.toString(),
                    width: 1200,
                    height: 630,
                    alt: title
                }
            ]
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [
                ogUrl.toString()
            ]
        }
    };
}
function stripHtml(html) {
    return html.replace(/<[^>]*>/g, "").trim();
}
function truncateHtml(html, maxWords) {
    const text = html.replace(/<[^>]*>/g, "").trim();
    const words = text.split(/\s+/);
    if (words.length <= maxWords) return text;
    return words.slice(0, maxWords).join(" ") + "...";
}
}),
"[project]/Local Sites/headlessnext/nextjs-fe/components/posts/post-card.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PostCard",
    ()=>PostCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/image.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/lib/utils.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$metadata$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/lib/metadata.ts [app-rsc] (ecmascript)");
;
;
;
;
;
function PostCard({ post }) {
    // Use embedded data instead of separate API calls
    const media = post._embedded?.["wp:featuredmedia"]?.[0] ?? null;
    const category = post._embedded?.["wp:term"]?.[0]?.[0] ?? null;
    const date = new Date(post.date).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        href: `/posts/${post.slug}`,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cn"])("border p-4 bg-accent/30 rounded-lg group flex justify-between flex-col not-prose gap-8", "hover:bg-accent/75 transition-all"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-48 w-full overflow-hidden relative rounded-md border flex items-center justify-center bg-muted",
                        children: media?.source_url ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            className: "h-full w-full object-cover",
                            src: media.source_url,
                            alt: post.title?.rendered || "Post thumbnail",
                            width: 400,
                            height: 200
                        }, void 0, false, {
                            fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/post-card.tsx",
                            lineNumber: 29,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-center w-full h-full text-muted-foreground",
                            children: "No image available"
                        }, void 0, false, {
                            fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/post-card.tsx",
                            lineNumber: 37,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/post-card.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        dangerouslySetInnerHTML: {
                            __html: post.title?.rendered || "Untitled Post"
                        },
                        className: "text-xl text-primary font-medium group-hover:underline decoration-muted-foreground underline-offset-4 decoration-dotted transition-all"
                    }, void 0, false, {
                        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/post-card.tsx",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-sm",
                        children: post.excerpt?.rendered ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$metadata$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["truncateHtml"])(post.excerpt.rendered, 12) : "No excerpt available"
                    }, void 0, false, {
                        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/post-card.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/post-card.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {}, void 0, false, {
                        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/post-card.tsx",
                        lineNumber: 56,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between items-center text-xs",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: category?.name || "Uncategorized"
                            }, void 0, false, {
                                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/post-card.tsx",
                                lineNumber: 58,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: date
                            }, void 0, false, {
                                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/post-card.tsx",
                                lineNumber: 59,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/post-card.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/post-card.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/post-card.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
}),
"[project]/Local Sites/headlessnext/nextjs-fe/components/posts/filter.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FilterPosts",
    ()=>FilterPosts
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const FilterPosts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call FilterPosts() from the server but FilterPosts is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/filter.tsx <module evaluation>", "FilterPosts");
}),
"[project]/Local Sites/headlessnext/nextjs-fe/components/posts/filter.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FilterPosts",
    ()=>FilterPosts
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const FilterPosts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call FilterPosts() from the server but FilterPosts is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/filter.tsx", "FilterPosts");
}),
"[project]/Local Sites/headlessnext/nextjs-fe/components/posts/filter.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$posts$2f$filter$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/posts/filter.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$posts$2f$filter$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/posts/filter.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$posts$2f$filter$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/Local Sites/headlessnext/nextjs-fe/components/posts/search-input.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SearchInput",
    ()=>SearchInput
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const SearchInput = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call SearchInput() from the server but SearchInput is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/search-input.tsx <module evaluation>", "SearchInput");
}),
"[project]/Local Sites/headlessnext/nextjs-fe/components/posts/search-input.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SearchInput",
    ()=>SearchInput
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const SearchInput = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call SearchInput() from the server but SearchInput is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Local Sites/headlessnext/nextjs-fe/components/posts/search-input.tsx", "SearchInput");
}),
"[project]/Local Sites/headlessnext/nextjs-fe/components/posts/search-input.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$posts$2f$search$2d$input$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/posts/search-input.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$posts$2f$search$2d$input$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/posts/search-input.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$posts$2f$search$2d$input$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Page,
    "dynamic",
    ()=>dynamic,
    "metadata",
    ()=>metadata,
    "revalidate",
    ()=>revalidate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$wordpress$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/lib/wordpress.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$ui$2f$pagination$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/ui/pagination.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$craft$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/craft.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$posts$2f$post$2d$card$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/posts/post-card.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$posts$2f$filter$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/posts/filter.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$posts$2f$search$2d$input$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/posts/search-input.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
const metadata = {
    title: "Blog Posts",
    description: "Browse all our blog posts"
};
const dynamic = "auto";
const revalidate = 3600;
async function Page({ searchParams }) {
    const params = await searchParams;
    const { author, tag, category, page: pageParam, search } = params;
    // Handle pagination
    const page = pageParam ? parseInt(pageParam, 10) : 1;
    const postsPerPage = 9;
    // Fetch data based on search parameters using efficient pagination
    const [postsResponse, authors, tags, categories] = await Promise.all([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$wordpress$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getPostsPaginated"])(page, postsPerPage, {
            author,
            tag,
            category,
            search
        }),
        search ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$wordpress$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["searchAuthors"])(search) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$wordpress$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAllAuthors"])(),
        search ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$wordpress$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["searchTags"])(search) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$wordpress$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAllTags"])(),
        search ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$wordpress$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["searchCategories"])(search) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$wordpress$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAllCategories"])()
    ]);
    const { data: posts, headers } = postsResponse;
    const { total, totalPages } = headers;
    // Create pagination URL helper
    const createPaginationUrl = (newPage)=>{
        const params = new URLSearchParams();
        if (newPage > 1) params.set("page", newPage.toString());
        if (category) params.set("category", category);
        if (author) params.set("author", author);
        if (tag) params.set("tag", tag);
        if (search) params.set("search", search);
        return `/posts${params.toString() ? `?${params.toString()}` : ""}`;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$craft$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Section"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$craft$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Container"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$craft$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Prose"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "All Posts"
                            }, void 0, false, {
                                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                                lineNumber: 80,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-muted-foreground",
                                children: [
                                    total,
                                    " ",
                                    total === 1 ? "post" : "posts",
                                    " found",
                                    search && " matching your search"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                                lineNumber: 81,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                        lineNumber: 79,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$posts$2f$search$2d$input$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SearchInput"], {
                                defaultValue: search
                            }, void 0, false, {
                                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                                lineNumber: 88,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$posts$2f$filter$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FilterPosts"], {
                                authors: authors,
                                tags: tags,
                                categories: categories,
                                selectedAuthor: author,
                                selectedTag: tag,
                                selectedCategory: category
                            }, void 0, false, {
                                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                                lineNumber: 90,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                        lineNumber: 87,
                        columnNumber: 11
                    }, this),
                    posts.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid md:grid-cols-3 gap-4",
                        children: posts.map((post)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$posts$2f$post$2d$card$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PostCard"], {
                                post: post
                            }, post.id, false, {
                                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                                lineNumber: 103,
                                columnNumber: 17
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                        lineNumber: 101,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "h-24 w-full border rounded-lg bg-accent/25 flex items-center justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "No posts found"
                        }, void 0, false, {
                            fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                            lineNumber: 108,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                        lineNumber: 107,
                        columnNumber: 13
                    }, this),
                    totalPages > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-center items-center py-8",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$ui$2f$pagination$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Pagination"], {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$ui$2f$pagination$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PaginationContent"], {
                                children: [
                                    page > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$ui$2f$pagination$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PaginationItem"], {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$ui$2f$pagination$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PaginationPrevious"], {
                                            href: createPaginationUrl(page - 1)
                                        }, void 0, false, {
                                            fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                                            lineNumber: 118,
                                            columnNumber: 23
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                                        lineNumber: 117,
                                        columnNumber: 21
                                    }, this),
                                    Array.from({
                                        length: totalPages
                                    }, (_, i)=>i + 1).filter((pageNum)=>{
                                        // Show current page, first page, last page, and 2 pages around current
                                        return pageNum === 1 || pageNum === totalPages || Math.abs(pageNum - page) <= 1;
                                    }).map((pageNum, index, array)=>{
                                        const showEllipsis = index > 0 && pageNum - array[index - 1] > 1;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center",
                                            children: [
                                                showEllipsis && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "px-2",
                                                    children: "..."
                                                }, void 0, false, {
                                                    fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                                                    lineNumber: 138,
                                                    columnNumber: 44
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$ui$2f$pagination$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PaginationItem"], {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$ui$2f$pagination$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PaginationLink"], {
                                                        href: createPaginationUrl(pageNum),
                                                        isActive: pageNum === page,
                                                        children: pageNum
                                                    }, void 0, false, {
                                                        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                                                        lineNumber: 140,
                                                        columnNumber: 29
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                                                    lineNumber: 139,
                                                    columnNumber: 27
                                                }, this)
                                            ]
                                        }, pageNum, true, {
                                            fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                                            lineNumber: 137,
                                            columnNumber: 25
                                        }, this);
                                    }),
                                    page < totalPages && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$ui$2f$pagination$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PaginationItem"], {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$ui$2f$pagination$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PaginationNext"], {
                                            href: createPaginationUrl(page + 1)
                                        }, void 0, false, {
                                            fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                                            lineNumber: 153,
                                            columnNumber: 23
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                                        lineNumber: 152,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                                lineNumber: 115,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                            lineNumber: 114,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                        lineNumber: 113,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
                lineNumber: 78,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
            lineNumber: 77,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx",
        lineNumber: 76,
        columnNumber: 5
    }, this);
}
}),
"[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/app/posts/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__4e8a48fd._.js.map