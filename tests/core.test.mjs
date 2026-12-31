import {test} from "node:test"; import assert from "node:assert/strict";

import {DADOS,filtrar,projecaoJaneiro,analisar} from "../src/core.js";
test("dataset dezembro por região",()=>assert.equal(DADOS.length,31*4));
test("recorde de 14/12 presente",()=>assert.ok(DADOS.some(r=>r.data==="2026-12-14"&&r.pico_nacional_mw===112186)));
test("projeção mais 8,1 por cento",()=>assert.equal(projecaoJaneiro(100000),108100));
test("filtro por região",()=>assert.ok(filtrar(DADOS,{região:"Sul"}).every(r=>r.região==="Sul")));
test("soma regional fecha o pico",()=>{const t=DADOS.filter(r=>r.data==="2026-12-14").reduce((a,r)=>a+r.demanda_mw,0); assert.ok(Math.abs(t-112186)<10,t);});
test("analisar não quebra",()=>assert.ok(analisar({}).título));
