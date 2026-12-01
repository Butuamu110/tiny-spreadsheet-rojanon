import fs from'node:fs';
let V,M,Y,m,SC;
const er=c=>({e:c});
const th=e=>{throw e};
const A='#VALUE!',C='#N/A',D='#DIV/0!',E='#NUM!',H='#REF!',S='#NAME?',X='#CIRC!';
const Z=v=>v&&typeof v==='object';
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const f=Math.floor;
const J=x=>Number.isFinite(x)?x:th(er(E));
const N=v=>Z(v)?th(v):typeof v==='number'?v:v==null?0:typeof v==='boolean'?v?1:0:(m=R.exec(v))?m[2]?+m[1]/100:+m[1]:th(er(A));
const W=v=>Math.trunc(N(v));
const T=v=>Z(v)?th(v):typeof v==='string'?v:v==null?'':typeof v==='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15));
const B=v=>Z(v)?th(v):typeof v==='boolean'?v:v==null?false:typeof v==='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:th(er(A));
const K=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const BL=v=>typeof v==='number'?0:typeof v==='string'?'':false;
const O=(a,b)=>{if(a==null)a=BL(b);if(b==null)b=BL(a);const x=K(a),y=K(b);return x-y||(x===1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:a<b?-1:a>b?1:0)};
const L=(v,l,t)=>{let g=-1;const k=K(v);for(let i=0;i<l.length;i++){const x=l[i];if(x==null||Z(x)||K(x)!==k)continue;const o=O(x,v);if(!t){if(!o)return i}else if(t===1?o<=0:o>=0)g=i;else break}return g};
const DT=(y,mo,d)=>{const t=new Date(0);t.setUTCFullYear(y,mo,d);return t.getTime()/864e5+25569};
const CD=s=>{const t=new Date((s-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
const TK=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(src,ok){
SC=0;
let i=0;
const LA=()=>{TK.lastIndex=i;return TK.exec(src)};
const tk=()=>{const q=LA();if(q)i=TK.lastIndex;return q};
const pr=()=>{
const q=tk();
if(!q)return()=>th(er(S));
if(q[1]){const v=+q[1];return()=>v}
if(q[2]){const v=q[2].slice(1,-1);return()=>v}
if(q[3]){
const p=q[3].split(':'),g=x=>{x=x.replaceAll('$','');return[x.charCodeAt(0)-64,+x.slice(1)]},a=g(p[0]),b=g(p[1]||p[0]),c1=Math.min(a[0],b[0]),r1=Math.min(a[1],b[1]),c2=Math.max(a[0],b[0]),r2=Math.max(a[1],b[1]);
if(ok%32>=c1&&ok%32<=c2&&(ok/32|0)>=r1&&(ok/32|0)<=r2)SC=1;
const k=a[1]*32+a[0],t=()=>p[1]?th(er(A)):G(k);t.r=p[1]?[c1,r1,c2,r2]:[a[0],a[1],a[0],a[1]];return t;
}
if(q[4]){
const w=q[4].toUpperCase();
if(LA()?.[5]==='('){
tk();
const ag=[];
if(LA()?.[5]!==')')do ag.push(cm());while(LA()?.[5]===','&&tk());
tk();
return()=>{const e=F2[w];if(!e)th(er(S));if(ag.length<e[0]||ag.length>e[1])th(er(A));return e[2](ag)};
}
return()=>w==='TRUE'?true:w==='FALSE'?false:th(er(S));
}
if(q[5]==='('){const e=cm();tk();return e}
return()=>th(er(S));
};
const sg=()=>{let a;if('-+'.includes(LA()?.[5])){const o=tk()[5],p=sg();a=o==='+'?p:()=>{const y=N(p());return y===0?0:-y}}else a=pr();while(LA()?.[5]==='%'){tk();const p=a;a=()=>N(p())/100}return a};
const bn=(n,o)=>()=>{let a=n();for(;o.includes(LA()?.[5]);){const x=tk()[5],r=n(),p=a;a=()=>b(x,p(),r())}return a};
let cm=sg;
for(const o of['^','*/','+-','&','=<> < > <= >='])cm=bn(cm,o);
return cm();
}
const EC=(q,fn)=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const e=fn(G(r*32+c));if(e)return e}};
const G=k=>{let v=V[k];if(v!==undefined)return v;if(!M[k])return null;if(Y[k])return er(X);Y[k]=1;try{v=M[k]()}catch(e){v=e}Y[k]=0;return V[k]=v==null?0:v};
function b(o,a,c){
if(o==='&')return T(a)+T(c);
if('=<>'.includes(o[0])){if(Z(a))th(a);if(Z(c))th(c);const w=O(a,c);return{'=':w===0,'<>':w!==0,'<':w<0,'>':w>0,'<=':w<=0,'>=':w>=0}[o]}
const x=N(a),y=N(c);
if(o==='/')return y===0?th(er(D)):J(x/y);
if(o==='^'){if(!x)return y===0?th(er(E)):y<0?th(er(D)):0;const p=Math.pow(x,y);return Number.isNaN(p)?th(er(E)):J(p)}
return J(o==='+'?x+y:o==='-'?x-y:x*y);
}
const NA=(a,fn)=>{for(const x of a){const q=x.r;if(q)EC(q,v=>{if(Z(v))throw v;if(typeof v==='number')fn(v)});else fn(N(x()))}};
const SD=(a,l)=>{
const t=T(a[0]());
const n=a[1]?W(a[1]()):1;
if(n<0)th(er(A));
return l?t.slice(0,n):n===0?'':t.slice(-n);
};
const PT=(a,k)=>{
const n=W(a[0]());
if(n<61||n>2958465)th(er(E));
return CD(n)[k];
};
const VB=a=>{const v=a();if(Z(v))th(v);return v==null?th(er(C)):v};
const F2={
SUM:[0,99,a=>{let s=0;NA(a,v=>s+=v);return J(s)}],
AVERAGE:[0,99,a=>{let s=0,n=0;NA(a,v=>{s+=v;n++});return n?J(s/n):th(er(D))}],
MIN:[0,99,a=>{let m=0,n=0;NA(a,v=>{if(!n||v<m)m=v;n++});return n?m:0}],
MAX:[0,99,a=>{let m=0,n=0;NA(a,v=>{if(!n||v>m)m=v;n++});return n?m:0}],
COUNT:[0,99,a=>{let n=0;for(const x of a){const q=x.r;if(q)EC(q,v=>{if(typeof v==='number')n++});else{let v;try{v=x()}catch(e){continue}const t=typeof v;if(t==='number'||t==='boolean')n++;else if(t==='string'&&R.test(v))n++}}return n}],
IF:[2,3,a=>{const c=B(a[0]());return c?a[1]():a[2]?a[2]():false}],
VLOOKUP:[3,4,a=>{const v=VB(a[0]);const q=a[1].r;if(!q)th(er(A));const col=W(a[2]());const ap=a[3]?B(a[3]()):true;if(col<1)th(er(A));if(col>q[2]-q[0]+1)th(er(H));const k=[];EC([q[0],q[1],q[0],q[3]],v=>{k.push(v)});const j=L(v,k,ap?1:0);if(j<0)th(er(C));return G((q[1]+j)*32+q[0]+col-1)}],
INDEX:[2,3,a=>{const q=a[0].r;if(!q)th(er(A));let r=W(a[1]());let c=1;if(a[2]){c=W(a[2]())}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)th(er(A));if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)th(er(H));return G((q[1]+r-1)*32+q[0]+c-1)}],
MATCH:[2,3,a=>{const v=VB(a[0]);const q=a[1].r;if(!q)th(er(A));let t=1;if(a[2]){t=W(a[2]());t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])th(er(C));const l=[];EC(q,v=>{l.push(v)});const j=L(v,l,t);return j<0?th(er(C)):j+1}],
CONCAT:[0,99,a=>{let s='';for(const x of a){const q=x.r;if(q)EC(q,v=>{s+=T(v)});else s+=T(x())}return s}],
LEFT:[1,2,a=>SD(a,1)],
RIGHT:[1,2,a=>SD(a,0)],
LEN:[1,1,a=>T(a[0]()).length],
DATE:[3,3,a=>{const p=a.map(x=>W(x()));const[y,mo,d]=p;if(y<1900||y>9999)th(er(E));const q=y*12+(mo-1),yy=f(q/12),s=DT(yy,q-yy*12,1)+(d-1);return s<61||s>2958465?th(er(E)):s}],
YEAR:[1,1,a=>PT(a,0)],
MONTH:[1,1,a=>PT(a,1)],
DAY:[1,1,a=>PT(a,2)],
};
const F=v=>Z(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v==null?'0':''+v;
function Wb(t){
V=[];M={};Y={};
const Fm=[];
for(const ln of t.split('\n')){
if(!ln)continue;
const[rf,ct]=ln.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),k=r*32+c;
if(ct[0]==='='){const a=P(ct.slice(1),k);if(SC)V[k]=er(X);else M[k]=a;Fm.push([rf,k])}
else V[k]=ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
}
let o='';
for(const[rf,k]of Fm)o+=rf+'\t'+F(G(k))+'\n';
return o;
}
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',U=e.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(I)){
let t;
try{t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')}catch{continue}
fs.mkdirSync(U+'/'+id,{recursive:true});
fs.writeFileSync(U+'/'+id+'/values.txt',Wb(t));
}
