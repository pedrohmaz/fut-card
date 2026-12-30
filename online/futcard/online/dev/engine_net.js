
const CARDS={
mv:{n:'Mover / Drible',a:'Mover',r:'Drible',move:1,drib:1,d:"<b>Ação (Mover):</b> um jogador seu anda 1 quadrante na ortogonal. Se entrar no quadrante de um companheiro sem a bola, os dois trocam de posição; se chegar à bola solta, fica com a posse. Quem sai com a bola de um quadrante com adversário pode sofrer Desarme.<br><b>Reação (Drible):</b> quando o adversário joga Desarme contra quem tem a bola, você joga o Drible antes da rolagem do Desarme: mantém a posse e anda 1 quadrante. Se o Desarme foi usado como ação no turno dele, o turno passa a ser seu."},
pa:{n:'Passar / Desarme',a:'Passar',r:'Desarme',pass:'short',tackle:1,ta:1,d:"<b>Ação (Passar):</b> passe curto para um quadrante vizinho, inclusive na diagonal. Só pode ser interceptado se houver 2 marcadores no trajeto, e não pode ser feito com 3.<br><b>Reação (Desarme):</b> contra quem tem a bola no seu quadrante, ou que sai com ela dele. O Desarme sempre rouba a bola, a menos que o dono dela responda com Drible (ou use uma habilidade específica). Não gera falta. Também pode ser jogado como ação no turno de quem não tem a posse, com um jogador seu no quadrante de quem está com a bola."},
ch:{n:'Chutar / Defesa',a:'Chutar',r:'Defesa',shot:1,def:1,d:"<b>Ação (Chutar):</b> chute de poder 1 de quem tem a bola no terço ou na extremidade adversária. Dificuldade: 0 na área, +1 por quadrante ortogonal de distância e +1 com marcador no quadrante. +1 de poder se o jogador começou o turno com a bola e não se moveu. O defensor joga Defesas e você completa com cartas de chute; igualar basta.<br><b>Reação (Defesa):</b> soma +1 de dificuldade ao chute do adversário."},
ca:{n:'Carrinho / Falta',a:'Carrinho',r:'Fazer Falta',slide:1,foul:1,d:"<b>Ação (Carrinho):</b> um jogador seu em quadrante vizinho ao da bola do adversário entra nele. 50% de falta (33% com Zagueiro Limpo): a falta encerra seu turno, dá cartão e a bola vai ao adversário. Sem falta, você fica com a posse. Falta na própria área: amarelo e pênalti.<br><b>Reação (Fazer Falta):</b> cancela a ação de um adversário que está no mesmo quadrante que um jogador seu. Quem sofreu a falta fica com a bola e seu jogador leva cartão. Não vale contra Desarme."},
pl:{n:'Passe Longo / Intercep.',a:'Passe Longo',r:'Interceptação',pass:'long',inter:1,d:"<b>Ação (Passe Longo):</b> passe de 2 a 3 quadrantes contando ortogonalmente (a diagonal vale 2; 1 quadrante não vale). A bola voa por cima do meio: só contam os marcadores na origem e no destino.<br><b>Reação (Interceptação):</b> contra um passe com marcador seu no trajeto: passe longo, 50% com 1 marcador e automática com 2; passe curto, só com 2 marcadores."},
m2:{n:'Mover 2',a:'Move 2 quadrantes',move:2,p:1,d:"<b>Ação:</b> um jogador seu anda até 2 quadrantes (3 se for Velocista sem a bola). Nos quadrantes do meio do caminho pode atravessar um companheiro com ou sem troca de posição; no quadrante final, troca. Quem leva a bola pode sofrer Desarme ao sair do quadrante."},
ps:{n:'Passe Seguro',a:'Passe sem interceptação',pass:'short',safe:1,p:1,d:"<b>Ação:</b> passe curto, como o Passar, que não pode ser interceptado. Continua impossível com 3 adversários no trajeto."},
cz:{n:'Cruzamento',a:'Passe longo; na área vale chute',pass:'long',cross:1,p:1,d:"<b>Ação:</b> passe longo (2 a 3 quadrantes, mesma regra do Passe Longo). Se a bola chega a um companheiro na área adversária, ele chuta na hora com poder 1; dificuldade e Defesas valem normalmente."},
c2:{n:'Chute 2',a:'Chute de poder 2',shot:2,p:1,d:"<b>Ação:</b> chute de poder 2, com a mesma dificuldade e os mesmos bônus do Chutar. Pode ser jogado também para reforçar um chute já em disputa."},
cl:{n:'Carrinho Leal',a:'Carrinho sem cartão',slide:1,fair:1,p:1,d:"<b>Ação:</b> Carrinho (50% de falta; 33% com Zagueiro Limpo) que não gera cartão fora da área. Se a falta acontece na própria área, ainda há amarelo e pênalti. A falta continua encerrando o turno."},
ds:{n:'Desarme Seguro',a:'Desarme',r:'Desarme que não pode ser driblado',tackle:1,safe:1,ta:1,p:1,d:"<b>Ação/Reação (Desarme Seguro):</b> Desarme que não pode ser driblado. Sempre rouba a bola. Pode ser usado como ação, no turno de quem não tem a posse, com um jogador seu no quadrante de quem está com a bola. Não gera falta."},
cd:{n:'Chegada Dura',r:'Cancela a carta do adversário, sem falta',foul:1,hard:1,p:1,d:"<b>Reação:</b> cancela a ação de um adversário que está no mesmo quadrante que um jogador seu, inclusive um Desarme. Não gera falta e não rouba a bola. Não cancela cartas de habilidade única nem ações de jogadores que estão na área."},
d2:{n:'Defesa 2',r:'Vale duas defesas',def:2,p:1,d:"<b>Reação:</b> soma +2 de dificuldade ao chute do adversário (vale por duas Defesas)."},
ct:{n:'Contra-Ataque',r:'Intercepta; depois, um passe extra OU um movimento extra (sem cancelamento)',inter:1,counter:1,p:1,d:"<b>Reação:</b> intercepta um passe como a Interceptação. Se der certo, quem interceptou faz um passe curto extra OU um movimento extra de 1 quadrante. Esses efeitos não podem ser cancelados."},
dg:{n:'Driblar o Goleiro',a:'Gol se livre na área',r:'Drible',drib:1,gk:1,p:1,d:"<b>Reação (Drible):</b> funciona como um Drible comum.<br><b>Ação:</b> se quem tem a bola está na área adversária e não há adversário nesse quadrante, é gol."},
u_art:{u:'art',p:1,n:'Finta final',a:'Chute 2; ignora a marcação',d:"<b>Carta única do Artilheiro.</b><br><b>Ação:</b> o Artilheiro, com a bola, chuta com poder 2. A dificuldade ignora o bônus por marcação (inclusive o +1 da Muralha). Concentração e o bônus de Artilheiro valem. Defesas valem normalmente; só Fazer Falta ou Jogada Suja podem anulá-la (a Chegada Dura não)."},
u_cab:{u:'cab',p:1,n:'Peixinho',r:'Depois de qualquer passe para ele na área: Chute 2',pei:1,d:"<b>Carta única do Cabeceador.</b><br><b>Reação:</b> depois de qualquer passe (curto, longo, seguro, Cruzamento ou passe de outra carta) que chegue ao Cabeceador na área adversária, ele chuta com poder 2. No Cruzamento, ele abre mão do chute automático de poder 1. A marcação continua somando +1 de dificuldade."},
u_lon:{u:'lon',p:1,n:'Balaço do meio-campo',a:'Chute dif. 2 (3 se marcado), do meio-campo',d:"<b>Carta única do Chutador de Longe.</b><br><b>Ação:</b> só com a bola em um quadrante do meio-campo. Chute de poder 1 contra dificuldade 2 (3 se houver marcador no quadrante). Não é possível usar o bônus de Concentração."},
u_vel:{u:'vel',p:1,n:'Arranque',a:'Mova 2 (3 sem a bola); com a bola não pode ser desarmado',d:"<b>Carta única do Velocista.</b><br><b>Ação:</b> o Velocista anda até 2 quadrantes (3 sem a bola, pela habilidade). Com a bola, não pode ser desarmado nesse movimento (vence o Ladrão de Bola). Fazer Falta ainda pode anulá-la."},
u_dri:{u:'dri',p:1,n:'Pintura',a:'Mova 1 sem desarme; depois chute de poder 1',d:"<b>Carta única do Driblador.</b><br><b>Ação:</b> o Driblador, com a bola, anda 1 quadrante sem poder ser desarmado. Depois, se estiver onde pode chutar, pode chutar com poder 1 (sem Concentração). Fazer Falta e Jogada Suja ainda podem anulá-la."},
u_lan:{u:'lan',p:1,n:'Lançamento certeiro',a:'Cruzamento que não pode ser interceptado',pass:'long',cross:1,safe:1,d:"<b>Carta única do Lançador.</b><br><b>Ação:</b> Cruzamento (passe longo de 2 a 3 quadrantes, com chute de poder 1 se o alvo está na área) que não pode ser interceptado. Só a Tática e Reflexos do Leitor de Jogo vence isso."},
u_mae:{u:'mae',p:1,n:'Toque de primeira',r:'Depois de receber passe: passe sem interceptação; o alvo pode chutar',toq:1,safe:1,d:"<b>Carta única do Maestro.</b><br><b>Reação:</b> depois de receber um passe de qualquer tipo, o Maestro faz um passe curto (regras do passe padrão) que não pode ser interceptado, para um companheiro. O jogador que recebe pode chutar na hora com poder 1."},
u_lei:{u:'lei',p:1,n:'Tática e Reflexos',r:'Intercepta qualquer passe',tat:1,d:"<b>Carta única do Leitor de Jogo.</b><br><b>Reação:</b> intercepta automaticamente qualquer passe que ele poderia interceptar (marcador no trajeto ou em quadrante ao lado da origem ou do destino), mesmo um passe que normalmente não pode ser interceptado."},
u_lad:{u:'lad',p:1,n:'De onde ele veio?',r:'Volta ao quadrante do portador e desarma (sem Drible)',ladr:1,d:"<b>Carta única do Ladrão de Bola.</b><br><b>Reação:</b> quando o adversário vai se mover com a bola, o Ladrão vai para o quadrante dele antes do movimento (um companheiro que estava lá vai para o quadrante livre mais próximo, à sua escolha) e faz um Desarme que dá certo, sem chance de Drible. O Arranque e movimentos que não permitem reação vencem. Não gera falta."},
u_zag:{u:'zag',p:1,n:'Capitão',a:'Mova 2 jogadores sem a bola para qualquer quadrante',d:"<b>Carta única do Zagueiro Limpo.</b><br><b>Ação:</b> mova quaisquer 2 jogadores seus que não estejam com a bola (inclusive o Zagueiro) para qualquer quadrante do campo, um de cada vez. Se houver um companheiro no destino, os dois trocam de posição. Bola solta no destino fica com você."},
u_mur:{u:'mur',p:1,n:'Impenetrável',r:'Defesa 2; a Muralha pode entrar no quadrante do chutador',def:2,imp:1,d:"<b>Carta única da Muralha.</b><br><b>Reação:</b> Defesa 2 (+2 de dificuldade ao chute). A Muralha pode se mover 1 quadrante para o quadrante do chutador: se entrar, o chute passa a ter marcador (+1, se ainda não tinha) e o +1 da habilidade da Muralha, e a dificuldade é recalculada. Um companheiro que estiver no quadrante de destino troca de posição com ela. A Muralha não precisa estar perto para usar a carta."},
u_arm:{u:'arm',p:1,n:'Jogada ensaiada',a:'Neste turno, ações extras sem descartar',d:"<b>Carta única do Armador Versátil.</b><br><b>Ação:</b> o Armador precisa estar com a bola. Neste turno, você não paga cartas extras para fazer ações além da primeira, inclusive para jogar esta carta."},
u_can:{u:'can',p:1,n:'Jogada Suja',r:'Cancela a carta, amarelo sem falta, e rouba a bola',suja:1,d:"<b>Carta única do Caneleiro Malandro.</b><br><b>Reação:</b> com o Caneleiro no quadrante de quem age, cancela a carta do adversário. Ele leva um cartão (sem falta e sem pênalti) e fica com a posse e com a bola."},
u_tab:{u:'tab',p:1,n:'Toco y me Voy',a:'Passe, Mova 1 (+1 do Tabelador), devolução; sem interceptação',pass:'short',safe:1,toco:1,d:"<b>Carta única do Tabelador.</b><br><b>Ação:</b> passe curto (regras de passe padrão), depois Mova 1 (+1 da habilidade do Tabelador, total de até 2 quadrantes). O jogador que recebeu o passe pode fazer outro passe curto para o Tabelador. Nenhum dos passes pode ser interceptado (só a Tática e Reflexos)."},};
const ABIL={
vel:['Velocista','Sempre que anda sem a bola (Mover ou movimento livre), anda 1 quadrante a mais'],
mae:['Maestro','Passar alcança 2 quadrantes em linha reta'],
lan:['Lançador','Seus passes são menos interceptados: 33% com 1 marcador e 50% com 2'],
art:['Artilheiro','+1 de poder chutando da área'],
lon:['Chutador de Longe','+1 de poder chutando das alas do terço adversário (não do centro)'],
dri:['Driblador','Pode usar o movimento livre mesmo com a bola'],
lad:['Ladrão de Bola','Pode usar Carrinho e Carrinho Leal como Desarme básico (não o contrário)'],
zag:['Zagueiro Limpo','Carrinho com só 33% de falta'],
mur:['Muralha','+1 de dificuldade em chutes do seu quadrante'],
lei:['Leitor de Jogo','Intercepta também de quadrante ao lado da origem ou destino'],
cab:['Cabeceador','Recebendo um passe longo na área adversária, pode chutar de graça com poder 0'],
arm:['Armador Versátil','Usa Passar como passe longo e Passe Longo como passe normal (só as cartas comuns)'],
can:['Caneleiro Malandro','Faz falta descartando qualquer carta; só leva vermelho no 3º amarelo'],
tab:['Tabelador','Depois de fazer um passe que não seja longo, pode se mover uma vez (1 quadrante)']};
const NAMES={vel:'Nino',mae:'Aurélio',lan:'Bento',art:'Caio',lon:'Davi',dri:'Juca',lad:'Rato',zag:'Mauro',mur:'Tonhão',lei:'Elias',cab:'Zeca',arm:'Tadeu',can:'Perna',tab:'Lelê'};
let TEAM=['Você','Computador'],ME=0;
const sq=(r,c)=>({r,c});
const same=(a,b)=>a.r===b.r&&a.c===b.c;
const inb=(r,c)=>r>=0&&r<5&&c>=0&&c<3;
const adv=(t,r)=>t===0?r:4-r;
const sv=k=>CARDS[k].u?0:(CARDS[k].shot||0);
const hang=p=>p.y>=(p.a==='can'?2:1);
const ORTH=[[1,0],[-1,0],[0,1],[0,-1]], DIAG=[[1,1],[1,-1],[-1,1],[-1,-1]];
const ZONES=['Sua extremidade','Seu terço','Meio-campo','Terço adversário','Extrem. adversária'];
const isArea=(t,s)=>adv(t,s.r)===4&&s.c===1;
const sqName=s=>`${['sua extremidade','seu terço','meio','terço adv.','extremidade adv.'][ME?4-s.r:s.r]}, ${['esquerda','centro','direita'][ME?2-s.c:s.c]}`;
class GameOver extends Error{}

