/* Alat peraga interaktif per bab. Setiap fungsi menerima elemen host dan mengembalikan fungsi pembersih. */
const VIZ=(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const N=(v,d=2)=>{if(!isFinite(v))return'—';const s=Math.abs(v)>=1e6?v.toExponential(2):(+v.toFixed(d)).toLocaleString('id-ID',{maximumFractionDigits:d});return s.replace('-','−')};
const h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.innerHTML=x;return e};
function shell(host,note){
  host.innerHTML='';const w=h('div','viz'),fig=h('div','fig'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),ctl=h('div','ctl'),read=h('div','read');
  fig.appendChild(svg);w.append(fig,ctl);host.append(w,read);if(note)host.appendChild(h('p','vnote',note));
  let draw=()=>{},anim=null;const ro=new ResizeObserver(()=>draw());ro.observe(fig);
  return{svg,ctl,read,fig,set draw(f){draw=f;f()},get draw(){return draw},get W(){return fig.clientWidth},get H(){return fig.clientHeight},
    play(ms,fn,done){if(anim)cancelAnimationFrame(anim.id);if(RM){fn(1);done&&done();return}const t0=performance.now();anim={};const step=now=>{const t=Math.min(1,(now-t0)/ms);fn(t);if(t<1)anim.id=requestAnimationFrame(step);else{anim=null;done&&done()}};anim.id=requestAnimationFrame(step)},
    stop(){if(anim)cancelAnimationFrame(anim.id);anim=null},
    destroy(){ro.disconnect();if(anim)cancelAnimationFrame(anim.id)}};
}
function slider(ctl,label,min,max,step,val,fmt,on){
  const l=h('label','sl'),s=h('span'),i=h('input');i.type='range';i.min=min;i.max=max;i.step=step;i.value=val;
  const upd=()=>{s.innerHTML=`${label} <b>${fmt(+i.value)}</b>`};upd();i.oninput=()=>{upd();on(+i.value)};
  l.append(s,i);ctl.appendChild(l);return{set(v){i.value=v;upd()},el:i};
}
function seg(ctl,opts,val,on){
  const d=h('div','seg');d.setAttribute('role','group');
  opts.forEach(([v,t])=>{const b=h('button','',t);b.type='button';b.setAttribute('aria-pressed',v===val);b.onclick=()=>{[...d.children].forEach(x=>x.setAttribute('aria-pressed',x===b));on(v)};d.appendChild(b)});
  ctl.appendChild(d);return d;
}
function btn(ctl,t,on,cls='play'){const b=h('button','vb '+cls,t);b.type='button';b.onclick=on;ctl.appendChild(b);return b}
const ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2;
function nstep(r,px){const raw=r/Math.max(2,px/56),p=10**Math.floor(Math.log10(raw));for(const k of[1,2,5,10])if(k*p>=raw)return k*p}
function plane(W,H,x0,x1,y0,y1,o={}){
  const pl=o.pl??34,pb=o.pb??26,pt=12,pr=12;
  const X=x=>pl+(x-x0)/(x1-x0)*(W-pl-pr),Y=y=>H-pb-(y-y0)/(y1-y0)*(H-pb-pt);
  const sx=o.sx||nstep(x1-x0,W-pl-pr),sy=o.sy||nstep(y1-y0,H-pb-pt);let g='';
  const ax=y0<=0&&y1>=0?0:y0,ay=x0<=0&&x1>=0?0:x0;
  for(let x=Math.ceil(x0/sx)*sx;x<=x1+1e-9;x+=sx){g+=`<line class="gr" x1="${X(x)}" x2="${X(x)}" y1="${pt}" y2="${H-pb}"/>`;if(Math.abs(x-ay)>1e-9||ay!==0)g+=`<text class="tk" x="${X(x)}" y="${Math.min(H-pb,Y(ax))+15}" text-anchor="middle">${N(x)}</text>`}
  for(let y=Math.ceil(y0/sy)*sy;y<=y1+1e-9;y+=sy){g+=`<line class="gr" y1="${Y(y)}" y2="${Y(y)}" x1="${pl}" x2="${W-pr}"/>`;if(Math.abs(y-ax)>1e-9||ax!==0)g+=`<text class="tk" x="${Math.max(pl,X(ay))-5}" y="${Y(y)+4}" text-anchor="end">${N(y)}</text>`}
  g+=`<line class="ax" x1="${pl}" x2="${W-pr}" y1="${Y(ax)}" y2="${Y(ax)}"/><line class="ax" y1="${pt}" y2="${H-pb}" x1="${X(ay)}" x2="${X(ay)}"/>`;
  return{X,Y,g,x0,x1,y0,y1};
}
const fp=(a,b)=>U.f(a,b).replace(/<span class="fr"><i>(.*?)<\/i><i>(.*?)<\/i><\/span>/,'$1/$2');
const lab=(x,y,t,c='',a='start')=>`<text class="lb ${c}" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const arrowDefs=cols=>`<defs>${cols.map(([id,c])=>`<marker id="ah${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${c}"/></marker>`).join('')}</defs>`;
const arr=(x1,y1,x2,y2,c,id,w=4,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:''} marker-end="url(#ah${id})"/>`;

