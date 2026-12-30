// Servidor local de teste: serve index.html, monta api/room.js e simula o Redis REST (só os comandos usados).
const http=require('http'),fs=require('fs');
const store=new Map(),lists=new Map();
function cmd(c){const [op,...a]=c;switch(op.toUpperCase()){
 case 'SET':{const nx=a.includes('NX'),xx=a.includes('XX');if(nx&&store.has(a[0]))return null;if(xx&&!store.has(a[0]))return null;store.set(a[0],a[1]);return 'OK';}
 case 'GET':return store.has(a[0])?store.get(a[0]):null;
 case 'LLEN':return (lists.get(a[0])||[]).length;
 case 'LINDEX':return (lists.get(a[0])||[])[+a[1]]??null;
 case 'LRANGE':{const l=lists.get(a[0])||[];return l.slice(+a[1],+a[2]+1);}
 case 'RPUSH':{const l=lists.get(a[0])||[];l.push(a[1]);lists.set(a[0],l);return l.length;}
 case 'EXPIRE':return 1;default:throw new Error('cmd '+op);}}
const redis=http.createServer((q,r)=>{let b='';q.on('data',d=>b+=d);q.on('end',()=>{const cs=JSON.parse(b);r.setHeader('content-type','application/json');r.end(JSON.stringify(cs.map(c=>{try{return {result:cmd(c)};}catch(e){return {error:e.message};}})));});}).listen(0,()=>{
 process.env.UPSTASH_REDIS_REST_URL='http://127.0.0.1:'+redis.address().port;process.env.UPSTASH_REDIS_REST_TOKEN='x';
 const handler=require('../api/room.js');
 const app=http.createServer((q,r)=>{const u=new URL(q.url,'http://x');
  if(u.pathname==='/api/room'){let b='';q.on('data',d=>b+=d);q.on('end',()=>{q.query=Object.fromEntries(u.searchParams);q.body=b?JSON.parse(b):{};
   r.status=c=>{r.statusCode=c;return r;};r.json=o=>{r.setHeader('content-type','application/json');r.end(JSON.stringify(o));};handler(q,r);});}
  else{r.setHeader('content-type','text/html; charset=utf-8');r.end(fs.readFileSync(__dirname+'/../index.html'));}
 }).listen(+process.env.PORT||3111,()=>console.log('http://127.0.0.1:'+app.address().port));
});
