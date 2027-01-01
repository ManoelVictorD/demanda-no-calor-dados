# Runbook: Demanda no Calor em Dados

Dashboard estatico de demanda eletrica e calor. Ancora publicada:
recorde de 112.186 MW em 14/12/2026, tres recordes em 21 dias, e
projecao do ONS de janeiro de 2027 8,1% acima de janeiro de 2026.
Recorte ilustrativo de 124 linhas em data/dataset.csv, fonte em
data/fonte.json valida ate 2027-01-30. Nada aqui coleta dado de
usuario; o risco operacional e numero errado ou vencido no ar.

## Subida (deploy)
1. Rodar a suite completa antes de publicar: `npm ci --ignore-scripts`,
   `npm test`, `npm run test:coverage`, `node scripts/contrato-dados.mjs`,
   `node scripts/mutation-check.mjs` e `node scripts/lint.mjs`.
2. Conferir o build: `npm run build` monta dist/ com index, src, data
   e dist/.well-known/security.txt; o workflow pages.yml publica com
   include-hidden-files para o security.txt nao sumir.
3. Push na main dispara o Pages; acompanhar o run ate verde e abrir
   https://manoelvictord.github.io/demanda-no-calor-dados/ como
   espectador, clicando no filtro de regiao e nas cinco abas.

## Saude (health-check)
- Uptime horario em .github/workflows/uptime.yml confere HTTP 200,
  titulo e CSP no Pages e abre issue sem duplicar se cair.
- `node scripts/console-check.mjs` prova console silencioso na
  abertura e na troca de aba; `node scripts/qa-visual.mjs` prova axe
  limpo, overflow zero e baseline nos viewports desktop, tablet e
  mobile.
- Frescor: data/fonte.json valido_ate 2027-01-30; vencido, o contrato
  de dados reprova e o numero nao pode ser apresentado como atual.

## Diagnostico
- KPI estranho: conferir se a metrica soma ou media em src/core.js
  METRICAS; demanda e media diaria sao media do recorte, nunca soma
  de dias. O recorde e 112186 MW so em 2026-12-14.
- Pico acima do recorde: rodar `node scripts/contrato-dados.mjs`; ele
  nomeia a linha fora do dominio e a ancora divergente.
- Overflow no celular: canvas tem max-width 100% e a tabela rola em
  .tabela-rolagem; se voltar, a captura mobile da baseline mostra.
- CI vermelho: ler o log do job que falhou antes de mexer; diff
  visual publica artefato diff-*.png e atual-*.png para conferencia.

## Rollback
1. Identificar o ultimo commit bom no historico da main.
2. Reverter com commit novo (nunca reset): `git revert <sha>` local
   ou pela interface do GitHub, mantendo o historico auditavel.
3. O Pages republica sozinho; confirmar 200, titulo e o KPI medio no
   site ao vivo e rodar o contrato de dados no commit revertido.
4. Se o problema for dado vencido, rollback nao resolve: atualizar
   fonte, data e contrato na mesma passada ou tirar o numero do ar
   declarando o recorte encerrado.

## Escalacao
- Site fora do ar por mais de 1 hora: issue do uptime vira registro do
  incidente em INCIDENT-RESPONSE.md com horario, causa e prova.
- Numero contestado por leitor: responder com fonte e data da ancora
  (112.186 MW em 14/12/2026, ONS +8,1% em janeiro) e corrigir na
  mesma passada se a contestacao estiver certa.
- Alerta de seguranca: tratar pelo SECURITY.md e pelo security.txt
  publicado; nunca acessar a URL do canario A49.