/* ===== 1. Eksponen ===== */
function eks(host){
  const S=shell(host,'Geser b ke bawah 1 untuk melihat peluruhan. Garis target menunjukkan logaritma: pada fase ke berapa nilai mencapai target.');
  let a=30,b=2,T=500,cur=null;
  slider(S.ctl,'Nilai awal a =',1,100,1,a,v=>v,v=>{a=v;S.draw()});
  slider(S.ctl,'Faktor b =',.25,3,.05,b,v=>N(v),v=>{b=v;S.draw()});
  slider(S.ctl,'Target T =',1,2000,1,T,v=>N(v),v=>{T=v;S.draw()});
  btn(S.ctl,'▶ Putar animasi',()=>S.play(3600,t=>{cur=6*t;S.draw()},()=>{cur=null;S.draw()}));
  S.draw=()=>{
    const W=S.W,H=S.H,f=x=>a*b**x;let ym=Math.max(f(0),f(6),T)*1.1;
    const P=plane(W,H,0,6,0,ym,{pl:46,sx:1});let d='';for(let i=0;i<=120;i++){const x=6*i/120;d+=(i?'L':'M')+P.X(x)+','+P.Y(f(x))}
    let o=P.g+`<line class="tg" x1="${P.X(0)}" x2="${P.X(6)}" y1="${P.Y(T)}" y2="${P.Y(T)}"/>`+lab(P.X(6)-4,P.Y(T)-6,'T = '+N(T),'sun','end');
    o+=`<path d="${d}" class="crv" stroke="#e63946"/>`;
    for(let x=0;x<=6;x++)o+=`<circle cx="${P.X(x)}" cy="${P.Y(f(x))}" r="4.5" class="dot" fill="#e63946"/>`;
    const xl=b!==1&&T/a>0?Math.log(T/a)/Math.log(b):NaN;
    if(xl>=0&&xl<=6)o+=`<line class="gd" x1="${P.X(xl)}" x2="${P.X(xl)}" y1="${P.Y(T)}" y2="${P.Y(0)}"/><circle cx="${P.X(xl)}" cy="${P.Y(T)}" r="6" fill="#ffc93c" stroke="#141a2e" stroke-width="2"/>`;
    if(cur!=null){const y=f(cur);o+=`<line class="gd" x1="${P.X(cur)}" x2="${P.X(cur)}" y1="${P.Y(y)}" y2="${P.Y(0)}"/><line class="gd" x1="${P.X(0)}" x2="${P.X(cur)}" y1="${P.Y(y)}" y2="${P.Y(y)}"/><circle cx="${P.X(cur)}" cy="${P.Y(y)}" r="9" fill="#ffc93c" stroke="#141a2e" stroke-width="3"/>`+lab(Math.min(P.X(cur)+12,W-120),P.Y(y)-12,`f(${N(cur,1)}) = ${N(y,1)}`)}
    S.svg.innerHTML=o;
    const sel=cur==null?-1:Math.floor(cur+1e-9);
    S.read.innerHTML=`<div class="rf">f(x) = ${N(a)} · ${N(b)}<sup>x</sup> <span class="tag" style="background:${b>1?'#16a34a':b<1?'#e63946':'#64748b'}">${b>1?'pertumbuhan':b<1?'peluruhan':'konstan'}</span></div>
    <div class="scroll"><table class="vt"><tr><th>x</th>${[0,1,2,3,4,5,6].map(x=>`<td class="${x===sel?'on':''}">${x}</td>`).join('')}</tr><tr><th>f(x)</th>${[0,1,2,3,4,5,6].map(x=>`<td class="${x===sel?'on':''}">${N(f(x),1)}</td>`).join('')}</tr></table></div>
    <p>Kapan f(x) = ${N(T)}? &nbsp;${N(a)} · ${N(b)}<sup>x</sup> = ${N(T)} ⇒ x = <sup>${N(b)}</sup>log ${F2(T,a)} = <b>${isFinite(xl)?N(xl):'tidak ada'}</b></p>`;
  };
  return S.destroy;
}
const F2=(t,a)=>`(${N(t)} : ${N(a)})`;

/* ===== 2. Barisan & deret ===== */
function bar(host){
  const S=shell(host,'Tekan Putar untuk melihat suku-suku muncul satu per satu dan menumpuk menjadi deret Sₙ.');
  let md='A',a=3,b=2,r=1.5,n=8,prog=null;
  seg(S.ctl,[['A','Aritmetika'],['G','Geometri']],md,v=>{md=v;bs.el.parentNode.classList.toggle('hide',v!=='A');rs.el.parentNode.classList.toggle('hide',v!=='G');S.draw()});
  slider(S.ctl,'Suku pertama a =',-5,10,1,a,v=>U.n(v),v=>{a=v;S.draw()});
  const bs=slider(S.ctl,'Beda b =',-4,6,1,b,v=>U.n(v),v=>{b=v;S.draw()});
  const rs=slider(S.ctl,'Rasio r =',-2,2.5,.25,r,v=>N(v),v=>{r=v;S.draw()});rs.el.parentNode.classList.add('hide');
  slider(S.ctl,'Banyak suku n =',3,12,1,n,v=>v,v=>{n=v;S.draw()});
  btn(S.ctl,'▶ Putar animasi',()=>S.play(n*520,t=>{prog=t*n;S.draw()},()=>{prog=null;S.draw()}));
  S.draw=()=>{
    const W=S.W,H=S.H,u=i=>md==='A'?a+(i-1)*b:a*r**(i-1),us=Array.from({length:n},(_,i)=>u(i+1)),Sn=us.reduce((s,x)=>s+x,0);
    const shown=prog==null?n:prog,vis=i=>Math.max(0,Math.min(1,shown-i)),part=us.reduce((s,x,i)=>s+x*vis(i),0);
    const bw=W*.72,mx=Math.max(1,...us.map(Math.abs)),hasNeg=us.some(x=>x<0)||Sn<0;
    const top=24,bot=H-30,zero=hasNeg?(top+bot)/2:bot,sc=(zero-top)/mx,gap=bw/n;let o='';
    o+=`<line class="ax" x1="8" x2="${bw}" y1="${zero}" y2="${zero}"/>`;
    us.forEach((v,i)=>{const k=ease(vis(i)),hh=v*sc*k,x=8+i*gap+gap*.14,w=gap*.72;
      o+=`<rect x="${x}" y="${hh>=0?zero-hh:zero}" width="${w}" height="${Math.abs(hh)}" rx="4" fill="#f77f00" stroke="#141a2e" stroke-width="2" opacity="${k?1:0}"/>`;
      if(k>.5&&(gap>34||i===n-1))o+=lab(x+w/2,(v>=0?zero-hh-6:zero-hh+15),N(v,1),'',"middle");
      o+=`<text class="tk" x="${x+w/2}" y="${bot+18}" text-anchor="middle">${gap>26||i%2===0?'U'+(i+1):''}</text>`});
    const mS=Math.max(Math.abs(Sn),...us.map((_,i)=>Math.abs(us.slice(0,i+1).reduce((s,x)=>s+x,0))),1),sc2=(zero-top)/mS,sh=part*sc2,sx=bw+W*.07,sw=W*.14;
    o+=`<line class="ax" x1="${sx-6}" x2="${W-6}" y1="${zero}" y2="${zero}"/><rect x="${sx}" y="${sh>=0?zero-sh:zero}" width="${sw}" height="${Math.abs(sh)}" rx="6" fill="#ffc93c" stroke="#141a2e" stroke-width="2.5"/>`+lab(sx+sw/2,(sh>=0?zero-sh-8:zero-sh+18),'S = '+N(part,1),'',"middle")+`<text class="tk" x="${sx+sw/2}" y="${bot+18}" text-anchor="middle">jumlah</text>`;
    S.svg.innerHTML=o;
    const A=md==='A';
    S.read.innerHTML=A?`<div class="rf">U<sub>n</sub> = a + (n − 1)b = ${U.n(a)} + (${n} − 1)·${U.p(b)} = <b>${N(u(n))}</b></div><div class="rf">S<sub>n</sub> = ${U.F('n',2)}(2a + (n − 1)b) = ${U.F(n,2)}(${2*a} + ${n-1}·${U.p(b)}) = <b>${N(Sn)}</b></div><p>Setiap suku bertambah ${U.n(b)}, sehingga ujung batang membentuk garis lurus.</p>`
    :`<div class="rf">U<sub>n</sub> = a·r<sup>n−1</sup> = ${U.n(a)}·${U.p(+r.toFixed(2)).replace('.',',')}<sup>${n-1}</sup> = <b>${N(u(n))}</b></div><div class="rf">S<sub>n</sub> = ${r===1?'n·a':U.F('a(r<sup>n</sup> − 1)','r − 1')} = <b>${N(Sn)}</b></div><p>${Math.abs(r)<1?`|r| < 1: suku makin kecil, deret tak hingga konvergen ke S<sub>∞</sub> = a/(1 − r) = <b>${N(a/(1-r))}</b>.`:'|r| ≥ 1: suku makin besar (atau tetap), deret tak hingga tidak konvergen.'}</p>`;
  };
  return S.destroy;
}

