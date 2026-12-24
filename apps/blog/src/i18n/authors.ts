export interface AuthorDefinition {
	name: string;
	/** 可选主页链接（个人博客 / GitHub 等） */
	url?: string;
}

/**
 * 作者注册表：slug 用于 frontmatter `authors`，可多个作者；name 是显示名，url 可选。
 * 文章引用未登记的 slug 时构建直接报错；新增作者先在这里登记。
 */
export const AUTHORS = {
	"apts-1547": {
		name: "Yuhan Bian",
		url: "https://github.com/AptS-1547",
	},
} as const satisfies Record<string, AuthorDefinition>;

export type AuthorSlug = keyof typeof AUTHORS;

export function isAuthorSlug(value: string): value is AuthorSlug {
	return Object.hasOwn(AUTHORS, value);
}

export function authorOf(slug: AuthorSlug): AuthorDefinition {
	return AUTHORS[slug];
}
