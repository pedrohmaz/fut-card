# Gera dev/engine_net.js (só o motor, sem interface) a partir de ../index.html, para os testes em Node.
import os
d=os.path.dirname(os.path.abspath(__file__))
s=open(d+'/../index.html',encoding='utf-8').read()
j=s[s.index('<script>')+8:s.rindex('</script>')]
open(d+'/engine_net.js','w').write(j[:j.index('const $=id=>')]+'module.exports={Game,AI,CARDS,ABIL,NAMES,makeNet,netSetup,mulberry,formation,setME:v=>{ME=v},setTEAM:v=>{TEAM=v}};')
