/* Studovna.calculator(host, {close, insert}) – standalone scientific keypad.
   The subject shell owns visibility and the optional handoff to a numeric drill. */
(()=>{
const display=x=>String(Number(x.toPrecision(12))).replace('.',',').replace(/-/g,'−');
const keys=[
  ['sin','sin('],['cos','cos('],['tan','tan('],['ln','ln('],['log','log(','Dekadický logaritmus'],
  ['x²','^2','Druhá mocnina'],['xʸ','^','Mocnina'],['√','√(','Druhá odmocnina'],['π','π'],['eˣ','exp(','Exponenciála']
];
const more=[
  ['sin⁻¹','asin(','Arkus sinus'],['cos⁻¹','acos(','Arkus kosinus'],['tan⁻¹','atan(','Arkus tangens'],
  ['log₂','log2(','Dvojkový logaritmus'],['10ˣ','10^(','Deset na x'],
  ['x!','!','Faktoriál'],['1/x','^(-1)','Převrácená hodnota'],['∛','∛(','Třetí odmocnina'],
  ['|x|','abs(','Absolutní hodnota'],['e','e','Eulerovo číslo']
];
const conversions=[
  ['mm','m','1000'],['cm','m','100'],['bar','Pa','10^5'],
  ['mA','A','1000'],['ms','s','1000'],['ot/min','Hz','60']
];
const pad=[
  ['(','('],[')',')'],['%','%','Procenta (dělení stem)'],['⌫','back','Smazat znak'],['AC','clear','Smazat výraz'],
  ['7','7'],['8','8'],['9','9'],['÷','÷','Dělit'],['×','×','Násobit'],
  ['4','4'],['5','5'],['6','6'],['−','−','Odečíst'],['+','+','Přičíst'],
  ['1','1'],['2','2'],['3','3'],['±','sign','Změnit znaménko'],['=','equals','Vypočítat (Enter)'],
  ['0','0'],[',',',','Desetinná čárka'],['Ans','Ans','Poslední výsledek'],['×10ˣ','×10^','Vědecký zápis']
];

Studovna.calculator=(host,{close,insert}={})=>{
  host.classList.add('calculator');
  host.innerHTML=`
    <div class="calc-head">
      <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8M8 12h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1"/></svg>
      <h2>Kalkulačka</h2>
      <button type="button" class="calc-close" aria-label="Skrýt kalkulačku" title="Skrýt kalkulačku (Esc)">
        <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button>
    </div>
    <div class="calc-screen">
      <input class="calc-expression" type="text" aria-label="Výraz" placeholder="Zadej výraz" maxlength="512" autocomplete="off" autocapitalize="off" spellcheck="false">
      <div class="calc-answer">
        <button type="button" class="calc-copy" title="Kopírovat výsledek" aria-label="Kopírovat výsledek">
          <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/></svg>
        </button>
        <output class="nv" aria-label="Výsledek výpočtu" aria-live="polite"></output>
      </div>
    </div>
    <button type="button" class="calc-insert" hidden>
      <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 5v6a4 4 0 0 1-4 4H4m5-5-5 5 5 5"/></svg>
      Vložit do odpovědi
    </button>
    <div class="calc-modes">
      <div role="group" aria-label="Úhlová jednotka">
        <button type="button" data-angle="deg" title="Stupně">DEG</button>
        <button type="button" data-angle="rad" title="Radiány">RAD</button>
      </div>
      <button type="button" class="calc-shift" aria-pressed="false">2nd</button>
      <button type="button" class="calc-units" aria-pressed="false">Převody</button>
    </div>
    <div class="calc-keys calc-functions"></div>
    <div class="calc-keys calc-pad"></div>
    <div class="calc-log">
      <div class="calc-log-head">
        <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4v5h5M3 9a9 9 0 1 1 0 6m9-8v5l3 2"/></svg>
        Historie
        <button type="button" class="calc-erase">Smazat</button>
      </div>
      <div class="calc-list"></div>
    </div>`;
  const $=s=>host.querySelector(s);
  const input=$('input'), output=$('output'), copy=$('.calc-copy'), send=$('.calc-insert');
  const functions=$('.calc-functions'), shift=$('.calc-shift'), units=$('.calc-units');
  let degrees=true,second=false,convert=false,ans=0,value=null,finished=false;
  const history=[];
  const focus=()=>input.focus({preventScroll:true});
  // Avoid opening the soft keyboard when tapping the on-screen keypad.
  function refocus(){
    if(matchMedia('(pointer:fine)').matches)focus();
  }
  function showResult(error=''){
    output.textContent=error||(value===null?(input.value?'…':'0'):display(value));
    output.classList.toggle('calc-error',!!error);
    output.classList.toggle('calc-long',output.textContent.length>12);
    send.disabled=copy.disabled=value===null;
    functions.querySelectorAll('[data-factor]').forEach(b=>b.disabled=value===null);
  }
  function preview(commit=false){
    value=null;
    try{
      value=Studovna.calculate(input.value,{degrees,ans});
      showResult();
    }catch(error){
      showResult(commit?error.message:'');
    }
  }
  function edit(text,start=input.selectionStart,end=input.selectionEnd){
    if(input.value.length-end+start+text.length>input.maxLength){
      Studovna.toast('Výraz je příliš dlouhý');
      return;
    }
    input.setRangeText(text,start,end,'end');
    finished=false;
    preview();
    if(input.selectionEnd===input.value.length)input.scrollLeft=input.scrollWidth;
  }
  const replace=text=>edit(text,0,input.value.length);
  function paintAngles(){
    host.querySelectorAll('[data-angle]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.angle==='deg')===degrees));
  }
  function paintHistory(){
    const list=$('.calc-list');
    list.replaceChildren();
    $('.calc-erase').hidden=!history.length;
    if(!history.length)list.textContent='Výpočet uložíš klávesou Enter nebo tlačítkem =.';
    for(const entry of history){
      const b=document.createElement('button'),formula=document.createElement('span'),result=document.createElement('b');
      b.type='button';
      b.title='Upravit výpočet';
      formula.textContent=entry.expression;
      result.textContent=display(entry.value);
      b.append(formula,result);
      b.onclick=()=>{
        degrees=entry.degrees;
        paintAngles();
        replace(entry.expression);
        host.scrollTop=0;
        refocus();
      };
      list.appendChild(b);
    }
  }
  function calculate(){
    if(finished)return;
    preview(true);
    if(value===null)return;
    // Freeze Ans in the editable formula so revisiting it never changes the operands.
    const expression=input.value.replace(/ans/gi,()=> '('+String(ans).replace('.',',')+')');
    if(expression.length<=input.maxLength){
      input.value=expression;
      history.unshift({expression,value,degrees});
      history.length=Math.min(12,history.length);
      paintHistory();
    }
    ans=value;
    finished=true;
    input.setSelectionRange(input.value.length,input.value.length);
    input.scrollLeft=input.scrollWidth;
  }
  function press(key){
    const start=input.selectionStart,end=input.selectionEnd;
    const selected=input.value.slice(start,end);
    if(key==='equals')calculate();
    else if(key==='clear')replace('');
    else if(key==='back')edit('',selected?start:Math.max(0,start-1),end);
    else if(key==='sign'){
      if(selected)edit('−('+selected+')');
      else if(!input.value||/[+−*/×÷^(E\-]$/.test(input.value))edit('−');
      else if(value!==null)replace('(−('+input.value+'))');
    }else if(key==='×10^'&&!input.value){
      edit('10^');
    }else if(key==='×10^'&&!finished&&/\d$/.test(input.value.slice(0,start))){
      // Keep e.g. 1 / 2E−5 together as a single divisor.
      edit('E');
    }else if(key.endsWith('(')&&(selected||(finished&&key!=='('))){
      if(finished)replace(key+'Ans)');
      else edit(key+selected+')');
    }else if(finished){
      replace((/^[+−×÷^!%]/.test(key)?'Ans':'')+key);
    }else{
      const before=input.value.slice(0,start);
      const implicit=/^(?:[a-zA-Zπ√∛(]|10\^\()/.test(key)&&/[\dπe)!%]$|Ans$/.test(before)
        ||/^\d/.test(key)&&/[πe)!%]$|Ans$/.test(before);
      edit((implicit?'×':'')+key);
    }
    refocus();
  }
  function keyButton(label,key,title){
    const b=document.createElement('button');
    b.type='button';
    b.textContent=label;
    b.dataset.key=key;
    if(title){b.title=title;b.setAttribute('aria-label',title)}
    b.onclick=()=>press(key);
    return b;
  }
  function paintFunctions(){
    shift.setAttribute('aria-pressed',second);
    shift.textContent=convert?'⇄':'2nd';
    shift.title=convert?'Obrátit směr převodu':'Další funkce';
    shift.setAttribute('aria-label',shift.title);
    units.setAttribute('aria-pressed',convert);
    functions.classList.toggle('calc-convert',convert);
    functions.replaceChildren();
    if(!convert){
      for(const row of second?more:keys)functions.appendChild(keyButton(...row));
      return;
    }
    for(const [from,to,factor] of conversions){
      const name=second?to+' → '+from:from+' → '+to;
      const multiply=(from==='bar')!==second;
      const op=(multiply?'×':'÷')+factor;
      const b=keyButton(name,op);
      b.dataset.factor=factor;
      b.disabled=value===null;
      b.title='Převést celý výraz '+op;
      b.onclick=()=>{
        replace('('+input.value+')'+op);
        refocus();
      };
      functions.appendChild(b);
    }
  }
  for(const row of pad) $('.calc-pad').appendChild(keyButton(...row));
  host.querySelectorAll('[data-angle]').forEach(b=>b.onclick=()=>{
    degrees=b.dataset.angle==='deg';
    finished=false;
    paintAngles();
    preview();
    refocus();
  });
  shift.onclick=()=>{second=!second;paintFunctions();refocus()};
  units.onclick=()=>{convert=!convert;second=false;paintFunctions();refocus()};
  $('.calc-erase').onclick=()=>{history.length=0;paintHistory()};
  $('.calc-close').hidden=!close;
  if(close){
    $('.calc-close').onclick=close;
    host.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close()}});
  }
  input.addEventListener('input',()=>{finished=false;preview()});
  input.addEventListener('pointerdown',()=>{finished=false});
  input.addEventListener('keydown',e=>{
    if(e.isComposing)return;
    if(e.key==='Enter'||e.key==='='){e.preventDefault();calculate();return}
    if(e.ctrlKey||e.metaKey||e.altKey||e.key==='Shift')return;
    if(finished&&e.key.length===1){
      if(/^[+\-*/^!%×÷−]/.test(e.key))input.value='Ans';
      else input.value='';
    }
    finished=false;
  });
  send.onclick=()=>{calculate();if(value!==null)insert(value)};
  copy.onclick=async()=>{
    if(value===null)return;
    try{
      await navigator.clipboard.writeText(display(value).replace(/−/g,'-'));
      Studovna.toast('Výsledek zkopírován');
    }catch(_){
      const range=document.createRange();
      range.selectNodeContents(output);
      const selection=getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      Studovna.toast('Zkopíruj označený výsledek');
    }
  };
  paintFunctions();
  paintAngles();
  paintHistory();
  showResult();
  return {focus:refocus, setNumeric:on=>{send.hidden=!on||!insert}};
};
})();
