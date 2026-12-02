let fs=require('fs');
let V0={e:'#VALUE!'},V1={e:'#DIV/0!'},V2={e:'#REF!'},V3={e:'#NAME?'},V4={e:'#N/A'},V5={e:'#NUM!'},V6={e:'#CIRC!'};
let T0=()=>{throw V0};
let nn=v=>typeof v==='number';
let CL={},OD=[],RF={},GS=new Set(),T,p,P='=<>&+-*/^',Q=[1,1,1,2,3,3,4,4,5],D=864e5;
let rs=(c,r)=>String.fromCharCode(65+c)+r;
let NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let tn=v=>nn(v)?v:typeof v==='boolean'?(v?1:0):v===null?0:(m=>m?Number(m[1])/(m[2]?100:1):T0())(NR.exec(v));
let tt=v=>typeof v==='string'?v:v===null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
let tb=v=>typeof v==='boolean'?v:nn(v)?v!==0:v===null?false:/^true$/i.test(v)?true:/^false$/i.test(v)?false:T0();
let rk=v=>'nsb'.indexOf((typeof v)[0]);
let zv=v=>v===null||typeof v==='boolean'?false:nn(v)?0:'';
let cv=(x,y)=>{if(x===null)x=zv(y);if(y===null)y=zv(x);let s=rk(x),r=rk(y);if(s!==r)return s-r;if(s===0)return Math.sign(x-y);if(s===1){let m=x.toLowerCase(),n=y.toLowerCase();return m<n?-1:m>n?1:0}return+x-+y};
let bn=(o,x,y)=>{if(o==='&')return tt(x)+tt(y);if('=<>'.includes(o[0]))return{'=':k=>k===0,'<>':k=>k!==0,'<':k=>k<0,'>':k=>k>0,'<=':k=>k<=0,'>=':k=>k>=0}[o](cv(x,y));let s=tn(x),r=tn(y);if(o==='^'&&!s){if(!r)throw V5;if(r<0)throw V1}if(o==='/'&&!r)throw V1;let z=o==='+'?s+r:o==='-'?s-r:o==='*'?s*r:o==='/'?s/r:Math.pow(s,r);if(!isFinite(z))throw V5;return z};
let rc=a=>{if(!'rg'.includes(a[0]))T0();return[Math.min(a[1],a[3]),Math.min(a[2],a[4]),Math.max(a[1],a[3]),Math.max(a[2],a[4])]};
let cq=(ref,q)=>{let c=CL[ref];if(!c)return null;if('v' in c)return c.v;if(!c.done){try{c.val=ev(c.ast)}catch(e){c.val=e}c.done=true}let v=c.val;if(!q&&v&&typeof v==='object')throw v;return v};
let co=(a,q)=>{let r=rc(a),o=[];for(let y=r[1];y<=r[3];y++)for(let x=r[0];x<=r[2];x++)o.push(cq(rs(x,y),q));return o};
let lk=(v,cs,ty)=>{let b=-1;for(let i=0;i<cs.length;i++){let c=cs[i];if(typeof c!==typeof v)continue;let d=cv(c,v);if(!ty){if(d===0)return i}else{if(ty>0?d>0:d<0)break;b=i}}return b};
let tk=s=>{let t=[],m,R=/\s+|"(?:[^"]|"")*"|(\d+(?:\.\d+)?)|\$?([A-Z])\$?(\d+)|([A-Z]+)|<>|<=|>=|./gi;while(m=R.exec(s)){let x=m[0];if(x[0]==='"')t.push(['v',x.slice(1,-1).replace(/""/g,'"')]);else if(m[1])t.push(['v',+x]);else if(m[2])t.push(['r',(m[2].charCodeAt(0)&31)-1,+m[3]]);else if(m[4])t.push(['w',x.toUpperCase()]);else if(x[0]<=' ')continue;else t.push(['o',x])}return t};
let nx=()=>T[p++];let is=c=>{let t=T[p];return t&&t[0]==='o'&&t[1]===c};
let pr=()=>{let t=nx();if(!t)return['c','',[]];if(t[0]==='v')return['v',t[1]];if(t[0]==='r'){let u=is(':')?(nx(),nx()):0;if(u){let g=['g',t[1],t[2],u[1],u[2]],q=rc(g);for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)GS.add(rs(c,r));return g}return GS.add(rs(t[1],t[2])),['r',t[1],t[2],t[1],t[2]]}if(t[0]==='w'){if(is('(')){nx();let a=[];if(!is(')')){do{a.push(ex(0))}while(is(',')&&nx())}nx();return['c',t[1],a]}if(t[1]==='TRUE'||t[1]==='FALSE')return['v',t[1]==='TRUE'];return['c',t[1],[]]}if(t[0]==='o'&&t[1]==='('){let e=ex(0);nx();return e}return['c','',[]]};
let un=()=>{if(is('-')||is('+')){let o=nx()[1];return['u',o,un()]}let n=pr();while(is('%')){nx();n=['u','%',n]}return n};
let ex=m=>{let l=un(),t,b;while((t=T[p])&&t[0]==='o'&&(b=Q[P.indexOf(t[1][0])])>=m){nx();l=['2',t[1],l,ex(b+1)]}return l};
let cf=(f,A)=>{let g='IF23LEFT12RIGHT12LEN11DATE33YEAR11MONTH11DAY11VLOOKUP34INDEX23MATCH23'.match(f+'(\\d)(\\d)');if(g&&(A.length<g[1]||A.length>g[2]))T0();let ai=i=>Math.trunc(tn(ev(A[i])));switch(f){
case'IF':{let b=tb(ev(A[0]));return b?ev(A[1]):A[2]?ev(A[2]):false}
case'SUM':case'AVERAGE':case'MIN':case'MAX':{let ns=[];for(let a of A)for(let x of'rg'.includes(a[0])?co(a):[tn(ev(a))])if(nn(x))ns.push(x);if(f==='SUM'||f==='AVERAGE'){let s=0;for(let x of ns)s+=x;if(!isFinite(s))throw V5;if(f==='SUM')return s;if(!ns.length)throw V1;return s/ns.length}return ns.length?(f==='MIN'?Math.min(...ns):Math.max(...ns)):0}
case'COUNT':{let c=0;for(let a of A){if('rg'.includes(a[0])){for(let v of co(a,1))if(nn(v))c++}else{let v;try{v=ev(a)}catch(e){continue}if(v!==null&&(nn(v)||typeof v!=='string'||NR.test(v)))c++}}return c}
case'CONCAT':{let s='';for(let a of A)s+='rg'.includes(a[0])?co(a).map(tt).join(''):tt(ev(a));return s}
case'LEFT':case'RIGHT':{let s=tt(ev(A[0])),n=1;if(A[1])n=ai(1);if(n<0)T0();return f==='LEFT'?s.slice(0,n):n?s.slice(-n):''}
case'LEN':return tt(ev(A[0])).length;
case'DATE':{let y=ai(0),m=ai(1),d=ai(2);let s=(Date.UTC(y,m-1,d)+25569*D)/D;if(!(s>=61&&s<=2958465))throw V5;return s}
case'YEAR':case'MONTH':case'DAY':{let s=ai(0);if(s<61||s>2958465)throw V5;let q=new Date((s-25569)*D);return f==='YEAR'?q.getUTCFullYear():f==='MONTH'?q.getUTCMonth()+1:q.getUTCDate()}
case'VLOOKUP':{let v=ev(A[0]);if(v===null)throw V4;let t=A[1],q=rc(t),c=ai(2),ap=A[3]?tb(ev(A[3])):true;if(c<1)T0();if(c>q[2]-q[0]+1)throw V2;let i=lk(v,co(['g',q[0],q[1],q[0],q[3]],1),ap?1:0);if(i<0)throw V4;return cq(rs(q[0]+c-1,q[1]+i))}
case'INDEX':{let t=A[0],q=rc(t),h=q[3]-q[1]+1,w=q[2]-q[0]+1,row,col;if(!A[2]){let n=ai(1),b=h===1&&w>1;row=b?1:n;col=b?n:1}else{row=ai(1);col=ai(2)}if(row<1||col<1)T0();if(row>h||col>w)throw V2;return cq(rs(q[0]+col-1,q[1]+row-1))}
case'MATCH':{let v=ev(A[0]);if(v===null)throw V4;let t=A[1];if(!'rg'.includes(t[0]))T0();let ty=A[2]?Math.sign(ai(2)):1;let q=rc(t);if((q[3]-q[1])*(q[2]-q[0]))throw V4;let i=lk(v,co(t,1),ty);if(i<0)throw V4;return i+1}
default:throw V3}};
let ev=n=>{let k=n[0];if(k==='v')return n[1];if(k==='r')return cq(rs(n[1],n[2]));if(k==='g')T0();if(k==='u'){let v=ev(n[2]);return n[1]==='+'?v:n[1]==='-'?-tn(v):tn(v)/100}if(k==='2')return bn(n[1],ev(n[2]),ev(n[3]));return cf(n[1],n[2])};
let rc2=(x,t,s)=>x===t||!s.has(x)&&s.add(x)&&(RF[x]||[]).some(y=>rc2(y,t,s));
let lb=txt=>{CL={};OD=[];RF={};txt.replace(/^([A-Z]\d+)\t(.*)$/gm,(m,ref,ct)=>{if(ct[0]==='='){CL[ref]={f:ct.slice(1)};OD.push(ref)}else{let v=ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;CL[ref]={v}}});for(let ref of OD){T=tk(CL[ref].f);p=0;GS.clear();CL[ref].ast=ex(0);RF[ref]=[...GS]}for(let ref of OD)if(RF[ref].some(y=>rc2(y,ref,new Set())))CL[ref]={val:V6,done:true};};
let fm=v=>v===null?'0':nn(v)?''+v:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):v.e;
for(let k=0;++k<11;){let id='i'+('00'+k).slice(-3),i='/input/'+id,o='/output/'+id;lb(fs.readFileSync(i+'/workbook.txt','utf8'));fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',OD.map(ref=>ref+'\t'+fm(cq(ref,1))).join('\n')+'\n')};
