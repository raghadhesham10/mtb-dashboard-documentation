/* Standalone MtB documentation app. No build tools or external dependencies.
   Update DOCS.dashboardUrl in content.js if the Render domain changes. */
const dashboardUrl = DOCS.dashboardUrl;
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>Array.from(root.querySelectorAll(s));
const ICONS = {
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',
 moon:'<path d="M20.6 16.8A9 9 0 0 1 7.2 3.4 9 9 0 1 0 20.6 16.8Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 external:'<path d="M14 5h5v5M11 13l8-8"/><path d="M19 14v5H5V5h5"/>',
 rocket:'<path d="M4.5 16.5c-1.5 1.25-2 4-2 4s2.75-.5 4-2"/><path d="m8 16-3-3 5-5c3-3 7-3 11-5-.7 4.5-2.4 8-5 11l-5 5-3-3Z"/><circle cx="15" cy="9" r="2"/>',
 layers:'<rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="4" width="7" height="7" rx="1"/><rect x="3" y="15" width="7" height="7" rx="1"/><rect x="14" y="15" width="7" height="7" rx="1"/>',
 compare:'<path d="M3 7h18m0 0-4-4m4 4-4 4M21 17H3m0 0 4-4m-4 4 4 4"/>',
 grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',
 chart:'<path d="M4 20V4M4 20h16"/><circle cx="8" cy="15" r="1.5"/><circle cx="12" cy="10" r="1.5"/><circle cx="17" cy="7" r="1.5"/><circle cx="18" cy="15" r="1.5"/>',
 activity:'<path d="M2 12h5l3-7 4 14 3-7h5"/>',
 table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16M15 4v16"/>',
 database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v7c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12v7c0 1.7 4 3 9 3s9-1.3 9-3v-7"/>',
 book:'<path d="M12 6c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1ZM12 6v15"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9.5 9a2.6 2.6 0 1 1 4 2.2c-1.2.8-1.5 1.4-1.5 2.6M12 17.5h.01"/>',
 terminal:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="m6 9 3 3-3 3M12 16h5"/>',
 file:'<path d="M6 2h8l5 5v15H6zM14 2v5h5M9 12h7M9 16h7"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"/>',
 chevron:'<path d="m9 18 6-6-6-6"/>'
};
function svgIcon(name){return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||ICONS.file}</svg>`}
function hydrateIcons(root=document){$$('[data-icon]',root).forEach(node=>{node.innerHTML=svgIcon(node.dataset.icon)})}
const pages=DOCS.pages;const byId=new Map(pages.map(p=>[p.id,p]));
const nav=$('#nav-list');
const primary=[['home','Home'],['quickstart','Getting started'],['datasets','Datasets'],['usage','Usage']];
const featureIds=['guide/overview','guide/gene-browser','guide/relative-comparison','guide/heatmap','guide/scatterplot','guide/volcano','guide/degs'];
const secondary=[['interpretation','Output & interpretation'],['troubleshooting','FAQ']];
const navLink=([id,label],nested=false)=>`<a class="nav-link ${nested?'nav-subitem':''}" data-nav="${id}" href="#/${id}"><span>${label}</span></a>`;
nav.innerHTML=`<nav class="docs-nav" aria-label="Main documentation">${primary.map(p=>navLink(p)).join('')}<div class="nav-subgroup">${featureIds.map(id=>navLink([id,DOCS.names[id]],true)).join('')}</div>${secondary.map(p=>navLink(p)).join('')}</nav>`;
$('#top-dashboard-link').href=dashboardUrl;
let currentPage='home';
let sectionObserver;
function decodeRoute(){let path=location.hash.replace(/^#\/?/,'');try{path=decodeURIComponent(path)}catch{};return byId.has(path)?path:'home'}
function contentFor(page){const home=page.id==='home';
  const header=home?'':`<h1 class="page-title">${page.title}</h1>${page.lead?`<p class="page-lead">${page.lead}</p>`:''}`;
  let i=pages.findIndex(p=>p.id===page.id),prev=pages[i-1],next=pages[i+1];
  let bottom=home?'':`<nav class="end-nav" aria-label="Previous and next guide"><div>${prev?`<a href="#/${prev.id}"><small>← Previous</small><b>${prev.title}</b></a>`:''}</div><div>${next?`<a href="#/${next.id}"><small>Next →</small><b>${next.title}</b></a>`:''}</div></nav>`;
  return `<div class="${home?'home-content':'doc-page'}">${header}<article class="article">${page.html}</article>${bottom}</div>`;
}
function render(){const id=decodeRoute();const page=byId.get(id);currentPage=id;
  $('#main').innerHTML=contentFor(page);
  insertInlineToc(page);
  $('#topbar-current').textContent=DOCS.names[id];
  document.title=`${page.title} · MtB Dashboard Docs`;
  $$('[data-nav]').forEach(el=>{const active=el.dataset.nav===id;el.classList.toggle('active',active);if(active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
  buildToc();hydrateIcons();bindPageWidgets();closeSidebar();window.scrollTo({top:0,behavior:'instant'});
}
function insertInlineToc(page){
  if(page.id==='home')return;
  const article=$('.article', $('#main'));
  const heads=$$('h2[id],h3[id]',article);
  if(!heads.length)return;
  const nav=document.createElement('nav');nav.className='inline-toc';nav.setAttribute('aria-label','Table of contents');
  nav.innerHTML='<div class="inline-toc-title">TABLE OF CONTENTS</div><ol>'+heads.map(h=>`<li class="${h.tagName==='H3'?'toc-sub':''}"><a href="#/${page.id}" data-toc-jump="${h.id}">${h.textContent}</a></li>`).join('')+'</ol>';
  article.insertBefore(nav,article.firstChild);
  $$('[data-toc-jump]',nav).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.getElementById(a.dataset.tocJump)?.scrollIntoView({behavior:'smooth',block:'start'});}));
}
function buildToc(){const heads=$$('#main h2[id]');const toc=$('#toc');
  if(!heads.length){toc.hidden=true;return}toc.hidden=false;
  toc.innerHTML=`<p class="toc-title">ON THIS PAGE</p>${heads.map(h=>`<a href="#/${currentPage}" data-anchor="${h.id}">${h.textContent}</a>`).join('')}`;
  $$('[data-anchor]',toc).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.getElementById(a.dataset.anchor)?.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'',`#/${currentPage}`)}));
  if(sectionObserver)sectionObserver.disconnect();
  if('IntersectionObserver' in window){sectionObserver=new IntersectionObserver(entries=>{entries.filter(e=>e.isIntersecting).forEach(e=>{$$('[data-anchor]',toc).forEach(a=>a.classList.toggle('active',a.dataset.anchor===e.target.id))})},{rootMargin:'-105px 0px -68% 0px'});heads.forEach(h=>sectionObserver.observe(h))}
}
function bindPageWidgets(){if(currentPage==='guide/relative-comparison'){
  const a=$('#calc-a'),b=$('#calc-b'),out=$('#calc-out');const update=()=>{const A=a.value===''?NaN:Number(a.value),B=b.value===''?NaN:Number(b.value);const diff=A-B;out.textContent=Number.isFinite(diff)?(diff>=0?'+':'')+diff.toFixed(2):'—'};a.addEventListener('input',update);b.addEventListener('input',update);update();}
  $$('.copy-code').forEach(btn=>btn.addEventListener('click',async()=>{const t=btn.dataset.copy.replace(/\\n/g,'\n');try{await navigator.clipboard.writeText(t);btn.textContent='Copied ✓'}catch{const x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();document.execCommand('copy');x.remove();btn.textContent='Copied ✓'}setTimeout(()=>{btn.innerHTML=`${svgIcon('copy')} Copy`},1500)}));
}
window.addEventListener('hashchange',render);

