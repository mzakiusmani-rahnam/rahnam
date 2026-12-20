// No storage or network. Only propagate recognised campaign pairs on internal links.
export function prepareEnquiry() {
 const query = new URLSearchParams(location.search);
 const topic = query.get('topic');
 const field = document.querySelector<HTMLSelectElement>('select[name="challenge"]');
 if (field && !field.value && topic && Array.from(field.options).some(o=>o.value===topic)) field.value=topic;
 const source = query.get('utm_source');
 const medium = query.get('utm_medium');
 if (!((source==='linkedin' && medium==='organic_social') || (source==='whatsapp' && medium==='status')) || query.get('utm_campaign')!=='rahnam_launch') return;
 document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(link=>{
   const url=new URL(link.href,location.href);
   if(url.origin!==location.origin || (url.pathname===location.pathname && url.hash) || url.searchParams.has('utm_source')) return;
   url.searchParams.set('utm_source',source);
   url.searchParams.set('utm_medium',medium);
   url.searchParams.set('utm_campaign','rahnam_launch');
   link.href=url.href;
 });
}
export function signalLead() {
 const params = new URLSearchParams(location.search);
 const source=params.get('utm_source');
 const medium=params.get('utm_medium');
 const valid=params.get('utm_campaign')==='rahnam_launch' &&
 ((source==='linkedin' && medium==='organic_social') || (source==='whatsapp' && medium==='status'));
 window.dispatchEvent(new CustomEvent('rahnam:lead',{detail:{event:'generate_lead',source:valid?source:'unattributed'}}));
}
