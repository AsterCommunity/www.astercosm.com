import { authorOf } from "@/i18n/authors";
import { type Lang, languages, postPath } from "@/i18n/ui";
import { formatDate, getPostsForList } from "@/lib/posts";

export interface SearchRecord {
	lang: Lang;
	langLabel: string;
	href: string;
	title: string;
	description: string;
	authors: string[];
	body: string;
	/** 封面图 URL；无头图时为 null */
	cover: string | null;
	dateLabel: string;
	publishedAt: string;
}

/** 粗略剥掉 Markdown 标记，保留可搜索的纯文本（含代码块里的文字） */
export function plainText(markdown: string): string {
	return markdown
		.replace(/```[^\n]*\n([\s\S]*?)```/g, "$1")
		.replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
		.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
		.replace(/[#>*_`~|]+/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

/** 构建期搜索索引：范围与列表口径一致（本语言 + 缺译文的单语文章） */
export async function buildSearchIndex(lang: Lang): Promise<SearchRecord[]> {
	const posts = await getPostsForList(lang);
	return posts.map(({ post, lang: postLang, slug, authors }) => ({
		lang: postLang,
		langLabel: languages[postLang],
		href: postPath(postLang, slug),
		title: post.data.title,
		description: post.data.description,
		authors: authors.map((author) => authorOf(author).name),
		body: plainText(post.body ?? ""),
		cover: post.data.cover?.src ?? null,
		dateLabel: formatDate(postLang, post.data.publishedAt),
		publishedAt: post.data.publishedAt.toISOString(),
	}));
}