// Theme: a soft dark mode for the reading canvas; navigation keeps its deep teal.
const themeButton=$('#theme-toggle');
let theme='light';try{theme=localStorage.getItem('mtb-doc-theme')||'light'}catch{};
function setTheme(mode){document.body.dataset.theme=mode;themeButton.innerHTML=svgIcon(mode==='dark'?'sun':'moon');themeButton.setAttribute('aria-label',mode==='dark'?'Switch to light theme':'Switch to dark theme');themeButton.title=mode==='dark'?'Light theme':'Dark theme';theme=mode;try{localStorage.setItem('mtb-doc-theme',mode)}catch{}}
setTheme(theme);themeButton.addEventListener('click',()=>setTheme(theme==='dark'?'light':'dark'));

// Mobile navigation.
const mobileButton=$('#mobile-menu'),sidebar=$('#sidebar'),overlay=$('#sidebar-overlay');
function closeSidebar(){sidebar.classList.remove('open');mobileButton.setAttribute('aria-expanded','false');overlay.hidden=true}
mobileButton.addEventListener('click',()=>{const open=!sidebar.classList.contains('open');sidebar.classList.toggle('open',open);mobileButton.setAttribute('aria-expanded',String(open));overlay.hidden=!open});overlay.addEventListener('click',closeSidebar);

