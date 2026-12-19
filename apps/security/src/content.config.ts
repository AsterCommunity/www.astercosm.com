import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * 公告数据源：AsterCommunity/security-advisories 投影仓库（public），
 * 由 scripts/fetch-advisories.sh 在 dev/build 前浅克隆到 .advisories/。
 * 正文是 GitHub advisory 的发布文本（生成物），站内不改写。
 */
const advisories = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./.advisories/advisories" }),
	schema: z.object({
		id: z.string(),
		product: z.string(),
		title: z.string(),
		severity: z.string(),
		cvss: z.string().default(""),
		cwes: z.array(z.string()).default([]),
		ghsa: z.string(),
		cve: z.string().default(""),
		published: z.string(),
		updated: z.string().default(""),
		ecosystem: z.string().default(""),
		patched: z.string().default(""),
		affected_ranges: z.string().default(""),
	}),
});

export const collections = { advisories };
