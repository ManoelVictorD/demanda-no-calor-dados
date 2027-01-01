// Série ilustrativa ancorada nos agregados publicados na nota do painel:
// três recordes em 21 dias até 112.186 MW em 14/12/2026 e projeção do ONS de
// janeiro de 2027 8,1% acima de janeiro de 2026. Regiões são recorte de
// demonstração para cruzar pico, média e calor, não série oficial do ONS.
const REGIOES=[["Sudeste/Centro-Oeste",0.58],["Sul",0.17],["Nordeste",0.16],["Norte",0.09]];
function gerar(){ const rows=[]; let seed=11; const rnd=()=>{seed=(seed*1103515245+12345)%2147483648; return seed/2147483648;};
 for(let dia=1;dia<=31;dia++){ const pico=dia===14?112186:Math.min(111500,98000+Math.round(rnd()*11000)+dia*220);
  for(const [região,parte] of REGIOES){ const demanda=Math.round(pico*parte);
   rows.push({data:"2026-12-"+String(dia).padStart(2,"0"),região,demanda_mw:demanda,pico_nacional_mw:pico,temperatura:Math.round((28+rnd()*8+(dia===14?4:0))*10)/10,media_diaria_mw:Math.round(demanda*0.82)}); } }
 return rows; }
export const DADOS=gerar();
export const DIMENSOES=[{id:"região",rótulo:"Região (recorte de demonstração)"}];
export const METRICAS=[{id:"demanda_mw",rótulo:"Demanda média no pico (MW)",soma:false,contexto:"Média do recorte filtrado. Âncora publicada: recorde de 112.186 MW em 14/12/2026."},
 {id:"temperatura",rótulo:"Temperatura média (°C)",soma:false,contexto:"Calor para cruzar com o pico na dispersão."},
 {id:"media_diaria_mw",rótulo:"Média diária média (MW)",soma:false,contexto:"Comparativo pico contra média do dia, média do recorte."}];
export function filtrar(rows,filtros){ return rows.filter(r=>Object.entries(filtros||{}).every(([k,v])=>v==="todas"||String(r[k])===String(v))); }
export function agregar(rows,m){ if(!rows.length) return 0; const soma=rows.reduce((a,r)=>a+(Number(r[m.id])||0),0); return m.soma?soma:soma/rows.length; }
export function fmt(v,m){ if(m.soma||Math.abs(v)>=1000) return Math.round(v).toLocaleString("pt-BR"); return v.toFixed(1).replace(".",","); }
export function projecaoJaneiro(mediaJaneiro2026){ return Math.round(mediaJaneiro2026*1.081); }
export function analisar(v){ const rows=filtrar(DADOS,{região:v.região||"todas"});
 const pico=Math.max(...rows.map(r=>r.pico_nacional_mw),0);
 return {título:"Pico do recorte: "+pico.toLocaleString("pt-BR")+" MW",nível:pico>=112186?"atenção":"ok",resumo:"Projeção do ONS no recorte: janeiro de 2027 8,1% acima de janeiro de 2026. Para uma média de 100.000 MW, a projeção é "+projecaoJaneiro(100000).toLocaleString("pt-BR")+" MW.",itens:[{rótulo:"Linhas",valor:String(rows.length)},{rótulo:"Pico nacional",valor:pico.toLocaleString("pt-BR")+" MW"},{rótulo:"Projeção janeiro (+8,1%)",valor:projecaoJaneiro(100000).toLocaleString("pt-BR")+" MW sobre 100.000"}],ações:["Cruze temperatura e demanda na dispersão.","Confira a série oficial do ONS antes de publicar número novo."],série:rows.slice(0,12).map(r=>r.demanda_mw),serieRotulo:"Demanda MW, primeiras linhas"}; }
export const CONFIG={campos:[]};
