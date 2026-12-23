import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * 文章按语言分目录：src/content/posts/<en|zh>/<slug>.md
 * 语言与 slug 由 loader 从路径生成（entry.id 形如 "en/hello-astercosmos"），
 * 不在 frontmatter 重复声明。tags 是 src/i18n/tags.ts 的 slug，未知值在
 * src/lib/posts.ts 解析时直接报错。
 */
const posts = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
	schema: ({ image }) =>
		z.object({
			title: z.string().trim().min(1),
			description: z.string().trim().min(1),
			/** 作者：src/i18n/authors.ts 的 slug，可多个，至少一个 */
			authors: z.array(z.string().trim().min(1)).min(1),
			publishedAt: z.coerce.date(),
			updatedAt: z.coerce.date().optional(),
			tags: z.array(z.string().trim().min(1)).default([]),
			/** 文章头图：相对文章文件的本地图片路径，如 `./cover.png` */
			cover: image().optional(),
			draft: z.boolean().default(false),
			/** 跨语言配对键；省略时按同 slug 配对，见 src/lib/posts.ts */
			translationKey: z.string().trim().min(1).optional(),
		}),
});

export const collections = { posts };