/* ===== 3. Vektor ===== */
function vek(host){
  const S=shell(host,'Seret titik ujung vektor u (merah) dan v (biru). Tekan Putar untuk melihat aturan segitiga.');
  let u=[4,2],v=[1,4],md='+',k=2,t=1,drag=null,P=null;
  seg(S.ctl,[['+','u + v'],['-','u − v'],['k','k · u']],md,x=>{md=x;ks.el.parentNode.classList.toggle('hide',x!=='k');t=1;S.draw()});
  const ks=slider(S.ctl,'Skalar k =',-3,3,.5,k,x=>N(x),x=>{k=x;S.draw()});ks.el.parentNode.classList.add('hide');
  btn(S.ctl,'▶ Putar animasi',()=>{if(md==='k'){S.play(2600,q=>{k=Math.round((-2+4*ease(q))*2)/2;ks.set(k);S.draw()})}else S.play(1800,q=>{t=q;S.draw()})});
  const C={u:'#e63946',v:'#1d6fd8',w:'#7b2cbf'};
  const pt=e=>{const r=S.svg.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return[P.x0+(x-P.X(P.x0))/(P.X(1)-P.X(0)),P.y0+(y-P.Y(P.y0))/(P.Y(1)-P.Y(0))]};
  S.svg.style.touchAction='none';
  S.svg.onpointerdown=e=>{if(!P)return;const[x,y]=pt(e),d=q=>Math.hypot(q[0]-x,q[1]-y);const c=[['u',u],['v',v]].filter(z=>md!=='k'||z[0]==='u').sort((A,B)=>d(A[1])-d(B[1]))[0];if(d(c[1])<1.5){drag=c[0];S.svg.setPointerCapture(e.pointerId)}};
  S.svg.onpointermove=e=>{if(!drag)return;let[x,y]=pt(e);x=Math.max(-7,Math.min(7,Math.round(x)));y=Math.max(Math.ceil(P.y0)+1,Math.min(Math.floor(P.y1)-1,Math.round(y)));const q=drag==='u'?u:v;if(q[0]!==x||q[1]!==y){q[0]=x;q[1]=y;t=1;S.draw()}};
  S.svg.onpointerup=S.svg.onpointercancel=()=>{drag=null};
  S.draw=()=>{
    const W=S.W,H=S.H,asp=(H-38)/(W-46),xr=asp<1?Math.max(8,7.5/asp):8,yr=xr*asp;P=plane(W,H,-xr,xr,-yr,yr,{sx:W<520?2:1,sy:W<520?2:1});
    const X=P.X,Y=P.Y;let o=arrowDefs(Object.entries(C))+P.g;
    const vv=md==='-'?[-v[0],-v[1]]:v,res=md==='k'?[k*u[0],k*u[1]]:[u[0]+vv[0],u[1]+vv[1]];
    if(md==='k'){o+=arr(X(0),Y(0),X(res[0]),Y(res[1]),C.w,'w',7)+arr(X(0),Y(0),X(u[0]),Y(u[1]),C.u,'u',4);o+=lab(X(res[0])+8,Y(res[1])-8,k+'u','pu')}
    else{
      o+=arr(X(0),Y(0),X(u[0]),Y(u[1]),C.u,'u')+arr(X(0),Y(0),X(v[0]),Y(v[1]),C.v,'v',3,'2 5');
      if(md==='-')o+=arr(X(0),Y(0),X(-v[0]),Y(-v[1]),C.v,'v',3,'6 4')+lab(X(-v[0])+6,Y(-v[1])+16,'−v','bl');
      const e=ease(t),bx=u[0]*e,by=u[1]*e;
      o+=arr(X(bx),Y(by),X(bx+vv[0]),Y(by+vv[1]),C.v,'v',4);
      if(t>=1)o+=arr(X(0),Y(0),X(res[0]),Y(res[1]),C.w,'w',5)+lab(X(res[0])+8,Y(res[1])-8,md==='+'?'u + v':'u − v','pu');
    }
    o+=`<circle cx="${X(u[0])}" cy="${Y(u[1])}" r="9" fill="${C.u}" stroke="#fff" stroke-width="3" class="hd"/>`+lab(X(u[0])+10,Y(u[1])+18,'u','rd');
    if(md!=='k')o+=`<circle cx="${X(v[0])}" cy="${Y(v[1])}" r="9" fill="${C.v}" stroke="#fff" stroke-width="3" class="hd"/>`+lab(X(v[0])+10,Y(v[1])+18,'v','bl');
    S.svg.innerHTML=o;
    const len=q=>Math.hypot(q[0],q[1]),V=q=>U.vec(+q[0].toFixed(2),+q[1].toFixed(2)).replace(/\./g,',');
    S.read.innerHTML=`<div class="rf"><span style="color:${C.u}">u = ${V(u)}</span> &nbsp; ${md!=='k'?`<span style="color:${C.v}">v = ${V(v)}</span>`:''}</div>`+
    (md==='k'?`<div class="rf">${N(k)}·u = (${N(k)}·${U.p(u[0])}, ${N(k)}·${U.p(u[1])}) = <b>${V(res)}</b></div><p>|ku| = |k|·|u| = ${N(Math.abs(k))} × ${N(len(u))} = ${N(len(res))}. ${k<0?'k negatif membalik arah vektor.':''}</p>`
    :`<div class="rf">u ${md==='+'?'+':'−'} v = (${U.n(u[0])} ${md==='+'?'+':'−'} ${U.p(v[0])}, ${U.n(u[1])} ${md==='+'?'+':'−'} ${U.p(v[1])}) = <b>${V(res)}</b></div><p>Panjang: |u| = √(${u[0]**2} + ${u[1]**2}) = ${N(len(u))}, &nbsp;|hasil| = ${N(len(res))}</p>`);
  };
  return S.destroy;
}

