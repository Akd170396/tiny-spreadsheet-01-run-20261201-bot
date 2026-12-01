import fs from'node:fs';
const I='/input',O='/output';
const E=c=>({e:c}),e=v=>v&&typeof v=='object',TR=Math.trunc,D0=-22091616e5;
const TH=c=>{throw E(c)};
const SC=s=>{if(s<61||s>2958465)TH('#NUM!');return s};
const N=v=>{if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;let s=v.trim();const p=s.endsWith('%'),n=Number(p?s.slice(0,-1):s);return!s||n!=n?E('#VALUE!'):p?n/100:n};
const W=v=>{const t=N(v);if(e(t))throw t;return t};
const T=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>{if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===null)return false;return{true:true,false:false}[v.toLowerCase()]??E('#VALUE!')};
const Y=v=>{const b=B(v);if(e(b))throw b;return b};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function C(a,b){const z=v=>[0,'',false][rk(v)];a=a??z(b);b=b??z(a);const x=rk(a),d=x-rk(b);if(d)return d<0?-1:1;const p=x==1?a.toLowerCase():a,q=x==1?b.toLowerCase():b;return p<q?-1:p>q?1:0}
let TA=[],j=0;
const TK=s=>s.match(/"([^"]|"")*"|\$?[A-Za-z]\$?\d+|[A-Za-z]+|\d*\.?\d+|<=|>=|<>|[<>=&+*/^%(),:-]/g);
const OP={'<=':1,'>=':1,'<>':1,'=':1,'<':1,'>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ex(p){let l=un();for(;;){const o=TA[j],q=OP[o];if(!q||q<=p)break;j++;l=['b',o,l,ex(q)]}return l}
function un(){const t=TA[j];if(t=='-'||t=='+'){j++;return[t=='-'?'g':'p',un()]}let x=pr();while(TA[j]=='%'){j++;x=['%',x]}return x}
const RC=t=>(t=t.replaceAll('$',''),[t.charCodeAt(0)-65,+t.slice(1)]);
function pr(){const t=TA[j++];
if(t=='('){const x=ex(0);j++;return x}
if(t[0]=='"')return['s',t.slice(1,-1).replaceAll('""','"')];
if(t=='TRUE'||t=='FALSE')return['l',t=='TRUE'];
if(/^\$?[A-Za-z]\$?\d+$/.test(t)){const a=RC(t);RF.push(K(a[0],a[1]));if(TA[j]==':'){j++;const b=RC(TA[j++]);for(let r=a[1];r<=b[1];r++)for(let q=a[0];q<=b[0];q++)RF.push(K(q,r));return['R',a[0],a[1],b[0],b[1]]}return['r',a[0],a[1],a[0],a[1]]}
if(/^[A-Za-z]+$/.test(t)){if(TA[j]=='('){j++;const g=[];while(TA[j]!=')'){g.push(ex(0));if(TA[j]==',')j++}j++;return['c',t.toUpperCase(),g]}return['n']}
return['v',+t]}
let L,F,M,CY,G,RF;
const K=(c,r)=>c*1000+r;
const lit=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s==+s?+s:s;
function X(k){if(L.has(k))return L.get(k);if(!F.has(k))return null;let v=M.get(k);if(v===undefined){try{v=CY.has(k)?E('#CIRC!'):ev(F.get(k))}catch(er){v=er}M.set(k,v)}if(e(v))throw v;return v}
const CK=(c,r)=>{try{return X(K(c,r))}catch{return null}};
const H=n=>n[0]=='r'||n[0]=='R'?n.slice(1):null;
function Z(a,f){for(const x of a){const b=H(x);if(b){for(let r=b[1];r<=b[3];r++)for(let c=b[0];c<=b[2];c++)f(X(K(c,r)),1)}else f(ev(x),0)}}
function ev(n){switch(n[0]){
case'v':case's':case'l':return n[1];
case'r':return X(K(n[1],n[2]));
case'R':TH('#VALUE!');
case'n':TH('#NAME?');
case'g':{const x=W(ev(n[1]));return x==0?0:-x}
case'p':return ev(n[1]);
case'%':return W(ev(n[1]))/100;
case'b':return bin(n);
case'c':return call(n[1],n[2])}}
function bin(n){const o=n[1],l=ev(n[2]),r=ev(n[3]);
if(o=='&')return T(l)+T(r);
if(OP[o]==1){const d=C(l,r);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
const a=W(l),b=W(r),x=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?b==0?TH('#DIV/0!'):a/b:a==0?b==0?TH('#NUM!'):b<0?TH('#DIV/0!'):0:Math.pow(a,b);
if(!isFinite(x))TH('#NUM!');return x}
function V(v,b,ty,fc){const k=rk(v),w=fc?1:b[2]-b[0]+1,n=w*(b[3]-b[1]+1);let keep=-1;
for(let i=0;i<n;i++){const c=CK(b[0]+i%w,b[1]+(i/w|0));if(c===null||rk(c)!=k)continue;const d=C(v,c);
if(ty==0&&d==0)return i;if(ty&&d*ty<0)break;if(ty)keep=i}return keep}
function P(a,mode){let s=0,n=0,mn=1/0,mx=-1/0;
Z(a,(v,rf)=>{if(rf&&typeof v!='number')return;const t=W(v);s+=t;n++;if(t<mn)mn=t;if(t>mx)mx=t});
if(mode<2&&!isFinite(s))TH('#NUM!');
return mode==0?s:mode==1?n?s/n:TH('#DIV/0!'):mode==2?(n?mn:0):n?mx:0}
function Q(a){let n=0;for(const x of a){const b=H(x);
if(b){for(let r=b[1];r<=b[3];r++)for(let c=b[0];c<=b[2];c++)if(typeof CK(c,r)=='number')n++}
else{let v;try{v=ev(x)}catch{}const t=typeof v;if(t=='number'||t=='boolean'||t=='string'&&!e(N(v)))n++}}return n}
function R(a){let s='';Z(a,v=>{s+=T(v)});return s}
const NA=x=>TR(W(ev(x)));
const MD={SUM:0,AVERAGE:1,MIN:2,MAX:3};
function LK(a,mt){const v=ev(a[0]);if(v===null)TH('#N/A');const b=H(a[1]);if(!b)TH('#VALUE!');
if(mt){const ty=a.length>2?Math.sign(NA(a[2])):1;if((b[3]-b[1])*(b[2]-b[0])>0)TH('#N/A');const ix=V(v,b,ty,0);if(ix<0)TH('#N/A');return ix+1}
const cn=NA(a[2]);const ap=a.length>3?Y(ev(a[3])):true;if(cn<1)TH('#VALUE!');if(cn>b[2]-b[0]+1)TH('#REF!');const ix=V(v,b,ap,1);if(ix<0)TH('#N/A');return X(K(b[0]+cn-1,b[1]+ix))}
function call(nm,a){if(nm in MD)return P(a,MD[nm]);switch(nm){
case'COUNT':return Q(a);
case'CONCAT':return R(a);
case'IF':{const b=Y(ev(a[0]));if(b)return ev(a[1]);return a.length>2?ev(a[2]):false}
case'VLOOKUP':return LK(a,0);
case'MATCH':return LK(a,1);
case'INDEX':{const b=H(a[0]);if(!b)TH('#VALUE!');let row=NA(a[1]),col=NA(a[2]??['v',1]);if(a.length==2&&b[3]==b[1]&&b[2]>b[0]){col=row;row=1}if(row<1||col<1)TH('#VALUE!');if(row>b[3]-b[1]+1||col>b[2]-b[0]+1)TH('#REF!');return X(K(b[0]+col-1,b[1]+row-1))}
case'LEFT':case'RIGHT':{const s=T(ev(a[0]));const n=a.length>1?NA(a[1]):1;if(n<0)TH('#VALUE!');return nm=='LEFT'?s.slice(0,n):s.slice(-n||1/0)}
case'LEN':return T(ev(a[0])).length;
case'DATE':{const[y,m,d]=a.map(NA);if(y<1900||y>9999)TH('#NUM!');return SC((Date.UTC(y,m-1,d)-D0)/864e5|0)}
case'YEAR':case'MONTH':case'DAY':{const s=SC(TR(W(ev(a[0]))));const d=new Date(D0+s*864e5);return nm=='YEAR'?d.getUTCFullYear():nm=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
}TH('#NAME?')}
const fmt=v=>v===null?'0':e(v)?v.e:typeof v=='number'?''+v:typeof v=='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v);
function run(txt){L=new Map();F=new Map();M=new Map();CY=new Set();G=new Map();
for(const ln of txt.split('\n')){if(!ln)continue;const[rf,ct]=ln.split('\t');const k=K(rf.charCodeAt(0)-65,+rf.slice(1));
if(ct[0]=='='){TA=TK(ct.slice(1));j=0;RF=[];F.set(k,ex(0));G.set(k,RF)}else L.set(k,lit(ct))}
for(const u of F.keys()){const seen=new Set(),st=[...G.get(u)];while(st.length){const v=st.pop();if(v==u){CY.add(u);continue}if(seen.has(v))continue;seen.add(v);for(const w of G.get(v)||[])st.push(w)}}
let o='';for(const k of F.keys()){let v;try{v=X(k)}catch(er){v=er}o+=String.fromCharCode(65+(k/1000|0))+(k%1000)+'\t'+fmt(v)+'\n'}return o}
for(const id of fs.readdirSync(I)){const o=run(fs.readFileSync(I+'/'+id+'/workbook.txt')+'');fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',o)}
