const T={};PAGES.forEach(p=>T[p.n]=p.title);
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const f=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/`(.+?)`/g,"<code>$1</code>")
 .replace(/@(\d+)/g,(_,n)=>`See <a class="x" href="#p${n}">“${esc(T[n])}”</a>, p. ${n}`);
const subs=(a,dot)=>`<div class="subs">${a.map(([l,c])=>`<div class="sr"><div class="sl${dot?" dot":""}">${f(l)}</div><div class="sc">${R(c)}</div></div>`).join("")}</div>`;
function R(it){
 if(Array.isArray(it))return it.map(R).join("");
 if(typeof it==="object"){
  if(it.s)return subs(it.s);
  if(it.ch)return subs(it.ch,!it.nd);
  if(it.ul)return `<div class="cols">${it.ul.map(R2).join("")}</div>`;
  if(it.ol)return `<div class="cols ol">${it.ol.map(R2).join("")}</div>`;
  if(it.t){const[h,...b]=it.t;return `<div class="tw"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${b.map(r=>`<tr>${r.map(c=>`<td>${R(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`}
 }
 if(it.startsWith("[]"))return `<label class="cb"><input type="checkbox"><span>${f(it.slice(2).trim())}</span></label>`;
 const r=it.slice(1).trim();
 switch(it[0]){
  case">":return `<div class="say" title="Click to copy">${f(r)}</div>`;
  case"!":return `<div class="warn">${f(r)}</div>`;
  case".":return `<p class="note">${f(r)}</p>`;
  case"-":return `<div class="bl">${f(r)}</div>`;
 }
 return `<p>${f(it)}</p>`;
}
const R2=x=>R("-"+x);
const logo=`<span class="logo"><b>UBA</b><small>United Bank for Africa</small></span>`;
const foot=n=>`<div class="foot"><span>Agent Desk Reference · Content as of 9 November 2026</span><span>Page ${n} of ${PAGES.length}</span></div>`;
function contents(p){
 const g=(h,cls,ns)=>`<h2 class="${cls||""}">${h}</h2>`+ns.map(n=>`<a href="#p${n}">${T[n]}<span>${n}</span></a>`).join("");
 return `<div class="sheet"><div class="top"><span class="sec">Quick reference pack</span>${logo}</div>
 <h1>${p.title}</h1><p class="lead">${p.lead}</p>
 <div class="every"><span class="sec">Every call</span><ol>${p.every.map(x=>`<li>${f(x)}</li>`).join("")}</ol></div>
 <div class="toc"><div>${g("Urgent","urgent",[2])}${g("Every call","",[3,4])}${g("Customer requests","",[5,6,7,8,9,10,11,12,13,14,15])}</div>
 <div>${g("Look up","",[16,17,18,19,20,21,22])}<div class="info"><p>Tap any topic to jump to it. Every page has a link back here.</p><p style="margin-top:8px">Content from the seven USSD, Account Information, Internet Banking, LEO, Loans, Mobile Banking and Top Customer Requests guides, updated 9 November 2026.</p></div></div></div>${foot(1)}</div>`;
}
function page(p){
 if(p.n===1)return contents(p);
 const u=p.tag==="Urgent";
 return `<div class="sheet ${u?"urgent-h":""}"><div class="top"><span class="sec ${u?"urgent":""}">${p.tag}</span><a class="back" href="#p1">← Contents, p. 1</a>${logo}</div>
 <h1>${p.title}</h1><p class="lead">${f(p.lead)}</p>
 ${p.pills?`<div class="pills">${p.pills.map(x=>`<span class="pill${x.startsWith("KYC")?" kyc":""}">${x}</span>`).join("")}</div>`:""}
 ${p.rows.map(r=>`<div class="row"><div class="lab">${r[0]}</div><div class="body">${R(r.slice(1))}</div></div>`).join("")}${foot(p.n)}</div>`;
}
function show(){
 let n=parseInt((location.hash.match(/^#p(\d+)/)||[])[1]||1,10);
 if(!T[n])n=1;
 const p=PAGES[n-1];
 document.getElementById("app").innerHTML=page(p);
 document.title=`${p.title} · Agent Desk Reference`;
 document.getElementById("pager").innerHTML=`<a href="#p${n-1}" class="${n<2?"off":""}">← ${n>1?T[n-1]:""}</a><a href="#p${n+1}" class="${n>=PAGES.length?"off":""}">${n<PAGES.length?T[n+1]:""} →</a>`;
 scrollTo(0,0);
}
addEventListener("hashchange",show);
addEventListener("keydown",e=>{
 if(e.target.matches("input")||e.altKey||e.ctrlKey||e.metaKey)return;
 const n=parseInt((location.hash.match(/\d+/)||[1])[0],10);
 if(e.key==="ArrowRight"&&n<PAGES.length)location.hash="p"+(n+1);
 if(e.key==="ArrowLeft"&&n>1)location.hash="p"+(n-1);
 if(e.key==="Escape")location.hash="p1";
});
document.addEventListener("click",e=>{
 const s=e.target.closest(".say");if(!s||!navigator.clipboard)return;
 navigator.clipboard.writeText(s.textContent.replace(/^Copied/,"").trim()).then(()=>{s.classList.add("copied");setTimeout(()=>s.classList.remove("copied"),1200)});
});
show();
