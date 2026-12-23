import { buildSearchIndex } from "@/lib/search";

export async function GET() {
	const records = await buildSearchIndex("en");
	return new Response(JSON.stringify(records), {
		headers: { "Content-Type": "application/json; charset=utf-8" },
	});
}
