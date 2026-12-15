import { resolve } from '$app/paths';
import { SITE_URL, locales, localeList } from '#lib/data/stores.js';

export const prerender = true;

export function GET({ url }) {
	const base = new URL(resolve('/'), url).pathname.replace(/\/$/, '');
	const escape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
	const pageUrl = (locale) => escape(`${SITE_URL}${base}${locale.path}`);
	const alternates = [
		...localeList.map((locale) => `    <xhtml:link rel="alternate" hreflang="${locale.hreflang}" href="${pageUrl(locale)}"/>`),
		`    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl(locales.ko)}"/>`
	].join('\n');
	const urls = localeList.map((locale) => `  <url>\n    <loc>${pageUrl(locale)}</loc>\n${alternates}\n  </url>`).join('\n');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>`;

	return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}