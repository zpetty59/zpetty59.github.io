const PAGES=[["index","Home"],["projects","Projects"],["resume","Resume"],["background","Background"],["contact","Contact"]];
const $=s=>document.querySelector(s), page=document.body.dataset.page;
const esc=t=>String(t??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const chips=(a,c="")=>(a||[]).map(t=>`<span class="chip ${c}">${esc(t)}</span>`).join("");
/* Image with a labeled placeholder if the file is missing */
function img(src,alt="",cls=""){return `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.outerHTML='<div class=\\'ph ${cls}\\'>Add photo:<br>${esc(src)}</div>'">`}
document.title=(page==="index"?"":PAGES.find(p=>p[0]===page)[1]+" | ")+SITE.name;
$("body").insertAdjacentHTML("afterbegin",`<header><div class="wrap"><a class="brand" href="index.html">${esc(SITE.name)}</a><nav aria-label="Main">${PAGES.map(([f,l])=>`<a href="${f}.html" class="${f===page?"on":""}">${l}</a>`).join("")}</nav></div></header>`);
$("body").insertAdjacentHTML("beforeend",`<footer><div class="wrap">© ${new Date().getFullYear()} ${esc(SITE.name)}</div></footer>`);
const main=$("main .wrap"), R={};
const ICONS={
design:'<path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4"/><rect x="9" y="9" width="6" height="6"/>',
cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
chip:'<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
code:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
robot:'<rect x="5" y="8" width="14" height="11" rx="2"/><path d="M12 4v4M9 13h.01M15 13h.01M9 16h6M3 13v2M21 13v2"/>',
people:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.5a3 3 0 0 1 0 5.5M18 14.5c1.8.8 3 2.6 3 5.5"/>',
medical:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>',
book:'<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10"/>'};
const cardHtml=c=>`<article class="scard"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[c.icon]||ICONS.design}</svg><h3>${esc(c.group)}</h3><p>${esc(c.desc)}</p><div class="chips">${chips(c.items)}</div></article>`;
const briefcase=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/></svg>`;
const projectCard=p=>`<button class="card" data-id="${p.id}" aria-label="Open ${esc(p.title)}">${img(p.cover,p.title,"cover")}<div class="body"><span class="yr">${esc(p.year)}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><div>${chips(p.tags)}</div></div></button>`;
R.index=()=>`<section class="hero"><div><p class="tagline">${esc(SITE.role)}</p><h1>${esc(SITE.headline)}</h1><p>${esc(SITE.intro)}</p><div class="btns"><a class="btn" href="projects.html">See projects</a><a class="btn alt" href="resume.html">View resume</a><a class="btn alt" href="contact.html">Get in touch</a></div></div>${img(SITE.headshot,"Portrait of "+SITE.name,"photo")}</section>
<div class="focus"><b>Interested in:</b> ${esc(SITE.focus.join(", "))}</div>
<section class="sec"><h2>Selected projects</h2><div class="grid">${PROJECTS.slice(0,3).map(projectCard).join("")}</div></section>`;
R.projects=()=>`<h1>Projects</h1><p class="sub">Select a project to see the full story, including process photos.</p><div class="grid">${PROJECTS.map(projectCard).join("")}</div><dialog id="dlg" aria-label="Project details"></dialog>`;
R.resume=()=>`<h1>Resume</h1><p class="sub">Last updated ${new Date().toLocaleDateString("en-US",{month:"long",year:"numeric"})}.</p><a class="btn" href="${esc(SITE.resumePdf)}" download>Download PDF</a><iframe class="pdf" src="${esc(SITE.resumePdf)}" title="Resume PDF"></iframe><p class="sub" style="margin-top:12px">If the preview is blank, add your PDF at <code>${esc(SITE.resumePdf)}</code>.</p>`;
R.background=()=>`<h1>Background</h1><div class="bio">${img(SITE.headshot,"Portrait of "+SITE.name,"photo")}<div><h2>${esc(SITE.role)}</h2>${BIO.map(b=>`<p>${esc(b)}</p>`).join("")}<p class="sub">${esc(SITE.location)}</p></div></div>
<section class="sec"><h2>Employment history</h2><div>${EXPERIENCE.map(e=>`<article class="tl">${briefcase}<div><div class="top"><h3>${esc(e.title)}</h3><span class="dates">${esc(e.dates)}</span></div><div class="org">${esc(e.org)} · ${esc(e.place)}</div><ul>${e.bullets.map(b=>`<li>${esc(b)}</li>`).join("")}</ul><div class="chips">${chips(e.tags)}</div></div></article>`).join("")}</div></section>
<section class="sec"><h2>Education</h2>${EDUCATION.map(e=>`<div class="edu">${e.logo?img(e.logo,""):""}<div><h3>${esc(e.school)}</h3>${esc(e.detail)}<br><span>${esc(e.dates)}</span></div></div>`).join("")}</section>
<section class="sec"><h2>Clubs and teams</h2><div class="skills">${ACTIVITIES.map(x=>`<div><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p></div>`).join("")}</div></section>
<section class="sec"><h2>Coursework</h2><div class="cards">${COURSES.map(cardHtml).join("")}</div></section>
<section class="sec"><h2>Skills</h2><div class="cards">${SKILLS.map(cardHtml).join("")}</div></section>
<section class="sec"><h2>Outside of work</h2>${OUTSIDE.map(o=>`<div class="out"><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p><div class="gal">${o.photos.map(p=>img(p,o.title)).join("")}</div></div>`).join("")}</section>`;
R.contact=()=>`<h1>Contact</h1><p class="sub">I'm looking for opportunities in surgical robotics and medical devices. The best way to reach me is email.</p><div class="contact"><a class="big" href="mailto:${esc(SITE.email)}"><small>Email</small>${esc(SITE.email)}</a><a class="big" href="${esc(SITE.linkedin)}"><small>LinkedIn</small>${esc(SITE.linkedin)}</a><a class="big" href="${esc(SITE.github)}"><small>GitHub</small>${esc(SITE.github)}</a></div>`;
main.innerHTML=R[page]();
/* Project detail dialog (also opens from index via #id) */
function openProject(id){const p=PROJECTS.find(x=>x.id===id);if(!p)return;let d=$("#dlg");
 if(!d){d=document.createElement("dialog");d.id="dlg";document.body.appendChild(d)}
 d.innerHTML=`<button class="x" aria-label="Close">×</button><div class="in"><span class="yr chip dark">${esc(p.year)}</span><h2 style="margin-top:10px">${esc(p.title)}</h2><p>${esc(p.summary)}</p><div class="chips">${chips(p.tags)}</div>${p.sections.map(s=>`<h4>${esc(s.heading)}</h4><p>${esc(s.text)}</p>${(s.images||[]).map(i=>`<figure>${img(i.src,i.caption)}<figcaption>${esc(i.caption)}</figcaption></figure>`).join("")}`).join("")}</div>`;
 d.querySelector(".x").onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};d.onclose=()=>history.replaceState(null,"",location.pathname);
 d.showModal();history.replaceState(null,"","#"+id)}
document.addEventListener("click",e=>{const c=e.target.closest(".card");if(c)openProject(c.dataset.id)});
if(location.hash&&PROJECTS.some(p=>"#"+p.id===location.hash))openProject(location.hash.slice(1));
