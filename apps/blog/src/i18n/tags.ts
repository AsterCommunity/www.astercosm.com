import type { Lang } from "@/i18n/ui";

/**
 * 标签注册表：slug 用于 frontmatter 与 URL（稳定标识），name 是各语言显示名。
 * 文章引用未登记的 slug 时构建直接报错；新增标签先在这里登记。
 */
export const TAGS = {
	asterdrive: { en: "AsterDrive", zh: "AsterDrive" },
	architecture: { en: "Architecture", zh: "架构" },
} as const satisfies Record<string, Record<Lang, string>>;

export type TagSlug = keyof typeof TAGS;

export function isTagSlug(value: string): value is TagSlug {
	return Object.hasOwn(TAGS, value);
}

export function tagLabel(tag: TagSlug, lang: Lang): string {
	return TAGS[tag][lang];
}
