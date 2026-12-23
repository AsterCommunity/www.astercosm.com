export const languages = {
	en: "English",
	zh: "中文",
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

export const SITE_URL = "https://blog.astercosm.com";
export const ORG_SITE_URL = "https://www.astercosm.com";
export const ORG_REPO_URL =
	"https://github.com/AsterCommunity/www.astercosm.com";
export const GITHUB_ORG_URL = "https://github.com/AsterCommunity";

/** 导航高亮分节 */
export type BlogSection = "posts" | "tags" | "search";

/** 某语言的博客列表路径：en 在根 `/`，zh 在 `/zh/` */
export function listPath(lang: Lang): string {
	return lang === defaultLang ? "/" : `/${lang}/`;
}

/** 分页路径：第 1 页就是列表根路径，第 N 页为 `/<N>/`（zh 在 `/zh/<N>/`） */
export function listPagePath(lang: Lang, page: number): string {
	if (page <= 1) return listPath(lang);
	const prefix = lang === defaultLang ? "" : `/${lang}`;
	return `${prefix}/${page}/`;
}

/** 文章路径：`/posts/<slug>/`（en）或 `/zh/posts/<slug>/`（zh） */
export function postPath(lang: Lang, slug: string): string {
	const prefix = lang === defaultLang ? "" : `/${lang}`;
	return `${prefix}/posts/${slug}/`;
}

/** 标签总览路径 */
export function tagsIndexPath(lang: Lang): string {
	return lang === defaultLang ? "/tags/" : `/${lang}/tags/`;
}

/** 单个标签路径 */
export function tagPath(lang: Lang, tag: string): string {
	return `${tagsIndexPath(lang)}${tag}/`;
}

/** 搜索页路径 */
export function searchPath(lang: Lang): string {
	return lang === defaultLang ? "/search/" : `/${lang}/search/`;
}

/** 构建期生成的搜索索引路径 */
export function searchIndexPath(lang: Lang): string {
	return lang === defaultLang
		? "/search-index.json"
		: `/${lang}/search-index.json`;
}

/** 某语言的 RSS 路径 */
export function rssPath(lang: Lang): string {
	return lang === defaultLang ? "/rss.xml" : `/${lang}/rss.xml`;
}

const en = {
	meta: {
		title: "AsterCosmos Blog",
		description:
			"Notes on building and operating Aster projects — engineering decisions, release updates, and the systems we keep running.",
	},
	nav: {
		posts: "Posts",
		tags: "Tags",
		search: "Search",
		astercosmos: "AsterCosmos",
		github: "GitHub",
	},
	a11y: {
		toggleTheme: "Toggle color theme",
		toggleLang: "切换到中文",
		skipToContent: "Skip to content",
		brandHome: "AsterCosmos Blog home",
		menu: "Navigation menu",
		feed: "RSS feed",
	},
	list: {
		kicker: "Blog",
		title: "Notes from building and operating Aster projects.",
		description:
			"Engineering decisions, release updates, and the reasoning behind the systems we keep running.",
		empty: "No posts yet. Check back soon.",
	},
	post: {
		back: "All posts",
		by: "By",
		authorSeparator: ",",
		published: "Published",
		updated: "Updated",
	},
	pagination: {
		label: "Pagination",
		prev: "Previous",
		loadMore: "Load more",
	},
	tags: {
		meta: {
			title: "Tags — AsterCosmos Blog",
			description: "Browse AsterCosmos blog posts by topic.",
		},
		kicker: "Tags",
		title: "Browse by topic.",
		description: "Every tag used on the AsterCosmos blog.",
		empty: "No tags yet.",
		countUnit: "posts",
		tag: {
			back: "All tags",
			description: 'Posts tagged "{tag}" on the AsterCosmos blog.',
		},
	},
	search: {
		meta: {
			title: "Search — AsterCosmos Blog",
			description:
				"Search AsterCosmos blog posts by title, summary, and body text.",
		},
		kicker: "Search",
		title: "Search the blog.",
		description: "Search post titles, summaries, and body text.",
		label: "Search posts",
		placeholder: "Search posts...",
		hint: "Type a keyword to search across posts.",
		noResults: 'No posts match "{query}".',
		results: "Results: {count}",
		error: "Search is unavailable right now.",
		noScript: "Search needs JavaScript. You can still browse",
	},
	footer: {
		tagline:
			"The AsterCosmos blog — notes on building and operating self-hosted systems.",
		columns: {
			site: "This site",
			community: "Community",
		},
		links: {
			posts: "Posts",
			tags: "Tags",
			search: "Search",
			rss: "RSS",
			astercosmos: "AsterCosmos",
			github: "GitHub",
			source: "Site source",
		},
		copyright: "© 2026 AsterCosmos",
		license:
			"Code: Apache 2.0 · Content: CC-BY 4.0 · Brand: all rights reserved",
		badge: "ESAP peer organization",
	},
	notFound: {
		title: "This page isn't here.",
		home: "Back to the blog",
	},
};

export type Messages = typeof en;

const zh: Messages = {
	meta: {
		title: "AsterCosmos 博客",
		description:
			"记录 Aster 项目的构建与运维：工程取舍、发布说明，以及我们持续维护的系统",
	},
	nav: {
		posts: "文章",
		tags: "标签",
		search: "搜索",
		astercosmos: "AsterCosmos",
		github: "GitHub",
	},
	a11y: {
		toggleTheme: "切换颜色主题",
		toggleLang: "Switch to English",
		skipToContent: "跳到正文",
		brandHome: "AsterCosmos 博客首页",
		menu: "导航菜单",
		feed: "RSS 订阅",
	},
	list: {
		kicker: "博客",
		title: "记录 Aster 项目的构建与运维",
		description: "工程取舍、发布说明，以及我们维护这些持续运行系统时的理由",
		empty: "还没有文章，稍后再来看看",
	},
	post: {
		back: "全部文章",
		by: "作者",
		authorSeparator: "、",
		published: "发布于",
		updated: "更新于",
	},
	pagination: {
		label: "分页",
		prev: "上一页",
		loadMore: "加载更多",
	},
	tags: {
		meta: {
			title: "标签 — AsterCosmos 博客",
			description: "按主题浏览 AsterCosmos 博客文章",
		},
		kicker: "标签",
		title: "按主题浏览",
		description: "AsterCosmos 博客文章用到的全部标签",
		empty: "还没有标签",
		countUnit: "篇",
		tag: {
			back: "全部标签",
			description: "AsterCosmos 博客中标签为「{tag}」的文章",
		},
	},
	search: {
		meta: {
			title: "搜索 — AsterCosmos 博客",
			description: "按标题、摘要和正文搜索 AsterCosmos 博客文章",
		},
		kicker: "搜索",
		title: "搜索博客文章",
		description: "搜索文章标题、摘要和正文",
		label: "搜索文章",
		placeholder: "搜索文章…",
		hint: "输入关键词搜索全部文章",
		noResults: "没有匹配「{query}」的文章",
		results: "结果：{count}",
		error: "搜索暂时不可用",
		noScript: "搜索需要启用 JavaScript，可以继续浏览",
	},
	footer: {
		tagline: "AsterCosmos 博客——记录自托管系统的构建与运维",
		columns: {
			site: "本站",
			community: "社区",
		},
		links: {
			posts: "文章",
			tags: "标签",
			search: "搜索",
			rss: "RSS",
			astercosmos: "AsterCosmos",
			github: "GitHub",
			source: "本站源码",
		},
		copyright: "© 2026 AsterCosmos",
		license: "代码：Apache 2.0 · 内容：CC-BY 4.0 · 品牌：保留所有权利",
		badge: "ESAP 同级组织",
	},
	notFound: {
		title: "这个页面不在这儿",
		home: "回到中文博客",
	},
};

const messages: Record<Lang, Messages> = { en, zh };

export function t(lang: Lang): Messages {
	return messages[lang];
}