/* ===== 4. Trigonometri ===== */
function tri(host){
  const S=shell(host,'Pilih sin, cos, atau tan untuk menyorot sisi yang dibandingkan. Tombol sudut istimewa langsung melompat ke 30°, 45°, 60°.');
  let md='s',th=35,fn='sin',d=20,rise=1;
  seg(S.ctl,[['s','Segitiga'],['e','Sudut elevasi']],md,x=>{md=x;S.draw()});
  const ts=slider(S.ctl,'Sudut θ =',5,80,1,th,x=>x+'°',x=>{th=x;S.draw()});
  const sp=h('div','seg');[30,45,60].forEach(a=>{const b=h('button','',a+'°');b.type='button';b.onclick=()=>{const s=th;S.play(700,q=>{th=Math.round(s+(a-s)*ease(q));ts.set(th);S.draw()})};sp.appendChild(b)});S.ctl.appendChild(sp);
  seg(S.ctl,[['sin','sin'],['cos','cos'],['tan','tan']],fn,x=>{fn=x;S.draw()});
  slider(S.ctl,'Jarak (elevasi) =',5,50,1,d,x=>x+' m',x=>{d=x;S.draw()});
  btn(S.ctl,'▶ Putar animasi',()=>{const s=th;if(md==='e')S.play(1800,q=>{rise=ease(q);S.draw()});else S.play(3000,q=>{th=Math.round(10+70*Math.sin(Math.PI*q)**1);ts.set(th);S.draw()},()=>{th=s;ts.set(s);S.draw()})});
  const col={de:'#e63946',sa:'#1d6fd8',mi:'#7b2cbf'},use={sin:['de','mi'],cos:['sa','mi'],tan:['de','sa']};
  S.draw=()=>{
    const W=S.W,H=S.H,r=th*Math.PI/180,sn=Math.sin(r),cs=Math.cos(r),tn=Math.tan(r);let o='';
    if(md==='s'){
      const mi=10,sa=mi*cs,de=mi*sn,sc=Math.min((W-90)/sa,(H-60)/de,(W-90)/7,(H-60)/7)*.95,x0=40,y0=H-30,x1=x0+sa*sc,y1=y0-de*sc;
      const on=k=>use[fn].includes(k),sw=k=>on(k)?7:3,op=k=>on(k)?1:.35;
      o+=`<polygon points="${x0},${y0} ${x1},${y0} ${x1},${y1}" fill="color-mix(in srgb,#5fa318 14%,transparent)"/>`;
      o+=`<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="${col.sa}" stroke-width="${sw('sa')}" opacity="${op('sa')}" stroke-linecap="round"/><line x1="${x1}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${col.de}" stroke-width="${sw('de')}" opacity="${op('de')}" stroke-linecap="round"/><line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${col.mi}" stroke-width="${sw('mi')}" opacity="${op('mi')}" stroke-linecap="round"/>`;
      o+=`<path d="M${x1-14},${y0}V${y0-14}H${x1}" fill="none" class="ink2"/>`;
      const ar=Math.min(46,sa*sc*.4);o+=`<path d="M${x0+ar},${y0}A${ar},${ar} 0 0 0 ${x0+ar*cs},${y0-ar*sn}" fill="none" stroke="#ffc93c" stroke-width="5"/>`+lab(x0+ar+6,y0-6,'θ','');
      o+=lab((x0+x1)/2,y0+20,`samping ${N(sa,1)}`,'bl','middle')+lab(x1+8,(y0+y1)/2,`depan ${N(de,1)}`,'rd')+lab((x0+x1)/2-10,(y0+y1)/2-10,`miring ${mi}`,'pu','end');
    }else{
      const ht=d*tn,sc=Math.min((W-120)/d,(H-60)/Math.max(ht,1)),gx=40,gy=H-30,eye=gx+14,tx=gx+d*sc+14,ty=gy-ht*sc,cur=r*rise;
      o+=`<line class="ax" x1="10" x2="${W-10}" y1="${gy}" y2="${gy}"/><rect x="${tx-10}" y="${ty}" width="20" height="${gy-ty}" fill="#1d6fd8" stroke="#141a2e" stroke-width="2.5" rx="3"/><circle cx="${eye}" cy="${gy-26}" r="7" fill="#141a2e"/><line x1="${eye}" y1="${gy-19}" x2="${eye}" y2="${gy}" stroke="#141a2e" stroke-width="4"/>`;
      const L=(d*sc)/Math.cos(cur);o+=`<line class="gd" x1="${eye}" y1="${gy}" x2="${tx}" y2="${gy}"/><line x1="${eye}" y1="${gy}" x2="${eye+L*Math.cos(cur)}" y2="${gy-L*Math.sin(cur)}" stroke="#ffc93c" stroke-width="4" stroke-dasharray="8 6"/>`;
      o+=`<path d="M${eye+40},${gy}A40,40 0 0 0 ${eye+40*Math.cos(cur)},${gy-40*Math.sin(cur)}" fill="none" stroke="#e63946" stroke-width="4"/>`+lab(eye+46,gy-8,N(th*rise,0)+'°','rd');
      o+=lab((eye+tx)/2,gy+20,`jarak ${d} m`,'bl','middle')+(rise>.98?lab(tx+16,(gy+ty)/2,`tinggi ≈ ${N(ht,1)} m`,'rd'):'');
    }
    S.svg.innerHTML=o;
    const bar=(k,v,on)=>`<div class="tb ${on?'on':''}"><span>${k} ${th}°</span><i style="width:${Math.min(100,v/ (k==='tan'?Math.max(2,tn):1)*100)}%"></i><b>${N(v,3)}</b></div>`;
    S.read.innerHTML=md==='s'?`<div class="rf">${fn} ${th}° = ${{sin:'depan/miring',cos:'samping/miring',tan:'depan/samping'}[fn]} = ${{sin:N(10*sn,2)+' / 10',cos:N(10*cs,2)+' / 10',tan:N(10*sn,2)+' / '+N(10*cs,2)}[fn]} = <b>${N({sin:sn,cos:cs,tan:tn}[fn],3)}</b></div>${bar('sin',sn,fn==='sin')}${bar('cos',cs,fn==='cos')}${bar('tan',tn,fn==='tan')}${[30,45,60].includes(th)?`<p>Sudut istimewa! sin ${th}° = ${{30:'½',45:'½√2',60:'½√3'}[th]}, cos ${th}° = ${{30:'½√3',45:'½√2',60:'½'}[th]}, tan ${th}° = ${{30:'⅓√3',45:'1',60:'√3'}[th]}</p>`:''}`
    :`<div class="rf">tan ${th}° = ${U.F('tinggi','jarak')} ⇒ tinggi = ${d} × tan ${th}° = ${d} × ${N(tn,3)} = <b>${N(d*tn,2)} m</b></div><p>Tinggi adalah sisi depan dan jarak adalah sisi samping terhadap sudut elevasi, jadi kita memakai tan.</p>`;
  };
  return S.destroy;
}

