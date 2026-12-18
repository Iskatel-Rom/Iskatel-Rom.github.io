'use strict';
const $ = (id) => document.getElementById(id);
const ui = {
  en: {about:'About me',cv:'Curriculum Vitae',contact:'Contact',projects:'Selected Projects',tools:'SELECTED TOOLS',cvIntro:'Choose the version that fits your role. PDF, ready to download.',next:'HAVE SOMETHING IN MIND?',letsTalk:"Let's make it work.",back:'Back to top ↑',all:'All projects',empty:'Projects in this category are coming soon.',role:'My contribution',approach:'Approach & tools',result:'Outcome & stage',open:'Open project',visit:'View project ↗',download:'Download material ↓',close:'Close project',count:'projects shown',pdf:'PDF · Download',gallery:'Project image'},
  ru: {about:'Обо мне',cv:'Резюме',contact:'Контакты',projects:'Избранные проекты',tools:'ИНСТРУМЕНТЫ',cvIntro:'Общее резюме и версия для Content Operations. PDF для скачивания.',next:'ЕСТЬ ИДЕЯ ИЛИ ЗАДАЧА?',letsTalk:'Давайте воплотим её.',back:'Наверх ↑',all:'Все проекты',empty:'Проекты в этой категории скоро появятся.',role:'Мой вклад',approach:'Подход и инструменты',result:'Результат и этап',open:'Открыть проект',visit:'Посмотреть проект ↗',download:'Скачать материал ↓',close:'Закрыть проект',count:'проектов показано',pdf:'PDF · Скачать',gallery:'Изображение проекта'}
};
let data, language = new URLSearchParams(location.search).get('lang') === 'ru' ? 'ru' : 'en', category = 'all';
let returnFocus;
const localized = (value) => typeof value === 'string' ? value : value?.[language] || value?.en || value?.ru || '';
function node(tag, className, text) { const el = document.createElement(tag); if(className) el.className=className; if(text !== undefined) el.textContent=text; return el; }
function safeUrl(value, download = false) {
  if(typeof value !== 'string' || !value.trim()) return null;
  try { const url=new URL(value.replace(/^\/(?!\/)/,''),document.baseURI); if(!['http:','https:'].includes(url.protocol)) return null; if(download && url.origin!==location.origin) return null; return url.href; } catch { return null; }
}
function illustration(type) {
  const palettes={game:['#0b1720','#187d83','#72d9c6'],automation:['#11172d','#404c9b','#acb9ff'],ai:['#181127','#7847a6','#ecb5ee'],design:['#221824','#a66d56','#f5c59b'],research:['#102223','#337777','#a6dbb9']};
  const p=palettes[type] || palettes.research;
  const shapes = type==='game'
    ? '<path d="M0 235 85 130 153 197 243 53 346 192 425 110 560 240" fill="url(#land)"/><path d="m155 245 88-130 103 130M243 115v184M199 181h91" fill="none" stroke="'+p[2]+'" stroke-opacity=".35"/><circle cx="385" cy="69" r="28" fill="none" stroke="'+p[2]+'" stroke-opacity=".55"/><path d="M0 259h560M0 282h560" stroke="'+p[2]+'" stroke-opacity=".16"/>'
    : type==='automation'
    ? '<g fill="'+p[0]+'" stroke="'+p[2]+'" stroke-opacity=".6"><path d="M110 100h135v105H110zM323 135h125v100H323zM223 226h94v60h-94z"/><path d="M245 154h78M178 205v50h45M385 235v21h-68" fill="none"/><circle cx="285" cy="154" r="6" fill="'+p[2]+'"/></g><g stroke="'+p[2]+'" opacity=".4"><path d="M128 127h93M128 143h64M128 159h78M341 160h88M341 176h64M341 192h74M241 247h58M241 260h36"/></g>'
    : type==='ai'
    ? '<g fill="none" stroke="'+p[2]+'"><ellipse cx="280" cy="166" rx="158" ry="61" transform="rotate(-35 280 166)" opacity=".7"/><ellipse cx="280" cy="166" rx="158" ry="61" transform="rotate(35 280 166)" opacity=".4"/><ellipse cx="280" cy="166" rx="125" ry="103" opacity=".25"/><circle cx="280" cy="166" r="48" opacity=".7"/><path d="m280 96 61 70-61 70-61-70z" opacity=".6"/></g>'
    : type==='design'
    ? '<g transform="translate(175 66) rotate(-12 105 100)"><rect x="0" y="0" width="145" height="190" rx="5" fill="'+p[1]+'" opacity=".4"/><rect x="62" y="28" width="145" height="190" rx="5" fill="'+p[0]+'" stroke="'+p[2]+'" stroke-opacity=".7"/><circle cx="135" cy="107" r="40" fill="'+p[2]+'" opacity=".6"/><path d="M84 173h98M84 185h58" stroke="'+p[2]+'" opacity=".7"/></g>'
    : '<g fill="none" stroke="'+p[2]+'" stroke-opacity=".5"><path d="m280 63 108 62v124l-108 62-108-62V125zM172 125l108 62 108-62M280 187v124M280 63v124"/><circle cx="280" cy="187" r="39" stroke-dasharray="3 5"/><path d="M115 187h330M280 22v40M280 311v22" opacity=".5"/></g>';
  // All SVG fragments are fixed application artwork; content is inserted as text elsewhere.
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 330"><defs><radialGradient id="glow"><stop stop-color="'+p[1]+'" stop-opacity=".55"/><stop offset="1" stop-color="'+p[0]+'" stop-opacity="0"/></radialGradient><linearGradient id="land" x2="0" y2="1"><stop stop-color="'+p[1]+'" stop-opacity=".9"/><stop offset="1" stop-color="'+p[0]+'"/></linearGradient><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0v28" fill="none" stroke="'+p[2]+'" stroke-opacity=".06"/></pattern></defs><rect width="560" height="330" fill="'+p[0]+'"/><rect width="560" height="330" fill="url(#grid)"/><ellipse cx="280" cy="150" rx="250" ry="180" fill="url(#glow)"/>'+shapes+'</svg>';
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
function art(project, index) {
  const wrap=node('div','art'); const image=node('img'); image.alt='';image.loading='lazy'; image.src=safeUrl(project.cover)||illustration(project.category);
  image.addEventListener('error',()=>{image.src=illustration(project.category);},{once:true});wrap.append(image,node('span','art-label',localized(data.categories.find(c=>c.id===project.category)?.title).toUpperCase()),node('span','art-code',`RS / ${String(index+1).padStart(2,'0')}`),node('span','art-arrow','↗'));return wrap;
}
function renderFilters() {
  $('filters').replaceChildren();
  const categories=[{id:'all',title:ui[language].all},...data.categories];
  categories.forEach(item=>{const b=node('button','',localized(item.title));b.type='button';b.setAttribute('aria-pressed',String(category===item.id));b.addEventListener('click',()=>{category=item.id;renderFilters();renderProjects();const active=[...$('filters').children].find(el=>el.textContent===localized(item.title));active?.focus({preventScroll:true});});$('filters').append(b);});
}
function renderProjects() {
  $('project-grid').replaceChildren();const projects=data.projects.filter(p=>p.visible!==false&&(category==='all'||category===p.category));
  projects.forEach(project=>{const i=data.projects.indexOf(project);const article=node('article','project-card');const button=node('button','project-open');button.type='button';button.setAttribute('aria-label',`${ui[language].open}: ${localized(project.title)}`);button.append(art(project,i));const info=node('div','card-info');const meta=node('div','card-meta');meta.append(node('span','',localized(data.categories.find(c=>c.id===project.category)?.title)),node('span','',project.year||'')); info.append(meta,node('h3','',localized(project.title)),node('p','card-summary',localized(project.summary)));button.append(info);button.addEventListener('click',()=>openProject(project,i,button));article.append(button);$('project-grid').append(article);});
  $('empty-state').hidden=projects.length>0;$('empty-state').textContent=ui[language].empty;$('project-status').textContent=`${projects.length} ${ui[language].count}`;
}
function openProject(project,index,trigger){
  returnFocus=trigger;$('dialog-category').textContent=localized(data.categories.find(c=>c.id===project.category)?.title);$('dialog-cover').replaceChildren(art(project,index));$('dialog-kicker').textContent=project.year||'';$('dialog-title').textContent=localized(project.title);$('dialog-summary').textContent=localized(project.summary);$('dialog-sections').replaceChildren();
  for(const key of ['role','approach','result']){const text=localized(project[key]);if(text){const section=node('section','detail-section');section.append(node('h3','',ui[language][key]),node('p','',text));$('dialog-sections').append(section);}}
  $('dialog-gallery').replaceChildren();for(const [i,path] of (project.gallery||[]).entries()){const url=safeUrl(path);if(url){const img=node('img');img.src=url;img.loading='lazy';img.alt=`${localized(project.title)} — ${ui[language].gallery} ${i+1}`;$('dialog-gallery').append(img);}}
  $('dialog-links').replaceChildren();for(const [path,label,download] of [[project.url,ui[language].visit,false],[project.file,ui[language].download,true]]){const url=safeUrl(path,download);if(url){const a=node('a','',label);a.href=url;if(download)a.download='';else {a.target='_blank';a.rel='noopener noreferrer';}$('dialog-links').append(a);}}
  $('close-dialog').setAttribute('aria-label',ui[language].close);$('project-dialog').showModal();
}
function render(){
  document.documentElement.lang=language;document.title=`${localized(data.name)} — ${language==='ru'?'Портфолио':'Portfolio'}`;
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=ui[language][el.dataset.i18n];});
  document.querySelectorAll('[data-language]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.language===language)));
  for(const key of ['name','eyebrow','discipline','tagline','availability'])$(key).textContent=localized(data[key]);
  $('banner').src=safeUrl(data.banner)||'assets/portfolio-banner.png';$('about-text').textContent=localized(data.about);$('tools').textContent=data.tools;$('year').textContent=new Date().getFullYear();
  if(data.email&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)){$('email').replaceChildren(document.createTextNode(data.email+' '),node('span','','↗'));$('email').href='mailto:'+data.email;}
  const telegram=safeUrl(data.telegram);$('telegram').hidden=!telegram;if(telegram)$('telegram').href=telegram;
  $('highlights').replaceChildren();for(const item of data.highlights||[]){const el=node('div','highlight');el.append(node('strong','',localized(item.value)),node('p','',localized(item.text)));$('highlights').append(el);}
  $('cv-grid').replaceChildren();for(const cv of data.cv||[]){const url=safeUrl(cv.file,true);if(!url)continue;const a=node('a','cv-link');a.href=url;a.download='';const label=node('span');label.append(node('span','cv-title',localized(cv.title)),node('span','cv-subtitle',`${cv.language} · ${ui[language].pdf}`));a.append(node('span','pdf-icon','PDF'),label,node('span','download-arrow','↓'));$('cv-grid').append(a);}
  renderFilters();renderProjects();
}
document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>{language=button.dataset.language;const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(null,'',url);if($('project-dialog').open)$('project-dialog').close();if(data)render();}));
$('close-dialog').addEventListener('click',()=>$('project-dialog').close());
$('project-dialog').addEventListener('click',e=>{if(e.target===$('project-dialog')){const rect=e.target.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)e.target.close();}});
$('project-dialog').addEventListener('close',()=>returnFocus?.focus({preventScroll:true}));
fetch('content/site.json').then(response=>{if(!response.ok)throw Error('Content unavailable');return response.json();}).then(content=>{data=content;render();}).catch(error=>{console.error(error);$('load-error').hidden=false;$('load-error').textContent=language==='ru'?'Не удалось загрузить содержимое. Обновите страницу или напишите на Rom.skrit@gmail.com.':'Could not load content. Refresh the page or contact Rom.skrit@gmail.com.';});
