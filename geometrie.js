// =====================================================================
// MathSuivi — espace de construction géométrique
// Repris du cahier de maths : de vrais instruments (règle, équerre, rapporteur,
// compas) que l'élève pose, déplace et fait tourner. Aucune mesure n'est affichée :
// l'élève lit les graduations, comme sur papier. Il nomme lui-même ses points et ses droites.
// GEO.preparer(question) ouvre l'espace pour une construction ; GEO.evaluer(question, GEO.etat())
// dit ce qui manque sur la figure (liste vide = figure correcte).
// =====================================================================
const GEO=(()=>{
 const $=i=>document.getElementById(i),E=x=>String(x==null?'':x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 let rappelEnregistrer=null;
 /* Espace de construction : de vrais instruments (règle, équerre, rapporteur, compas) que l'élève pose,
    déplace et fait tourner. Aucune mesure n'est affichée : l'élève lit les graduations, comme sur papier.
    Les traits droits se tracent seulement le long d'un bord d'instrument. L'élève nomme lui-même ses points et ses droites. */
 const sv=$('geoSvg'),inp=$('geoNom'),boiteNom=$('geoNomB');
 let SC=30,LW=20,LH=12;
 let P=[],O=[],H=[],outil='point',clics=[],souris=null,msg='',q=null,dispo=null,ecart=0,arc=null,drag=null,edition=null,confirmer=0;
 const INS={regle:{vis:false,x:2,y:9,a:0},equerre:{vis:false,x:11,y:1.5,a:0},rap:{vis:false,x:8,y:8,a:0}};
 const FORME={
  regle:{edges:[{a:[0,0],b:[15,0],grad:1},{a:[-0.5,2.5],b:[15.5,2.5]}],move:[7.5,1.6],rot:[14.7,1.6]},
  equerre:{edges:[{a:[0,0],b:[8,0],grad:1},{a:[0,0],b:[0,5],grad:1},{a:[8,0],b:[0,5]}],move:[1.9,1.6],rot:[6.6,0.55]},
  rap:{edges:[{a:[-6.4,0],b:[6.4,0]}],move:[0,-2.3],rot:[-4.6,-1.1],R:6}};
 const NOMS_OUTILS={point:'✕ Point',seg:'✏️ Tracer un segment',droite:'✏️ Tracer une droite',demi:'✏️ Tracer une demi-droite',compas:'Compas',nommer:'✍ Nommer',gomme:'🧽 Gomme'};
 const AIDE={
  point:"Point : clique pour marquer un point (✕), puis écris son nom. Près d'une règle, il se place sur une graduation.",
  seg:"Tracer un segment : clique sur le bord de la règle (ou de l'équerre) au début du segment, puis à la fin : le trait suit le bord. Tu peux aussi cliquer sur un point marqué, puis sur un autre.",
  droite:"Tracer une droite : clique deux endroits du bord de la règle, ou deux points marqués. La droite est prolongée des deux côtés.",
  demi:"Tracer une demi-droite : clique l'origine, puis un deuxième endroit, sur le bord de la règle ou sur des points marqués.",
  compas:"Compas : clique où tu plantes la pointe, puis où tu poses la mine (l'écartement). Tourne autour de la pointe, puis clique pour arrêter le tracé.",
  compas2:"Compas : il garde son écartement. Clique où tu plantes la pointe, tourne, puis clique pour arrêter. Pour un autre écartement : « Changer l'écartement ».",
  nommer:"Nommer : clique sur un point, un segment ou une droite, puis écris son nom comme dans ton cahier.",
  gomme:"Gomme : clique sur un point ou un tracé pour l'effacer."};
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const pt=id=>P.find(p=>p.id===id);
 const nid=()=>Math.random().toString(36).slice(2,9);
 const DEG=Math.PI/180;
 const garderH=()=>{H.push(JSON.stringify({P,O}));if(H.length>80)H.shift()};
 const visible=p=>p.vis||p.n;
 const insDispo=n=>!dispo||dispo.has(n);
 // ---------- repères ----------
 let LR=15;
 function dims(){const r=sv.getBoundingClientRect(),w=Math.max(240,r.width);SC=Math.min(30,Math.max(17,w/21));LW=w/SC;LH=13;sv.style.height=(LH*SC)+'px';
  LR=Math.max(8,Math.min(15,Math.floor(LW-1.5)));const F=FORME.regle;F.edges[0].b=[LR,0];F.edges[1].b=[LR+0.5,2.5];F.move=[LR/2,1.6];F.rot=[LR-0.3,1.6];return{w,h:LH*SC}}
 function brut(ev){const r=sv.getBoundingClientRect();return{x:(ev.clientX-r.left)/SC,y:(ev.clientY-r.top)/SC}}
 const mond=(n,[px,py])=>{const i=INS[n],c=Math.cos(i.a),s=Math.sin(i.a);return{x:i.x+c*px-s*py,y:i.y+s*px+c*py}};
 const versLocal=(n,c)=>{const i=INS[n],co=Math.cos(i.a),si=Math.sin(i.a),dx=c.x-i.x,dy=c.y-i.y;return{x:co*dx+si*dy,y:-si*dx+co*dy}};
 // Le corps de l'instrument (loin de ses bords) sert à l'attraper ; ses bords servent à tracer.
 function corpsSous(c){for(const n of['regle','equerre','rap']){if(!INS[n].vis||!insDispo(n))continue;const l=versLocal(n,c);
   if(n==='regle'&&l.x>-0.5&&l.x<LR+0.5&&l.y>0.55&&l.y<1.95)return n;
   if(n==='equerre'&&l.x>0.5&&l.y>0.5&&(40-5*l.x-8*l.y)/Math.sqrt(89)>0.5&&!(l.x>1.2&&l.y>0.9&&(l.x-1.2)/3.7+(l.y-0.9)/2.3<1))return n;
   if(n==='rap'){const r=Math.hypot(l.x,l.y);if(l.y<-0.5&&r<5.1&&r>0.7)return n}}return null}
 function bordsIns(sauf){const L=[];for(const n in INS){if(!INS[n].vis||n===sauf||!insDispo(n))continue;
  FORME[n].edges.forEach((e,k)=>{const a=mond(n,e.a),b=mond(n,e.b),l=dist(a,b);L.push({n,k,a,b,L:l,ux:(b.x-a.x)/l,uy:(b.y-a.y)/l,grad:e.grad})})}return L}
 function proj(e,c){const t=(c.x-e.a.x)*e.ux+(c.y-e.a.y)*e.uy;return{t,d:Math.abs(-(c.x-e.a.x)*e.uy+(c.y-e.a.y)*e.ux)}}
 const surBord=(e,t)=>({x:e.a.x+e.ux*t,y:e.a.y+e.uy*t});
 // ---------- lignes et arcs de la figure ----------
 const lineaire=o=>['seg','droite','demi'].includes(o.k);
 function geom(o){const a=pt(o.a),b=pt(o.b),l=dist(a,b)||1;return{a,b,L:l,ux:(b.x-a.x)/l,uy:(b.y-a.y)/l,k:o.k}}
 function dansLigne(g,t){return g.k==='seg'?t>=-1e-6&&t<=g.L+1e-6:g.k==='demi'?t>=-1e-6:true}
 function dLigne(o,c){const g=geom(o);let t=(c.x-g.a.x)*g.ux+(c.y-g.a.y)*g.uy;if(g.k==='seg')t=Math.max(0,Math.min(g.L,t));if(g.k==='demi')t=Math.max(0,t);return{d:dist(c,surBord(g,t)),p:surBord(g,t)}}
 function dansArc(o,ang){if(Math.abs(o.sw)>=2*Math.PI-1e-3)return true;const s=o.sw>=0?1:-1;let r=((ang-o.a0)*s)%(2*Math.PI);if(r<0)r+=2*Math.PI;return r<=Math.abs(o.sw)+1e-6}
 function dArc(o,c){const C=pt(o.c),ang=Math.atan2(c.y-C.y,c.x-C.x);if(!dansArc(o,ang))return{d:99};const p={x:C.x+o.r*Math.cos(ang),y:C.y+o.r*Math.sin(ang)};return{d:dist(c,p),p}}
 function intersections(){const R=[],L=O.filter(lineaire),A=O.filter(o=>o.k==='arc');
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const g=geom(L[i]),h=geom(L[j]),den=g.ux*h.uy-g.uy*h.ux;if(Math.abs(den)<1e-9)continue;
   const t=((h.a.x-g.a.x)*h.uy-(h.a.y-g.a.y)*h.ux)/den,u=((h.a.x-g.a.x)*g.uy-(h.a.y-g.a.y)*g.ux)/den;if(dansLigne(g,t)&&dansLigne(h,u))R.push(surBord(g,t))}
  L.forEach(l=>{const g=geom(l);A.forEach(o=>{const C=pt(o.c),fx=g.a.x-C.x,fy=g.a.y-C.y,b=fx*g.ux+fy*g.uy,c=fx*fx+fy*fy-o.r*o.r,D=b*b-c;if(D<0)return;
   [-b-Math.sqrt(D),-b+Math.sqrt(D)].forEach(t=>{const p=surBord(g,t);if(dansLigne(g,t)&&dansArc(o,Math.atan2(p.y-C.y,p.x-C.x)))R.push(p)})})});
  for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const o1=A[i],o2=A[j],c1=pt(o1.c),c2=pt(o2.c),d=dist(c1,c2);if(d<1e-6||d>o1.r+o2.r||d<Math.abs(o1.r-o2.r))continue;
   const a=(o1.r*o1.r-o2.r*o2.r+d*d)/(2*d),h=Math.sqrt(Math.max(0,o1.r*o1.r-a*a)),mx=c1.x+a*(c2.x-c1.x)/d,my=c1.y+a*(c2.y-c1.y)/d;
   [[mx+h*(c2.y-c1.y)/d,my-h*(c2.x-c1.x)/d],[mx-h*(c2.y-c1.y)/d,my+h*(c2.x-c1.x)/d]].forEach(([x,y])=>{const p={x,y};if(dansArc(o1,Math.atan2(y-c1.y,x-c1.x))&&dansArc(o2,Math.atan2(y-c2.y,x-c2.x)))R.push(p)})}
  return R}
 // ---------- aimantation des clics ----------
 // Ordre : point existant, croisement, graduation d'un instrument, tracé, nœud du quadrillage.
 function accroche(c,bord){
  let best=null,bd=0.3;
  P.forEach(p=>{const d=dist(p,c);if(d<bd&&(!bord||proj(bord,p).d<0.06)){bd=d;best={x:p.x,y:p.y,id:p.id}}});
  if(best)return best;
  if(bord){let t=Math.max(0,Math.min(bord.L,proj(bord,c).t));
   for(const o of O.filter(lineaire)){const g=geom(o),den=bord.ux*g.uy-bord.uy*g.ux;if(Math.abs(den)<1e-6)continue;
    const s=((g.a.x-bord.a.x)*g.uy-(g.a.y-bord.a.y)*g.ux)/den,u=((g.a.x-bord.a.x)*bord.uy-(g.a.y-bord.a.y)*bord.ux)/den;if(Math.abs(s-t)<0.25&&dansLigne(g,u)&&s>=0&&s<=bord.L)return surBord(bord,s)}
   if(bord.grad)t=Math.round(t*10)/10;return surBord(bord,t)}
  bd=0.3;intersections().forEach(p=>{const d=dist(p,c);if(d<bd){bd=d;best=p}});if(best)return best;
  for(const e of bordsIns()){const r=proj(e,c);if(r.d<0.3&&r.t>-0.2&&r.t<e.L+0.2){let t=Math.max(0,Math.min(e.L,r.t));if(e.grad)t=Math.round(t*10)/10;return surBord(e,t)}}
  if(INS.rap.vis&&insDispo('rap')){const i=INS.rap,d=Math.hypot(c.x-i.x,c.y-i.y);if(d<0.3)return{x:i.x,y:i.y};
   if(Math.abs(d-FORME.rap.R)<0.45){let ang=Math.atan2(c.y-i.y,c.x-i.x)-i.a;let deg=-ang/DEG;deg=((deg%360)+360)%360;if(deg<=180.5){deg=Math.round(deg);const a=i.a-deg*DEG;return{x:i.x+FORME.rap.R*Math.cos(a),y:i.y+FORME.rap.R*Math.sin(a)}}}}
  bd=0.2;O.forEach(o=>{const r=o.k==='arc'?dArc(o,c):dLigne(o,c);if(r.d<bd){bd=r.d;best=r.p}});if(best)return{x:best.x,y:best.y};
  const gx=Math.round(c.x*2)/2,gy=Math.round(c.y*2)/2;if(Math.hypot(gx-c.x,gy-c.y)<0.12)return{x:gx,y:gy};
  return{x:c.x,y:c.y}}
 function point(c,vis){if(c.id){const p=pt(c.id);if(vis)p.vis=true;return c.id}const p={id:'p'+nid(),x:c.x,y:c.y,n:'',vis:!!vis};P.push(p);return p.id}
 function bordProche(c){let best=null,bd=0.4;bordsIns().forEach(e=>{const r=proj(e,c);if(r.d<bd&&r.t>-0.3&&r.t<e.L+0.3){bd=r.d;best=e}});return best}
 function pointProche(c,tous){let best=null,bd=0.32;P.forEach(p=>{if(!tous&&!visible(p))return;const d=dist(p,c);if(d<bd){bd=d;best=p}});return best}
 function objetProche(c,filtre){let m=null,dm=0.3;O.forEach(o=>{if(filtre&&!filtre(o))return;const r=o.k==='arc'?dArc(o,c):dLigne(o,c);if(r.d<dm){dm=r.d;m=o}});return m}
 function nettoyerPoints(){const ut=new Set();O.forEach(o=>[o.a,o.b,o.c].forEach(x=>x&&ut.add(x)));P=P.filter(p=>visible(p)||ut.has(p.id))}
 // ---------- tracé en cours ----------
 let annuleA=0;
 function annulerEnCours(){if(clics.length||arc){clics=[];arc=null;souris=null;msg='Tracé non terminé : il a été annulé.';annuleA=Date.now();return true}return false}
 function cliquer(ev){if(!q)return;fermerNom(true);const c=brut(ev);msg='';
  if(outil==='point'){const a=accroche(c);garderH();const id=point(a,true);dessiner();demanderNom(pt(id),'point');return}
  if(['seg','droite','demi'].includes(outil)){
   if(!clics.length){const b=bordProche(c),pm=pointProche(c,false);
    if(b)clics=[{...accroche(c,b),bord:b}];
    else if(pm)clics=[{x:pm.x,y:pm.y,id:pm.id,libre:true}];
    else{if(insDispo('regle')&&!INS.regle.vis){INS.regle.vis=true;const r=INS.regle;r.x=Math.max(0.6,Math.min(LW-LR-1,c.x-1));r.y=Math.max(0.3,Math.min(LH-2.8,c.y-0.1));r.a=0;msg="Voici la règle : clique sur son bord pour commencer le trait.";}
     else msg="Clique sur le bord de la règle"+(insDispo('equerre')?" ou de l'équerre":"")+", ou sur un point marqué (✕).";dessiner();return}
    souris=null}
   else if(clics[0].libre){const pm=pointProche(c,false);if(!pm||pm.id===clics[0].id){msg="Clique maintenant sur un deuxième point marqué (✕).";dessiner();return}
    garderH();O.push({id:'o'+nid(),k:outil,a:clics[0].id,b:pm.id,n:''});clics=[];souris=null}
   else{const b=clics[0].bord,c2=accroche(c,b);if(dist(c2,clics[0])<0.1)return;garderH();const a=point(clics[0]),bb=point(c2);O.push({id:'o'+nid(),k:outil,a,b:bb,n:''});clics=[];souris=null}
   dessiner();return}
  if(outil==='compas'){
   if(arc){if(Math.abs(arc.sw)>0.05){garderH();O.push({id:'o'+nid(),k:'arc',c:point(arc.c),r:arc.r,a0:arc.a0,sw:Math.max(-2*Math.PI,Math.min(2*Math.PI,arc.sw))})}arc=null;clics=[];dessiner();return}
   if(!clics.length){const a=accroche(c);clics=[a];if(ecart){arc={c:a,r:ecart,a0:null,sw:0,der:null}}dessiner();return}
   const m=accroche(c),r=dist(m,clics[0]);if(r<0.2)return;ecart=r;const a0=Math.atan2(m.y-clics[0].y,m.x-clics[0].x);arc={c:clics[0],r,a0,sw:0,der:a0};dessiner();return}
  if(outil==='nommer'){const p=pointProche(c,true);if(p){demanderNom(p,'point');return}const o=objetProche(c,lineaire);if(o){demanderNom(o,'ligne',c);return}msg='Clique sur un point ou sur une droite.';dessiner();return}
  if(outil==='gomme'){const p=pointProche(c,false);if(p){garderH();P=P.filter(x=>x!==p);O=O.filter(o=>![o.a,o.b,o.c].includes(p.id));nettoyerPoints()}
   else{const o=objetProche(c);if(o){garderH();O=O.filter(x=>x!==o);nettoyerPoints()}else msg='Rien à effacer ici.'}dessiner()}}
 function survol(c){
  if(['seg','droite','demi'].includes(outil)&&clics.length){if(clics[0].libre){const pm=pointProche(c,false);souris=pm?{x:pm.x,y:pm.y}:c}else souris=accroche(c,clics[0].bord)}
  else if(outil==='compas'&&arc){const C=arc.c,ang=Math.atan2(c.y-C.y,c.x-C.x);if(arc.a0===null){arc.a0=ang;arc.der=ang}else{let d=ang-arc.der;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;arc.sw=Math.max(-2*Math.PI,Math.min(2*Math.PI,arc.sw+d));arc.der=ang}souris=c}
  else if(outil==='compas'&&clics.length)souris=accroche(c);
  else souris=null}
 // ---------- instruments : déplacer, tourner, aimanter ----------
 function lignesAimant(n){const L=O.filter(lineaire).map(o=>{const g=geom(o);return{a:g.a,ux:g.ux,uy:g.uy}});bordsIns(n).forEach(e=>L.push({a:e.a,ux:e.ux,uy:e.uy}));return L}
 function bordsDe(n){return FORME[n].edges.map(e=>{const a=mond(n,e.a),b=mond(n,e.b),l=dist(a,b);return{a,b,L:l,ux:(b.x-a.x)/l,uy:(b.y-a.y)/l,pivot:e.a[0]===0&&e.a[1]===0||n==='rap',e}})}
 function aimanterDeplacement(n){const i=INS[n];
  const p0=P.find(p=>dist(p,i)<0.35);if(p0){i.x=p0.x;i.y=p0.y;return}
  let best=null;const L=lignesAimant(n);
  bordsDe(n).forEach(e=>L.forEach(l=>{const cr=e.ux*l.uy-e.uy*l.ux;if(Math.abs(cr)>Math.sin(3*DEG))return;const d=-(e.a.x-l.a.x)*l.uy+(e.a.y-l.a.y)*l.ux;if(Math.abs(d)<0.35&&(!best||Math.abs(d)<Math.abs(best.d)))best={d,l,cr,e}}));
  if(!best)return;
  i.a+=Math.asin(Math.max(-1,Math.min(1,best.cr)))*(Math.sign(best.e.ux*best.l.ux+best.e.uy*best.l.uy)||1);
  const e=bordsDe(n)[FORME[n].edges.indexOf(best.e.e)],l=best.l,d=-(e.a.x-l.a.x)*l.uy+(e.a.y-l.a.y)*l.ux;i.x+=d*l.uy;i.y-=d*l.ux;
  // glisser le long de la droite : le zéro sur un point de la droite, ou un autre bord sur un point
  let g=null;P.forEach(p=>{const dp=Math.abs(-(p.x-l.a.x)*l.uy+(p.y-l.a.y)*l.ux);if(dp>0.06)return;const s=(p.x-i.x)*l.ux+(p.y-i.y)*l.uy;if(Math.abs(s)<0.35&&(!g||Math.abs(s)<Math.abs(g)))g=s});
  if(g===null)bordsDe(n).forEach(e2=>{if(e2.e===best.e.e)return;const nx=-e2.uy,ny=e2.ux,k=l.ux*nx+l.uy*ny;if(Math.abs(k)<0.3)return;
   P.forEach(p=>{const dp=(p.x-e2.a.x)*nx+(p.y-e2.a.y)*ny,s=dp/k;const t=(p.x-e2.a.x)*e2.ux+(p.y-e2.a.y)*e2.uy;if(Math.abs(s)<0.35&&t>-0.3&&t<e2.L+0.3&&(!g||Math.abs(s)<Math.abs(g)))g=s})});
  if(g!==null){i.x+=g*l.ux;i.y+=g*l.uy}}
 function aimanterRotation(n){const i=INS[n];let best=null;const cand=d=>{if(Math.abs(d)<3*DEG&&(!best||Math.abs(d)<Math.abs(best)))best=d};
  const norm90=d=>{d=((d+Math.PI/2)%Math.PI+Math.PI)%Math.PI-Math.PI/2;return d};
  const L=lignesAimant(n);
  FORME[n].edges.forEach(e=>{const th=Math.atan2(e.b[1]-e.a[1],e.b[0]-e.a[0]);L.forEach(l=>cand(norm90(i.a+th-Math.atan2(l.uy,l.ux))));
   if(!(e.a[0]===0&&e.a[1]===0)&&n!=='rap')return;
   P.forEach(p=>{const d=dist(p,i);if(d<0.5||d>dist({x:e.a[0],y:e.a[1]},{x:e.b[0],y:e.b[1]})+0.5)return;const phi=Math.atan2(p.y-i.y,p.x-i.x);
    let df=i.a+th-phi;df=Math.atan2(Math.sin(df),Math.cos(df));if(n==='rap')df=norm90(df);cand(df)})});
  if(best!==null)i.a-=best}
 // ---------- nommer ----------
 function demanderNom(cible,type,c){edition={cible,type,c};const r=sv.getBoundingClientRect(),z=$('geo').getBoundingClientRect();
  let x,y;if(type==='point'){x=cible.x;y=cible.y}else{const p=c||dLigne(cible,{x:LW/2,y:LH/2}).p;x=p.x;y=p.y}
  boiteNom.style.left=Math.min(r.width-190,Math.max(0,x*SC+10))+(r.left-z.left)+'px';boiteNom.style.top=(y*SC+(r.top-z.top)-44)+'px';
  inp.value=cible.n||'';boiteNom.hidden=false;$('geoNomT').textContent=type==='point'?'Nom du point :':'Nom du tracé :';setTimeout(()=>inp.focus(),0)}
 function fermerNom(garder){if(!edition)return;const edition0=edition,{cible,type}=edition;edition=null;boiteNom.hidden=true;
  if(garder){let v=inp.value.trim().slice(0,8);if(v!==(cible.n||'')){garderH();cible.n=v;if(type==='point')cible.vis=true;if(type==='ligne'&&edition0&&edition0.c){const g=geom(cible);cible.t=(edition0.c.x-g.a.x)*g.ux+(edition0.c.y-g.a.y)*g.uy}}}dessiner()}
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();fermerNom(true)}if(e.key==='Escape'){e.preventDefault();fermerNom(false)}});
 $('geoNomOk').onclick=()=>fermerNom(true);
 boiteNom.addEventListener('pointerdown',e=>{if(e.target.dataset.ins){e.preventDefault();inp.setRangeText(e.target.dataset.ins,inp.selectionStart,inp.selectionEnd,'end');inp.focus()}});
 // ---------- dessin ----------
 const X=v=>(v*SC).toFixed(1);
 function bornes(a,ux,uy){const k=(LW+LH)*2;return[{x:a.x-k*ux,y:a.y-k*uy},{x:a.x+k*ux,y:a.y+k*uy}]}
 function ligneSvg(o,cls){const g=geom(o);let p1=g.a,p2=g.b;if(o.k==='droite')[p1,p2]=bornes(g.a,g.ux,g.uy);if(o.k==='demi')p2=bornes(g.a,g.ux,g.uy)[1];
  return`<line class="${cls}" x1="${X(p1.x)}" y1="${X(p1.y)}" x2="${X(p2.x)}" y2="${X(p2.y)}"/>`}
 function arcSvg(C,r,a0,sw,cls){if(Math.abs(sw)>=2*Math.PI-1e-3)return`<circle class="${cls}" cx="${X(C.x)}" cy="${X(C.y)}" r="${X(r)}"/>`;
  const a1=a0+sw,p0={x:C.x+r*Math.cos(a0),y:C.y+r*Math.sin(a0)},p1={x:C.x+r*Math.cos(a1),y:C.y+r*Math.sin(a1)};
  return`<path class="${cls}" d="M${X(p0.x)} ${X(p0.y)}A${X(r)} ${X(r)} 0 ${Math.abs(sw)>Math.PI?1:0} ${sw>0?1:0} ${X(p1.x)} ${X(p1.y)}"/>`}
 function nomLigne(o){const g=geom(o);let t=o.t!=null?o.t:g.k==='seg'?g.L*0.5:Math.min(LW,LH)*0.3;let p=surBord(g,t);
  if(o.t==null&&g.k==='droite'){for(const s of[4,-4,2,-2,0]){const z=surBord(g,s);if(z.x>0.5&&z.x<LW-1&&z.y>0.7&&z.y<LH-0.3){p=z;break}}}
  return`<text class="nom" x="${X(p.x-0.35*g.uy)+4}" y="${X(p.y+0.35*g.ux)+4}">${E(o.n)}</text>`}
 const g=(n,inner)=>{const i=INS[n];return`<g class="ins" transform="translate(${X(i.x)} ${X(i.y)}) rotate(${(i.a/DEG).toFixed(2)})">${inner}</g>`};
 const poignees=n=>{const [mx,my]=FORME[n].move,[rx,ry]=FORME[n].rot,r=X(0.5);
  return`<g class="poi" data-h="${n}:move"><title>Faire glisser pour déplacer</title><circle cx="${X(mx)}" cy="${X(my)}" r="${r}"/><text x="${X(mx)}" y="${X(my)}">✥</text></g><g class="poi" data-h="${n}:rot"><title>Faire glisser pour tourner</title><circle cx="${X(rx)}" cy="${X(ry)}" r="${r}"/><text x="${X(rx)}" y="${X(ry)}">⟳</text></g>`};
 function dessinRegle(){let s=`<rect class="corps regle" x="${X(-0.5)}" y="0" width="${X(LR+1)}" height="${X(2.5)}" rx="3"/>`;
  for(let k=0;k<=LR*10;k++){const x=k/10,l=k%10?k%5?0.2:0.33:0.5;s+=`<line class="grad" x1="${X(x)}" y1="0" x2="${X(x)}" y2="${X(l)}"/>`;if(k%10===0)s+=`<text class="num" x="${X(x)}" y="${X(0.95)}">${k/10}</text>`}
  return g('regle',s+`<text class="num" x="${X(LR+0.1)}" y="${X(2.15)}">cm</text>`+poignees('regle'))}
 function dessinEquerre(){let s=`<path class="corps equerre" d="M0 0L${X(8)} 0L0 ${X(5)}Z M${X(1.2)} ${X(0.9)}L${X(1.2)} ${X(3.2)}L${X(4.9)} ${X(0.9)}Z" fill-rule="evenodd"/>`;
  for(let k=0;k<=80;k++){const x=k/10,l=k%10?k%5?0.18:0.28:0.4;s+=`<line class="grad" x1="${X(x)}" y1="0" x2="${X(x)}" y2="${X(l)}"/>`;if(k%10===0&&k)s+=`<text class="num" x="${X(x)}" y="${X(0.75)}">${k/10}</text>`}
  for(let k=0;k<=50;k++){const y=k/10,l=k%10?k%5?0.18:0.28:0.4;s+=`<line class="grad" x1="0" y1="${X(y)}" x2="${X(l)}" y2="${X(y)}"/>`;if(k%10===0&&k)s+=`<text class="num" x="${X(0.65)}" y="${X(y)}">${k/10}</text>`}
  s+=`<path class="grad" d="M${X(0.45)} 0V${X(0.45)}H0" fill="none"/>`;return g('equerre',s+poignees('equerre'))}
 function dessinRap(){const R=FORME.rap.R;let s=`<path class="corps rap" d="M${X(-6.4)} 0L${X(6.4)} 0A${X(6.4)} ${X(6.4)} 0 0 0 ${X(-6.4)} 0Z"/><path class="grad" d="M${X(-3)} 0A${X(3)} ${X(3)} 0 0 1 ${X(3)} 0" fill="none"/>`;
  for(let d=0;d<=180;d++){const a=-d*DEG,l=d%10?d%5?0.2:0.35:0.55,c=Math.cos(a),si=Math.sin(a);s+=`<line class="grad" x1="${X(R*c)}" y1="${X(R*si)}" x2="${X((R-l)*c)}" y2="${X((R-l)*si)}"/>`;
   if(d%10===0){s+=`<text class="num" x="${X((R-0.85)*c)}" y="${X((R-0.85)*si)}">${d}</text><text class="num petit" x="${X((R-1.4)*c)}" y="${X((R-1.4)*si)}">${180-d}</text>`}}
  s+=`<line class="grad" x1="${X(-0.3)}" y1="0" x2="${X(0.3)}" y2="0"/><line class="grad" x1="0" y1="${X(-0.3)}" x2="0" y2="0"/>`;return g('rap',s+poignees('rap'))}
 function dessinCompas(C,M){const d=dist(C,M),mx=(C.x+M.x)/2,my=(C.y+M.y)/2,Lg=Math.max(4,d/2+1.5),h=Math.sqrt(Math.max(Lg*Lg-d*d/4,0.3));
  let nx=-(M.y-C.y)/(d||1),ny=(M.x-C.x)/(d||1);if(ny>0){nx=-nx;ny=-ny}const T={x:mx+nx*h,y:my+ny*h};
  return`<g class="compas"><line x1="${X(T.x)}" y1="${X(T.y)}" x2="${X(C.x)}" y2="${X(C.y)}"/><line x1="${X(T.x)}" y1="${X(T.y)}" x2="${X(M.x)}" y2="${X(M.y)}"/><circle cx="${X(T.x)}" cy="${X(T.y)}" r="${X(0.3)}"/><line class="tete" x1="${X(T.x)}" y1="${X(T.y)}" x2="${X(T.x+nx*0.9)}" y2="${X(T.y+ny*0.9)}"/><circle class="mine" cx="${X(M.x)}" cy="${X(M.y)}" r="3"/></g>`}
 function dessiner(){const {w,h}=dims();sv.setAttribute('viewBox',`0 0 ${w} ${h}`);let s='';
  for(let x=0;x<=LW;x+=0.5)s+=`<line class="${x%1?'g1':'g2'}" x1="${X(x)}" y1="0" x2="${X(x)}" y2="${h}"/>`;
  for(let y=0;y<=LH;y+=0.5)s+=`<line class="${y%1?'g1':'g2'}" x1="0" y1="${X(y)}" x2="${w}" y2="${X(y)}"/>`;
  O.forEach(o=>{if(o.k==='arc')s+=arcSvg(pt(o.c),o.r,o.a0,o.sw,'o');else{s+=ligneSvg(o,'o');if(o.n)s+=nomLigne(o)}});
  if(clics.length&&(clics[0].bord||clics[0].libre)&&souris)s+=`<line class="tmp" x1="${X(clics[0].x)}" y1="${X(clics[0].y)}" x2="${X(souris.x)}" y2="${X(souris.y)}"/>`;
  if(arc&&arc.a0!==null)s+=arcSvg(arc.c,arc.r,arc.a0,arc.sw,'tmp');
  P.forEach(p=>{if(!visible(p))return;const k=0.16;s+=`<path class="croix" d="M${X(p.x-k)} ${X(p.y-k)}L${X(p.x+k)} ${X(p.y+k)}M${X(p.x-k)} ${X(p.y+k)}L${X(p.x+k)} ${X(p.y-k)}"/>`;if(p.n)s+=`<text class="nom" x="${X(p.x)+7}" y="${X(p.y)-7}">${E(p.n)}</text>`});
  clics.forEach(c=>{if(c.x!==undefined)s+=`<circle class="pt" cx="${X(c.x)}" cy="${X(c.y)}" r="3" opacity=".6"/>`});
  if(INS.rap.vis&&insDispo('rap'))s+=dessinRap();if(INS.equerre.vis&&insDispo('equerre'))s+=dessinEquerre();if(INS.regle.vis&&insDispo('regle'))s+=dessinRegle();
  if(outil==='compas'&&clics.length){const C=clics[0],M=arc?(arc.a0===null?null:{x:C.x+arc.r*Math.cos(arc.a0+arc.sw),y:C.y+arc.r*Math.sin(arc.a0+arc.sw)}):souris;if(M)s+=dessinCompas(C,M)}
  sv.innerHTML=s;
  $('geoSt').textContent=msg||(outil==='compas'&&ecart?AIDE.compas2:AIDE[outil]);
  const ec=$('geoOut').querySelector('[data-a="ecart"]');if(ec)ec.hidden=!(outil==='compas'&&ecart);
  ['regle','equerre','rap'].forEach(n=>{const b=$('geoOut').querySelector(`[data-i="${n}"]`);if(b)b.setAttribute('aria-pressed',INS[n].vis)})}
 // ---------- évènements ----------
 sv.addEventListener('pointerdown',e=>{e.preventDefault();const h=e.target.closest('[data-h]');
  if(h){if(annulerEnCours());fermerNom(true);const [n,m]=h.dataset.h.split(':');drag={n,m,depart:brut(e),orig:{...INS[n]}};try{sv.setPointerCapture(e.pointerId)}catch(_){}return}
  const c=brut(e),corps=!clics.length&&!arc&&!pointProche(c,true)&&!objetProche(c)&&corpsSous(c);
  if(corps){fermerNom(true);drag={n:corps,m:'move',depart:c,orig:{...INS[corps]}};try{sv.setPointerCapture(e.pointerId)}catch(_){}return}
  cliquer(e)});
 sv.addEventListener('pointermove',e=>{const c=brut(e);
  if(drag){const i=INS[drag.n],o=drag.orig;
   if(drag.m==='move'){i.x=o.x+c.x-drag.depart.x;i.y=o.y+c.y-drag.depart.y;i.a=o.a;aimanterDeplacement(drag.n)}
   else{const ph0=Math.atan2(drag.depart.y-o.y,drag.depart.x-o.x),ph=Math.atan2(c.y-o.y,c.x-o.x);i.a=o.a+ph-ph0;aimanterRotation(drag.n)}
   dessiner();return}
  if(clics.length||arc){survol(c);dessiner()}else sv.style.cursor=corpsSous(c)?'grab':'crosshair'});
 sv.addEventListener('pointerup',()=>{drag=null});
 sv.addEventListener('pointercancel',()=>{drag=null});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!edition&&annulerEnCours())dessiner()});
 document.addEventListener('pointerdown',e=>{if(!$('geo').hidden&&!sv.contains(e.target)&&!boiteNom.contains(e.target)&&annulerEnCours())dessiner()},true);
 $('geoOut').onclick=e=>{const b=e.target.closest('button');if(!b)return;fermerNom(true);annulerEnCours();if(Date.now()-annuleA>800)msg='';
  if(b.dataset.t){outil=b.dataset.t;document.querySelectorAll('#geoOut [data-t]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
  if(b.dataset.i){const n=b.dataset.i,i=INS[n];i.vis=!i.vis;if(i.vis){const pos={regle:[0.8,LH-3.2,0],equerre:[Math.max(0.5,LW-9),1,0],rap:[Math.max(6.6,Math.min(LW-7,8)),7.2,0]}[n];i.x=pos[0];i.y=pos[1];i.a=pos[2]}}
  if(b.dataset.a==='ecart'){ecart=0}
  if(b.dataset.a==='annuler'){if(H.length){const s=JSON.parse(H.pop());P=s.P;O=s.O;msg='Dernier tracé annulé.'}else msg='Rien à annuler.'}
  if(b.dataset.a==='vider'){if(Date.now()-confirmer<4000){garderH();P=[];O=[];confirmer=0;b.textContent='🗑 Tout effacer';msg='Tout est effacé. « ↶ Annuler » pour revenir en arrière.'}
   else{confirmer=Date.now();b.textContent='Confirmer : tout effacer ?';msg='Clique encore une fois pour tout effacer.';setTimeout(()=>{b.textContent='🗑 Tout effacer'},4000)}}
  dessiner()};
 addEventListener('resize',()=>{if(!$('geo').hidden)dessiner()});
 // ---------- outils utiles à l'exercice ----------
 function outilsPour(spec){if(!spec)return null;const t=new Set(['point','seg','nommer','gomme','regle']);
  spec.split('&').forEach(c=>{const k=c.split('=')[0];
   if(k==='para')['droite','equerre'].forEach(x=>t.add(x));
   if(k==='perp')['droite','demi','equerre'].forEach(x=>t.add(x));
   if(k==='angle')['demi','rap'].forEach(x=>t.add(x));
   if(k==='cercle')t.add('compas');
   if(k==='milieu')['compas','droite'].forEach(x=>t.add(x))});return t}
 function barre(){const ok=x=>!dispo||dispo.has(x);let s='<span class="grp">';
  ['point','seg','droite','demi','compas','nommer','gomme'].filter(ok).forEach(t=>{s+=`<button type="button" data-t="${t}" title="${E(AIDE[t].split(' : ')[1]||'')}">${NOMS_OUTILS[t]}</button>`});
  s+='</span><span class="grp">';[['regle','📏 Règle',"Sortir ou ranger la règle graduée"],['equerre','📐 Équerre',"Sortir ou ranger l'équerre"],['rap','◠ Rapporteur',"Sortir ou ranger le rapporteur"]].filter(x=>ok(x[0])).forEach(([n,l,ti])=>{s+=`<button type="button" data-i="${n}" title="${ti}">${l}</button>`});
  s+=`</span><span class="grp"><button type="button" data-a="ecart" hidden title="Régler un autre écartement du compas">Changer l'écartement</button><button type="button" data-a="annuler" title="Retirer seulement le dernier tracé">↶ Annuler le dernier tracé</button><button type="button" data-a="vider" title="Effacer toute la figure (il faut confirmer)">🗑 Tout effacer</button></span>`;
  $('geoOut').innerHTML=s;
  const L=$('geoAideL');L.innerHTML=['point','seg','droite','demi','compas','nommer','gomme'].filter(ok).map(t=>`<li>${E(AIDE[t])}</li>`).join('')+
   [['regle',"Règle : « 📏 Règle » la pose sur la feuille, « 📏 Règle » encore une fois la range. Attrape-la par le milieu (ou par ✥) pour la déplacer, et fais glisser ⟳ pour la tourner autour du 0. Elle s'accroche aux points et aux droites. On trace le long de ses bords."],['equerre',"Équerre : attrape-la par le milieu pour la déplacer, ⟳ pour la tourner autour de l'angle droit. Pose un côté de l'angle droit sur une droite, puis trace le long de l'autre côté."],['rap',"Rapporteur : attrape-le par le milieu pour le déplacer, ⟳ pour le tourner autour de son centre. Pose le centre sur le sommet, le 0 sur un côté, puis marque un point à la bonne graduation."]].filter(x=>ok(x[0])).map(x=>`<li>${E(x[1])}</li>`).join('')+
   `<li>${E("« ↶ Annuler le dernier tracé » retire seulement le dernier tracé. « 🗑 Tout effacer » efface toute la figure, après confirmation. Un tracé commencé et pas terminé s'annule tout seul si tu changes d'outil ou appuies sur Échap.")}</li>`}
 // ---------- vérification d'une construction ----------
 function nomsDemandes(en){const pts=new Set(),lig=new Set();
  (en.match(/[\[(][A-Z][A-Z][\])]/g)||[]).forEach(m=>{pts.add(m[1]);pts.add(m[2])});
  (en.match(/\b(?:point|milieu|sommet|centre)\s+[A-Z]\b/g)||[]).forEach(m=>pts.add(m.slice(-1)));
  (en.match(/\((?:[A-Za-z]|Δ)['′]?\)/g)||[]).forEach(m=>lig.add(m.slice(1,-1)));return{pts,lig}}
 function verifier(spec){const lin=O.filter(lineaire),segs=O.filter(o=>o.k==='seg'),manque=[];
  const dir=o=>{const g=geom(o);return{x:g.ux,y:g.uy}};
  const angDir=(u,v)=>{const a=Math.abs(Math.atan2(u.x*v.y-u.y*v.x,u.x*v.x+u.y*v.y))/DEG;return Math.min(a,180-a)};
  const angle=(a,o,b)=>{const u={x:a.x-o.x,y:a.y-o.y},v={x:b.x-o.x,y:b.y-o.y};return Math.acos(Math.max(-1,Math.min(1,(u.x*v.x+u.y*v.y)/(Math.hypot(u.x,u.y)*Math.hypot(v.x,v.y)))))/DEG};
  const rayons=[];O.filter(o=>o.k==='seg'||o.k==='demi').forEach(o=>{rayons.push({o:pt(o.a),vers:pt(o.b)});if(o.k==='seg')rayons.push({o:pt(o.b),vers:pt(o.a)})});
  const angles=[];for(let i=0;i<rayons.length;i++)for(let j=i+1;j<rayons.length;j++){const r1=rayons[i],r2=rayons[j];if(dist(r1.o,r2.o)<0.01)angles.push(angle(r1.vers,r1.o,r2.vers))}
  const pris=new Set();
  spec.split('&').forEach(c=>{const [k,v]=c.split('='),n=v?+v.replace(',','.'):0;
   if(k==='seg'){const s=segs.find(o=>!pris.has(o)&&Math.abs(dist(pt(o.a),pt(o.b))-n)<=0.1);if(s)pris.add(s);else manque.push(`un segment de ${v} cm`)}
   else if(k==='cercle'){if(!O.some(o=>o.k==='arc'&&Math.abs(o.sw)>=2*Math.PI-0.1&&Math.abs(o.r-n)<=0.1))manque.push(`un cercle de rayon ${v} cm`)}
   else if(k==='angle'){if(!angles.some(a=>Math.abs(a-n)<=1.5))manque.push(`un angle de ${v}°`)}
   else if(k==='perp'){let ok=false;for(let i=0;i<lin.length&&!ok;i++)for(let j=i+1;j<lin.length;j++)if(Math.abs(angDir(dir(lin[i]),dir(lin[j]))-90)<=1){ok=true;break}if(!ok)manque.push('deux droites perpendiculaires')}
   else if(k==='para'){let ok=false;for(let i=0;i<lin.length&&!ok;i++)for(let j=i+1;j<lin.length;j++)if(angDir(dir(lin[i]),dir(lin[j]))<=1){ok=true;break}if(!ok)manque.push('deux droites parallèles')}
   else if(k==='milieu'){if(!segs.some(o=>{const a=pt(o.a),b=pt(o.b),m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};return P.some(p=>visible(p)&&p.id!==o.a&&p.id!==o.b&&dist(p,m)<=0.1)}))manque.push("le milieu d'un segment, marqué d'un point")}});
  const N=nomsDemandes(q.en);
  N.pts.forEach(x=>{if(!P.some(p=>(p.n||'').trim()===x))manque.push(`le point nommé ${x}`)});
  N.lig.forEach(x=>{if(!O.some(o=>lineaire(o)&&(o.n||'').replace(/\s/g,'')===`(${x})`))manque.push(`la droite nommée (${x})`)});
  return manque}
 function resume(){const s=O.map(o=>o.k==='arc'?(Math.abs(o.sw)>=2*Math.PI-0.1?'cercle':'arc'):(o.k==='seg'?'segment':o.k)+(o.n?` (${o.n})`:''));return s.join(' ; ')||'figure vide'}
 function serialiser(){const n=id=>{const p=pt(id);return p?(p.n||'·'):'?'},r=v=>Math.round(v*100)/100;
  return P.filter(visible).map(p=>`${p.n||'·'}(${r(p.x)};${r(p.y)})`).join(' ')+' | '+O.map(o=>o.k==='arc'?`arc ${n(o.c)} r=${r(o.r)} ${Math.round(o.sw/DEG)}°`:`${o.k}${o.n?'('+o.n+')':''} ${n(o.a)}${n(o.b)} ${r(dist(pt(o.a),pt(o.b)))}`).join(' ; ')}
 $('geoB').onclick=()=>{$('geo').hidden=!$('geo').hidden;$('geoB').textContent=$('geo').hidden?"📐 Ouvrir l'espace de construction":"Fermer l'espace de construction";if(!$('geo').hidden)dessiner()};
 $('geoOk').onclick=()=>{if(!q)return;fermerNom(true);annulerEnCours();if(rappelEnregistrer)rappelEnregistrer()};
 const copie=x=>JSON.parse(JSON.stringify(x));
 return{surEnregistrer(f){rappelEnregistrer=f},
  fermer(){fermerNom(false);$('geo').hidden=true;$('geoV').hidden=true;$('geoB').hidden=true},
  etat(){fermerNom(true);return copie({P,O})},
  evaluer(nq,et){const sq=q,sP=P,sO=O;q=nq;P=copie(et.P);O=copie(et.O);const manque=verifier(nq.r),fig=serialiser(),res=resume();q=sq;P=sP;O=sO;return{manque,fig,resume:res}},
  preparer(nq,et){q=nq;const geom_=nq.rub==='Géométrie',cons=nq.kind==='construction';
  P=[];O=[];H=[];clics=[];arc=null;ecart=0;msg='';edition=null;boiteNom.hidden=true;for(const n in INS)INS[n].vis=false;
  if(et){P=copie(et.P);O=copie(et.O)}
  dispo=cons?outilsPour(nq.r):null;barre();outil='point';const b0=$('geoOut').querySelector('[data-t="point"]');if(b0)b0.setAttribute('aria-pressed','true');
  if(cons&&insDispo('regle')){const r=INS.regle;r.vis=true;r.x=0.8;r.y=LH-3.2;r.a=0}
  $('geoB').hidden=!geom_||cons;$('geo').hidden=!cons;$('geoV').hidden=!cons;$('geoB').textContent="📐 Ouvrir l'espace de construction";if(cons)requestAnimationFrame(dessiner)},
  _t:{get P(){return P},get O(){return O},INS,verifier:s=>verifier(s)}}
})();

