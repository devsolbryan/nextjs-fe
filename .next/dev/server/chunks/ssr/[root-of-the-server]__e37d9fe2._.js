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
"[project]/Local Sites/headlessnext/nextjs-fe/components/back.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/Local Sites/headlessnext/nextjs-fe/components/back.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Local Sites/headlessnext/nextjs-fe/components/back.tsx <module evaluation>", "default");
}),
"[project]/Local Sites/headlessnext/nextjs-fe/components/back.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/Local Sites/headlessnext/nextjs-fe/components/back.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/Local Sites/headlessnext/nextjs-fe/components/back.tsx", "default");
}),
"[project]/Local Sites/headlessnext/nextjs-fe/components/back.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$back$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/back.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$back$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/back.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$back$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/Local Sites/headlessnext/nextjs-fe/components/archive-list.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ArchiveList",
    ()=>ArchiveList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$craft$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/craft.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$back$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/back.tsx [app-rsc] (ecmascript)");
;
;
;
;
function ArchiveList({ title, items, getItemHref, getItemLabel, emptyMessage }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$craft$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Section"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$craft$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Container"], {
            className: "space-y-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$craft$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Prose"], {
                    className: "mb-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: title
                        }, void 0, false, {
                            fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/archive-list.tsx",
                            lineNumber: 24,
                            columnNumber: 11
                        }, this),
                        items.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "grid",
                            children: items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: getItemHref(item),
                                        children: getItemLabel(item)
                                    }, void 0, false, {
                                        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/archive-list.tsx",
                                        lineNumber: 29,
                                        columnNumber: 19
                                    }, this)
                                }, item.id, false, {
                                    fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/archive-list.tsx",
                                    lineNumber: 28,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/archive-list.tsx",
                            lineNumber: 26,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-muted-foreground",
                            children: emptyMessage
                        }, void 0, false, {
                            fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/archive-list.tsx",
                            lineNumber: 34,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/archive-list.tsx",
                    lineNumber: 23,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$back$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/archive-list.tsx",
                    lineNumber: 37,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/archive-list.tsx",
            lineNumber: 22,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/components/archive-list.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
}),
"[project]/Local Sites/headlessnext/nextjs-fe/app/posts/categories/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Page,
    "metadata",
    ()=>metadata,
    "revalidate",
    ()=>revalidate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/node_modules/.pnpm/next@16.1.1_react-dom@19.1.0_react@19.1.0__react@19.1.0/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$wordpress$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/lib/wordpress.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$archive$2d$list$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/components/archive-list.tsx [app-rsc] (ecmascript)");
;
;
;
const revalidate = 3600;
const metadata = {
    title: "All Categories",
    description: "Browse all categories of our blog posts",
    alternates: {
        canonical: "/posts/categories"
    }
};
async function Page() {
    const categories = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$lib$2f$wordpress$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAllCategories"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$1_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Local__Sites$2f$headlessnext$2f$nextjs$2d$fe$2f$components$2f$archive$2d$list$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ArchiveList"], {
        title: "All Categories",
        items: categories,
        getItemHref: (c)=>`/posts/?category=${c.id}`,
        getItemLabel: (c)=>c.name,
        emptyMessage: "No categories available yet."
    }, void 0, false, {
        fileName: "[project]/Local Sites/headlessnext/nextjs-fe/app/posts/categories/page.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
}),
"[project]/Local Sites/headlessnext/nextjs-fe/app/posts/categories/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Local Sites/headlessnext/nextjs-fe/app/posts/categories/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__e37d9fe2._.js.map