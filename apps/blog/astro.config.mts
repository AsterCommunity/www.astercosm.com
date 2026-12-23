import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import type { AstroIntegration } from "astro";
import { defineConfig, passthroughImageService } from "astro/config";

// Cloudflare assets 的 not_found_handling=404-page 会返回最近的 404.html：
// /zh/404.astro 构建为 /zh/404/index.html，复制一份到 /zh/404.html 供中文路径命中。
const zhNotFoundHtml: AstroIntegration = {
	name: "zh-not-found-html",
	hooks: {
		"astro:build:done": async ({ dir }) => {
			const outDir = fileURLToPath(dir);
			await mkdir(join(outDir, "zh"), { recursive: true });
			await copyFile(
				join(outDir, "zh/404/index.html"),
				join(outDir, "zh/404.html"),
			);
		},
	},
};

export default defineConfig({
	// 本站无框架岛屿，dev 工具栏只会遮挡页面
	devToolbar: { enabled: false },
	site: "https://blog.astercosm.com",
	image: {
		// Static assets stay untouched; never pull in an image processing runtime.
		service: passthroughImageService(),
	},
	markdown: {
		// 双主题代码高亮：用 CSS 变量随 .dark 切换，不依赖运行时
		shikiConfig: {
			themes: {
				light: "github-light",
				dark: "github-dark",
			},
			// 只输出 CSS 变量，颜色由 global.css 按 .dark 切换
			defaultColor: false,
		},
	},
	integrations: [
		sitemap({
			filter: (page) => !/\/(?:zh\/)?404(?:\/|\.html|$)/.test(page),
			i18n: {
				defaultLocale: "en",
				locales: {
					en: "en",
					zh: "zh-CN",
				},
			},
		}),
		zhNotFoundHtml,
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
