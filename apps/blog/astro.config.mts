import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, passthroughImageService } from "astro/config";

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
			i18n: {
				defaultLocale: "en",
				locales: {
					en: "en",
					zh: "zh-CN",
				},
			},
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