// Search index built from real authored page content, no network request needed.
const searchModal=$('#search-modal'),searchInput=$('#search-input'),searchResults=$('#search-results');
const searchIndex=pages.map(p=>{const div=document.createElement('div');div.innerHTML=p.html;const text=div.textContent.replace(/\s+/g,' ').trim();return {...p,plain:text,search:(p.title+' '+p.lead+' '+p.short+' '+text).toLowerCase()}});
let results=[];let beforeFocus=null;
function openSearch(){beforeFocus=document.activeElement;searchModal.hidden=false;searchInput.value='';renderSearch('');searchInput.focus();document.body.style.overflow='hidden'}
function closeSearch(){searchModal.hidden=true;document.body.style.overflow='';if(beforeFocus&&beforeFocus.focus)beforeFocus.focus()}
function renderSearch(term){let query=term.trim().toLowerCase();const terms=query.split(/\s+/).filter(Boolean);
  results=searchIndex.filter(p=>terms.every(t=>p.search.includes(t))).sort((a,b)=>{const aTitle=terms.some(t=>a.title.toLowerCase().includes(t)),bTitle=terms.some(t=>b.title.toLowerCase().includes(t));return Number(bTitle)-Number(aTitle)});
  if(!query){results=searchIndex.filter(p=>['quickstart','guide/gene-browser','guide/heatmap','guide/relative-comparison','datasets','troubleshooting'].includes(p.id))}
  searchResults.innerHTML=results.length?results.slice(0,12).map(p=>`<a class="search-item" href="#/${p.id}" data-search-page="${p.id}"><strong>${p.title}</strong><span>${p.short}</span></a>`).join(''):`<div class="search-empty">No results. Try “heatmap”, “gene”, “log2FC”, or “export”.</div>`;
  $$('[data-search-page]',searchResults).forEach(a=>a.addEventListener('click',closeSearch));
}
$('#search-trigger').addEventListener('click',openSearch);
$('#search-close').addEventListener('click',closeSearch);
$('[data-dismiss-search]').addEventListener('click',closeSearch);
searchInput.addEventListener('input',e=>renderSearch(e.target.value));
searchInput.addEventListener('keydown',e=>{if(e.key==='Enter'&&results.length){location.hash='/'+results[0].id;closeSearch();if(location.hash===`#/${currentPage}`)render()} });
document.addEventListener('keydown',e=>{const tag=e.target&&e.target.tagName;const typing=/^(INPUT|TEXTAREA|SELECT)$/.test(tag)||e.target?.isContentEditable;
  if(e.key==='Escape'){if(!searchModal.hidden)closeSearch();else closeSidebar()}
  if((e.key==='k'&&(e.metaKey||e.ctrlKey))||(e.key==='/'&&!typing)){e.preventDefault();if(searchModal.hidden)openSearch();else closeSearch()}
});

// Initial route is rendered after all controls and state are initialized.
render();
