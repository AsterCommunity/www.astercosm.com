#!/usr/bin/env node
// IndexNow 提交：把某站点 sitemap 里的 URL 发给 IndexNow（Bing、Yandex 等共用端点）。
// 必须在站点部署之后执行：IndexNow 会立刻抓取 keyLocation 校验 key 文件。
import { readFile } from "node:fs/promises";

/** 公开验证串；同一串的 key 文件放在每个站点 public/ 根目录（URL：https://<host>/<KEY>.txt） */
const KEY = "10e27959f1a833e181d798f58d4c9868";
const ENDPOINT =
	process.env.INDEXNOW_ENDPOINT ?? "https://api.indexnow.org/indexnow";
const MAX_URLS = 10000;

const XML_ENTITIES = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: '"',
	apos: "'",
};

// 单次扫描解码，避免 `&amp;lt;` 这类先解 `&amp;` 再解 `&lt;` 的二次反转义
const decodeXml = (value) =>
	value.replace(
		/&(amp|lt|gt|quot|apos);/g,
		(_, entity) => XML_ENTITIES[entity],
	);

async function main() {
	const sitemapPath = process.argv[2];
	if (!sitemapPath) {
		console.error("usage: node scripts/submit-indexnow.mjs <sitemap.xml>");
		return 2;
	}

	const xml = await readFile(sitemapPath, "utf8");
	const urls = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((match) =>
		decodeXml(match[1].trim()),
	);
	if (urls.length === 0) {
		console.log(`indexnow: no URLs in ${sitemapPath}`);
		return 0;
	}
	if (urls.length > MAX_URLS) {
		throw new Error(
			`indexnow: ${urls.length} URLs exceeds the ${MAX_URLS} limit in ${sitemapPath}`,
		);
	}
	const hosts = new Set(urls.map((url) => new URL(url).host));
	if (hosts.size !== 1) {
		throw new Error(
			`indexnow: sitemap URLs must share one host, got ${[...hosts].join(", ")}`,
		);
	}

	const host = [...hosts][0];
	const payload = {
		host,
		key: KEY,
		keyLocation: `https://${host}/${KEY}.txt`,
		urlList: urls,
	};
	if (process.env.INDEXNOW_DRY_RUN === "1") {
		console.log(JSON.stringify(payload, null, 2));
		return 0;
	}

	const response = await fetch(ENDPOINT, {
		method: "POST",
		headers: { "Content-Type": "application/json; charset=utf-8" },
		body: JSON.stringify(payload),
	});
	const body = await response.text();
	if (response.status !== 200 && response.status !== 202) {
		console.error(
			`indexnow: ${host} submit failed with HTTP ${response.status}${body ? `: ${body}` : ""}`,
		);
		return 1;
	}
	console.log(
		`indexnow: ${host} submitted ${urls.length} URLs (HTTP ${response.status})`,
	);
	return 0;
}

try {
	process.exitCode = await main();
} catch (error) {
	console.error(error instanceof Error ? error.message : error);
	process.exitCode = 1;
}
