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

/** 某语言的博客列表路径：en 在根 `/`，zh 在 `/zh/` */
export function listPath(lang: Lang): string {
	return lang === defaultLang ? "/" : `/${lang}/`;
}

/** 文章路径：`/posts/<slug>/`（en）或 `/zh/posts/<slug>/`（zh） */
export function postPath(lang: Lang, slug: string): string {
	const prefix = lang === defaultLang ? "" : `/${lang}`;
	return `${prefix}/posts/${slug}/`;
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
		published: "Published",
		updated: "Updated",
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
		published: "发布于",
		updated: "更新于",
	},
	footer: {
		tagline: "AsterCosmos 博客——记录自托管系统的构建与运维",
		columns: {
			site: "本站",
			community: "社区",
		},
		links: {
			posts: "文章",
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
