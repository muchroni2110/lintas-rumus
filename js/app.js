{
const $=s=>document.querySelector(s),app=$('#app'),esc=U.esc;
const store={get(k,d){try{const v=localStorage.getItem('lrb_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('lrb_'+k,JSON.stringify(v))}catch(e){}}};
const TABS=[['konsep','Konsep & rumus'],['peraga','Alat peraga'],['contoh','Contoh soal'],['latihan','Latihan']];
let cleanup=null;
let AC=null;const tone=(fr,d=.12,at=0)=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at;o.type='triangle';o.frequency.value=fr;g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}};

function route(){
  if(cleanup){cleanup();cleanup=null}
  const m=location.hash.slice(1).match(/^bab-([1-8])(?:-(konsep|peraga|contoh|latihan))?$/);
  if(!m){home();return}
  bab(+m[1]-1,m[2]||'konsep');
}
addEventListener('hashchange',()=>{route();scrollTo({top:0})});

function home(){
  document.documentElement.style.removeProperty('--bc');$('#crumb').innerHTML='';
  const prog=BAB.map((_,i)=>store.get('p'+i,{c:0,t:0}));
  app.innerHTML=`<div class="home">
  <section class="pan hero"><div><h2>Pahami caranya, bukan hanya jawabannya</h2>
  <p>Setiap bab mengikuti buku Matematika SMA/SMK Kelas X. Baca ringkasan rumusnya, mainkan alat peraga yang bisa digeser, ikuti contoh soal langkah demi langkah, lalu uji dirimu dengan latihan berpembahasan.</p>
  <div class="how"><div><b>1 · Konsep</b>Rumus penting dalam kartu ringkas</div><div><b>2 · Alat peraga</b>Geser, seret, putar animasinya</div><div><b>3 · Contoh</b>Langkah penyelesaian dibuka satu per satu</div><div><b>4 · Latihan</b>Soal acak, petunjuk, dan pembahasan</div></div></div>
  <div class="mini" aria-hidden="true"><i class="c" style="animation-delay:.6s">8<br>bab</i>${[0,1,2,7,3,6,5,4].map((i,k)=>`<i style="background:${BAB[i].c};animation-delay:${k*.07}s">${BAB[i].ic}</i>`).join('')}</div></section>
  <div class="grid8">${BAB.map((b,i)=>`<a class="bc" href="#bab-${i+1}"><div class="hd" style="background:${b.c}"><b>Bab ${i+1}</b><span>${b.ic}</span></div><div class="bd"><h3>${b.s}</h3><p>${b.intro.match(/^.*?[.!?](?=\s|$)/)[0]}</p><small>${prog[i].t?`Latihan: ${prog[i].c} dari ${prog[i].t} benar`:'Belum mulai latihan'}</small><div class="prog"><i style="width:${prog[i].t?Math.min(100,prog[i].c/Math.max(10,prog[i].t)*100):0}%"></i></div></div></a>`).join('')}</div></div>`;
}

function bab(bi,tab){
  const B=BAB[bi];document.documentElement.style.setProperty('--bc',B.c);
  $('#crumb').innerHTML=`<a href="#">Semua bab</a>`;
  app.innerHTML=`<section class="bh"><div class="no">${bi+1}</div><div><h2>${B.s}</h2><p>${B.intro}</p></div></section>
  <nav class="tabs" aria-label="Bagian bab">${TABS.map(([k,t])=>`<a href="#bab-${bi+1}-${k}" ${k===tab?'aria-current="page"':''}>${t}</a>`).join('')}</nav>
  <section class="pan sec" id="sec"></section>
  <div class="pager">${bi>0?`<a class="btn ghost" href="#bab-${bi}">← Bab ${bi}: ${BAB[bi-1].s}</a>`:'<span></span>'}${bi<7?`<a class="btn" href="#bab-${bi+2}">Bab ${bi+2}: ${BAB[bi+1].s} →</a>`:''}</div>`;
  const sec=$('#sec');
  if(tab==='konsep'){
    sec.innerHTML=`<h3>Konsep & rumus</h3><p class="lead">Ringkasan materi Bab ${bi+1}. Setelah membaca, coba alat peraganya supaya rumusnya terasa nyata.</p><div class="kg">${B.konsep.map((k,i)=>`<article class="kc" style="animation-delay:${i*.08}s"><h4>${k.h}</h4><p>${k.t}</p>${k.f.length?`<div class="fm">${k.f.map(f=>`<div>${f}</div>`).join('')}</div>`:''}</article>`).join('')}</div>
    <div class="row" style="margin-top:20px"><a class="btn" href="#bab-${bi+1}-peraga">Coba alat peraga →</a></div>`;
  }else if(tab==='peraga'){
    sec.innerHTML=`<h3>Alat peraga</h3><p class="lead">Ubah nilainya dan perhatikan bagaimana gambar dan hitungannya ikut berubah.</p><div id="vz"></div>`;
    cleanup=VIZ[B.v]($('#vz'));
  }else if(tab==='contoh'){
    sec.innerHTML=`<h3>Contoh soal</h3><p class="lead">Coba pikirkan dulu caranya, lalu buka langkah penyelesaiannya satu per satu.</p>${B.contoh.map((c,i)=>`<details class="ex" ${i===0?'open':''}><summary><b>${i+1}</b>${c.j}</summary><div class="exb"><div class="qbox">${c.q}</div><ol class="steps" id="st${i}"></ol><div id="an${i}"></div><div class="row"><button class="btn" type="button" data-n="${i}">Langkah berikutnya</button><button class="btn ghost" type="button" data-a="${i}">Tampilkan semua</button><span class="pg" id="pg${i}">0 dari ${c.st.length} langkah</span></div></div></details>`).join('')}`;
    const shown=B.contoh.map(()=>0);
    const show=(i,k)=>{const c=B.contoh[i];shown[i]=k;$('#st'+i).innerHTML=c.st.slice(0,k).map((s,j)=>`<li class="${j===k-1?'now':''}" style="animation-delay:${j>=k-1?0:-1}s"><div>${s}</div></li>`).join('');$('#pg'+i).textContent=`${k} dari ${c.st.length} langkah`;
      $('#an'+i).innerHTML=k>=c.st.length?`<span class="ans">Jawaban: ${c.ans}</span>`:'';const nb=sec.querySelector(`[data-n="${i}"]`);nb.textContent=k>=c.st.length?'Ulangi dari awal':'Langkah berikutnya';};
    sec.onclick=e=>{const n=e.target.closest('[data-n]'),a=e.target.closest('[data-a]');
      if(n){const i=+n.dataset.n,c=B.contoh[i];if(shown[i]>=c.st.length)show(i,0);else{show(i,shown[i]+1);tone(520+shown[i]*80)}}
      if(a){const i=+a.dataset.a,c=B.contoh[i];let k=shown[i];const tick=()=>{if(k<c.st.length){show(i,++k);tone(520+k*80);setTimeout(tick,450)}};tick()}};
  }else{
    const P=store.get('p'+bi,{c:0,t:0});let streak=0;
    sec.innerHTML=`<h3>Latihan</h3><p class="lead">Soal dibuat acak, jadi selalu ada soal baru. Pakai petunjuk kalau bingung. Setelah menjawab, pembahasannya muncul langkah demi langkah.</p>
    <div class="lat"><div id="slot"></div><aside class="stats"><div class="stat"><b id="sC">${P.c}</b>benar</div><div class="stat"><b id="sT">${P.t}</b>dijawab</div><div class="stat"><b id="sS">0</b>beruntun</div><div class="stat"><b id="sP">${P.t?Math.round(P.c/P.t*100):0}%</b>ketepatan</div><button class="btn ghost" id="rst" type="button" style="grid-column:1/-1">Ulang skor</button></aside></div>`;
    const upd=()=>{$('#sC').textContent=P.c;$('#sT').textContent=P.t;$('#sS').textContent=streak;$('#sP').textContent=(P.t?Math.round(P.c/P.t*100):0)+'%';store.set('p'+bi,P)};
    $('#rst').onclick=()=>{P.c=0;P.t=0;streak=0;upd()};
    let no=0;
    const next=()=>{
      const Q=makeQ(bi);no++;
      $('#slot').innerHTML=`<div class="card"><div class="ch"><h4>Soal ${no}</h4><span>Bab ${bi+1}</span></div><div class="cb"><p class="q">${Q.q}</p><div class="row"><button class="btn ghost" type="button" id="hb">Lihat petunjuk</button></div><div id="hx"></div><div class="opts">${Q.opts.map((o,i)=>`<button class="op" type="button" data-i="${i}"><b>${'ABCD'[i]}</b><span>${o}</span></button>`).join('')}</div><div id="fb"></div></div></div>`;
      $('#hb').onclick=()=>{$('#hx').innerHTML=`<div class="hint">${Q.h}</div>`;$('#hb').disabled=true};
      const ops=[...document.querySelectorAll('#slot .op')];
      ops.forEach(b=>b.onclick=()=>{
        const ok=Q.opts[+b.dataset.i]===Q.a;ops.forEach(o=>{o.disabled=true;if(Q.opts[+o.dataset.i]===Q.a)o.classList.add('ok')});if(!ok)b.classList.add('no');
        P.t++;if(ok){P.c++;streak++;tone(660);tone(880,.12,.1);tone(1320,.2,.2)}else{streak=0;tone(200,.25)}upd();
        $('#fb').innerHTML=`<div class="verdict" style="color:${ok?'var(--ok)':'var(--bad)'}">${ok?'Benar! Hebat.':'Belum tepat. Yuk lihat caranya.'}</div><ol class="steps" id="pst"></ol><div class="row"><button class="btn" type="button" id="nx">Soal berikutnya →</button></div>`;
        let k=0;const tick=()=>{if(k<Q.st.length){k++;$('#pst').innerHTML=Q.st.slice(0,k).map((s,j)=>`<li class="${j===k-1?'now':''}" style="animation-delay:${j<k-1?-1:0}s"><div>${s}</div></li>`).join('');setTimeout(tick,550)}};tick();
        $('#nx').onclick=next;
      });
    };
    next();
  }
}
document.addEventListener('keydown',e=>{const ops=document.querySelectorAll('#slot .op');if(!ops.length||e.target.matches('input'))return;const k='abcd'.indexOf(e.key.toLowerCase());if(k>=0&&ops[k]&&!ops[k].disabled)ops[k].click()});
route();
}
