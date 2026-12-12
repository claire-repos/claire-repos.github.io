(()=>{const S=window.SITE,Q=s=>document.querySelectorAll(s),page=location.pathname.split("/").pop()||"/index.html",R=document.documentElement;
try{const t=localStorage.getItem("theme");if(t)R.dataset.theme=t}catch(e){}
const nav=S.nav.map(([n,h])=>`<a href="${h}"${h===page||(page==="/project.html"&&h==="/work.html")?' aria-current="page"':""}>${n}</a>`).join("");
document.body.insertAdjacentHTML("afterbegin",`<a class="skip" href="#main">Skip to main content</a><header class="hdr"><div class="wrap bar"><a class="logo" href="/index.html">${S.name}</a><button class="burger" aria-label="Open menu" aria-expanded="false">☰</button><nav id="nav" aria-label="Main">${nav}<button class="theme" aria-label="Switch light or dark theme">◐</button><a class="btn" href="/contact.html">Contact</a></nav></div></header>`);
document.body.insertAdjacentHTML("beforeend",`<footer><div class="wrap ft"><p>© ${new Date().getFullYear()} ${S.name}. ${S.status}.</p><div>${S.social.map(([n,u])=>`<a href="${u}" rel="noopener">${n}</a>`).join("")}<a href="mailto:${S.email}">Email</a></div></div></footer>`);
document.head.insertAdjacentHTML("beforeend",`<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%234a3fe0'/><text x='16' y='23' font-size='19' text-anchor='middle' fill='white' font-family='Georgia'>${S.name[0]}</text></svg>">`);
const nv=document.getElementById("nav"),bg=document.querySelector(".burger"),tog=o=>{nv.classList.toggle("open",o);bg.setAttribute("aria-expanded",o);bg.textContent=o?"✕":"☰"};
bg.onclick=()=>tog(!nv.classList.contains("open"));nv.onclick=e=>e.target.closest("a")&&tog(false);document.onkeydown=e=>e.key==="Escape"&&tog(false);
document.querySelector(".theme").onclick=()=>{const d=R.dataset.theme?R.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches,t=d?"light":"dark";R.dataset.theme=t;try{localStorage.setItem("theme",t)}catch(e){}};
Q("[data-s]").forEach(e=>e.textContent=S[e.dataset.s]);
const tags=a=>a.map(t=>`<span>${t}</span>`).join(""),stat=([n,l])=>`<div class="stat"><b>${n}</b><span>${l}</span></div>`,
card=p=>`<a class="card" href="/project.html?p=${p.slug}"><div class="thumb" style="--h:${p.hue}"><span>${p.title[0]}</span></div><div class="cb"><h3>${p.title}</h3><p>${p.summary}</p><div class="tags">${tags([p.cat,...p.tools.slice(0,2)])}</div></div></a>`;
const M={
stats:()=>S.stats.map(stat).join(""),
featured:()=>S.projects.slice(0,3).map(card).join(""),
experience:()=>`<ul class="tl">${S.experience.map(x=>`<li><h3>${x.title}, ${x.org}</h3><small>${x.dates}</small><ul>${x.bullets.map(b=>`<li>${b}</li>`).join("")}</ul></li>`).join("")}</ul>`,
skills:()=>`<div class="cols">${Object.entries(S.skills).map(([k,v])=>`<div><h3>${k}</h3><div class="tags">${tags(v)}</div></div>`).join("")}</div>`,
testimonials:()=>`<div class="cols">${S.testimonials.map(([q,n,r])=>`<blockquote><p>${q}</p><cite>${n}, ${r}</cite></blockquote>`).join("")}</div>`,
projects:el=>{const cats=["All",...new Set(S.projects.map(p=>p.cat))];
el.innerHTML=`<div class="row noprint" role="group" aria-label="Filter projects">${cats.map((c,i)=>`<button class="chip" aria-pressed="${!i}">${c}</button>`).join("")}</div><div class="grid" style="margin-top:24px"></div>`;
const g=el.querySelector(".grid"),show=c=>g.innerHTML=S.projects.filter(p=>c==="All"||p.cat===c).map(card).join("");show("All");
el.onclick=e=>{const b=e.target.closest(".chip");if(!b)return;el.querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed",x===b));show(b.textContent)}},
project:()=>{const q=new URLSearchParams(location.search).get("p"),i=Math.max(0,S.projects.findIndex(x=>x.slug===q)),p=S.projects[i],n=S.projects[(i+1)%S.projects.length];document.title=`${p.title} · ${S.name}`;
return `<p><a href="/work.html">Back to all work</a></p><h1>${p.title}</h1><p class="lead">${p.summary}</p><div class="tags"><span>Role: ${p.role}</span><span>${p.year}</span>${tags(p.tools)}</div><div class="thumb" style="--h:${p.hue};aspect-ratio:21/9;margin:32px 0;border-radius:14px"><span>${p.title[0]}</span></div><h2>Overview</h2><p>[Describe the problem, who it affected, and why it mattered.]</p><h2>Process</h2><ul class="tl">${["Discover","Define","Build","Ship"].map(s=>`<li><h3>${s}</h3><p>[What you did and decided in this stage.]</p></li>`).join("")}</ul><h2>Results</h2><div class="stats">${p.results.map(stat).join("")}</div><h2 style="margin-top:48px">Reflection</h2><p>[What you learned, and what you would do differently.]</p><h2 style="margin-top:48px">Next project</h2><div class="grid">${card(n)}</div>`}};
Q("[data-mount]").forEach(el=>{const h=M[el.dataset.mount](el);if(h!=null)el.innerHTML=h});
const f=document.querySelector("form");if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);location.href=`mailto:${S.email}?subject=${encodeURIComponent(`[${d.get("topic")}] from ${d.get("name")}`)}&body=${encodeURIComponent(d.get("message")+"\n\n"+d.get("email"))}`;f.querySelector("[role=status]").textContent=`Opening your email app. If nothing happens, write to ${S.email}.`};
})();
