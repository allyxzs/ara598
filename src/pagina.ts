// UI-objeto: caderno de campo espiralado, papel quadriculado, binóculo
// desenhado no topo e mapa de observações riscado à mão com alfinetes.
// Sem CDN, sem fonte externa.
export const PAGINA_HTML = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 598 — Ciência Cidadã · Caderno de campo</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#6d7f5e;background-image:radial-gradient(#61744f 1.5px,transparent 1.5px);background-size:24px 24px;font-family:Georgia,'Times New Roman',serif;color:#2e4a34;padding:28px 14px 42px}
.caderno{max-width:940px;margin:0 auto;background:#fbf7e8;background-image:linear-gradient(#e3e8cf 1px,transparent 1px),linear-gradient(90deg,#e3e8cf 1px,transparent 1px);background-size:26px 26px;border-radius:6px 16px 16px 6px;box-shadow:0 18px 42px rgba(20,35,20,.5);padding:30px 40px 38px 74px;position:relative}
.espiral{position:absolute;left:14px;top:18px;bottom:18px;width:34px;background-image:radial-gradient(circle at 17px 14px,transparent 8px,#8a8f7a 9px,#8a8f7a 12px,transparent 13px);background-size:34px 44px;background-repeat:repeat-y}
.binoculo{position:absolute;top:22px;right:34px;width:150px}
h1{margin:0;font-size:33px;letter-spacing:1px}.sub{color:#5c7263;font-style:italic;margin:4px 170px 14px 0}
.mapa{border:2px solid #4e7a3a;border-radius:10px;background:#eef2dc;background-image:radial-gradient(#cdd8ae 1px,transparent 1px);background-size:22px 22px;height:250px;position:relative;overflow:hidden;margin:14px 0}
.mapa .rio{position:absolute;left:-30px;right:-30px;top:150px;height:34px;background:#b9d2dd;border-radius:50%;transform:rotate(-4deg)}
.mapa .titulo{position:absolute;left:14px;top:10px;font-variant:small-caps;letter-spacing:2px;color:#4e7a3a;font-weight:bold}
.alfinete{position:absolute;transform:translate(-50%,-100%);text-align:center;cursor:pointer}
.alfinete i{display:block;width:16px;height:16px;margin:0 auto;background:#b03a2e;border:2px solid #fbf7e8;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:2px 2px 4px rgba(0,0,0,.3)}
.alfinete span{font-size:11px;background:#fbf7e8;border:1px solid #b9c49a;padding:1px 5px;border-radius:3px;white-space:nowrap}
table{width:100%;border-collapse:collapse;margin:8px 0 16px}
th{text-align:left;border-bottom:2px solid #2e4a34;padding:6px 8px;font-variant:small-caps;letter-spacing:1px}
td{padding:6px 8px;border-bottom:1px dotted #a9b98d}
.projeto{display:flex;align-items:center;gap:12px;margin:8px 0}
.projeto b{width:230px}
.barra{flex:1;height:14px;background:#dde3c8;border-radius:7px;overflow:hidden}
.barra i{display:block;height:100%;background:#b07d2b}
form{display:flex;gap:10px;flex-wrap:wrap;align-items:end;margin:16px 0}
label{font-size:13px;display:flex;flex-direction:column;gap:4px}
input,select{font-family:inherit;font-size:15px;padding:7px 9px;border:1px solid #a9b98d;border-radius:6px;background:#fffdf4}
button{font-family:inherit;background:#2e4a34;color:#fbf7e8;border:0;padding:10px 16px;border-radius:6px;cursor:pointer;font-size:15px}
button.secundario{background:#b07d2b}
.ressalva{border:2px dashed #b07d2b;background:#fdf6e3;padding:12px 16px;border-radius:8px;margin-top:18px}
.rodape{margin-top:20px;color:#7a8a6d;font-size:13px;font-style:italic}
@media(max-width:640px){.caderno{padding:24px 16px 30px 56px}.sub{margin-right:0}.binoculo{display:none}}
</style></head><body>
<div class="caderno"><div class="espiral"></div>
<svg class="binoculo" viewBox="0 0 150 92" aria-hidden="true"><rect x="58" y="8" width="34" height="14" rx="5" fill="#3a3a32"/><path d="M20 22 h38 l6 52 a13 13 0 0 1 -50 0 z" fill="#2e4a34"/><path d="M92 22 h38 l6 52 a13 13 0 0 1 -50 0 z" fill="#2e4a34"/><circle cx="39" cy="74" r="13" fill="#9fc3d8" stroke="#22331f" stroke-width="4"/><circle cx="111" cy="74" r="13" fill="#9fc3d8" stroke="#22331f" stroke-width="4"/><rect x="56" y="30" width="38" height="10" fill="#3a3a32"/></svg>
<h1>Caderno de campo</h1>
<p class="sub">ARA 598 — Ciência Cidadã · observações, projetos coletivos e dados abertos, guardados só nesta máquina. Registros fictícios de exemplo.</p>
<p id="resumo">abrindo o caderno…</p>
<div class="mapa" id="mapa"><div class="rio"></div><div class="titulo">Mapa de observações (esboço)</div></div>
<h2>Registros</h2>
<table><thead><tr><th>Data</th><th>Espécie</th><th>Local</th><th>Qtd.</th><th>Observador(a)</th><th>Projeto</th></tr></thead>
<tbody id="corpo"></tbody></table>
<h2>Projetos coletivos</h2><div id="projetos"></div>
<h2>Anotar observação</h2>
<form id="form">
<label>Espécie<input id="f-especie" required placeholder="bem-te-vi"></label>
<label>Local<input id="f-local" required placeholder="Praça…"></label>
<label>Data<input id="f-data" type="date" value="2026-12-15" required></label>
<label>Quantidade<input id="f-qtd" type="number" min="1" value="1" required></label>
<label>Observador(a)<input id="f-obs" required placeholder="Seu nome"></label>
<label>Projeto<select id="f-projeto"><option>Aves da praça</option><option>Borboletas do jardim</option></select></label>
<button type="submit">Anotar no caderno</button>
<button type="button" class="secundario" id="csv">Exportar CSV local</button>
</form>
<p id="aviso" aria-live="polite"></p>
<div class="ressalva"><strong>Ressalva:</strong> <span id="ressalva"></span></div>
<p class="rodape">Caderno gerado localmente pelo ARA 598 · 127.0.0.1:5980 · nenhum dado sai da máquina.</p>
</div>
<script>
var caderno=null;
function posicao(local){var h=0;for(var i=0;i<local.length;i++)h=(h*31+local.charCodeAt(i))%997;return {x:10+(h%80),y:22+((h>>3)%62)}}
function desenhar(){
  fetch('/api/analisar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({caderno:caderno})})
  .then(function(r){return r.json()}).then(function(r){
    if(r.erro){document.getElementById('aviso').textContent=r.erro;return}
    document.getElementById('resumo').textContent=r.totalObservacoes+' observações · '+r.totalIndividuos+' indivíduos · '+r.riquezaEspecies+' espécies · '+r.observadores+' observadores · '+r.periodo.inicio+' a '+r.periodo.fim;
    document.getElementById('ressalva').textContent=r.ressalva;
    document.getElementById('projetos').innerHTML=r.projetos.map(function(p){
      return '<div class="projeto"><b>'+p.nome+'</b><div class="barra"><i style="width:'+Math.min(100,p.progresso)+'%"></i></div><span>'+p.observacoes+'/'+p.metaObservacoes+' ('+String(p.progresso).replace('.',',')+'%)</span></div>';
    }).join('');
  });
  document.getElementById('corpo').innerHTML=caderno.observacoes.map(function(o){
    return '<tr><td>'+o.data+'</td><td>'+o.especie+'</td><td>'+o.local+'</td><td>'+o.quantidade+'</td><td>'+o.observador+'</td><td>'+o.projeto+'</td></tr>';
  }).join('');
  var locais={};caderno.observacoes.forEach(function(o){locais[o.local]=(locais[o.local]||0)+1});
  var mapa=document.getElementById('mapa');
  mapa.querySelectorAll('.alfinete').forEach(function(a){a.remove()});
  Object.keys(locais).forEach(function(local){
    var p=posicao(local),el=document.createElement('div');
    el.className='alfinete';el.style.left=p.x+'%';el.style.top=p.y+'%';
    el.innerHTML='<span>'+local+' · '+locais[local]+'</span><i></i>';
    el.title=local+': '+locais[local]+' registro(s)';
    mapa.appendChild(el);
  });
}
fetch('/api/demo').then(function(r){return r.json()}).then(function(d){
  caderno={nome:d.resumo.nome,projetos:[{nome:'Aves da praça',metaObservacoes:20},{nome:'Borboletas do jardim',metaObservacoes:10}],observacoes:d.observacoes};
  desenhar();
});
document.getElementById('form').addEventListener('submit',function(ev){
  ev.preventDefault();
  var n=caderno.observacoes.length+1;
  caderno.observacoes.push({id:'OBS-'+String(n).padStart(2,'0'),especie:document.getElementById('f-especie').value,local:document.getElementById('f-local').value,data:document.getElementById('f-data').value,quantidade:Number(document.getElementById('f-qtd').value),observador:document.getElementById('f-obs').value,projeto:document.getElementById('f-projeto').value,metodo:'anotação manual'});
  document.getElementById('aviso').textContent='Observação anotada neste caderno local (recarregar volta ao exemplo).';
  desenhar();
});
document.getElementById('csv').addEventListener('click',function(){
  fetch('/api/csv',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({caderno:caderno})})
  .then(function(r){return r.blob()}).then(function(b){
    var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='observacoes.csv';a.click();URL.revokeObjectURL(a.href);
  });
});
</script></body></html>
`;