/* ===== 5. SPL ===== */
function spl(host){
  const S=shell(host,'Ubah koefisien dengan tombol − dan +. Titik potong dua garis adalah penyelesaian SPLDV.');
  let c=[[1,1,6],[2,-1,3]],sg=['≤','≤'],md='p',draw=0;
  seg(S.ctl,[['p','Persamaan'],['t','Pertidaksamaan']],md,x=>{md=x;S.draw()});
  const box=h('div','coef');S.ctl.appendChild(box);
  const mk=()=>{box.innerHTML=c.map((r,i)=>`<div class="eq" style="--c:${i?'#1d6fd8':'#e63946'}">${r.map((v,j)=>`<span class="stp"><button type="button" data-i="${i}" data-j="${j}" data-d="-1" aria-label="kurangi">−</button><b>${U.n(v)}</b><button type="button" data-i="${i}" data-j="${j}" data-d="1" aria-label="tambah">+</button></span>${j===0?'x +':j===1?`y <button type="button" class="sg" data-s="${i}">${md==='t'?sg[i]:'='}</button>`:''}`).join('')}</div>`).join('')};
  box.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s!=null){if(md==='t'){const i=+b.dataset.s;sg[i]=sg[i]==='≤'?'≥':'≤'}}else{const i=+b.dataset.i,j=+b.dataset.j;c[i][j]=Math.max(-9,Math.min(12,c[i][j]+ +b.dataset.d))}S.draw()};
  btn(S.ctl,'▶ Putar animasi',()=>S.play(1600,q=>{draw=q;S.draw()},()=>{draw=0;S.draw()}));
  S.draw=()=>{
    mk();const W=S.W,H=S.H,xr=10,yr=Math.max(6,xr*(H-38)/(W-46)),P=plane(W,H,-xr,xr,-yr,yr,{sx:2,sy:2}),X=P.X,Y=P.Y;let o=P.g;
    const sat=(r,s,x,y)=>{const v=r[0]*x+r[1]*y;return s==='≤'?v<=r[2]+1e-9:v>=r[2]-1e-9};
    if(md==='t'){const st=xr/14;for(let x=-xr+st/2;x<xr;x+=st)for(let y=-yr+st/2;y<yr;y+=st){const A=sat(c[0],sg[0],x,y),B=sat(c[1],sg[1],x,y);if(A&&B)o+=`<rect x="${X(x-st/2)}" y="${Y(y+st/2)}" width="${X(st)-X(0)+.5}" height="${Y(0)-Y(st)+.5}" fill="#2a9d8f" opacity=".35"/>`}}
    const seg2=(r,col,i)=>{const[a,b,k]=r;let p1,p2;if(b!==0){p1=[-xr,(k-a*-xr)/b];p2=[xr,(k-a*xr)/b]}else if(a!==0){p1=[k/a,-yr];p2=[k/a,yr]}else return'';const q=draw?Math.min(1,Math.max(0,draw*2-i*.5)):1;return`<line x1="${X(p1[0])}" y1="${Y(p1[1])}" x2="${X(p1[0]+(p2[0]-p1[0])*q)}" y2="${Y(p1[1]+(p2[1]-p1[1])*q)}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`};
    o+=seg2(c[0],'#e63946',0)+seg2(c[1],'#1d6fd8',1);
    const[a1,b1,c1]=c[0],[a2,b2,c2]=c[1],D=a1*b2-a2*b1;let res;
    if(D!==0){const x=(c1*b2-c2*b1)/D,y=(a1*c2-a2*c1)/D;if((!draw||draw>.8)&&Math.abs(x)<=xr&&Math.abs(y)<=yr){const pop=draw?Math.min(1,(draw-.8)*5):1;o+=`<circle cx="${X(x)}" cy="${Y(y)}" r="${10*pop}" fill="#ffc93c" stroke="#141a2e" stroke-width="3"/>`+lab(X(x)+12,Y(y)-12,`(${fp(c1*b2-c2*b1,D)}, ${fp(a1*c2-a2*c1,D)})`)}
      res=`<div class="rf">Eliminasi x: kalikan pers. (1) dengan ${U.p(a2)} dan pers. (2) dengan ${U.p(a1)}, lalu kurangkan:</div><div class="rf">(${U.n(b1*a2)} − ${U.p(b2*a1)})y = ${U.n(c1*a2)} − ${U.p(c2*a1)} ⇒ ${U.n(b1*a2-b2*a1)}y = ${U.n(c1*a2-c2*a1)} ⇒ y = <b>${U.f(c1*a2-c2*a1,b1*a2-b2*a1)}</b></div><div class="rf">Substitusi ke pers. (1) ⇒ x = <b>${U.f(c1*b2-c2*b1,D)}</b></div><p>Kedua garis berpotongan di satu titik: tepat satu penyelesaian.</p>`}
    else res=`<p><b>${a1*c2===a2*c1&&b1*c2===b2*c1?'Garis berimpit: tak hingga banyak penyelesaian.':'Garis sejajar: tidak ada penyelesaian.'}</b> Perbandingan koefisien x dan y sama (a₁b₂ − a₂b₁ = 0).</p>`;
    if(md==='t')res=`<p>Daerah berwarna adalah daerah penyelesaian yang memenuhi kedua pertidaksamaan. Uji titik (0, 0): pers. (1) ${sat(c[0],sg[0],0,0)?'terpenuhi ✓':'tidak terpenuhi ✗'}, pers. (2) ${sat(c[1],sg[1],0,0)?'terpenuhi ✓':'tidak terpenuhi ✗'}.</p>`+res;
    S.svg.innerHTML=o;S.read.innerHTML=res;
  };
  return S.destroy;
}

