# Modelo de ameaças de demanda-no-calor-dados

## Ativos
Código, dados versionados em `data/` e a confiança de quem usa a demonstração.

## Ameaças e controles
- Entrada hostil nos campos: núcleo valida, limita tamanho e nunca monta HTML com dado externo.
- Cópia indevida do repositório: canário A49 https://canarytokens.com/stuff/cv3bycc06dq4pv484xhmu17rd/payments.js plantado aqui e no README, nunca acessado pela equipe.
- Segredo vazado: secret scanning, push protection e gitleaks no CI.
- Dependência comprometida: zero dependência de runtime, Actions fixadas por SHA, Dependabot semanal.
- Dado vencido apresentado como atual: frescor com validade e workflow que reprova ao vencer.
- Cybersecurity do produto: CSP restrita, sem coleta, sem conta, sem rede com dado do usuário.

## Fora do recorte
Bancada física, integração com sistema oficial e aconselhamento profissional ficam fora, declarados no README.

## Catalogo A57 a A64 aplicado ao dashboard de demanda e calor
- A57 entrada hostil: filtro de regiao e texto livre nunca montam HTML; a
  interface usa textContent e o lint reprova montagem de HTML por string, eval e
  escrita direta no documento em qualquer arquivo do repositorio.
- A58 segredo: gitleaks, TruffleHog, secret scanning e push protection;
  pre-commit com gitleaks v8.28.0 barra antes do commit.
- A59 dependencia: devDependencies pinadas com lockfile e integrity,
  npm audit no CI, Socket Firewall na instalacao, SBOM CycloneDX e
  Dependabot semanal de npm e GitHub Actions com cooldown de 7 dias.
- A60 dado vencido: data/fonte.json declara atualizado_em 2026-12-31 e
  valido_ate 2027-01-30; o contrato de dados reprova fonte vencida e o
  workflow de frescor cobra revisao antes de apresentar numero velho.
- A61 numero inventado: a serie ilustrativa e ancorada no recorde
  publicado de 112.186 MW em 14/12/2026 e na projecao do ONS de janeiro
  de 2027 8,1% acima de janeiro de 2026; o contrato trava a ancora e
  reprova pico acima do recorde fora do dia 14.
- A62 privacidade: zero coleta, zero conta, zero rede com dado do
  usuario; filtro e exportacao rodam no navegador.
- A63 disponibilidade: Pages estatico com uptime horario que abre issue
  sem duplicar e ZAP baseline contra o site ao vivo.
- A64 copia indevida: canario A49 plantado no README e neste arquivo,
  identico, nunca acessado pela equipe; a trava confere presenca sem
  disparar o alerta.

## Matriz de testes A65 (camadas executadas e N/A por superficie)
Unidade do nucleo, contrato de dados, antecipatorios metamorficos e
golden, mutacao de fonte com break 100, cobertura com threshold,
typecheck de contratos, lint, budget de performance, QA visual com
axe, console silencioso e regressao visual por baseline em desktop
1440, tablet 768 e mobile 390, links integros com auto-teste, ZAP e
uptime no site ao vivo. GAP nomeado: HIL e bancada fisica nao se
aplicam, superficie inexistente neste dashboard estatico; integracao
com serie oficial do ONS fica fora do recorte declarado e qualquer
numero novo exige fonte, data e contrato atualizado na mesma passada.
