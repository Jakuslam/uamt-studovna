/* BPC-NEO – data for the shared parts of the guide (engine/guide.js) and the subject's widgets.
   Chapters are added one at a time (see materials/bpc-neo/plan.md); required/exam grow with them. */
Studovna.guide={
/* required (topics covered by the official exam question list): [group, [[item, anchor], …]] */
required:[
 ['Pasivní součástky',[
  ['Vyjmenovat katalogové parametry rezistoru (tolerance, jmenovité zatížení a napětí, TKR, teplotní rozsah) a co omezuje jeho použití','rezistory-param'],
  ['Porovnat konstrukce rezistorů: drátové, uhlíkové, hmotové, metalizované, metaloxidové, SMD tenko- a tlustovrstvé, fóliové','rezistory-druhy'],
  ['Vysvětlit parametry kondenzátoru: kapacita, napětí, izolační odpor, ztrátový činitel tg δ, ESR, ESL, TKK','kondenzatory'],
  ['Porovnat druhy kondenzátorů: fóliové, slídové, keramické třídy I a II, elektrolytické Al, polymerové, tantalové, superkapacitory, bezpečnostní X/Y','kondenzatory-druhy'],
  ['Vysvětlit parametry cívky: indukčnost, proud a sycení, odpor vinutí, činitel jakosti Q','civky'],
  ['Popsat materiály jader a konstrukce cívek (vzduch, plechy, prášková jádra, ferity Mn-Zn a Ni-Zn, toroid, perla)','civky-jadra'],
  ['Nakreslit náhradní model reálného R, C a L a vysvětlit kmitočtovou závislost impedance a vlastní rezonanci','parazity']]]
],
/* exam topics in own words: [topic, [[question, anchor], …]] */
exam:[
 ['Pasivní součástky',[
  ['(1) Důležité parametry lineárních rezistorů a vlastnosti, které omezují jejich použití','rezistory-param'],
  ['(2) Základní konstrukce lineárních rezistorů a jejich typické vlastnosti','rezistory-druhy'],
  ['(3) Důležité parametry kondenzátorů a vlastnosti, které omezují jejich použití','kondenzatory'],
  ['(4) Základní konstrukce kondenzátorů a jejich typické vlastnosti','kondenzatory-druhy'],
  ['(5) Důležité parametry cívek a vlastnosti, které omezují jejich použití','civky'],
  ['(6) Základní konstrukce cívek a jejich typické vlastnosti','civky-jadra']]]
],
cardTopics:{zaklady:'Opakování obvodů',pasivni:'Pasivní součástky'},
/* flashcards: [topic, required 0/1, question, answer] */
cards:[
 ['zaklady',0,'Jak se dělí napětí na dvou rezistorech v sérii?','V poměru jejich odporů: \\( U_2 = U\\,R_2/(R_1 + R_2) \\). Víc napětí je na větším odporu.'],
 ['zaklady',0,'Jak se dělí proud mezi dva paralelní rezistory?','V poměru vodivostí: \\( I_2 = I\\,G_2/(G_1 + G_2) = I\\,R_1/(R_1 + R_2) \\). Víc proudu teče menším odporem.'],
 ['zaklady',0,'Jak najdeš Théveninův náhradní zdroj?','\\( U_i \\) = napětí naprázdno na svorkách, \\( R_i \\) = odpor mezi svorkami se zkratovanými napěťovými a rozpojenými proudovými zdroji. Kontrola: \\( I_k = U_i/R_i \\).'],
 ['zaklady',0,'Kdy se dělič chová jako zdroj stálého napětí?','Když je zátěž aspoň 10× (lépe 100×) větší než vnitřní odpor děliče \\( R_i = R_1 \\parallel R_2 \\). Pro zdroj stálého proudu naopak zátěž aspoň 10× menší než \\( R_i \\).'],
 ['zaklady',0,'Jaký odpor má předřadník a bočník pro n-násobný rozsah?','Předřadník k voltmetru \\( R_P = (n-1)R_V \\), bočník k ampérmetru \\( R_B = R_A/(n-1) \\).'],
 ['zaklady',0,'Co je zatěžovací přímka a pracovní bod?','Přímka \\( I = (U - U_D)/R \\) spojující bod naprázdno \\( (U;0) \\) a nakrátko \\( (0;U/R) \\) – všechny stavy, které dovolí lineární zbytek obvodu. Pracovní bod = průsečík s VA charakteristikou prvku.'],
 ['zaklady',0,'Co dělá linearizace nelineárního prvku a kdy platí?','Nahradí charakteristiku v pracovním bodě přímkou = zdroj \\( U_0 \\) v sérii s dynamickým odporem \\( R_d = \\dd u/\\dd i \\). Platí jen pro malé změny kolem pracovního bodu.'],
 ['zaklady',0,'Jaký je dynamický odpor diody?','\\( r_d = m\\,U_T/I \\) – při 10 mA a \\( m = 1 \\) asi 2,6 Ω. S rostoucím proudem klesá.'],
 ['zaklady',0,'Jaké jsou čtyři řízené zdroje a co modelují?','ZNŘN (\\( A \\), zesilovač napětí, OZ), ZPŘP (\\( B \\), BJT \\( I_C = \\beta I_B \\)), ZPŘN (\\( g_m \\) [S], FET), ZNŘP (\\( W \\) [Ω], převodník I/U).'],
 ['zaklady',0,'Jaké jsou ARV, RMS, \\( k_t \\) a \\( k_v \\) sinusu?','ARV \\( = 2U_m/\\pi \\), RMS \\( = U_m/\\sqrt2 \\), \\( k_t = 1{,}11 \\), \\( k_v = 1{,}41 \\). Střední hodnota je 0.'],
 ['zaklady',0,'Čím se liší integrační RC a derivační CR článek?','RC: výstup na C, dolní propust, \\( K_U = 1/(1 + \\j\\omega RC) \\). CR: výstup na R, horní propust, \\( K_U = \\j\\omega RC/(1 + \\j\\omega RC) \\). Oba mají \\( f_{mez} = 1/(2\\pi RC) \\), na něm −3 dB a fázi ∓45°.'],
 ['zaklady',0,'Jak zátěž změní časovou konstantu RC článku?','Kondenzátor „vidí“ odpor \\( R \\parallel R_Z \\), takže \\( T = (R \\parallel R_Z)\\,C \\) – zátěž konstantu zkrátí. U integračního článku navíc klesne ustálené napětí (dělič R – R_Z).'],
 ['pasivni',0,'Proč mají řady E právě 6, 12, 24… hodnot na dekádu?','Hodnoty jsou rozložené rovnoměrně v logaritmu (krok \\( \\sqrt[n]{10} \\)) a počet odpovídá toleranci: E6 ±20 %, E12 ±10 %, E24 ±5 %, E96 ±1 % – intervaly tolerance sousedních hodnot se zhruba dotýkají.'],
 ['pasivni',0,'Co znamená kód 4k7, 472 a 4701 u rezistoru?','Všechno 4,7 kΩ: v 4k7 je k desetinná čárka, 472 = 47 · 10², 4701 = 470 · 10¹ (čtyřmístný kód má tři platné číslice).'],
 ['pasivni',1,'Které parametry rezistoru omezují jeho použití?','Jmenovité zatížení (výkon, s deratingem nad jmenovitou teplotou), mezní napětí (u velkých R omezí dřív než výkon), TKR, rozsah teplot, šum a parazitní L a C na vysokých kmitočtech.'],
 ['pasivni',1,'Čím se liší drátový, metalizovaný a tlustovrstvý SMD rezistor?','Drátový: velký výkon a přesnost, ale indukční. Metalizovaný: TKR 50–100 ppm/K, stabilní, skoro bez indukčnosti. Tlustovrstvý SMD: nejlevnější a nejběžnější, tolerance 1–5 %, TKR do 200 ppm/K.'],
 ['pasivni',1,'Co je ztrátový činitel kondenzátoru?','\\( \\tg\\delta = I_R/I_C = 1/(\\omega R_p C) \\) – odchylka fáze od ideálních 90° kvůli ztrátám. Ideální kondenzátor má \\( \\tg\\delta = 0 \\); udává se pro konkrétní kmitočet.'],
 ['pasivni',1,'Co způsobuje ESR a ESL kondenzátoru?','ESR: ohřev a zvlnění napětí při střídavém proudu (u spínaných zdrojů klíčové). ESL: vlastní rezonance – nad ní se kondenzátor chová jako indukčnost, takže neblokuje vysoké kmitočty.'],
 ['pasivni',1,'Proč se k elektrolytu dává paralelně keramický kondenzátor 100 nF?','Elektrolyt má velkou kapacitu, ale velké ESR a ESL – na vysokých kmitočtech je indukční. Keramika s malou ESL přebírá vf složky.'],
 ['pasivni',1,'Co znamená X7R a C0G?','X7R: keramika třídy II, −55 až +125 °C, změna kapacity ±15 % (navíc závislost na napětí). C0G (NP0): třída I, TKK 0 ± 30 ppm/K, stabilní a lineární.'],
 ['pasivni',1,'Jaké jsou hlavní nevýhody hliníkových elektrolytů?','Polarizace (přepólování je zničí), velký zbytkový proud, velké ESR a ESL, tolerance −20/+100 %, omezená životnost (elektrolyt vysychá, hlavně za tepla).'],
 ['pasivni',1,'Co je činitel jakosti cívky?','\\( Q = \\omega L / R_s = 1/\\tg\\delta \\) – poměr jalového a činného výkonu. Ztráty tvoří odpor vinutí, ztráty v jádru (hystereze, vířivé proudy) a skin efekt.'],
 ['pasivni',1,'Čím se liší ferity Mn-Zn a Ni-Zn?','Mn-Zn: velká permeabilita (600–10 000), do stovek kHz – transformátory spínaných zdrojů. Ni-Zn: malá permeabilita (10–300), malé ztráty na vf – cívky a tlumivky do stovek MHz, feritové perly.'],
 ['pasivni',1,'Co je vlastní rezonance součástky?','Rezonance hlavní hodnoty s parazitním prvkem, \\( f_r = 1/(2\\pi\\sqrt{LC}) \\). Nad ní se kondenzátor chová induktivně a cívka kapacitně – součástka se používá jen pod ní.']
]
};

