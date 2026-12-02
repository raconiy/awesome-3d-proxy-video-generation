"use strict";

// Orthographic projection of the same articulated mesh in all three passes.
const canvas = document.querySelector("#scene");
const angleInput = document.querySelector("#angle");
const angleValue = document.querySelector("#angle-value");
let pass = "mesh";
const tau = Math.PI * 2;
const sub = (a, b) => a.map((v, i) => v - b[i]);
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function normal(v) {
  const length = Math.hypot(...v) || 1;
  return v.map(n => n / length);
}
function rgb(c) {return "rgb(" + c.map(v => Math.round(Math.max(0,Math.min(255,v)))).join(",") + ")";}
function mix(a,b,t) {return a.map((v,i) => v*(1-t)+b[i]*t);}
function drawScene() {
  const c = canvas.getContext("2d");
  if (!c) return;
  const {width:w,height:h} = canvas.getBoundingClientRect();
  if (!w || !h) return;
  const dpr = Math.min(window.devicePixelRatio || 1,2);
  canvas.width = Math.round(w*dpr);
  canvas.height = Math.round(h*dpr);
  c.setTransform(dpr,0,0,dpr,0,0);
  const scale = Math.min(w/4.7,h/2.76);
  const origin = [w*.47,h*.81];
  const screen = ([x,y,z]) => [origin[0]+(x*.91-z*.42)*scale,origin[1]+(x*.42+z*.91)*.39*scale-y*.92*scale];
  const toward = ([x,y,z]) => x*.42+z*.91+y*.43;
  function path(points) {
    c.beginPath();
    points.forEach((p,i) => {const [x,y]=screen(p);if(i===0)c.moveTo(x,y);else c.lineTo(x,y);});
  }
  function line(points,color,width=1) {path(points);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
  const back = c.createLinearGradient(0,0,w,h);
  back.addColorStop(0,"#214637");back.addColorStop(1,"#142c25");c.fillStyle=back;c.fillRect(0,0,w,h);
  for(let i=-10;i<=10;i++){const k=i*.43;line([[k,0,-4.2],[k,0,4.2]],"#385546",.65);line([[-4.2,0,k],[4.2,0,k]],"#385546",.65);}
  const faces=[];
  function face(points,tint) {faces.push({points,tint,z:points.reduce((sum,p)=>sum+toward(p),0)/points.length});}
  function rings(a,b,tint) {
    for(let i=0;i<a.length;i++){const j=(i+1)%a.length;face([a[i],a[j],b[j],b[i]],tint);}
    face(a.slice().reverse(),tint);face(b,tint);
  }
  function cylinder(center,radius,length,axis,tint,segments=14) {
    const ringsAt=[-length/2,length/2].map(offset=>Array.from({length:segments},(_,i)=>{
      const x=Math.cos(tau*i/segments)*radius,y=Math.sin(tau*i/segments)*radius;
      return axis==="y"?[center[0]+x,center[1]+offset,center[2]-y]:[center[0]+x,center[1]+y,center[2]+offset];
    }));
    rings(ringsAt[0],ringsAt[1],tint);
  }
  function bar(a,b,width,thickness,z,tint) {
    const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
    const nx=-dy/len*width/2,ny=dx/len*width/2;
    const loop=d=>[[a[0]+nx,a[1]+ny,d],[a[0]-nx,a[1]-ny,d],[b[0]-nx,b[1]-ny,d],[b[0]+nx,b[1]+ny,d]];
    rings(loop(z-thickness/2),loop(z+thickness/2),tint);
  }
  const avocado=[185,212,142],ivory=[221,220,179],charcoal=[83,111,91],apricot=[239,163,97];
  const angle=Number(angleInput.value),a=angle*Math.PI/180;
  const root=[-.8,.52],elbow=[root[0]+1.20*Math.cos(a),root[1]+1.20*Math.sin(a)];
  const b=a-1.14,wrist=[elbow[0]+1.14*Math.cos(b),elbow[1]+1.14*Math.sin(b)];
  cylinder([root[0],.11,0],.47,.19,"y",charcoal,16);
  cylinder([root[0],.25,0],.35,.14,"y",ivory,16);
  bar([root[0],.23],root,.28,.53,0,charcoal);
  bar(root,elbow,.31,.24,0,avocado);
  bar(root,elbow,.095,.042,.143,ivory);
  bar(elbow,wrist,.23,.21,0,ivory);
  bar(elbow,wrist,.062,.047,.125,avocado);
  [[root,.24],[elbow,.185],[wrist,.125]].forEach(([joint,r])=>{
    cylinder([joint[0],joint[1],0],r,.33,"z",charcoal,16);
    cylinder([joint[0],joint[1],.18],r*.73,.055,"z",apricot,16);
    cylinder([joint[0],joint[1],.215],r*.31,.03,"z",ivory,12);
  });
  bar(wrist,[wrist[0],wrist[1]-.22],.14,.21,0,charcoal);
  for(const sign of [-1,1]) {
    const top=[wrist[0]+sign*.10,wrist[1]-.22],tip=[wrist[0]+sign*.17,wrist[1]-.36];
    bar([wrist[0],top[1]],top,.065,.16,0,ivory);bar(top,tip,.064,.15,0,ivory);
    bar(tip,[tip[0]-sign*.07,tip[1]-.09],.057,.13,0,apricot);
  }
  for(const f of faces.sort((x,y)=>x.z-y.z)){
    const n=normal(cross(sub(f.points[1],f.points[0]),sub(f.points[2],f.points[0])));
    let color;
    if(pass==="normal")color=n.map(v=>(v*.49+.5)*255);
    else if(pass==="depth")color=mix([55,81,81],[234,242,214],Math.max(0,Math.min(1,(f.z+1.25)/3.2)));
    else color=f.tint.map(v=>v*(.75+.24*Math.max(-.55,n[0]*-.33+n[1]*.76+n[2]*.56)));
    path(f.points);c.closePath();c.fillStyle=rgb(color);c.fill();c.strokeStyle=pass==="mesh"?"rgba(26,53,38,.68)":rgb(color);c.lineWidth=pass==="mesh"?.8:.65;c.stroke();
  }
  const p=screen([wrist[0],wrist[1],.21]);
  const length=Math.min(34,w*.07);
  if(pass==="mesh"&&p[0]+length+31<w){
    c.strokeStyle="#b8c99a";c.lineWidth=.8;c.beginPath();c.moveTo(p[0]+7,p[1]-3);c.lineTo(p[0]+length,p[1]-15);c.lineTo(p[0]+length+12,p[1]-15);c.stroke();
    c.fillStyle="#d5e3b7";c.font="9px monospace";c.fillText("TCP",p[0]+length+15,p[1]-12);
  }
  c.fillStyle="#b4c6ab";c.font="10px monospace";c.fillText(({mesh:"MESH",depth:"DEPTH",normal:"NORMAL"})[pass]+"  /  ORTHO",12,17);
}
angleInput.addEventListener("input",()=>{angleValue.value=angleInput.value+"°";drawScene();});
document.querySelectorAll('input[name="pass"]').forEach(input=>input.addEventListener("change",()=>{pass=input.value;drawScene();}));
if("ResizeObserver" in window)new ResizeObserver(drawScene).observe(canvas);else window.addEventListener("resize",drawScene);
drawScene();

const list=document.querySelector("#list"),count=document.querySelector("#results-count");
const groups=document.querySelector("#groups"),search=document.querySelector("#search"),status=document.querySelector("#status");
const more=document.querySelector("#more"),message=document.querySelector("#load-state");
let papers=[],selectedGroup="",limit=12;
const make=(tag,cls,value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value!=null)n.textContent=String(value);return n;};
function safeLink(value) {
  if(typeof value!=="string"||!value)return "";
  try{const u=new URL(value);return u.protocol==="https:"||u.protocol==="http:"?u.href:"";}catch{return "";}
}
function card(p) {
  const row=make("details","paper"),summary=make("summary"),head=make("div"),top=make("div","paper-top");
  const metadata=[p.venue,p.year].filter(Boolean).join(" · ");
  top.append(make("span","meta",metadata||p.status_zh),make("span","paper-group",[p.group_zh,metadata?p.status_zh:""].filter(Boolean).join(" / ")));
  head.append(top,make("h3","paper-name",p.name||p.title));
  if(p.title&&p.title!==p.name)head.append(make("p","paper-title",p.title));
  const toggle=make("span","toggle","+");toggle.setAttribute("aria-hidden","true");
  summary.append(head,toggle);row.append(summary);
  const body=make("div","details-body"),dl=make("dl");
  [["三维代理",p.proxy],["如何编辑",p.edit],["生成条件",p.bridge],["实验依据",p.test],["原文定位",p.locator]].forEach(([label,value])=>{
    if(value)dl.append(make("dt","",label),make("dd","",value));
  });
  if(dl.childElementCount)body.append(dl);
  const links=make("div","quicklinks"),seen=new Set();
  [["技术笔记",p.detail],["论文原文",p.paper],["出版记录",p.status==="reviewed"?p.pub:null],["代码",p.code],["作者仓库",p.authors_repo],["项目页",p.project],["实验证据",p.source]].forEach(([label,value])=>{
    const href=safeLink(value);if(!href||seen.has(href))return;
    seen.add(href);const a=make("a","",label+" ↗");a.href=href;links.append(a);
  });
  if(links.childElementCount)body.append(links);
  row.append(body);return row;
}
function render() {
  const terms=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtered=papers.filter(p=>{
    if(selectedGroup&&p.group!==selectedGroup)return false;
    if(status.value&&p.status!==status.value)return false;
    const text=[p.key,p.name,p.title,p.group,p.group_zh,p.status_zh,p.venue,p.year,p.proxy,p.edit,p.bridge,p.test].filter(Boolean).join(" ").toLowerCase();
    return terms.every(term=>text.includes(term));
  });
  const fragment=document.createDocumentFragment();
  filtered.slice(0,limit).forEach(p=>fragment.append(card(p)));
  list.replaceChildren(fragment);
  count.textContent=filtered.length===papers.length?papers.length+" 篇":filtered.length+" / "+papers.length+" 篇";
  message.hidden=filtered.length>0;
  if(!filtered.length)message.textContent="没有符合当前条件的论文。试试其他关键词或筛选方向。";
  more.hidden=filtered.length<=limit;
}
function buildGroups() {
  const labels=new Map([["","全部方向"]]);
  papers.forEach(p=>{if(p.group&&!labels.has(p.group))labels.set(p.group,p.group_zh||p.group);});
  for(const [value,label] of labels){
    const button=make("button","chip",label);button.type="button";button.setAttribute("aria-pressed",String(value===selectedGroup));
    button.addEventListener("click",()=>{selectedGroup=value;groups.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));limit=12;render();});
    groups.append(button);
  }
}
search.addEventListener("input",()=>{limit=12;render();});status.addEventListener("change",()=>{limit=12;render();});
more.addEventListener("click",()=>{limit+=12;render();});
async function loadCatalog(){
  try{
    const response=await fetch("./catalog.json");if(!response.ok)throw Error("catalog");
    const catalog=await response.json();if(!Array.isArray(catalog.papers))throw Error("format");
    papers=catalog.papers;buildGroups();document.querySelector("#filters").hidden=false;render();
  }catch{
    const fallback=make("a","","在 GitHub 阅读论文索引");fallback.href="https://github.com/raconiy/awesome-3d-proxy-video-generation/blob/main/README.zh-CN.md";
    message.replaceChildren("未能加载论文索引。",fallback);message.hidden=false;
  }
}
loadCatalog();
