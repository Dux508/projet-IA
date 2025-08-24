const kb = {
  crimes:['vol','assassinat','escroquerie'],
  suspects:['john','mary','alice','bruno','sophie'],
  facts:{
    has_motive:{john:['vol'],mary:['assassinat'],alice:['escroquerie']},
    was_near_scene:{john:['vol'],mary:['assassinat']},
    has_fingerprint:{john:['vol'],mary:['assassinat']},
    bank_tx:{alice:['escroquerie'],bruno:['escroquerie']},
    fake_identity:{sophie:['escroquerie']},
    eyewitness:{}
  }
};
function hasFact(s,c,map){return (map[s]||[]).includes(c);}
function isGuilty(s,c){
  const f=kb.facts;
  if(c==='vol') return hasFact(s,c,f.has_motive)&&hasFact(s,c,f.was_near_scene)&&hasFact(s,c,f.has_fingerprint);
  if(c==='assassinat') return hasFact(s,c,f.has_motive)&&hasFact(s,c,f.was_near_scene)&&(hasFact(s,c,f.has_fingerprint)||hasFact(s,c,f.eyewitness));
  if(c==='escroquerie') return hasFact(s,c,f.bank_tx)||hasFact(s,c,f.fake_identity);
  return false;
}
function listProofs(s,c){
  const f=kb.facts,p=[];
  if(hasFact(s,c,f.has_motive))p.push('Mobile');
  if(hasFact(s,c,f.was_near_scene))p.push('Présence');
  if(hasFact(s,c,f.has_fingerprint))p.push('Empreinte');
  if(hasFact(s,c,f.eyewitness))p.push('Témoin');
  if(hasFact(s,c,f.bank_tx))p.push('Transaction');
  if(hasFact(s,c,f.fake_identity))p.push('Fausse identité');
  return p;
}
const selS=document.getElementById('suspect'),selC=document.getElementById('crime'),form=document.getElementById('analyse-form');
const outS=document.getElementById('out-suspect'),outC=document.getElementById('out-crime'),outV=document.getElementById('out-verdict'),outP=document.getElementById('out-preuves'),sec=document.getElementById('resultat');
function populate(sel,arr){arr.forEach(v=>{let o=document.createElement('option');o.value=v;o.textContent=v;sel.appendChild(o);});}
populate(selS,kb.suspects);populate(selC,kb.crimes);
form.addEventListener('submit',e=>{
  e.preventDefault();
  const s=selS.value,c=selC.value,v=isGuilty(s,c)?'guilty':'not_guilty';
  outS.textContent=s;outC.textContent=c;outV.textContent=v;outV.className=v;
  outP.innerHTML='';listProofs(s,c).forEach(pr=>{let li=document.createElement('li');li.textContent=pr;outP.appendChild(li);});
  sec.hidden=false;
});