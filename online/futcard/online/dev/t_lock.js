const E=require('./engine_net.js');const {Game,AI,makeNet,netSetup,ABIL}=E;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function run(seed,uni){
 const shared=[];
 const mkio=lat=>({pull:async since=>{await sleep(lat);return shared.slice(since);},post:async(n,v)=>{await sleep(lat);if(shared.length===n)shared.push(v);else if(shared.length>n&&JSON.stringify(shared[n])!==JSON.stringify(v))throw new Error('conflict at '+n);}});
 const out=[];
 const draftAI={pick:(pool,taken)=>pool.filter(a=>!taken.includes(a))[Math.floor(Math.random()*(pool.length-taken.length))]};
 await Promise.all([0,1].map(async seat=>{
  const local={...AI,P:AI.PN};for(const k of ['setup','counterChoice','extraMove','confirm','headerChoice','swapChoice','turn','pay','react','pickSquare']){const f=AI[k];local[k]=async function(g,...a){const sv=g.rand;g.rand=Math.random;try{return await f.call(this,g,...a);}finally{g.rand=sv;}};}
  const S=makeNet(mkio(seat?1:3),seat,local,5);
  const {first,pool,grand}=netSetup(seed);const picks=[[],[]];let turn=first;
  for(let k=0;k<10;k++){const who=turn;
   const a=await S.decide(who,async()=>{const taken=[...picks[0],...picks[1]];const av=pool.filter(x=>!taken.includes(x));return av[Math.floor(Math.random()*av.length)];},x=>x,x=>x);
   picks[who].push(a);turn=1-turn;}
  E.setME(seat);E.setTEAM(seat?['Oponente','Você']:['Você','Oponente']);
  const g=new Game([S.ctrl,S.ctrl],{rand:grand});g.uniques=uni;g.setTeams(picks);
  await g.run(undefined,300);
  out.push({seat,score:g.score,turnNo:g.turnNo,hands:g.hand,logs:g.logs.length,rolls:JSON.stringify(g.rolls),nlog:S.log.length,n:S.n,over:g.over});
 }));
 const [a,b]=out;const eq=JSON.stringify({...a,seat:0})===JSON.stringify({...b,seat:0});
 return {eq,a,b,moves:shared.length};
}
(async()=>{let bad=0;for(let i=0;i<6;i++){const r=await run(1000+i*17,i%3!==0);
 console.log(i,r.eq?'SYNC':'DESYNC',JSON.stringify(r.a.score),'turns',r.a.turnNo,'moves',r.moves,'over',r.a.over);if(!r.eq){bad++;console.log(JSON.stringify(r.a).slice(0,300));console.log(JSON.stringify(r.b).slice(0,300));}}
 console.log(bad?'FAIL':'ALL OK');process.exit(0);})().catch(e=>{console.log('ERR',e.stack);process.exit(1);});
