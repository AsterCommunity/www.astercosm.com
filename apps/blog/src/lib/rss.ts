import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { type Lang, postPath, t } from "@/i18n/ui";
import { getPostsForList } from "@/lib/posts";

/** 列表口径同站内：本语言文章 + 缺译文的单语文章（按原文语言展示，不隐藏） */
export async function buildFeed(context: APIContext, lang: Lang) {
	const m = t(lang);
	const posts = await getPostsForList(lang);
	const site = context.site ?? new URL("https://blog.astercosm.com");

	return rss({
		title: m.meta.title,
		description: m.meta.description,
		site,
		items: posts.map(({ post, lang: postLang, slug }) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.publishedAt,
			link: new URL(postPath(postLang, slug), site).href,
		})),
		customData: `<language>${lang === "zh" ? "zh-cn" : "en"}</language>`,
	});
}
