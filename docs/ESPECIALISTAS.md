# Especialistas aplicados

Segurança de aplicação, acessibilidade, performance web, privacidade e domínio do produto revisados na construção: entrada validada, CSP, foco visível, orçamento de bytes, zero coleta e regra de negócio testável.

## Vereditos ESP-01 a ESP-21 (correcao 31/12/2026)
Referencia, decisao e evidencia por departamento; N/A so por
superficie inexistente, nunca por improbabilidade.

| ID | Departamento | Veredito | Evidencia |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | Dor nomeada: tres recordes em 21 dias ate 112.186 MW em 14/12/2026 sem analise aberta ligando pico, media e calor; dashboard responde com narrativa, ranking e projecao |
| ESP-02 | Arquitetura de software | PASSA | Nucleo puro em src/core.js, interface em src/dashboard.js, dados versionados em data/ com fonte e validade |
| ESP-03 | UX/UI/design system | PASSA | Papel quente e serifada propria, abas por pergunta, filtros que cruzam tudo, estados carregando, vazio e erro completos |
| ESP-04 | Front-end | PASSA | Typecheck de contratos, console silencioso, textContent sem montagem de HTML por string, CSP restritiva no HTML |
| ESP-05 | Back-end/API | N/A | Sem servidor nem API: superficie inexistente, tudo estatico no navegador |
| ESP-06 | Dados/BI | PASSA | Dashboard nivel hard: KPIs com variacao, serie temporal, dispersao temperatura e demanda, ranking por regiao, tabela ordenavel exportavel e metodologia declarada |
| ESP-07 | Mobile | PASSA | Captura mobile 390 olhada, overflow zero, canvas responsivo e tabela com rolagem propria |
| ESP-08 | Desktop | N/A | Sem app desktop empacotado: superficie inexistente |
| ESP-09 | IoT/embarcado | N/A | Sem firmware nem hardware: superficie inexistente |
| ESP-10 | Cloud/DevOps/SRE | PASSA | Pages com security.txt publicado, CI completo, uptime horario com issue, custo zero |
| ESP-11 | Seguranca ofensiva | PASSA | ZAP baseline contra o Pages ao vivo, fuzz de entrada no nucleo e mutacao de fonte com break 100 |
| ESP-12 | Seguranca defensiva/AppSec | PASSA | Canario A49 plantado, CodeQL, gitleaks, TruffleHog, Socket Firewall e SBOM no CI |
| ESP-13 | Privacidade/LGPD | PASSA | Nenhum dado pessoal pedido, coletado ou enviado; filtro roda no aparelho |
| ESP-14 | QA/testes todas camadas | PASSA | Cobertura com threshold, mutacao real, axe, regressao visual 3 viewports, antecipatorios metamorficos e golden |
| ESP-15 | Performance | PASSA | Budget gzip medido no gate, sem dependencia de runtime |
| ESP-16 | Acessibilidade | PASSA | Axe sem critical/serious, foco visivel, forced-colors e rotulos em todos os controles |
| ESP-17 | Codigo limpo/higiene | PASSA | Lint e typecheck reais executados no CI, sem monolito |
| ESP-18 | Documentacao/DX | PASSA | Metodologia, matriz de testes, runbook e esta tabela de especialistas |
| ESP-19 | Release/supply chain | PASSA | Lockfile com integrity, SBOM CycloneDX, Actions por SHA com actions.lock |
| ESP-20 | Observabilidade/registro | PASSA | Uptime, INCIDENT-RESPONSE e runbook especifico, sem telemetria externa |
| ESP-21 | Dados/ML/IA | N/A | Sem modelo de ML nem conjunto de treino: superficie inexistente; a projecao e o fator publicado do ONS |
