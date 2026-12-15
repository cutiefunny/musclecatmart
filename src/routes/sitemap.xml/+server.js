export const prerender = true;

export function GET() {
	// SITE_URL is the origin only; the SvelteKit base path is appended separately.
	const origin = new URL(process.env.SITE_URL || 'http://localhost:4173').origin;
	const base = process.env.BASE_PATH || '';
	const location = `${origin}${base}/`.replace(/&/g, '&amp;').replace(/</g, '&lt;');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${location}</loc></url>\n</urlset>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' }
	});
}