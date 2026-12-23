import { type CollectionEntry, getCollection } from "astro:content";
import type { Lang } from "@/i18n/ui";

export type Post = CollectionEntry<"posts">;

export interface ResolvedPost {
	post: Post;
	lang: Lang;
	slug: string;
}

const LANGS: readonly Lang[] = ["en", "zh"];

function resolve(post: Post): ResolvedPost {
	const [lang, ...segments] = post.id.split("/");
	if (!lang || !LANGS.includes(lang as Lang) || segments.length === 0) {
		throw new Error(`Post id must be "<en|zh>/<slug>": ${post.id}`);
	}
	return { post, lang: lang as Lang, slug: segments.join("/") };
}

/** 翻译配对键：显式 translationKey 优先，否则用同 slug */
function translationKeyOf({ post, slug }: ResolvedPost): string {
	return post.data.translationKey ?? slug;
}

/** 草稿只在 dev 可见；生产构建不产出 */
function isPublished({ post }: ResolvedPost): boolean {
	return import.meta.env.DEV || !post.data.draft;
}

/**
 * 全部已发布文章，按发布时间倒序。
 * 不按语言过滤：单语文章也要在两侧列表展示，不能因为缺译文被隐藏。
 */
export async function getAllPosts(): Promise<ResolvedPost[]> {
	const entries = await getCollection("posts");
	return entries
		.map(resolve)
		.filter(isPublished)
		.sort(
			(a, b) =>
				b.post.data.publishedAt.getTime() - a.post.data.publishedAt.getTime(),
		);
}

/** 指定语言的文章（文章页路由生成用） */
export async function getPostsByLang(lang: Lang): Promise<ResolvedPost[]> {
	return (await getAllPosts()).filter((p) => p.lang === lang);
}

/**
 * 列表与 feed 的文章集合：本语言文章 + 没有本语言译文的单语文章（按原文语言展示，不隐藏）。
 * 同一组译文只出现本语言版本，不重复列出。
 */
export async function getPostsForList(lang: Lang): Promise<ResolvedPost[]> {
	const all = await getAllPosts();
	const otherLang: Lang = lang === "en" ? "zh" : "en";
	const localKeys = new Set(
		all.filter((p) => p.lang === lang).map(translationKeyOf),
	);
	return all.filter(
		(p) =>
			p.lang === lang ||
			(p.lang === otherLang && !localKeys.has(translationKeyOf(p))),
	);
}

/** 另一语言里与本篇配对的文章；无译文或译文仍是草稿时返回 null */
export async function findTranslation(
	target: ResolvedPost,
): Promise<ResolvedPost | null> {
	const entries = await getCollection("posts");
	const otherLang: Lang = target.lang === "en" ? "zh" : "en";
	const key = translationKeyOf(target);
	const match = entries
		.map(resolve)
		.find(
			(p) =>
				p.lang === otherLang && isPublished(p) && translationKeyOf(p) === key,
		);
	return match ?? null;
}

export function formatDate(lang: Lang, date: Date): string {
	return new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en-US", {
		year: "numeric",
		month: "long",
		day: "numeric",
		timeZone: "UTC",
	}).format(date);
}