class Game{
 constructor(ctrl,opt={}){this.ctrl=ctrl;this.rand=opt.rand||Math.random;this.rolls=[];this.onUpdate=opt.onUpdate||(async()=>{});
  this.score=[0,0];this.poss=0;this.ball=sq(2,1);this.players=[];this.hand=[[],[]];this.deck=[[],[]];this.disc=[[],[]];this.logs=[];this.turn=0;this.turnNo=0;this.actions=0;this.over=false;this.restart=null;this.skipDraw=[false,false];}
 log(m){this.logs.push(m);}
 /* every real die roll goes through here: lowGood = success when the roll is below p; the record keeps the chance of a GOOD outcome for the roller's team */
 roll(type,team,p,lowGood=true){const x=this.rand(),low=x<p;this.rolls.push({type,team,p:lowGood?p:1-p,good:lowGood?low:!low,x:Math.round(x*1000)/1000});return low;}
 shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(this.rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 newDeck(t){const d=[];for(const k of ['mv','pa','ch','ca','pl'])d.push(k,k,k);for(const k in CARDS)if(CARDS[k].p&&!CARDS[k].u)d.push(k);if(this.uniques!==false)for(const p of this.players)if(p.t===t)d.push('u_'+p.a);return this.shuffle(d);}
 draw(t,n,max=7){while(n-->0&&this.hand[t].length<max){if(!this.deck[t].length){this.deck[t]=this.shuffle(this.disc[t]);this.disc[t]=[];if(!this.deck[t].length)return;}this.hand[t].push(this.deck[t].pop());}}
 use(t,i){const k=this.hand[t].splice(i,1)[0];this.disc[t].push(k);return k;}
 /* unique cards leave the game after being played */
 burn(t,k){if(!CARDS[k].u)return;const j=this.disc[t].lastIndexOf(k);if(j>=0)this.disc[t].splice(j,1);}
 at(s,t){return this.players.find(p=>p.t===t&&same(p,s));}
 carrier(){return this.at(this.ball,this.poss);}
 setTeams(ids){this.players=[];ids.forEach((l,t)=>l.forEach(a=>this.players.push({id:a+t,t,a,name:NAMES[a],r:0,c:0,y:0,red:false})));for(const t of [0,1]){this.deck[t]=this.newDeck(t);}}
 async kickoff(t){
  this.poss=t;this.ball=sq(2,1);
  for(const x of [0,1]){const need=5-this.hand[x].length;if(need>0)this.draw(x,need,5);}this.skipDraw[t]=true;this.skipDraw[1-t]=false;
  this.players.forEach(p=>p.off=true);
  for(const x of [t,1-t]){
   const pos=await this.ctrl[x].setup(this,x,x===t);
   this.players.filter(p=>p.t===x).forEach((p,i)=>{p.r=pos[i].r;p.c=pos[i].c;p.off=false;});
  }
  this.log(`Bola no centro: ${TEAM[t]} com a posse.`);
 }
 async goal(t,why){
  this.score[t]++;this.log(`⚽ GOL de ${TEAM[t]}${why?' ('+why+')':''}! ${this.score[0]} × ${this.score[1]}`);
  await this.onUpdate('goal',t);
  if(this.score[t]>=3){this.over=true;throw new GameOver();}
  this.restart=1-t;
 }
 /* foul consequences: yellow (red if already hanging); a foul in the own area or any red gives the opponent a penalty */
 async card(p,fair,noPen){
  const area=isArea(1-p.t,p);let red=false;
  if(fair&&!area)this.log('Carrinho Leal: sem cartão.');
  else if(hang(p)){red=true;p.red=true;this.log(`🟥 Vermelho para ${p.name}.`);}
  else{p.y++;this.log(p.a==='can'?`🟨 Amarelo para ${p.name} (${p.y} de 3).`:`🟨 Amarelo para ${p.name}: está pendurado.`);}
  if(!noPen&&(area||red))await this.penalty(1-p.t,red?'cartão vermelho':'falta na área');
 }
 /* penalty: the team chooses the taker, who goes to the centre of the area; free base shot (power 0, no Artilheiro bonus), difficulty 0, markers ignored */
 async penalty(t,why){
  const area=sq(t===0?4:0,1);
  this.log(`⚠ Pênalti para ${TEAM[t]} (${why})!`);
  await this.onUpdate('penalty',t);
  const mine=this.players.filter(q=>q.t===t);
  const sel=await this.ctrl[t].pickSquare(this,t,'Pênalti: escolha quem vai bater',mine.map(q=>sq(q.r,q.c)),{kind:'taker'});
  const q=this.at(sel,t)||mine[0];
  this.enter(q,area);this.poss=t;this.ball=sq(area.r,area.c);
  this.log(`${q.name} vai bater o pênalti.`);
  await this.doShot(q,0,true);
  if(this.restart===null)this.turnOver=true;
 }
 gain(t){if(this.poss!==t){this.poss=t;this.log(`${TEAM[t]} fica com a posse.`);}}
 /* ---- legal actions ---- */
 moveDests(p,max){
  const out=new Map();
  const walk=(s,path)=>{for(const[dr,dc]of ORTH){const r=s.r+dr,c=s.c+dc;if(!inb(r,c)||(r===p.r&&c===p.c))continue;const n=sq(r,c),np=[...path,n];
    const mate=this.at(n,p.t),mateHasBall=mate&&this.poss===p.t&&mate===this.carrier();
    if(!mateHasBall){const k=r+','+c,cost=np.slice(0,-1).filter(x=>this.at(x,1-p.t)).length*10+np.length;if(!out.has(k)||cost<out.get(k).cost)out.set(k,{to:n,path:np,cost});}
    if(np.length<max)walk(n,np);}};
  walk(p,[]);return [...out.values()];
 }
 /* short passes: impossible with 3 opponents on the route (origin, middle, target); long passes and crosses fly over the middle squares */
 passTargets(p,kind){
  const out=[],o=sq(p.r,p.c);
  if(kind==='short'){
   const ok=path=>path.filter(x=>this.at(x,1-p.t)).length<3;
   for(const[dr,dc]of [...ORTH,...DIAG]){const n=sq(p.r+dr,p.c+dc);if(inb(n.r,n.c)){const path=[o,n];if(ok(path))out.push({to:n,path,long:false});}}
   if(p.a==='mae')for(const[dr,dc]of ORTH){const n=sq(p.r+2*dr,p.c+2*dc);if(inb(n.r,n.c)){const path=[o,sq(p.r+dr,p.c+dc),n];if(ok(path))out.push({to:n,path,long:false});}}
  }else{
   for(let r=0;r<5;r++)for(let c=0;c<3;c++){const dist=Math.abs(r-p.r)+Math.abs(c-p.c);if(dist>=2&&dist<=3)out.push({to:sq(r,c),path:[o,sq(r,c)],long:true});}
  }
  return out;
 }
 canShoot(p){return adv(p.t,p.r)>=3;}
 difficulty(p){
  const dist=(4-adv(p.t,p.r))+(p.c!==1?1:0);const o=this.at(p,1-p.t);
  return dist+(o?1:0)+(o&&o.a==='mur'?1:0);
 }
 shotInfo(p,base,so={}){const o=this.at(p,1-p.t);let dif;
  if(so.bal)dif=2+(o?1:0);else dif=(4-adv(p.t,p.r))+(p.c!==1?1:0)+(so.ign?0:(o?1:0)+(o&&o.a==='mur'?1:0));
  return {power:base+this.shotBonus(p,so.noConc),dif};}
 shotBonus(p,noConc){return (!noConc&&p.hb&&!p.mv?1:0)+(((p.a==='art'&&isArea(p.t,p))||(p.a==='lon'&&adv(p.t,p.r)===3&&p.c!==1))?1:0);}
 legal(t){
  const out=[],mine=this.players.filter(p=>p.t===t),car=this.poss===t?this.carrier():null,opponentCarrier=this.poss!==t?this.carrier():null;
  this.hand[t].forEach((k,i)=>{const C=CARDS[k];
   if(C.u){out.push(...this.uLegal(i,k,C,t,mine,car));return;}
   if(C.move)for(const p of mine){const max=(C.move===2?2:1)+(p.a==='vel'&&p!==car?1:0);for(const d of this.moveDests(p,max))out.push({i,k,type:'move',p,...d});}
   if(C.pass&&car){for(const d of this.passTargets(car,C.pass))out.push({i,k,type:'pass',p:car,...d});
    if(car.a==='arm'&&(k==='pa'||k==='pl'))for(const d of this.passTargets(car,k==='pa'?'long':'short'))out.push({i,k,type:'pass',p:car,...d});}
   if(C.gk&&car&&isArea(t,car)&&!this.at(car,1-t))out.push({i,k,type:'gk',p:car,to:sq(car.r,car.c)});
   if(C.shot&&car&&this.canShoot(car))out.push({i,k,type:'shot',p:car,to:sq(car.r,car.c)});
   if(C.slide&&this.poss!==t&&this.at(this.ball,this.poss))for(const p of mine){
     if(Math.abs(p.r-this.ball.r)+Math.abs(p.c-this.ball.c)===1)out.push({i,k,type:'slide',p,to:sq(this.ball.r,this.ball.c)});}
   if(C.slide&&opponentCarrier)for(const p of mine)if(p.a==='lad'&&same(p,opponentCarrier))out.push({i,k,type:'tackle',p,to:sq(opponentCarrier.r,opponentCarrier.c)});
   if(C.ta&&C.tackle&&opponentCarrier)for(const p of mine){
     if(same(p,opponentCarrier))out.push({i,k,type:'tackle',p,to:sq(opponentCarrier.r,opponentCarrier.c)});
   }
  });
  return out;
 }
 uLegal(i,k,C,t,mine,car){
  const out=[],own=mine.find(p=>p.a===C.u);if(!own)return out;const A=o=>out.push({i,k,...o}),me=car===own;
  if(k==='u_art'&&me&&this.canShoot(car))A({type:'shot',p:car,to:sq(car.r,car.c),base:2,so:{ign:1}});
  if(k==='u_lon'&&me&&adv(t,car.r)===2)A({type:'shot',p:car,to:sq(car.r,car.c),base:1,so:{bal:1,noConc:1}});
  if(k==='u_vel')for(const d of this.moveDests(own,2+(me?0:1)))A({type:'move',p:own,...d,noReact:me});
  if(k==='u_dri'&&me)for(const d of this.moveDests(car,1))A({type:'move',p:car,...d,noReact:true});
  if(k==='u_lan'&&me)for(const d of this.passTargets(car,'long'))A({type:'pass',p:car,...d});
  if(k==='u_tab'&&me)for(const d of this.passTargets(car,'short'))A({type:'pass',p:car,...d});
  if(k==='u_arm'&&me)A({type:'ensaiada',p:car,to:sq(car.r,car.c)});
  if(k==='u_zag')for(const p of mine)if(p!==car)for(let r=0;r<5;r++)for(let c=0;c<3;c++)if(!(r===p.r&&c===p.c)&&!(car&&car.r===r&&car.c===c))A({type:'capitao',p,to:sq(r,c)});
  return out;
 }
 /* once per turn, one step, never the ball carrier; not an action, no reactions */
 freeMoves(t){
  if(this.freeUsed)return [];const car=this.poss===t?this.carrier():null;
  return this.players.filter(p=>p.t===t&&(p!==car||p.a==='dri')).flatMap(p=>this.moveDests(p,1+(p.a==='vel'?1:0)).map(d=>({type:'free',p,...d})));
 }
 canPay(t){return this.actions===0||this.ensaiada||this.hand[t].length>=2;}
 async react(t,prompt,filter,info){
  const opts=this.hand[t].map((k,i)=>({k,i})).filter(o=>filter(CARDS[o.k]));
  if(!opts.length)return null;
  const i=await this.ctrl[t].react(this,t,prompt,opts,info);
  if(i===null||i===undefined)return null;
  const k=this.use(t,i);this.burn(t,k);this.log(info.kind==='support'?`${TEAM[t]} reforça o chute: ${CARDS[k].p?CARDS[k].n:CARDS[k].a}.`:`${TEAM[t]} reage: ${CARDS[k].p?CARDS[k].n:CARDS[k].r}.`);await this.onUpdate('react',t,k);return k;
 }
 /* cancel reaction: needs a defender in the actor's square */
 async foulWindow(act){
  const p=act.p,d=this.at(p,1-p.t);if(!d)return false;
  const un=!!(CARDS[act.k]&&CARDS[act.k].u),inArea=p.c===1&&(p.r===0||p.r===4);
  const actionName=act.type==='tackle'?'Desarme':(CARDS[act.k].p?CARDS[act.k].n:CARDS[act.k].a);
  const flt=d.a==='can'&&act.type!=='tackle'?(C=>true):(C=>(C.foul&&(act.type!=='tackle'||C.hard)&&!(C.hard&&(un||inArea)))||(C.suja&&d.a==='can'));
  const k=await this.react(d.t,`${p.name} vai usar ${actionName}. ${d.name} está no mesmo quadrante.`,flt,{kind:'foul',act,d});
  if(!k)return false;
  this.log('A jogada é anulada.');
  if(CARDS[k].suja){this.log(`${d.name} faz a jogada suja: leva cartão, sem falta, e fica com a bola.`);await this.card(d,false,true);this.ball=sq(d.r,d.c);this.gain(d.t);return true;}
  const hard=CARDS[k].hard&&!un&&!inArea;
  if(!hard&&this.poss!==p.t){this.ball=sq(p.r,p.c);this.gain(p.t);this.log(`Falta em ${p.name}: a bola é dele.`);}
  if(hard){
   this.log(`${d.name} chega duro: a jogada é cancelada, sem falta.`);
  }else await this.card(d);
  return true;
 }
 async perform(act){
  const p=act.p,t=p.t,C=CARDS[act.k];
  if(act.type!=='capitao'&&act.type!=='ensaiada'&&await this.foulWindow(act))return;
  if(act.type==='move'){await this.doMove(act);
   if(act.k==='u_dri'&&this.restart===null&&!this.over&&this.poss===t&&same(this.ball,p)&&this.canShoot(p)){
    const dif=this.shotInfo(p,1).dif;
    if(await this.ctrl[t].confirm(this,t,{kind:'shoot',p,power:1,text:`${p.name} fez a Pintura. Chutar com poder 1 (dificuldade ${dif})?`,yes:'Chutar',no:'Não'})){this.log(`${p.name} chuta depois do drible!`);await this.onUpdate('step');await this.doShot(p,1);}
   }
  }
  else if(act.type==='tackle')await this.doTackle(act);
  else if(act.type==='pass'){
   await this.doPass(act);
   if(p.a==='tab'&&!act.long&&this.poss===t&&this.restart===null&&!this.over){const mv=this.moveDests(p,C.toco?2:1);
    if(mv.length){const to=await this.ctrl[t].extraMove(this,t,p,mv);const o=to&&mv.find(m=>same(m.to,to));
     if(o){this.log(`${p.name} (Tabelador) se move depois do passe.`);await this.onUpdate('step');await this.doMove({p,type:'move',noReact:true,...o});}}
    if(C.toco&&this.poss===t&&this.restart===null){const rc=this.carrier();
     if(rc&&rc!==p){const tg=this.passTargets(rc,'short').filter(o=>same(o.to,p));
      if(tg.length&&await this.ctrl[t].confirm(this,t,{kind:'back',p:rc,text:`${rc.name} recebeu o passe. Devolver para ${p.name} (Toco e me Voy)?`,yes:'Devolver',no:'Não'})){this.log(`${rc.name} devolve para ${p.name}.`);await this.doPass({p:rc,k:'u_tab',type:'pass',...tg[0]});}}}}
  }
  else if(act.type==='ensaiada'){this.ensaiada=true;this.log(`Jogada ensaiada: ${TEAM[t]} não paga ações extras neste turno.`);}
  else if(act.type==='capitao'){
   this.capMove(p,act.to);await this.onUpdate('step');
   const holds=q=>this.poss===t&&same(q,this.ball);
   const cand=this.players.filter(q=>q.t===t&&q!==p&&!holds(q));
   if(cand.length){
    const sel=await this.ctrl[t].pickSquare(this,t,'Capitão: escolha o segundo jogador a reposicionar',cand.map(q=>sq(q.r,q.c)),{kind:'capP',optional:true,skip:'Mover só 1 jogador'});
    const q=sel&&this.at(sel,t);
    if(q&&q!==p){
     const ds=[];for(let r=0;r<5;r++)for(let c=0;c<3;c++)if(!(r===q.r&&c===q.c)&&!(holds(this.at(sq(r,c),t)||{r:-1,c:-1})))ds.push(sq(r,c));
     const to2=await this.ctrl[t].pickSquare(this,t,`Capitão: para onde vai ${q.name}?`,ds,{kind:'capD',p:q,optional:true,skip:'Cancelar'});
     if(to2)this.capMove(q,to2);
    }
   }
  }
  else if(act.type==='gk')await this.goal(t,'driblou o goleiro');
  else if(act.type==='shot')await this.doShot(p,act.base!==undefined?act.base:C.shot,false,act.so);
  else if(act.type==='slide'){
   this.enter(p,act.to);
   const chance=p.a==='zag'?.33:.5;
   if(this.roll('carrinho',p.t,chance,false)){this.log(`Carrinho de ${p.name}: falta! O turno termina.`);this.turnOver=true;await this.card(p,C.fair);}
   else{this.log(`Carrinho limpo de ${p.name}.`);this.gain(t);}
  }
 }
 capMove(q,to){this.log(`${q.name} é reposicionado pelo Capitão.`);this.enter(q,to);
  if(same(this.ball,q)&&!this.at(q,this.poss)){this.gain(q.t);this.log(`${q.name} domina a bola solta.`);}
 }
 async doTackle(act){
  const p=act.p,t=p.t,carrier=this.carrier(),C=CARDS[act.k];
  if(!carrier||carrier.t===t||!same(p,carrier))return;
  if(!C.safe){
   const dests=this.dribbleDests(carrier);
   if(dests.length){
    const dk=await this.react(carrier.t,`${p.name} tentou desarmar ${carrier.name}.`,X=>X.drib&&(!X.u||X.u===carrier.a),{kind:'dribble',p:carrier,dests});
    if(dk){
     const to=await this.ctrl[carrier.t].pickSquare(this,carrier.t,'Para onde driblar?',dests,{kind:'dribble',p:carrier});
     if(to){this.enter(carrier,to);this.ball=sq(to.r,to.c);this.log(`${carrier.name} dribla o desarme e assume o próximo turno.`);this.turnOver=true;await this.afterDribble(carrier,dk);return;}
    }
   }
  }
  this.gain(t);this.log(`${p.name} desarma ${carrier.name}.`);
 }
 async doMove(act){
  const p=act.p,t=p.t;let path=act.path;const trail=[];
  if(this.poss===t&&p===this.carrier()&&!act.noReact){
   const lad=this.players.find(q=>q.t!==t&&q.a==='lad');
   if(lad){const k=await this.react(lad.t,`${p.name} vai sair com a bola. ${lad.name} pode voltar ao quadrante dele para desarmar.`,K=>K.ladr,{kind:'ladrao',p});
    if(k){const X=sq(p.r,p.c),m=this.at(X,lad.t);
     if(m&&m!==lad){const free=s=>!same(s,X)&&!this.players.some(q=>q.t===lad.t&&q!==m&&q!==lad&&same(q,s));
      let best=9,cand=[];for(let r=0;r<5;r++)for(let c=0;c<3;c++){const s2=sq(r,c);if(!free(s2))continue;const dd=Math.abs(r-X.r)+Math.abs(c-X.c);if(dd<best){best=dd;cand=[s2];}else if(dd===best)cand.push(s2);}
      const sel=cand.length>1?await this.ctrl[lad.t].pickSquare(this,lad.t,`Escolha o quadrante de ${m.name}, deslocado`,cand,{kind:'displace',p:m}):cand[0];
      const dst=cand.find(x=>sel&&same(x,sel))||cand[0];m.r=dst.r;m.c=dst.c;}
     lad.r=X.r;lad.c=X.c;this.log(`${lad.name} volta ao quadrante de ${p.name} e desarma, sem chance de drible.`);this.gain(lad.t);await this.onUpdate('step');return;}}
  }
  for(let step=0;step<path.length;step++){
   const next=path[step],mate=this.players.find(q=>q!==p&&q.t===t&&same(q,next));
   const mateHasBall=mate&&this.poss===t&&mate===this.carrier();
   if(mateHasBall&&step===path.length-1)break;
   const has=this.poss===t&&same(this.ball,p),d=this.at(p,1-t);
   if(has&&d&&!act.noReact){
    const k=await this.react(d.t,`${p.name} tenta sair com a bola do quadrante de ${d.name}.`,C=>C.tackle||(d.a==='lad'&&C.slide),{kind:'tackle',p,d});
    if(k){
     if(!CARDS[k].safe){
      const dests=this.dribbleDests(p);
      if(dests.length){
       const dk=await this.react(t,`${d.name} tentou o desarme em ${p.name}.`,C=>C.drib&&(!C.u||C.u===p.a),{kind:'dribble',p,dests});
       if(dk){
        const to=await this.ctrl[t].pickSquare(this,t,'Para onde driblar?',dests,{kind:'dribble',p,k:dk});
        this.enter(p,to,trail);this.ball=sq(to.r,to.c);this.log(`${p.name} dribla.`);
        await this.afterDribble(p,dk);return;
       }
      }
     }
     this.gain(d.t);this.log(`${d.name} desarma ${p.name}.`);this.unstack(p,trail);return;
    }
   }
   const here=sq(p.r,p.c),old=this.players.some(q=>q!==p&&q.t===t&&same(q,here))?this.freeTrail(p,trail):here;
   trail.push(here);
   p.r=next.r;p.c=next.c;p.mv=true;
   if(mate){
    const last=step===path.length-1;
    const swap=mateHasBall?false:(last||await this.ctrl[t].swapChoice(this,t,p,mate));
    if(swap){mate.r=old.r;mate.c=old.c;this.log(`${p.name} troca de posição com ${mate.name}.`);}
    else this.log(`${p.name} atravessa o quadrante de ${mate.name} sem trocar de posição.`);
   }
   if(has)this.ball=sq(next.r,next.c);
   else if(same(this.ball,next)&&!this.at(next,this.poss)){this.gain(t);this.log(`${p.name} domina a bola solta.`);}
  }
  this.log(`${p.name} se move para ${sqName(p)}.`);
 }
 async afterDribble(p,dk){
  if(!CARDS[dk].u||this.restart!==null||!this.canShoot(p))return;
  const ok=await this.ctrl[p.t].confirm(this,p.t,{kind:'shoot',p,power:2,text:`${p.name} driblou com a Pintura. Chutar com poder 2 (dificuldade ${this.shotInfo(p,2).dif})?`,yes:'Chutar',no:'Não'});
  if(ok){this.log(`${p.name} chuta depois do drible!`);await this.onUpdate('step');await this.doShot(p,2);}
 }
 /* latest square p came from that holds no teammate; if none, the nearest free square */
 freeTrail(p,trail){
  const free=s=>!this.players.some(q=>q!==p&&q.t===p.t&&same(q,s));
  const d=[...trail].reverse().find(free);if(d)return d;
  for(let k=1;k<=6;k++)for(let r=0;r<5;r++)for(let c=0;c<3;c++)if(Math.abs(r-p.r)+Math.abs(c-p.c)===k&&free(sq(r,c)))return sq(r,c);
  return sq(p.r,p.c);
 }
 /* a carrier that crossed a teammate and lost the ball there: the teammate takes the square the carrier came from */
 unstack(p,trail){
  const m=this.players.find(q=>q!==p&&q.t===p.t&&same(q,p));if(!m)return;
  const d=this.freeTrail(p,trail);m.r=d.r;m.c=d.c;this.log(`${m.name} troca de posição com ${p.name}.`);
 }
 /* p enters a square; a teammate already there takes the square p leaves */
 enter(p,to,trail=[]){p.mv=true;const from=sq(p.r,p.c),m=this.players.find(q=>q!==p&&q.t===p.t&&same(q,to));if(m){const shared=this.players.some(q=>q!==p&&q!==m&&q.t===p.t&&same(q,from)),d=shared?this.freeTrail(p,trail):from;m.r=d.r;m.c=d.c;this.log(`${p.name} troca de posição com ${m.name}.`);}p.r=to.r;p.c=to.c;}
 dribbleDests(p){return ORTH.map(([a,b])=>sq(p.r+a,p.c+b)).filter(s=>inb(s.r,s.c));}
 interceptors(path,t){
  const on=this.players.filter(q=>q.t!==t&&path.some(s=>same(s,q)));
  const ends=[path[0],path[path.length-1]];
  const near=this.players.filter(q=>q.t!==t&&q.a==='lei'&&!on.includes(q)&&ends.some(s=>Math.abs(s.r-q.r)+Math.abs(s.c-q.c)===1));
  return [...on,...near];
 }
 async doPass(act){
  const p=act.p,t=p.t,C=CARDS[act.k]||{},to=act.to;
  const ints=this.interceptors(act.path,t),lei=ints.filter(q=>q.a==='lei');
  const normal=ints.length>0&&!C.safe&&(act.long||ints.length>=2);
  {const rv=this.at(to,t);this.log(normal||lei.length?`${p.name} passa a bola para ${rv?rv.name+' ':''}(${sqName(to)}).`:`${p.name} passa para ${sqName(to)}.`);}
  if(normal||lei.length){
   const lan=p.a==='lan',chance=ints.length>=2?(lan?.5:1):(lan?.33:.5),auto=normal&&chance>=1;
   const txt=normal?`Interceptação ${auto?'automática (2 marcadores)':Math.round(chance*100)+'% de chance'}.`:'Este passe não pode ser interceptado normalmente.';
   const k=await this.react(1-t,`Passe de ${p.name}. ${txt}`,K=>(normal&&K.inter&&!K.u)||(K.tat&&lei.length>0),{kind:'inter',auto,act,danger:adv(t,to.r)>=3||!!C.cross,p});
   if(k){
    const tat=CARDS[k].tat;
    if(tat||auto||this.roll('inter',1-t,chance)){
     const dist=q=>Math.abs(q.r-to.r)+Math.abs(q.c-to.c);
     const q=[...(tat?lei:ints)].sort((a,b)=>dist(a)-dist(b))[0];
     this.ball=sq(q.r,q.c);this.gain(q.t);this.log(`${q.name} intercepta!`);
     if(CARDS[k].counter){
      const sp=this.passTargets(q,'short'),mv=this.moveDests(q,1);
      const ch=await this.ctrl[q.t].counterChoice(this,q.t,q,sp,mv);
      if(ch&&ch.kind==='pass'){const o=sp.find(o=>same(o.to,ch.to));if(o){this.log('Contra-Ataque: passe extra.');await this.onUpdate('step');await this.doPass({p:q,k:'ps',type:'pass',...o});}}
      else if(ch&&ch.kind==='move'){const o=mv.find(o=>same(o.to,ch.to));if(o){this.log('Contra-Ataque: movimento extra.');await this.onUpdate('step');await this.doMove({p:q,type:'move',noReact:true,...o});}}
     }
     return;
    }
    this.log('A interceptação falhou.');
   }
  }
  this.ball=sq(to.r,to.c);
  const mate=this.at(to,t),opp=this.at(to,1-t);
  if(!mate&&opp){this.gain(1-t);this.log(`A bola cai nos pés de ${opp.name}.`);return;}
  if(!mate)this.log('A bola fica solta.');
  if(mate&&mate.a==='cab'&&isArea(t,to)){
   const k=await this.react(t,`${mate.name} recebeu o passe na área. Jogar Peixinho (chute de poder 2${C.cross?', no lugar do chute do cruzamento':''})?`,K=>K.pei,{kind:'peixinho',p:mate});
   if(k){this.log(`${mate.name} dá o peixinho!`);await this.onUpdate('step');await this.doShot(mate,2);return;}
  }
  if(C.cross&&mate&&isArea(t,to)){this.log(`Cruzamento na área: ${mate.name} finaliza!`);await this.onUpdate('step');await this.doShot(mate,1);return;}
  if(mate&&mate.a==='cab'&&isArea(t,to)&&act.long&&await this.ctrl[t].headerChoice(this,t,mate)){this.log(`${mate.name} cabeceia de graça!`);await this.onUpdate('step');await this.doShot(mate,0);return;}
  if(mate&&mate.a==='mae'){
   const tg=this.passTargets(mate,'short').filter(o=>this.at(o.to,t)&&this.at(o.to,t)!==mate);
   const k=tg.length?await this.react(t,`${mate.name} recebeu o passe. Jogar Toque de primeira?`,K=>K.toq,{kind:'toque',p:mate,targets:tg}):null;
   if(k){
    const sel=await this.ctrl[t].pickSquare(this,t,'Toque de primeira: escolha o companheiro que recebe',tg.map(o=>o.to),{kind:'toque',p:mate});
    const o=tg.find(x=>sel&&same(x.to,sel))||tg[0],q=this.at(o.to,t);
    this.log(`${mate.name} toca de primeira.`);await this.onUpdate('step');
    await this.doPass({p:mate,k:'u_mae',type:'pass',...o});
    if(this.restart===null&&this.poss===t&&same(this.ball,q)&&same(q,this.ball)&&this.canShoot(q)){
     const dif=this.shotInfo(q,1).dif;
     if(await this.ctrl[t].confirm(this,t,{kind:'shoot',p:q,power:1,text:`${q.name} recebeu o toque. Chutar de graça com poder 1 (dificuldade ${dif})?`,yes:'Chutar',no:'Não'})){this.log(`${q.name} chuta de primeira!`);await this.onUpdate('step');await this.doShot(q,1);}
    }
   }
  }
 }
 /* Impenetravel: the Muralha may step into the shooter's quadrant (swapping with a teammate there) */
 murCanEnter(p,d){const m=this.players.find(q=>q.t===d&&q.a==='mur');return !!m&&Math.abs(m.r-p.r)+Math.abs(m.c-p.c)===1;}
 async murEnter(p,d){
  if(!this.murCanEnter(p,d))return false;const m=this.players.find(q=>q.t===d&&q.a==='mur');
  const ok=await this.ctrl[d].confirm(this,d,{kind:'mur',p:m,text:`Mover ${m.name} (Muralha) para o quadrante do chutador? A marcação e o bônus da Muralha passam a contar.`,yes:'Mover',no:'Ficar'});
  if(!ok)return false;this.enter(m,sq(p.r,p.c));return true;
 }
 async doShot(p,base,pen,so){
  const t=p.t,d=1-t,si=pen?{power:base,dif:0}:this.shotInfo(p,base,so),mu=this.at(p,d);let power=si.power,dif=si.dif,defAdd=0;
  this.log(`${p.name} chuta! Poder ${power} contra dificuldade ${dif}.`);await this.onUpdate('step');
  for(;;){const k=await this.react(d,`Chute de ${p.name}: poder ${power}, dificuldade ${dif}.`,C=>C.def,{kind:'defense',power,dif,p,base,so});if(!k)break;dif+=CARDS[k].def;defAdd+=CARDS[k].def;
   if(CARDS[k].imp&&!pen&&await this.murEnter(p,d)){dif=this.shotInfo(p,base,so).dif+defAdd;this.log(`A Muralha entra no quadrante do chutador.`);}
   this.log(`Dificuldade sobe para ${dif}.`);}
  while(power<dif){
   const have=this.hand[t].reduce((s,k)=>s+sv(k),0);if(!have)break;
   const k=await this.react(t,`Faltam ${dif-power} de poder (você tem ${have} na mão).`,C=>C.shot&&!C.u,{kind:'support',power,dif,have});if(!k)break;
   power+=CARDS[k].shot;this.log(`Poder do chute sobe para ${power}.`);
  }
  if(power>=dif){await this.goal(t,pen?'pênalti':undefined);return;}
  this.log('Defendido! O chute não entrou.');
  this.poss=d;this.ball=sq(d===0?0:4,1);
  if(!this.at(this.ball,d)){
   const mine=this.players.filter(q=>q.t===d);
   const s=await this.ctrl[d].pickSquare(this,d,'Escolha um jogador para repor a bola na sua área',mine.map(q=>sq(q.r,q.c)),{kind:'keeper'});
   const q=this.at(s,d);q.r=this.ball.r;q.c=this.ball.c;
  }
 }
 async playTurn(){
  const t=this.turn;this.turnNo++;{const c0=this.poss===t?this.carrier():null;this.players.forEach(q=>{q.mv=false;q.hb=q===c0;});}this.actions=0;this.freeUsed=false;this.turnOver=false;this.ensaiada=false;if(this.skipDraw[t])this.skipDraw[t]=false;else this.draw(t,2,99);
  this.log(`— Turno ${this.turnNo}: ${TEAM[t]} —`);
  for(;;){
   await this.onUpdate('step');
   const list=[...(this.canPay(t)?this.legal(t):this.legal(t).filter(a=>a.k==='u_arm')),...this.freeMoves(t)];
   const act=await this.ctrl[t].turn(this,t,list);
   if(!act){
    if(this.actions===0&&this.hand[t].length){const j=await this.ctrl[t].pay(this,t,'pass');if(j===-1)continue;const k=this.use(t,j);this.log(t===ME?`Você passa o turno e descarta ${CARDS[k].n}.`:`${TEAM[t]} passa o turno e descarta 1 carta.`);}
    break;}
   if(act.type==='free'){this.freeUsed=true;this.log(`${TEAM[t]} usa o movimento livre.`);await this.doMove({...act,noReact:true});continue;}
   {const uk=this.use(t,act.i);this.burn(t,uk);}
   if(this.actions>0&&!this.ensaiada&&act.k!=='u_arm'){const j=await this.ctrl[t].pay(this,t);const k=this.use(t,j);if(t===ME)this.log(`Custo da ação extra: ${CARDS[k].n}.`);else this.log(`${TEAM[t]} descarta 1 carta pela ação extra.`);}
   this.actions++;
   this.log(`${TEAM[t]} joga ${act.type==='tackle'?'Desarme':(CARDS[act.k].p?CARDS[act.k].n:CARDS[act.k].a)}.`);
   const had=this.poss===t;
   await this.onUpdate('play',t,act.k);
   const before=this.logs.length;
   await this.perform(act);
   if(this.restart!==null||this.turnOver)break;
   const lost=this.logs.slice(before).some(m=>m===`${TEAM[1-t]} fica com a posse.`);
   if(lost||(had&&this.poss!==t))break;
  }
  while(this.hand[t].length>7){const j=await this.ctrl[t].pay(this,t,'limit');this.use(t,j);}
 }
 async run(first,maxTurns=Infinity){
  try{
   let f=first;if(f===undefined||f===null){const x=this.rand();f=x<.5?0:1;this.rolls.push({type:'saida',team:f,p:.5,good:true,x:Math.round(x*1000)/1000},{type:'saida',team:1-f,p:.5,good:false,x:Math.round(x*1000)/1000});}
   await this.kickoff(f);this.turn=f;
   while(!this.over&&this.turnNo<maxTurns){
    await this.playTurn();
    if(this.restart!==null){const x=this.restart;this.restart=null;await this.kickoff(x);this.turn=x;}
    else this.turn=1-this.turn;
   }
  }catch(e){if(!(e instanceof GameOver))throw e;}
  await this.onUpdate('end');
 }
}
const formation=(t,kick)=>{const l=kick?[[2,1],[1,0],[1,2],[0,1],[2,0]]:[[1,1],[1,0],[1,2],[0,1],[2,2]];return l.map(([r,c])=>sq(t===0?r:4-r,t===0?c:2-c));};


/* ---- online: deterministic lockstep. Both browsers run the same Game with the same seed; only the players' decisions travel ---- */
function mulberry(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function netSetup(seed){const r=mulberry(seed),ids=Object.keys(ABIL);for(let i=ids.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];}
 return {first:r()<.5?0:1,pool:ids.slice(0,10),grand:mulberry((seed^0x9e3779b9)>>>0)};}
/* io: {pull(since)->[values], post(n,value)}; local: controller used for this seat's own decisions (Human in the browser, AI in tests) */
function makeNet(io,seat,local,poll=700){
 const S={n:0,log:[],seat,local,onWait:null};
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const sq2=x=>x&&{r:x.r,c:x.c};
 S.decide=async(who,fn,ser,de)=>{
  const n=S.n++;
  if(n>=S.log.length&&who!==seat){
   if(S.onWait)S.onWait(true);
   while(n>=S.log.length){const got=await io.pull(S.log.length);if(got&&got.length){for(const v of got)S.log.push(v);}if(n>=S.log.length)await sleep(poll);}
   if(S.onWait)S.onWait(false);
  }
  if(n<S.log.length)return de(S.log[n]);
  const v=await fn();let o=ser(v);if(o===undefined)o=null;
  await io.post(n,o);if(S.log.length===n)S.log.push(o);return v;
 };
 const D=S.decide,L=()=>S.local;
 S.ctrl={
  setup:(g,x,k)=>D(x,()=>L().setup(g,x,k),p=>p.map(sq2),p=>p),
  counterChoice:(g,x,q,sp,mv)=>D(x,()=>L().counterChoice(g,x,q,sp,mv),v=>v?{kind:v.kind,to:sq2(v.to)}:null,v=>v),
  extraMove:(g,x,p,mv)=>D(x,()=>L().extraMove(g,x,p,mv),sq2,v=>v),
  confirm:(g,x,i)=>D(x,()=>L().confirm(g,x,i),b=>!!b,b=>b),
  headerChoice:(g,x,p)=>D(x,()=>L().headerChoice(g,x,p),b=>!!b,b=>b),
  swapChoice:(g,x,p,m)=>D(x,()=>L().swapChoice(g,x,p,m),b=>!!b,b=>b),
  turn:(g,x,list)=>D(x,()=>L().turn(g,x,list),a=>a?list.indexOf(a):null,i=>i===null||i===undefined?null:list[i]),
  pay:(g,x,why)=>D(x,()=>L().pay(g,x,why),i=>i,i=>i),
  react:(g,x,text,opts,info)=>D(x,()=>L().react(g,x,text,opts,info),i=>i===undefined?null:i,i=>i),
  pickSquare:(g,x,title,list,info)=>D(x,()=>L().pickSquare(g,x,title,list,info),sq2,v=>v&&(list.find(y=>same(y,v))||v))
 };
 return S;
}

/* ---- AI: uses only public state and its own hand ---- */
const AI={
 PO:{noise:1.2,premPen:.4,need0:0,need0full:-1,need1:3.5,need2:6,need3:9,needFree:9,need8:9,freeThr:.3,defProb:.8,defMax:2,interProb:.7,reactProb:.75,shotHi:14,shotMid:10,shotLo:6,shotNo:-5,passFwd:2.5,passMate:2,passNoMate:-3,carFwd:3,passOpp:1,passInt2:7,passInt1:2.5,passCentre:.5,passCross:7,slideFair:6,slideZag:5,slideNorm:2.5,slideRed:-6,tackS:6.5,tackN:5.2,carOpp:1.5,carArea:2,looseBall:8,supp:2.2,supFwd:.6,supOpp:.5,offMd:2,defMd:1.2,defBall:3,defBack:1,hardProb:.3,sacProb:.5,shotOpp:0,defReinf:0,supOpp2:0,capBase:.6,ensBase:2.5},
 PN:null,
 P:null,
 async setup(g,t,kick){return formation(t,kick);},
 async swapChoice(g,t,p,mate){return false;},
 async extraMove(g,t,p,mv){let b=null,bs=.3;for(const o of mv){const x=this.score(g,t,{p,type:'move',to:o.to,path:o.path})+g.rand();if(x>bs){bs=x;b=o.to;}}return b;},
 async confirm(g,t,info){
  if(info.kind==='mur')return true;
  if(info.kind==='shoot'){const p=info.p;return g.difficulty(p)<=info.power+g.shotBonus(p)+g.hand[t].reduce((s,k)=>s+sv(k),0);}
  return g.rand()<.7;
 },
 async headerChoice(g,t,p){return g.difficulty(p)<=g.hand[t].reduce((s,k)=>s+sv(k),0);},
 async counterChoice(g,t,q,sp,mv){
  const sc=s=>adv(t,s.r)*2-(g.at(s,1-t)?3:0)+(g.at(s,t)?2:0);
  const po=sp.filter(o=>g.at(o.to,t)&&adv(t,o.to.r)>adv(t,q.r)).sort((a,b)=>sc(b.to)-sc(a.to));
  if(po.length)return {kind:'pass',to:po[0].to};
  const fw=mv.filter(o=>adv(t,o.to.r)>adv(t,q.r)&&!g.at(o.to,1-t));
  return fw.length?{kind:'move',to:fw[0].to}:null;
 },
 score(g,t,a){
  const p=a.p,car=g.poss===t?g.carrier():null,md=(x,y)=>Math.abs(x.r-y.r)+Math.abs(x.c-y.c);
  const opp=s=>g.at(s,1-t)?1:0,fwd=s=>adv(t,s.r);
  const support=g.hand[t].reduce((s,k)=>s+sv(k),0);
  if(a.type==='gk')return 30;
  if(a.k==='u_dri'&&a.type==='move'){const q={...p,r:a.to.r,c:a.to.c,mv:true};let sc=this.score(g,t,{...a,k:'mv'});if(adv(t,q.r)>=3){const sup=g.hand[t].reduce((x,k)=>x+sv(k),0),si=g.shotInfo(q,1),m=sup+si.power-1-si.dif;sc+=(m>=2?this.P.shotHi:m>=1?this.P.shotMid:m===0?this.P.shotLo:this.P.shotNo)*.8;}return sc;}
  if(a.type==='ensaiada')return g.hand[t].length>=5?this.P.ensBase:-9;
  if(a.type==='capitao'){const c=g.carrier(),bs=g.ball;return this.P.capBase+(md(p,bs)-md(a.to,bs))*.8-(g.at(a.to,1-t)?2:0)-(c&&g.poss===t&&md(a.to,c)>2?1:0);}
  if(a.type==='shot'){const si=g.shotInfo(p,a.base!==undefined?a.base:1,a.so),m=support+si.power-1-si.dif;const sc=m>=2?this.P.shotHi:m>=1?this.P.shotMid:m===0?this.P.shotLo:this.P.shotNo;return sc-this.P.shotOpp*g.hand[1-t].length;}
  if(a.type==='pass'){
   const mate=g.at(a.to,t),o=opp(a.to);if(!mate&&o)return -10;
   const ni=g.interceptors(a.path,t).length,n=CARDS[a.k].safe||(!a.long&&ni<2)?0:ni;
   let s=(fwd(a.to)-fwd(p))*this.P.passFwd+(mate?this.P.passMate:this.P.passNoMate)-o*this.P.passOpp-(n>=2?this.P.passInt2:n*this.P.passInt1)+(a.to.c===1?this.P.passCentre:0);
   if(CARDS[a.k].cross&&mate&&isArea(t,a.to))s+=this.P.passCross;
   return s-.5;
  }
  if(a.type==='slide'){const area=isArea(1-t,a.to),red=area||hang(p);const Q=this.P;return CARDS[a.k].fair?(area?-3:Q.slideFair):p.a==='zag'?(red?-1:Q.slideZag):(red?Q.slideRed:Q.slideNorm);}
  if(a.type==='tackle')return CARDS[a.k].safe?this.P.tackS:this.P.tackN;
  const to=a.to;
  if(p===car){let s=(fwd(to)-fwd(p))*this.P.carFwd-opp(to)*this.P.carOpp-opp(p)*this.P.carOpp+(isArea(t,to)?this.P.carArea:0);return s;}
  if(same(to,g.ball)&&!g.at(g.ball,g.poss))return this.P.looseBall;
  if(g.poss===t){
   if(car)return (fwd(to)>=3&&fwd(p)<3&&!opp(to))?this.P.supp:(fwd(to)-fwd(p))*this.P.supFwd-opp(to)*this.P.supOpp;
   return (md(p,g.ball)-md(to,g.ball))*this.P.offMd;
  }
  let s=(md(p,g.ball)-md(to,g.ball))*this.P.defMd;
  if(same(to,g.ball))s+=this.P.defBall;
  if(fwd(to)<fwd(p)&&fwd(p)>fwd(g.ball))s+=this.P.defBack;
  return s;
 },
 async turn(g,t,list){
  let free=null,fs=this.P.freeThr;
  for(const a of list.filter(a=>a.type==='free')){const s=this.score(g,t,{...a,type:'move'})+g.rand();if(s>fs){fs=s;free=a;}}
  if(free)return free;
  list=list.filter(a=>a.type!=='free');
  let best=null,bs=-1e9;
  for(const a of list){const s=this.score(g,t,a)+g.rand()*this.P.noise-(CARDS[a.k].p?this.P.premPen:0);if(s>bs){bs=s;best=a;}}
  const P=this.P;let need=g.actions===0?(g.hand[t].length>=6?P.need0full:P.need0):g.actions===1?P.need1:g.actions===2?P.need2:P.need3;
  if(g.actions>0&&!g.ensaiada){const h=g.hand[t].length;if(h>=9)need=Math.min(need,P.needFree);else if(h===8)need=Math.min(need,P.need8);}
  return bs>=need?best:null;
 },
 keep:{c2:9,ch:5,cd:8,d2:8,ds:7,ct:7,dg:6,cz:5,ps:5,cl:4,m2:4,pa:3,pl:3,ca:2,mv:2},
 async pay(g,t){
  const h=g.hand[t],val=(k,i)=>{const same=h.slice(0,i).filter(x=>x===k).length,movers=h.filter(x=>CARDS[x].move).length;
   return (this.keep[k]??6)-same*2.5+(CARDS[k].move&&movers<=2?8:0)+(CARDS[k].pass&&h.filter(x=>CARDS[x].pass).length<=1?3:0)-(CARDS[k].r&&!CARDS[k].a&&h.slice(0,i).filter(x=>!CARDS[x].a).length>=2?5:0);};
  let b=0;h.forEach((k,i)=>{if(val(k,i)<val(h[b],b))b=i;});return b;},
 async react(g,t,prompt,opts,info){
  const best=f=>[...opts].sort(f)[0].i;
  if(info.kind==='defense'){
   if(info.dif>info.power+this.P.defMax)return null;
   const total=g.hand[t].reduce((s,k)=>s+(CARDS[k].def||0),0);
   return total&&info.dif+total>info.power+this.P.defReinf*g.hand[1-t].length&&g.rand()<this.P.defProb?best((a,b)=>{const v=o=>CARDS[o.k].def+(CARDS[o.k].imp?(g.murCanEnter(info.p,t)?2:-.5):0);return v(b)-v(a);}):null;
  }
  if(info.kind==='support')return info.power+info.have>=info.dif+this.P.supOpp2*g.hand[1-t].length?best((a,b)=>CARDS[b.k].shot-CARDS[a.k].shot):null;
  if(info.kind==='foul'){
   const su=opts.find(o=>CARDS[o.k].suja);if(su&&(info.act.type==='shot'||adv(t,info.act.p.r)<=1||g.rand()<.4))return su.i;
   if(g.poss!==info.act.p.t&&!opts.some(o=>CARDS[o.k].hard))return null;
   if(g.poss!==info.act.p.t)return opts.find(o=>CARDS[o.k].hard).i;
   const hard=opts.find(o=>CARDS[o.k].hard),danger=info.act.type==='shot'||adv(t,info.act.p.r)<=1;
   if(hard&&(danger||g.rand()<this.P.hardProb))return hard.i;
   if(info.act.type==='shot'&&!isArea(1-t,info.d)&&!hang(info.d)&&g.rand()<this.P.sacProb){const so=opts.filter(o=>!CARDS[o.k].hard).sort((a,b)=>(this.keep[a.k]??6)-(this.keep[b.k]??6))[0];return so?so.i:null;}
   return null;
  }
  if(info.kind==='inter'){
   const tat=opts.find(o=>CARDS[o.k].tat),norm=opts.find(o=>!CARDS[o.k].u);
   if(tat&&(info.danger||!norm||g.rand()<.3))return tat.i;
   return norm&&(info.auto||g.rand()<this.P.interProb)?norm.i:null;
  }
  if(info.kind==='peixinho'){const p=info.p;return g.difficulty(p)<=2+g.shotBonus(p)+g.hand[t].reduce((s,k)=>s+sv(k),0)?opts[0].i:null;}
  if(info.kind==='toque')return info.targets.some(o=>adv(t,o.to.r)>=3)&&g.rand()<.8?opts[0].i:null;
  if(info.kind==='ladrao')return (adv(1-t,info.p.r)>=2||g.rand()<.4)?opts[0].i:null;
  if(info.kind==='dribble'){
   const pi=opts.find(o=>CARDS[o.k].u),nm=opts.find(o=>!CARDS[o.k].u);
   if(pi&&info.dests.some(s=>adv(t,s.r)>=3))return pi.i;
   const c=nm||pi;return g.rand()<.75?c.i:null;
  }
  return g.rand()<this.P.reactProb?opts[0].i:null;
 },
 async pickSquare(g,t,title,list,info){
  const val=s=>adv(t,s.r)*2-(g.at(s,1-t)?3:0)+(g.at(s,t)?2:0)+g.rand();
  if(info.kind==='taker')return [...list].sort((a,b)=>{const w=x=>{const q=g.at(x,t);return adv(t,x.r)+(hang(q)?-1:0);};return w(b)-w(a);})[0];
  if(info.kind==='capP'){const b=g.ball;return [...list].sort((x,y)=>(Math.abs(y.r-b.r)+Math.abs(y.c-b.c))-(Math.abs(x.r-b.r)+Math.abs(x.c-b.c)))[0];}
  if(info.kind==='capD'){const b=g.ball,sc=x=>Math.abs(x.r-b.r)+Math.abs(x.c-b.c)+(g.at(x,1-t)?3:0)+g.rand();return [...list].sort((x,y)=>sc(x)-sc(y))[0];}
  if(info.kind==='toque')return [...list].sort((a,b)=>adv(t,b.r)-adv(t,a.r))[0];
  if(info.kind==='keeper')return [...list].sort((a,b)=>adv(t,a.r)-adv(t,b.r))[0];
  const best=[...list].sort((a,b)=>val(b)-val(a))[0];
  if(info.optional&&!g.at(best,t))return null;
  return best;
 }
};
AI.PN={...AI.PO,noise:1.2,premPen:0.8,need0:1,need0full:-1,need1:5,need2:4.5,need3:9,needFree:9,need8:9,freeThr:0.3,defProb:1,defMax:2,interProb:1,reactProb:0.75,shotHi:14,shotMid:6,shotLo:2,shotNo:-5,passFwd:1.5,passMate:2,passNoMate:-4,carFwd:3.7,passOpp:1,passInt2:7,passInt1:2.5,passCentre:0.5,passCross:7,slideFair:6,slideZag:5,slideNorm:4.5,slideRed:-6,tackS:6.5,tackN:3.2,carOpp:0.8,carArea:2,looseBall:8,supp:2.2,supFwd:0.6,supOpp:0.5,offMd:2,defMd:0.7,defBall:3,defBack:1,hardProb:0.3,sacProb:0.5,capBase:0.6,ensBase:4.5};AI.P=AI.PN;
module.exports={Game,AI,CARDS,ABIL,NAMES,makeNet,netSetup,mulberry,formation,setME:v=>{ME=v},setTEAM:v=>{TEAM=v}};