# Auditoria especializada: Demanda no Calor em Dados

Reauditoria da correcao de 31/12/2026 sobre o dashboard de demanda
eletrica e calor: recorde de 112.186 MW em 14/12/2026, tres recordes
em 21 dias, projecao do ONS de janeiro de 2027 8,1% acima de janeiro
de 2026, recorte ilustrativo de 124 linhas (31 dias, 4 regioes) com
fonte valida ate 2027-01-30. Auditor que reprova corrige na mesma
passada; os defeitos achados (KPI somando dias, overflow de canvas,
@media invalido e pico acima do recorde) foram corrigidos e
reverificados com capturas olhadas.

| Auditor | Veredito | Evidencia |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Identidade de jornal de dados em papel quente, marrom e laranja queimado, serifada nos titulos; dashboard BI com abas, filtros que cruzam os graficos, ranking, dispersao e tabela exportavel, sem paleta de outro projeto |
| AUD-02 Layout visual | PASSA | Screenshot desktop 1440, tablet 768 e mobile 390 olhados em tests/visual-baselines/resultado-*.png: overflow zero apos a correcao do canvas, KPI medio legivel, sem corte nem sobreposicao |
| AUD-03 UX/navegacao | PASSA | Filtro de regiao cruza KPIs, serie, ranking e tabela; abas nomeadas; estado vazio com proxima acao, carregando skeleton com aria-busy e erro com botao Tentar de novo testados em tests/ui-estados.test.mjs |
| AUD-04 Acessibilidade/performance | PASSA | Axe real no gate visual sem critical/serious nos 3 viewports, foco visivel, forced-colors com cores de sistema, budget gzip medido em scripts/perf-budget.mjs |
| AUD-05 Front-end/codigo | PASSA | Console silencioso em scripts/console-check.mjs, zero montagem de HTML por string travado pelo lint, typecheck de contratos e dados extremos recusados pelo contrato de dados |
| AUD-06 Back-end/dados | PASSA | Sem servidor; a camada de dados e o contrato executavel scripts/contrato-dados.mjs: forma, volume de 124 linhas, dominio das 4 regioes, ancora de 112186 MW e fonte dentro da validade |
| AUD-07 Full-stack/contratos | PASSA | Contrato entre nucleo, dataset.csv e fonte.json conferido no CI; divergencia entre CSV e nucleo reprova antes de publicar |
| AUD-08 Arsenal/referencias | PASSA | Cadeia referencia, decisao e evidencia em docs/ESPECIALISTAS.md, com Playwright no gate visual e pixelmatch na regressao |
| AUD-09 Cetico independente | PASSA | Refutacao tentada: soma regional de 14/12 refeita (112186), pico maximo conferido dia a dia, projecao de 100.000 MW para 108.100 refeita a mao e KPI medio recalculado do recorte |