/* ===== Interactive guide widgets ===== */
{
const S=Studovna,D=document,$=s=>D.querySelector(s),nv=S.nv;
const kohm=r=>r>=1000?S.fmt(r/1000,3)+' kΩ':S.fmt(r,3)+' Ω';
const theme=f=>D.addEventListener('studovna:theme',f);
/* result line: items never break inside, only between them */
const row=(...it)=>it.map(t=>`<span style="white-space:nowrap">${t}</span>`).join(' · ');

/* ===== 1. Loaded voltage divider and its Thevenin equivalent ===== */
{const c=$('#dvCtl');if(c){
 const RS=[100,220,470,1000,2200,4700,10000,22000,47000,100000].map(r=>[r,kohm(r)]);
 const v=S.ui.controls(c,[
  {id:'u',label:'Napětí U<sub>N</sub>',min:1,max:30,step:0.5,value:12,unit:'V',digits:3},
  {id:'r1',label:'R<sub>1</sub>',options:RS,value:10000},
  {id:'r2',label:'R<sub>2</sub>',options:RS,value:4700},
  {id:'rz',label:'Zátěž R<sub>Z</sub>',options:[...RS,[1000000,'1 MΩ'],[Infinity,'∞ (naprázdno)']],value:10000}],()=>draw());
 const draw=()=>{const U=v.u,R1=+v.r1,R2=+v.r2,RZ=+v.rz,Ui=U*R2/(R1+R2),Ri=R1*R2/(R1+R2);
  const u2=r=>Ui*r/(Ri+r),U2=isFinite(RZ)?u2(RZ):Ui,IZ=isFinite(RZ)?U2/RZ*1000:0;
  S.plot($('#dvPlot'),{h:230,legend:true,x:{label:'odpor zátěže [Ω]',log:true,min:10,max:1e6},y:{label:'U₂ [V]',min:0,max:Math.max(Ui*1.15,0.1)},
   series:[{fn:u2,c:1,label:'U₂ se zátěží'},{data:[[10,Ui],[1e6,Ui]],c:2,dash:'dash',label:'napětí naprázdno Uᵢ'}],
   lines:[{x:Ri,c:3,label:'Rᵢ'},{x:10*Ri,c:4,label:'10 Rᵢ'}],
   marks:isFinite(RZ)&&RZ<=1e6?[{x:RZ,y:U2,shape:'o',c:1}]:[]});
  $('#dvOut').innerHTML=row(`U<sub>i</sub> = ${nv(Ui,2,{w:5})} V`,`R<sub>i</sub> = ${nv(Ri/1000,3,{w:6})} kΩ`)+'<br>'+row(`U<sub>2</sub> = ${nv(U2,2,{w:5})} V`,`U<sub>2</sub>/U<sub>i</sub> = ${nv(U2/Ui*100,1,{w:5})} %`);
  $('#dvOut2').innerHTML=row(`I<sub>Z</sub> = ${nv(IZ,3,{w:7})} mA`,`R<sub>Z</sub>/R<sub>i</sub> = ${isFinite(RZ)?nv(RZ/Ri,2,{w:9}):'<b class="nv" style="min-width:9ch">∞</b>'}`)};
 draw();theme(draw)}}

/* ===== 2. Load line of a diode (Shockley equation, U_T = 26 mV as in VP-diody) ===== */
{const c=$('#llCtl');if(c){const UT=0.026;
 const DI={si:{I0:1e-9,m:1.8,Up:0.7,n:'křemíková (Si)'},sch:{I0:1e-8,m:1.1,Up:0.4,n:'Schottkyho'},ge:{I0:2e-7,m:1,Up:0.3,n:'germaniová (Ge)'}};
 const v=S.ui.controls(c,[
  {id:'d',label:'Dioda',options:Object.entries(DI).map(([k,d])=>[k,d.n]),value:'si'},
  {id:'u',label:'Napětí zdroje U',min:0.2,max:10,step:0.1,value:3,unit:'V',digits:3},
  {id:'r',label:'Odpor R',min:10,max:1000,step:10,value:100,unit:'Ω',digits:4}],()=>draw());
 const draw=()=>{const d=DI[v.d],U=v.u,R=v.r,id=x=>d.I0*(Math.exp(x/(d.m*UT))-1);
  let a=0,b=U;for(let i=0;i<80;i++){const x=(a+b)/2;if(id(x)>(U-x)/R)b=x;else a=x}const Ud=(a+b)/2,Id=(U-Ud)/R;
  const Ik=U/R*1000,ymax=Ik*1.15,xmax=Math.max(1,U)*1.02,xe=d.m*UT*Math.log(ymax*1.3/1000/d.I0+1),pts=[];
  for(let i=0;i<=300;i++){const x=Math.min(xe,xmax)*i/300;pts.push([x,id(x)*1000])}
  const Im=Math.max(0,(U-d.Up)/R)*1000;
  S.plot($('#llPlot'),{h:250,legend:true,x:{label:'napětí diody [V]',min:0,max:xmax},y:{label:'proud diody [mA]',min:0,max:ymax},
   series:[{data:pts,c:1,label:'VA charakteristika diody'},{data:[[0,Ik],[U,0]],c:2,label:'zatěžovací přímka'},{data:[[d.Up,0],[d.Up,ymax]],c:3,dash:'dash',label:'model s konstantním úbytkem'}],
   marks:[{x:Ud,y:Id*1000,shape:'o',c:1,label:'P'}]});
  $('#llOut').innerHTML=row(`U<sub>D</sub> = ${nv(Ud,3)} V`,`I<sub>D</sub> = ${nv(Id*1000,2,{w:6})} mA`,`P<sub>D</sub> = ${nv(Ud*Id*1000,1,{w:5})} mW`);
  $('#llOut2').innerHTML=row(`model s U<sub>D</sub> = ${nv(d.Up,1)} V`,`I<sub>D</sub> = ${nv(Im,2,{w:6})} mA`)+'<br>'+row(`chyba modelu: ${nv((Im-Id*1000)/(Id*1000)*100,1,{sign:true,w:6})} %`)};
 draw();theme(draw)}}

/* ===== 3. AVG, ARV and RMS of periodic waveforms ===== */
{const c=$('#wfCtl');if(c){
 const W={sin:['sinus',x=>Math.sin(2*Math.PI*x)],full:['dvoucestně usměrněný sinus',x=>Math.abs(Math.sin(2*Math.PI*x))],half:['jednocestně usměrněný sinus',x=>Math.max(0,Math.sin(2*Math.PI*x))],
  tri:['trojúhelník',x=>x<.25?4*x:x<.75?2-4*x:4*x-4],sq:['obdélník ±U_m',x=>x<.5?1:-1],pulse:['impulzy se střídou D',(x,D)=>x<D?1:0]};
 const v=S.ui.controls(c,[
  {id:'w',label:'Průběh',options:Object.entries(W).map(([k,w])=>[k,w[0].replace('U_m','U<sub>m</sub>')]),value:'sin'},
  {id:'um',label:'Amplituda U<sub>m</sub>',min:1,max:10,step:0.5,value:5,unit:'V',digits:3},
  {id:'d',label:'Střída D',min:5,max:95,step:5,value:25,unit:'%',when:p=>p.w==='pulse'}],()=>draw());
 const draw=()=>{const f=W[v.w][1],Um=v.um,Dd=v.d/100,N=4000;let s=0,sa=0,s2=0;
  for(let i=0;i<N;i++){const u=Um*f((i+.5)/N,Dd);s+=u;sa+=Math.abs(u);s2+=u*u}
  const avg=s/N,arv=sa/N,rms=Math.sqrt(s2/N),T=20,pts=[];
  for(let i=0;i<=800;i++){const t=2*T*i/800,x=(t/T)%1;pts.push([t,Um*f(x===0&&i>0?1-1e-9:x,Dd)])}
  if(v.w==='sq'||v.w==='pulse'){pts.length=0;const e=v.w==='sq'?.5:Dd,lo=v.w==='sq'?-Um:0;for(let k=0;k<2;k++){const t0=k*T;pts.push([t0,Um],[t0+e*T,Um],[t0+e*T,lo],[t0+T,lo])}}
  const hl=(y,c,l)=>({data:[[0,y],[2*T,y]],c,dash:'dash',label:l});
  S.plot($('#wfPlot'),{h:230,legend:true,x:{label:'t [ms]',min:0,max:2*T,step:5},y:{label:'u [V]',min:-10.5,max:10.5},
   series:[{data:pts,c:1,label:'u(t), perioda 20 ms'},hl(avg,2,'AVG'),hl(arv,3,'ARV'),hl(rms,4,'RMS')]});
  $('#wfOut').innerHTML=row(`AVG = ${nv(avg,2,{w:5})} V`,`ARV = ${nv(arv,2,{w:5})} V`,`RMS = ${nv(rms,2,{w:5})} V`);
  $('#wfOut2').innerHTML=row(`k<sub>t</sub> = RMS/ARV = ${nv(rms/arv,3)}`,`k<sub>v</sub> = U<sub>m</sub>/RMS = ${nv(Um/rms,3)}`)};
 draw();theme(draw)}}

/* ===== 4. RC / CR network driven by a 1 kHz square wave (steady state) ===== */
{const c=$('#rcCtl');if(c){const Tp=1,U=10;/* period in ms, amplitude 0…10 V */
 const v=S.ui.controls(c,[
  {id:'k',label:'Článek',options:[['rc','integrační RC (výstup na C)'],['cr','derivační CR (výstup na R)']],value:'rc'},
  {id:'t',label:'Časová konstanta T = RC',min:0.02,max:2,step:0.01,value:0.2,unit:'ms',digits:3}],()=>draw());
 const draw=()=>{const T=v.t,h=Tp/2,a=Math.exp(-h/T);
  /* steady state: u_C at the start of the high half-period L = U·a/(1 + a), at its end H = U/(1 + a) */
  const uC0=U*a/(1+a);
  const pts=[],inp=[],n=120;
  for(let k=0;k<3;k++)for(let j=0;j<=1;j++){const t0=k*Tp+j*h,high=j===0,u1=high?U:0;
   const start=high?uC0:U+(uC0-U)*a;
   for(let i=0;i<=n;i++){const t=t0+h*i/n,uc=u1+(start-u1)*Math.exp(-(t-t0)/T);pts.push([t,v.k==='rc'?uc:u1-uc])}
   inp.push([t0,u1],[t0+h,u1])}
  const cr=v.k==='cr';
  S.plot($('#rcPlot'),{h:230,legend:true,x:{label:'t [ms]',min:0,max:3*Tp,step:0.5},y:{label:'u [V]',min:cr?-10.5:-0.5,max:10.5},
   series:[{data:inp,c:3,dash:'dash',thin:true,label:'vstup u₁'},{data:pts,c:1,label:cr?'výstup u₂ na R':'výstup u₂ na C'}]});
  const fm=1000/(2*Math.PI*T);
  $('#rcOut').innerHTML=row(`T = ${nv(T,2)} ms`,`f<sub>mez</sub> = ${nv(fm,0,{w:4})} Hz`)+'<br>'+row(`obdélník f = 1 kHz:`,`f/f<sub>mez</sub> = ${nv(1000/fm,2,{w:5})}`)};
 draw();theme(draw)}}

/* ===== 2a. Marking decoder (alphanumeric, 3/4-digit, EIA-96, capacitor codes) ===== */
{const c=$('#mkCtl'),inp=$('#mkIn');if(c&&inp){
 const E12=[10,12,15,18,22,27,33,39,47,56,68,82],E24=[10,11,12,13,15,16,18,20,22,24,27,30,33,36,39,43,47,51,56,62,68,75,82,91],E6=[10,15,22,33,47,68];
 const E96=[...Array(96)].map((_,i)=>Math.round(100*10**(i/96)));
 const TOL={B:'±0,1 %',C:'±0,25 %',D:'±0,5 %',F:'±1 %',G:'±2 %',H:'±3 %',J:'±5 %',K:'±10 %',M:'±20 %',P:'+100 / −0 %',Z:'+80 / −20 %'};
 const EIAM={Z:0.001,Y:0.01,R:0.01,X:0.1,S:0.1,A:1,B:10,H:10,C:100,D:1e3,E:1e4,F:1e5};
 const v=S.ui.controls(c,[{id:'t',label:'Součástka',options:[['r','rezistor (Ω)'],['c','kondenzátor (pF jako základ)']],value:'r'}],()=>draw());
 const pre=(x,u)=>{const P=u==='Ω'?[[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,'']]:[[1e-3,'m'],[1e-6,'µ'],[1e-9,'n'],[1e-12,'p']];
  if(x===0)return '0 '+u;for(const [k,n] of P)if(x>=k*0.9999)return S.fmt(x/k,3)+' '+n+u;const k=P[P.length-1];return S.fmt(x/k[0],3)+' '+k[1]+u};
 const mant=x=>{if(!(x>0))return null;let m=x/10**Math.floor(Math.log10(x));return Math.round(m*100)/10}; /* 2–3 significant figures scaled to 10…99,9 */
 const series=x=>{const m=mant(x);if(m==null)return '–';const r=Math.round(m*10)/10;if(E6.includes(r))return 'E6';if(E12.includes(r))return 'E12';if(E24.includes(r))return 'E24';if(E96.includes(Math.round(r*10)))return 'E96';return 'mimo E6–E96'};
 const near=x=>{const m=mant(x);if(m==null)return null;const d=10**Math.floor(Math.log10(x))/10;let b=E24[0],e=1e9;for(const k of [...E24,100]){const q=Math.abs(Math.log(k/m));if(q<e){e=q;b=k}}return b*d};
 function parse(raw,t){let s=raw.trim().replace(',','.').replace(/\s+/g,'');if(!s)return {err:'Zadej kód.'};let tol=null;
  if(t==='r'){
   if(/^0+$/.test(s))return {v:0,tol,how:'0 nebo 000 = propojka 0 Ω.'};
   let m=s.match(/^(\d*)([RrKkMmGg])(\d*)$/);if(m&&(m[1]||m[3])){const k={r:1,k:1e3,m:1e6,g:1e9}[m[2].toLowerCase()];return {v:parseFloat((m[1]||'0')+'.'+(m[3]||'0'))*k,tol,how:`Alfanumerický kód: písmeno ${m[2]} = desetinná čárka a násobek ${k===1?'1 Ω':k===1e3?'kΩ':k===1e6?'MΩ':'GΩ'}.`}}
   m=s.match(/^(\d{2})([ZYRXSABHCDEF])$/i);if(m){const i=+m[1],k=EIAM[m[2].toUpperCase()];if(i>=1&&i<=96)return {v:E96[i-1]*k,tol:'±1 %',how:`EIA-96: index ${m[1]} → ${E96[i-1]} (řada E96), písmeno ${m[2].toUpperCase()} → ×${S.fmt(k,3)}.`}}
   m=s.match(/^(\d{3,4})([A-Za-z])?$/);if(m){if(m[2]){tol=TOL[m[2].toUpperCase()]||null}const d=m[1],n=d.length-1,mm=+d.slice(0,n),e=+d[n];return {v:mm*10**e,tol,how:`${d.length} číslice: ${n} platné (${d.slice(0,n)}) a exponent ${e} → ${d.slice(0,n)} · 10^${e} Ω.`}}
   return {err:'Kód nerozpoznán – zkus tvar 4k7, 4R7, 472, 4701 nebo 01C.'}}
  let m=s.match(/^(\d*)([pnuµm])(\d*)$/);if(m&&(m[1]||m[3])){const k={p:1e-12,n:1e-9,u:1e-6,'µ':1e-6,m:1e-3}[m[2]];return {v:parseFloat((m[1]||'0')+'.'+(m[3]||'0'))*k,tol,how:`Alfanumerický kód: ${m[2]} = desetinná čárka a předpona.`}}
  m=s.match(/^(\d{2})(\d)([A-Za-z])?$/);if(m){if(m[3])tol=TOL[m[3].toUpperCase()]||null;const e=+m[2],k=e===8?0.01:e===9?0.1:10**e;return {v:+m[1]*k*1e-12,tol,how:`Dvě platné číslice ${m[1]} a násobitel ${m[2]}${e>7?` (${e} = ×${S.fmt(k,2)})`:` (×10^${e})`} v pF${m[3]?`, písmeno ${m[3].toUpperCase()} = tolerance`:''}.`}}
  m=s.match(/^(\d{1,2})$/);if(m)return {v:+m[1]*1e-12,tol,how:'Jedno- nebo dvoumístné číslo = přímo pF (pozor, „220“ by se četlo jako 22 · 10⁰ pF).'};
  return {err:'Kód nerozpoznán – zkus tvar 104K, 472J, 4n7, 22p nebo 2u2.'}}
 const box=t=>`<b class="nv" style="min-width:11ch">${t}</b>`;
 const draw=()=>{const t=v.t,u=t==='r'?'Ω':'F',r=parse(inp.value,t);
  if(r.err){$('#mkOut').innerHTML=row(`hodnota ${box('–')}`,`tolerance ${box('–')}`);$('#mkOut2').innerHTML=row(`nejbližší E24 ${box('–')}`,`patří už do řady ${box('–')}`);$('#mkHow').textContent=r.err;return}
  const n=near(r.v);
  $('#mkOut').innerHTML=row(`hodnota ${box(pre(r.v,u))}`,`tolerance ${box(r.tol||'neuvedena')}`);
  $('#mkOut2').innerHTML=row(`nejbližší E24 ${box(n==null?'–':pre(n,u))}`,`patří už do řady ${box(r.v>0?series(r.v):"–")}`);
  $('#mkHow').textContent=r.how};
 inp.addEventListener('input',draw);draw()}}

/* ===== 2b. Impedance of a real R, C or L (typical parasitic values) ===== */
{const c=$('#zCtl');if(c){const PI2=2*Math.PI;
 const cx=(re,im=0)=>({re,im}),add=(a,b)=>cx(a.re+b.re,a.im+b.im),mul=(a,b)=>cx(a.re*b.re-a.im*b.im,a.re*b.im+a.im*b.re),
  inv=a=>{const d=a.re*a.re+a.im*a.im;return cx(a.re/d,-a.im/d)},par=(a,b)=>inv(add(inv(a),inv(b))),jL=(w,L)=>cx(0,w*L),jC=(w,C)=>cx(0,-1/(w*C)),ab=a=>Math.hypot(a.re,a.im);
 const CP={mlcc100n:['keramický MLCC 100 nF',100e-9,0.03,0.6e-9,1e10],mlcc10u:['keramický MLCC 10 µF',10e-6,0.005,1e-9,1e9],film1u:['fóliový PP 1 µF',1e-6,0.01,10e-9,1e10],
  ta47:['tantalový 47 µF',47e-6,0.2,2.5e-9,1e6],al100:['Al elektrolyt 100 µF',100e-6,0.3,8e-9,1e6],al1000:['Al elektrolyt 1000 µF',1000e-6,0.05,15e-9,2e5]};
 const RT={smd:['SMD tlustovrstvý 0603',0.4e-9,0,0.05e-12],tht:['metalizovaný THT',8e-9,0,0.3e-12],wire:['drátový výkonový',8e-9,10e-6,5e-12]};
 const LP={air:['vzduchová 1 µH',1e-6,0.02,0.3e-12],smps:['výkonová tlumivka 10 µH',10e-6,0.02,3e-12],fer:['feritová tlumivka 100 µH',100e-6,0.5,5e-12],sit:['síťová tlumivka 10 mH',10e-3,5,30e-12]};
 const v=S.ui.controls(c,[
  {id:'k',label:'Součástka',options:[['c','kondenzátor'],['r','rezistor'],['l','cívka']],value:'c'},
  {id:'ct',label:'Typ kondenzátoru',options:Object.entries(CP).map(([k,x])=>[k,x[0]]),value:'al1000',when:p=>p.k==='c'},
  {id:'cp',label:'paralelně keramika 100 nF',type:'check',value:false,when:p=>p.k==='c'},
  {id:'rt',label:'Typ rezistoru',options:Object.entries(RT).map(([k,x])=>[k,x[0]]),value:'tht',when:p=>p.k==='r'},
  {id:'rv',label:'Odpor R',options:[[10,'10 Ω'],[1000,'1 kΩ'],[1e5,'100 kΩ'],[1e7,'10 MΩ']],value:1000,when:p=>p.k==='r'},
  {id:'lt',label:'Typ cívky',options:Object.entries(LP).map(([k,x])=>[k,x[0]]),value:'fer',when:p=>p.k==='l'}],()=>draw());
 const fq=f=>{const P=[[1e9,'GHz'],[1e6,'MHz'],[1e3,'kHz'],[1,'Hz']];for(const [k,n] of P)if(f>=k*0.9995)return S.fmt(f/k,3)+' '+n;return S.fmt(f,3)+' Hz'};
 const box=t=>`<b class="nv" style="min-width:9ch">${t}</b>`;
 const draw=()=>{let Z,Zi,lab;
  if(v.k==='c'){const [n,C,R,L,Rp]=CP[v.ct];lab=n;Z=w=>{let z=add(add(jL(w,L),cx(R)),par(jC(w,C),cx(Rp)));if(v.cp){const z2=add(add(jL(w,0.6e-9),cx(0.03)),jC(w,100e-9));z=par(z,z2)}return z};Zi=w=>1/(w*C)}
  else if(v.k==='r'){const [n,Ls,La,Ca]=RT[v.rt],R=+v.rv;lab=n;Z=w=>add(jL(w,Ls),par(add(cx(R),jL(w,La)),jC(w,Ca)));Zi=()=>R}
  else{const [n,L,Rs,Cp]=LP[v.lt];lab=n;Z=w=>par(add(cx(Rs),jL(w,L)),jC(w,Cp));Zi=w=>w*L}
  const N=700,fs=[...Array(N+1)].map((_,i)=>10**(1+9*i/N)),zr=fs.map(f=>ab(Z(PI2*f))),zi=fs.map(f=>Zi(PI2*f));
  let lo=null,hi=null;for(let i=0;i<=N;i++){const ok=Math.abs(zr[i]/zi[i]-1)<=0.1;if(ok&&lo==null)lo=i;if(ok&&lo!=null)hi=i;if(!ok&&lo!=null&&hi!=null&&i>hi)break}
  const ys=[...zr,...zi].filter(x=>x>0),ymin=Math.max(1e-3,Math.min(...ys)),ymax=Math.max(...ys);
  S.plot($('#zPlot'),{h:250,legend:true,x:{label:'f [Hz]',log:true,min:10,max:1e10},y:{label:'|Z| [Ω]',log:true,min:10**Math.floor(Math.log10(ymin)),max:10**Math.ceil(Math.log10(ymax))},
   series:[{data:fs.map((f,i)=>[f,zr[i]]),c:1,label:lab},{data:fs.map((f,i)=>[f,zi[i]]),c:2,dash:'dash',label:'ideální součástka'}],
   areas:lo!=null?[{x0:fs[lo],x1:fs[hi],c:3}]:[]});
  const ph=f=>{const z=Z(PI2*f);return Math.atan2(z.im,z.re)*180/Math.PI};
  $('#zOut').innerHTML=row(`ideální v ±10 %: od ${box(lo==null?'–':fq(fs[lo]))}`,`do ${box(hi==null?'–':fq(fs[hi]))}`);
  $('#zOut2').innerHTML=row(`fáze při 1 MHz ${nv(ph(1e6),1,{sign:true,w:6})}°`,`při 100 MHz ${nv(ph(1e8),1,{sign:true,w:6})}°`)};
 draw();theme(draw)}}
}
