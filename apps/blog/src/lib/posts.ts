import { type CollectionEntry, getCollection } from "astro:content";
import { type AuthorSlug, isAuthorSlug } from "@/i18n/authors";
import { isTagSlug, type TagSlug, tagLabel } from "@/i18n/tags";
import type { Lang } from "@/i18n/ui";

export type Post = CollectionEntry<"posts">;

export interface ResolvedPost {
	post: Post;
	lang: Lang;
	slug: string;
	authors: AuthorSlug[];
	tags: TagSlug[];
}

export interface TagCount {
	slug: TagSlug;
	count: number;
}

/** 列表每页文章数（分页与「加载更多」共用） */
export const POSTS_PER_PAGE = 20;

const LANGS: readonly Lang[] = ["en", "zh"];

function resolve(post: Post): ResolvedPost {
	const [lang, ...segments] = post.id.split("/");
	if (!lang || !LANGS.includes(lang as Lang) || segments.length === 0) {
		throw new Error(`Post id must be "<en|zh>/<slug>": ${post.id}`);
	}
	for (const author of post.data.authors) {
		if (!isAuthorSlug(author)) {
			throw new Error(
				`Unknown author "${author}" in post ${post.id}; register it in src/i18n/authors.ts`,
			);
		}
	}
	if (new Set(post.data.authors).size !== post.data.authors.length) {
		throw new Error(`Duplicate authors in post ${post.id}`);
	}
	for (const tag of post.data.tags) {
		if (!isTagSlug(tag)) {
			throw new Error(
				`Unknown tag "${tag}" in post ${post.id}; register it in src/i18n/tags.ts`,
			);
		}
	}
	if (new Set(post.data.tags).size !== post.data.tags.length) {
		throw new Error(`Duplicate tags in post ${post.id}`);
	}
	return {
		post,
		lang: lang as Lang,
		slug: segments.join("/"),
		authors: post.data.authors as AuthorSlug[],
		tags: post.data.tags as TagSlug[],
	};
}

/** 翻译配对键：显式 translationKey 优先，否则用同 slug */
function translationKeyOf({ post, slug }: ResolvedPost): string {
	return post.data.translationKey ?? slug;
}

/** 草稿只在 dev 可见；生产构建不产出 */
function isPublished({ post }: ResolvedPost): boolean {
	return import.meta.env.DEV || !post.data.draft;
}

/** 全部已发布文章，按发布时间倒序 */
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
 * 列表、标签与 feed 的文章集合：本语言文章 + 没有本语言译文的单语文章（按原文语言展示，不隐藏）。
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

/** 某语言列表口径下各标签的文章数，按数量倒序、同数按英文显示名排序 */
export async function getTagCounts(lang: Lang): Promise<TagCount[]> {
	const posts = await getPostsForList(lang);
	const counts = new Map<TagSlug, number>();
	for (const { tags } of posts) {
		for (const tag of tags) {
			counts.set(tag, (counts.get(tag) ?? 0) + 1);
		}
	}
	return [...counts.entries()]
		.map(([slug, count]) => ({ slug, count }))
		.sort(
			(a, b) =>
				b.count - a.count ||
				tagLabel(a.slug, "en").localeCompare(tagLabel(b.slug, "en")),
		);
}

/** 某语言列表口径下带指定标签的文章 */
export async function getPostsForTag(
	lang: Lang,
	tag: TagSlug,
): Promise<ResolvedPost[]> {
	return (await getPostsForList(lang)).filter((p) => p.tags.includes(tag));
}

export function formatDate(lang: Lang, date: Date): string {
	return new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en-US", {
		year: "numeric",
		month: "long",
		day: "numeric",
		timeZone: "UTC",
	}).format(date);
}
