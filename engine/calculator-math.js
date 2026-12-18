/* Studovna.calculate(expression, {degrees, ans}) – finite real arithmetic.
   Only the tokens and functions below are accepted. Input is never JavaScript. */
(()=>{
const unary={
  sqrt:Math.sqrt, cbrt:Math.cbrt, abs:Math.abs, exp:Math.exp,
  ln:Math.log, log:Math.log10, log10:Math.log10, log2:Math.log2,
  sinh:Math.sinh, cosh:Math.cosh, tanh:Math.tanh,
  asinh:Math.asinh, acosh:Math.acosh, atanh:Math.atanh,
  round:Math.round, floor:Math.floor, ceil:Math.ceil, sign:Math.sign
};
function finite(x){
  if(Number.isNaN(x))throw Error('Mimo definiční obor');
  if(!Number.isFinite(x))throw Error('Výsledek není konečné číslo');
  return x;
}
function factorial(n){
  if(!Number.isInteger(n)||n<0||n>170)throw Error('Faktoriál vyžaduje celé číslo od 0 do 170');
  let r=1;
  for(let i=2;i<=n;i++)r*=i;
  return r;
}
function apply(name,x,degrees){
  if(Object.hasOwn(unary,name))return unary[name](x);
  const unit=degrees?Math.PI/180:1;
  // Handle exact quarter turns without rounding small, nonzero angles to zero.
  const turns=x/(degrees?90:Math.PI/2);
  const quadrant=Number.isSafeInteger(turns)?(turns%4+4)%4:null;
  switch(name){
    case 'sin':return quadrant===null?Math.sin(x*unit):[0,1,0,-1][quadrant];
    case 'cos':return quadrant===null?Math.cos(x*unit):[1,0,-1,0][quadrant];
    case 'tan':
      if(quadrant===1||quadrant===3)throw Error('Tangens není pro tento úhel definován');
      return quadrant===null?Math.tan(x*unit):0;
    case 'asin':return Math.asin(x)/unit;
    case 'acos':return Math.acos(x)/unit;
    case 'atan':return Math.atan(x)/unit;
    default:throw Error('Neznámá funkce');
  }
}
Studovna.calculate=(expression,{degrees=true,ans=0}={})=>{
  if(expression.length>512)throw Error('Výraz je příliš dlouhý');
  if(/\dE[+−-]?$/.test(expression))throw Error('Doplň exponent');
  const source=expression.toLowerCase().replace(/,/g,'.').replace(/[×·⋅]/g,'*')
    .replace(/÷/g,'/').replace(/−/g,'-').replace(/²/g,'^2').replace(/³/g,'^3')
    .replace(/√/g,'sqrt').replace(/∛/g,'cbrt').replace(/\*\*/g,'^')
    .replace(/(\d)[ \u00a0\u202f\u2009](?=\d{3}(?!\d))/g,'$1');
  const tokens=source.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[a-z]+\d*|\S/g)||[];
  const constants={pi:Math.PI,'π':Math.PI,e:Math.E,ans};
  let pos=0;
  const peek=()=>tokens[pos];
  function take(t){
    if(peek()!==t)return false;
    pos++;
    return true;
  }
  function primary(){
    const t=tokens[pos++];
    if(t===undefined)throw Error('Doplň výraz');
    if(/^[\d.]/.test(t)&&t!=='.')return finite(Number(t));
    if(Object.hasOwn(constants,t))return finite(constants[t]);
    if(t!=='('){
      if(!/^[a-z]/.test(t))throw Error('Zkontroluj zápis výrazu');
      if(!take('('))throw Error('Očekávám funkci se závorkou');
    }
    const value=sum();
    if(!take(')'))throw Error('Chybí uzavírací závorka');
    return t==='('?value:finite(apply(t,value,degrees));
  }
  // Powers bind more tightly than a leading sign, and associate to the right.
  function power(){
    if(take('-'))return -power();
    if(take('+'))return power();
    let x=primary();
    while(peek()==='!'||peek()==='%')x=tokens[pos++]==='!'?factorial(x):x/100;
    return take('^')?finite(x**power()):x;
  }
  function product(){
    let x=power();
    while(peek()){
      if(take('/')){
        const y=power();
        if(y===0)throw Error('Nulou nelze dělit');
        x=finite(x/y);
      }else if(take('*')||/^[a-zπ(]/.test(peek()))x=finite(x*power());
      else break;
    }
    return x;
  }
  function sum(){
    let x=product();
    while(peek()==='+'||peek()==='-')x=finite(tokens[pos++]==='+'?x+product():x-product());
    return x;
  }
  const value=sum();
  if(pos!==tokens.length)throw Error('Zkontroluj zápis výrazu');
  return value===0?0:value;
};
})();