/* ===== 6. Fungsi kuadrat ===== */
function kua(host){
  const S=shell(host,'Ubah a, b, c dan lihat titik puncak, sumbu simetri, dan akar-akar bergerak. Tekan Putar untuk melempar bola mengikuti parabola.');
  let a=-1,b=4,c=5,ball=null;
  slider(S.ctl,'a =',-3,3,.5,a,x=>N(x),x=>{a=x||.5;S.draw()});
  slider(S.ctl,'b =',-10,10,1,b,x=>U.n(x),x=>{b=x;S.draw()});
  slider(S.ctl,'c =',-10,10,1,c,x=>U.n(x),x=>{c=x;S.draw()});
  btn(S.ctl,'▶ Lempar bola',()=>S.play(2400,q=>{ball=q;S.draw()},()=>{ball=null;S.draw()}));
  S.draw=()=>{
    const W=S.W,H=S.H,f=x=>a*x*x+b*x+c,hx=-b/(2*a),D=b*b-4*a*c,ky=f(hx);
    let x0=hx-6,x1=hx+6;if(D>=0){const r1=(-b-Math.sqrt(D))/(2*a),r2=(-b+Math.sqrt(D))/(2*a);x0=Math.min(x0,r1-1,r2-1,-1);x1=Math.max(x1,r1+1,r2+1,1)}else{x0=Math.min(x0,-1);x1=Math.max(x1,1)}
    let ys=[ky,0,c];for(let i=0;i<=40;i++)ys.push(f(x0+(x1-x0)*i/40));let y0=Math.min(...ys),y1=Math.max(...ys);const pd=(y1-y0)*.1+1;y0-=pd;y1+=pd;
    const lim=Math.max(Math.abs(ky)+5,20);y0=Math.max(y0,-lim*3);y1=Math.min(y1,lim*3);
    const P=plane(W,H,x0,x1,y0,y1),X=P.X,Y=P.Y;let o=P.g,d='';
    for(let i=0;i<=160;i++){const x=x0+(x1-x0)*i/160,y=Math.max(y0,Math.min(y1,f(x)));d+=(i?'L':'M')+X(x)+','+Y(y)}
    o+=`<line class="gd" x1="${X(hx)}" x2="${X(hx)}" y1="${Y(y1)}" y2="${Y(y0)}" stroke="#7b2cbf"/>`+`<path d="${d}" class="crv" stroke="#1d6fd8"/>`;
    o+=`<circle cx="${X(hx)}" cy="${Y(ky)}" r="7" fill="#7b2cbf" stroke="#fff" stroke-width="2"/>`+lab(X(hx)+10,Y(ky)+(a>0?20:-10),'puncak','pu');
    o+=`<circle cx="${X(0)}" cy="${Y(c)}" r="6" fill="#141a2e" stroke="#fff" stroke-width="2"/>`;
    let roots=[];if(D>0)roots=[(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)].sort((p,q)=>p-q);else if(D===0)roots=[hx];
    roots.forEach(r=>o+=`<circle cx="${X(r)}" cy="${Y(0)}" r="7" fill="#e63946" stroke="#fff" stroke-width="2"/>`);
    if(ball!=null){const sA=roots.length===2?roots[0]:x0,sB=roots.length===2?roots[1]:x1,bx=sA+(sB-sA)*ball;let tr='';for(let i=0;i<=40;i++){const x=sA+(bx-sA)*i/40;tr+=(i?'L':'M')+X(x)+','+Y(Math.max(y0,Math.min(y1,f(x))))}o+=`<path d="${tr}" fill="none" stroke="#ffc93c" stroke-width="7" opacity=".6" stroke-linecap="round"/><circle cx="${X(bx)}" cy="${Y(Math.max(y0,Math.min(y1,f(bx))))}" r="11" fill="#f77f00" stroke="#141a2e" stroke-width="3"/>`}
    S.svg.innerHTML=o;
    const ex=v=>Number.isInteger(+v.toFixed(6))?U.n(Math.round(v)):N(v);
    S.read.innerHTML=`<div class="rf">f(x) = ${U.poly(a,b,c).replace(/\./g,',')} &nbsp;<span class="tag" style="background:${a>0?'#16a34a':'#e63946'}">terbuka ke ${a>0?'atas':'bawah'}</span></div>
    <div class="rf">Sumbu simetri: x = −b/(2a) = ${ex(-b)}/${ex(2*a)} = <b>${ex(hx)}</b> &nbsp;·&nbsp; Titik puncak: <b>(${ex(hx)}, ${ex(ky)})</b> (${a>0?'minimum':'maksimum'})</div>
    <div class="rf">D = b² − 4ac = ${b*b} − 4·${U.p(a).replace('.',',')}·${U.p(c)} = <b>${ex(D)}</b> ⇒ ${D>0?`dua akar: x₁ = <b>${ex(roots[0])}</b>, x₂ = <b>${ex(roots[1])}</b>`:D===0?`akar kembar x = <b>${ex(hx)}</b> (menyinggung sumbu x)`:'tidak ada akar real (tidak memotong sumbu x)'}</div>
    <p>Titik potong sumbu y: (0, ${U.n(c)}).</p>`;
  };
  return S.destroy;
}

