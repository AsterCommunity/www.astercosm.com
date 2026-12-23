import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * 文章按语言分目录：src/content/posts/<en|zh>/<slug>.md
 * 语言与 slug 由 loader 从路径生成（entry.id 形如 "en/hello-astercosmos"），
 * 不在 frontmatter 重复声明。
 */
const posts = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
	schema: z.object({
		title: z.string().trim().min(1),
		description: z.string().trim().min(1),
		publishedAt: z.coerce.date(),
		updatedAt: z.coerce.date().optional(),
		draft: z.boolean().default(false),
		/** 跨语言配对键；省略时按同 slug 配对，见 src/lib/posts.ts */
		translationKey: z.string().trim().min(1).optional(),
	}),
});

export const collections = { posts };
