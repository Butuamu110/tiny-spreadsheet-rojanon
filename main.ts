import fs from'node:fs';
let V,M,Y,m,SC;
const er=c=>({e:c});
const A='#VALUE!',C='#N/A',D='#DIV/0!',E='#NUM!',H='#REF!',S='#NAME?',X='#CIRC!';
const Z=v=>typeof v==='object'&&v!==null;
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const f=Math.floor;
const J=x=>Number.isFinite(x)?x:er(E);
const N=v=>typeof v==='number'?v:v==null?0:Z(v)?v:typeof v==='boolean'?v?1:0:(m=R.exec(v))?m[2]?+m[1]/100:+m[1]:er(A);
const W=v=>(m=N(v),Z(m)?m:Math.trunc(m));
const T=v=>typeof v==='string'?v:v==null?'':Z(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15));
const B=v=>typeof v==='boolean'?v:Z(v)?v:v==null?false:typeof v==='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:er(A);
const K=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const BL=v=>typeof v==='number'?0:typeof v==='string'?'':false;
const O=(a,b)=>{if(a==null)a=BL(b);if(b==null)b=BL(a);const x=K(a),y=K(b);return x-y||(x===1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:a<b?-1:a>b?1:0)};
const L=(v,l,t)=>{let g=-1;const k=K(v);for(let i=0;i<l.length;i++){const x=l[i];if(x==null||Z(x)||K(x)!==k)continue;const o=O(x,v);if(!t){if(!o)return i}else if(t===1?o<=0:o>=0)g=i;else break}return g};
const DT=(y,mo,d)=>{const t=new Date(0);t.setUTCFullYear(y,mo,d);return t.getTime()/864e5+25569};
const CD=s=>{const t=new Date((s-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
const TK=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)|([A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(src,ok){
SC=0;
let i=0,LT=null;
const LA=()=>{if(!LT){TK.lastIndex=i;LT=TK.exec(src);if(LT)i=TK.lastIndex}return LT};
const tk=()=>{const q=LA();LT=null;return q};
const pr=()=>{
const q=tk();
if(!q)return[0,er(S)];
if(q[1])return[0,+q[1]];
if(q[2])return[0,q[2].slice(1,-1)];
if(q[3]){
const p=q[3].split(':'),g=x=>{x=x.replaceAll('$','');return[x.charCodeAt(0)-64,+x.slice(1)]},a=g(p[0]),b=g(p[1]||p[0]),c1=Math.min(a[0],b[0]),r1=Math.min(a[1],b[1]),c2=Math.max(a[0],b[0]),r2=Math.max(a[1],b[1]);
if(ok%32>=c1&&ok%32<=c2&&(ok/32|0)>=r1&&(ok/32|0)<=r2)SC=1;
return p[1]?[2,[c1,r1,c2,r2]]:[1,a[1]*32+a[0]];
}
if(q[4]){
const w=q[4].toUpperCase();
if(LA()&&LA()[5]==='('){
tk();
const ag=[];
if(!(LA()&&LA()[5]===')')){
ag.push(cm());
let n2;
while((n2=LA())&&n2[5]===','){tk();ag.push(cm())}
}
tk();
return[6,w,ag];
}
return[0,w==='TRUE'?true:w==='FALSE'?false:er(S)];
}
if(q[5]==='('){const e=cm();tk();return e}
return[0,er(S)];
};
const sg=()=>{const q=LA();let a;if(q&&'-+'.includes(q[5])){tk();a=[4,q[5],sg()]}else a=pr();let n2;while((n2=LA())&&n2[5]==='%'){tk();a=[5,a]}return a};
const bn=(nx,ops)=>()=>{
let a=nx();
for(;;){
const q=LA();
if(!q||!q[5]||!ops.includes(q[5]))return a;
tk();
a=[3,q[5],a,nx()];
}
};
let cm=sg;
for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cm=bn(cm,o);
return cm();
}
const Q=d=>d[0]===2?d[1]:d[0]===1?[d[1]%32,(d[1]/32)|0,d[1]%32,(d[1]/32)|0]:null;
const EC=(q,fn)=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const e=fn(G(r*32+c));if(e)return e}};
const G=k=>{let v=V[k];if(v!==undefined)return v;if(!M[k])return null;if(Y[k])return er(X);Y[k]=1;v=ev(M[k]);Y[k]=0;return V[k]=v==null?0:v};
function b(op,a,c){
if(op==='&'){const s=T(a);if(Z(s))return s;const t=T(c);return Z(t)?t:s+t}
if('=<>'.includes(op[0])){
if(Z(a))return a;
if(Z(c))return c;
const o=O(a,c);
return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];
}
const x=N(a);
if(Z(x))return x;
const y=N(c);
if(Z(y))return y;
if(op==='/')return y===0?er(D):J(x/y);
if(op==='^'){if(!x)return y===0?er(E):y<0?er(D):0;const p=Math.pow(x,y);return Number.isNaN(p)?er(E):J(p)}
return J(op==='+'?x+y:op==='-'?x-y:x*y);
}
const NA=(a,fn)=>{for(const x of a){const q=Q(x);if(q){const e=EC(q,v=>{if(Z(v))return v;if(typeof v==='number')fn(v)});if(e)return e}else{const v=N(ev(x));if(Z(v))return v;fn(v)}}};
const SD=(a,l)=>{
const t=T(ev(a[0]));
if(Z(t))return t;
const n=a[1]?W(ev(a[1])):1;
if(Z(n))return n;
if(n<0)return er(A);
return l?t.slice(0,n):n===0?'':t.slice(-n);
};
const PT=(a,k)=>{
const n=W(ev(a[0]));
if(Z(n))return n;
if(n<61||n>2958465)return er(E);
return CD(n)[k];
};
const VB=a=>{const v=ev(a);return Z(v)?v:v==null?er(C):v};
const F2={
SUM:[0,99,a=>{let s=0;const e=NA(a,v=>s+=v);if(e)return e;return J(s)}],
AVERAGE:[0,99,a=>{let s=0,n=0;const e=NA(a,v=>{s+=v;n++});if(e)return e;return n?J(s/n):er(D)}],
MIN:[0,99,a=>{let m=0,n=0;const e=NA(a,v=>{if(!n||v<m)m=v;n++});if(e)return e;return n?m:0}],
MAX:[0,99,a=>{let m=0,n=0;const e=NA(a,v=>{if(!n||v>m)m=v;n++});if(e)return e;return n?m:0}],
COUNT:[0,99,a=>{let n=0;for(const x of a){const q=Q(x);if(q)EC(q,v=>{if(typeof v==='number')n++});else{const v=ev(x),t=typeof v;if(t==='number'||t==='boolean')n++;else if(t==='string'&&!Z(N(v)))n++}}return n}],
IF:[2,3,a=>{const c=B(ev(a[0]));if(Z(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false}],
VLOOKUP:[3,4,a=>{const v=VB(a[0]);if(Z(v))return v;const q=Q(a[1]);if(!q)return er(A);const col=W(ev(a[2]));if(Z(col))return col;const ap=a[3]?B(ev(a[3])):true;if(Z(ap))return ap;if(col<1)return er(A);if(col>q[2]-q[0]+1)return er(H);const k=[];EC([q[0],q[1],q[0],q[3]],v=>{k.push(v)});const j=L(v,k,ap?1:0);if(j<0)return er(C);return G((q[1]+j)*32+q[0]+col-1)}],
INDEX:[2,3,a=>{const q=Q(a[0]);if(!q)return er(A);let r=W(ev(a[1]));if(Z(r))return r;let c=1;if(a[2]){c=W(ev(a[2]));if(Z(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return er(A);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return er(H);return G((q[1]+r-1)*32+q[0]+c-1)}],
MATCH:[2,3,a=>{const v=VB(a[0]);if(Z(v))return v;const q=Q(a[1]);if(!q)return er(A);let t=1;if(a[2]){t=W(ev(a[2]));if(Z(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return er(C);const l=[];EC(q,v=>{l.push(v)});const j=L(v,l,t);return j<0?er(C):j+1}],
CONCAT:[0,99,a=>{let s='';for(const x of a){const q=Q(x);if(q){const e=EC(q,v=>{const t=T(v);if(Z(t))return t;s+=t});if(e)return e}else{const t=T(ev(x));if(Z(t))return t;s+=t}}return s}],
LEFT:[1,2,a=>SD(a,1)],
RIGHT:[1,2,a=>SD(a,0)],
LEN:[1,1,a=>{const t=T(ev(a[0]));return Z(t)?t:t.length}],
DATE:[3,3,a=>{const p=a.map(x=>W(ev(x)));for(const w of p)if(Z(w))return w;const[y,mo,d]=p;if(y<1900||y>9999)return er(E);const q=y*12+(mo-1),yy=f(q/12),s=DT(yy,q-yy*12,1)+(d-1);return s<61||s>2958465?er(E):s}],
YEAR:[1,1,a=>PT(a,0)],
MONTH:[1,1,a=>PT(a,1)],
DAY:[1,1,a=>PT(a,2)],
};
const EV=[
d=>d[1],
d=>G(d[1]),
d=>er(A),
d=>b(d[1],ev(d[2]),ev(d[3])),
d=>{const x=ev(d[2]);if(d[1]==='+')return x;const y=N(x);return Z(y)?y:y===0?0:-y},
d=>{const y=N(ev(d[1]));return Z(y)?y:y/100},
d=>{const e=F2[d[1]];if(!e)return er(S);if(d[2].length<e[0]||d[2].length>e[1])return er(A);return e[2](d[2])},
];
function ev(d){return EV[d[0]](d)}
const F=v=>Z(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v==null?'0':''+v;
function Wb(t){
V=[];M={};Y={};
const Fm=[];
for(const ln of t.split('\n')){
if(!ln)continue;
const[rf,ct]=ln.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),k=r*32+c;
if(ct.charCodeAt(0)===61){const a=P(ct.slice(1),k);if(SC)V[k]=er(X);else M[k]=a;Fm.push([rf,k])}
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