/* ===== 7. Statistika ===== */
function sta(host){
  const S=shell(host,'Ketik nilai lalu tekan Tambah, atau klik sebuah nilai untuk menghapusnya. Segitiga kuning adalah mean: titik setimbang data.');
  let D=[70,85,60,90,75,85,80,95],drop=1;
  const row=h('div','addrow');row.innerHTML=`<input id="sIn" type="number" inputmode="decimal" placeholder="Nilai baru" aria-label="Nilai baru"><button type="button" class="vb">Tambah</button>`;S.ctl.appendChild(row);
  const chips=h('div','dchips');S.ctl.appendChild(chips);
  const add=()=>{const i=row.querySelector('input'),v=parseFloat(i.value.replace(',','.'));if(isFinite(v)&&D.length<40){D.push(v);i.value='';S.draw()}};
  row.querySelector('button').onclick=add;row.querySelector('input').onkeydown=e=>{if(e.key==='Enter')add()};
  chips.onclick=e=>{const b=e.target.closest('[data-k]');if(b&&D.length>2){D.splice(+b.dataset.k,1);S.draw()}};
  btn(S.ctl,'Data acak',()=>{D=Array.from({length:U.ri(8,14)},()=>U.ri(50,100));S.play(1400,q=>{drop=q;S.draw()})},'ghost');
  btn(S.ctl,'▶ Urutkan & jatuhkan',()=>S.play(1600,q=>{drop=q;S.draw()}));
  S.draw=()=>{
    chips.innerHTML=D.map((v,i)=>`<button type="button" data-k="${i}" aria-label="Hapus ${v}">${N(v)}</button>`).join('');
    const so=D.slice().sort((x,y)=>x-y),n=so.length,sum=so.reduce((s,x)=>s+x,0),mean=sum/n,med=n%2?so[(n-1)/2]:(so[n/2-1]+so[n/2])/2,q1=U.quart(so,1),q3=U.quart(so,3);
    const cnt={};so.forEach(x=>cnt[x]=(cnt[x]||0)+1);const mxc=Math.max(...Object.values(cnt)),modes=mxc>1?Object.keys(cnt).filter(k=>cnt[k]===mxc).map(Number):[];
    const vr=so.reduce((s,x)=>s+(x-mean)**2,0)/n;
    const W=S.W,H=S.H,lo=so[0],hi=so[n-1],pad=(hi-lo)*.08||5,X=x=>30+(x-(lo-pad))/((hi+pad)-(lo-pad))*(W-60),base=H-82,r=Math.max(6,Math.min(11,(W-60)/(n*2.2)));let o='';
    o+=`<line class="ax" x1="20" x2="${W-20}" y1="${base}" y2="${base}"/>`;const st=nstep(hi-lo+2*pad,W-60);for(let t=Math.ceil((lo-pad)/st)*st;t<=hi+pad;t+=st)o+=`<line class="ax" x1="${X(t)}" x2="${X(t)}" y1="${base}" y2="${base+5}"/><text class="tk" x="${X(t)}" y="${base+18}" text-anchor="middle">${N(t)}</text>`;
    const seen={};so.forEach((x,i)=>{const k=seen[x]=(seen[x]||0)+1,d=Math.max(0,Math.min(1,drop*1.6-i/n*.6)),ty=base-r-(k-1)*(2*r+2),y=-20+(ty+20)*ease(d);o+=`<circle cx="${X(x)}" cy="${y}" r="${r}" fill="${modes.includes(x)?'#e0457b':'#7b2cbf'}" stroke="#fff" stroke-width="2" opacity="${d?1:0}"/>`});
    if(drop>=1){o+=`<path d="M${X(mean)},${base+2}l-11,20h22z" fill="#ffc93c" stroke="#141a2e" stroke-width="2"/>`+lab(X(mean)+15,base+18,'x̄ = '+N(mean),'');
      const by=base+40,bh=18;o+=`<line x1="${X(lo)}" x2="${X(q1.v)}" y1="${by+bh/2}" y2="${by+bh/2}" class="ink2"/><line x1="${X(q3.v)}" x2="${X(hi)}" y1="${by+bh/2}" y2="${by+bh/2}" class="ink2"/><rect x="${X(q1.v)}" y="${by}" width="${Math.max(1,X(q3.v)-X(q1.v))}" height="${bh}" fill="color-mix(in srgb,#7b2cbf 25%,transparent)" class="ink2"/><line x1="${X(med)}" x2="${X(med)}" y1="${by-3}" y2="${by+bh+3}" stroke="#e63946" stroke-width="4"/>`;
      o+=lab(X(q1.v),by+bh+15,'Q₁','','middle')+lab(X(med),by-6,'Me','rd','middle')+lab(X(q3.v),by+bh+15,'Q₃','','middle')}
    S.svg.innerHTML=o;
    S.read.innerHTML=`<div class="scroll"><table class="vt st"><tr><th>Data terurut</th><td>${so.map(N).join(', ')}</td></tr>
    <tr><th>Mean</th><td>x̄ = ${N(sum)} : ${n} = <b>${N(mean)}</b></td></tr>
    <tr><th>Median</th><td>n = ${n} ${n%2?`ganjil → data ke-${(n+1)/2}`:`genap → rata-rata data ke-${n/2} dan ke-${n/2+1}`} = <b>${N(med)}</b></td></tr>
    <tr><th>Modus</th><td>${modes.length?`<b>${modes.map(N).join(' dan ')}</b> (muncul ${mxc} kali)`:'tidak ada (semua muncul sekali)'}</td></tr>
    <tr><th>Kuartil</th><td>Q₁: n/4 = ${N(n/4)} → ${q1.pos} = <b>${N(q1.v)}</b>; &nbsp;Q₃: 3n/4 = ${N(3*n/4)} → ${q3.pos} = <b>${N(q3.v)}</b></td></tr>
    <tr><th>Penyebaran</th><td>Jangkauan = ${N(hi)} − ${N(lo)} = <b>${N(hi-lo)}</b>; &nbsp;Q₃ − Q₁ = <b>${N(q3.v-q1.v)}</b></td></tr>
    <tr><th>Varian</th><td>σ² = Σ(x − x̄)² / n = ${N(vr*n)} / ${n} = <b>${N(vr)}</b>; &nbsp;σ = <b>${N(Math.sqrt(vr))}</b></td></tr></table></div>`;
  };
  return S.destroy;
}

