import pages from '../data/pages.json';
import posts from '../data/insights.json';
export const prerender = true;
export function GET() {
 const paths = [...Object.keys(pages), ...posts.map(p => '/insights/'+p.slug)];
 const urls = paths.map(path => '<url><loc>https://rahnam.com'+encodeURI(path === '/' ? path : path + '/').replaceAll('&','&amp;')+'</loc></url>');
 return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('')+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});
}
