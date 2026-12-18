/* Run from the repository root with: node --test tools/test_calculator.js */
const test=require('node:test');
const assert=require('node:assert/strict');
global.Studovna={};
require('../engine/calculator-math.js');
const {calculate}=Studovna;

function close(expression,expected,options){
  const actual=calculate(expression,options);
  assert.ok(Math.abs(actual-expected)<=Math.max(1,Math.abs(expected))*1e-12,
    expression+' gave '+actual+', expected '+expected);
}

test('decimal separators, digit grouping, exponents and implicit products',()=>{
  close('0,5 + .25 + 2,5e−1',1);
  close('27 648 + 65\u202f535',93183);
  close('1 ÷ 2E−5',50000);
  close('2π + 2(3+1)(1+2)',2*Math.PI+24);
  close('Ans × 3',1,{ans:1/3});
});

test('operator precedence, signed powers and postfix operations',()=>{
  close('2 + 3 × 4 − 10 ÷ 2',9);
  close('−2^2',-4);
  close('(-2)²',4);
  close('2^3^2',512);
  close('2^-3',0.125);
  close('5! / 3! + 0!',21);
  close('24 × 30%',7.2);
});

test('trigonometric, inverse, logarithmic and root functions',()=>{
  close('sin(30)+cos(60)',1);
  close('tan(π/4)',1,{degrees:false});
  close('asin(1)+acos(1)+atan(1)',135);
  close('acos(-1)',Math.PI,{degrees:false});
  close('ln(e)+log(100)+log2(8)',6);
  close('√(49)+∛(-8)+abs(-2)',7);
  close('sinh(0)+cosh(0)+tanh(0)',1);
  assert.equal(calculate('cos(90)'),0);
});

test('industrial automation calculations',()=>{
  close('6×10^5×π×(40÷2000)^2',753.9822368615504);
  close('6e5*pi*((40/1000)^2-(16/1000)^2)/4',633.3450789637023);
  close('60×50÷2',1500);
  close('(1500−1440)÷1500×100',4);
  close('round(7,5/10*(2^12-1))',3071);
  close('(12-4)/16*150-50',25);
  close('exp(-5/20)*100',77.8800783071405);
  close('0,6*(π/2*20/2+1)',10.02477796076938);
});

test('invalid input, non-real answers and executable text are rejected',()=>{
  for(const s of ['','()','1+','1.2.3','2 3','2E','2E−','1/0','0/0','sqrt(-1)','log(0)',
    'tan(90)','(-1)!','171!','2,5!','10^999','(1+2','1+2)','constructor(1)','toString(5)',
    'Math.PI','1;throw 5','eval(1)','x=1','('.repeat(513)])assert.throws(()=>calculate(s),s);
});