/* ===== 8. Peluang ===== */
function pel(host){
  const S=shell(host,'Lempar dua dadu berkali-kali. Batang menunjukkan frekuensi relatif, kotak bergaris menunjukkan peluang teoretis. Klik sebuah jumlah untuk melihat ruang sampelnya.');
  let cnt=Array(13).fill(0),tot=0,sel=7,last=[3,4];
  const dice=h('div','dice2');S.ctl.appendChild(dice);
  const PIP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},die=v=>`<span class="dz">${[...Array(9)].map((_,i)=>`<i class="${PIP[v].includes(i)?'on':''}"></i>`).join('')}</span>`;
  const bt=h('div','seg');S.ctl.appendChild(bt);
  const roll=k=>{const per=Math.max(1,Math.ceil(k/40));let done=0;S.play(k===1?600:1400,q=>{const tgt=Math.round(k*q);while(done<tgt){const A=U.ri(1,6),B=U.ri(1,6);cnt[A+B]++;tot++;done++;last=[A,B]}if(k===1&&q<1)last=[U.ri(1,6),U.ri(1,6)];S.draw()})};
  [[1,'Lempar 1×'],[10,'10×'],[100,'100×'],[1000,'1000×']].forEach(([k,t])=>{const b=h('button','',t);b.type='button';b.onclick=()=>roll(k);bt.appendChild(b)});
  btn(S.ctl,'Ulang dari nol',()=>{cnt=Array(13).fill(0);tot=0;S.draw()},'ghost');
  const grid=h('div','ss');S.ctl.appendChild(grid);
  S.svg.onclick=e=>{const t=e.target.closest('[data-s]');if(t){sel=+t.dataset.s;S.draw()}};
  S.draw=()=>{
    dice.innerHTML=die(last[0])+die(last[1])+`<b>${last[0]+last[1]}</b>`;
    grid.innerHTML=`<div class="ssg">${[1,2,3,4,5,6].map(i=>[1,2,3,4,5,6].map(j=>`<span class="${i+j===sel?'on':''}">${i},${j}</span>`).join('')).join('')}</div>`;
    const W=S.W,H=S.H,pl=36,bw=(W-pl-10)/11,base=H-30,top=16,mx=Math.max(6/36,...cnt.map(c=>tot?c/tot:0))*1.15,Y=v=>base-(v/mx)*(base-top);let o='';
    for(let v=0;v<=mx;v+=.05)o+=`<line class="gr" x1="${pl}" x2="${W-10}" y1="${Y(v)}" y2="${Y(v)}"/><text class="tk" x="${pl-4}" y="${Y(v)+4}" text-anchor="end">${N(v)}</text>`;
    for(let s=2;s<=12;s++){const x=pl+(s-2)*bw,p=(6-Math.abs(s-7))/36,fr=tot?cnt[s]/tot:0,on=s===sel;
      o+=`<g data-s="${s}" style="cursor:pointer"><rect x="${x}" y="${top}" width="${bw}" height="${base-top}" fill="transparent"/><rect x="${x+bw*.12}" y="${Y(fr)}" width="${bw*.76}" height="${base-Y(fr)}" rx="3" fill="${on?'#e0457b':'#f4a6c4'}" stroke="#141a2e" stroke-width="${on?2.5:1.5}"/><rect x="${x+bw*.12}" y="${Y(p)}" width="${bw*.76}" height="${base-Y(p)}" fill="none" stroke="#141a2e" stroke-width="2" stroke-dasharray="4 3"/><text class="tk${on?' tb2':''}" x="${x+bw/2}" y="${base+17}" text-anchor="middle">${s}</text></g>`}
    o+=`<line class="ax" x1="${pl}" x2="${W-10}" y1="${base}" y2="${base}"/>`;
    S.svg.innerHTML=o;const w=6-Math.abs(sel-7);
    S.read.innerHTML=`<div class="rf">Jumlah ${sel}: peluang teoretis P = ${U.f(w,36)} = <b>${N(w/36,3)}</b></div><div class="rf">Frekuensi relatif = ${cnt[sel]} / ${tot} = <b>${tot?N(cnt[sel]/tot,3):'—'}</b></div><p>${tot<100?'Lempar lebih banyak: makin banyak percobaan, frekuensi relatif makin dekat ke peluang teoretis.':`Setelah ${tot.toLocaleString('id-ID')} lemparan, selisihnya ${N(Math.abs(cnt[sel]/tot-w/36),3)}. Frekuensi harapan untuk ${tot.toLocaleString('id-ID')} lemparan = ${U.f(w,36)} × ${tot} ≈ ${N(w/36*tot,1)}.`}</p>`;
  };
  return S.destroy;
}
return{eks,bar,vek,tri,spl,kua,sta,pel};
})();
