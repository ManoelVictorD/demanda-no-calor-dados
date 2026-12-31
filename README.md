# Demanda no calor, em dados

Dashboard completo de demanda elétrica e calor: recordes, série temporal, dispersão temperatura e demanda, ranking por região, projeção de janeiro e tabela exportável.

![CI](https://github.com/ManoelVictorD/demanda-no-calor-dados/actions/workflows/ci.yml/badge.svg)

## Dor que resolve

Demanda elétrica bateu três recordes em 21 dias até 112.186 MW em 14/12/2026 e o ONS projeta janeiro de 2027 8,1% acima de janeiro de 2026, sem análise aberta ligando pico, média diária e calor (nota do painel).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/demanda-no-calor-dados/ ou rode localmente:

```bash
npm test
npm run build
```

Tipo do programa diário: Análise de Dados. Tudo roda localmente, sem conta e sem enviar dado pessoal para servidor. Ferramenta educativa: não substitui orientação profissional da área.

## Fonte, recorte e frescor

Fatos, fonte e data em `data/fonte.json`, atualizado em 31/12/2026 e válido até 30/01/2027. O script `npm run check:frescor` reprova depois do vencimento. O que a fonte não pública aparece como não publicado ou null, nunca como zero inventado.

## Segurança

Veja `SECURITY.md` e `THREAT-MODEL.md`. Canário de detecção A49 plantado neste repositório: https://canarytokens.com/stuff/cv3bycc06dq4pv484xhmu17rd/payments.js (não acesse; é tripwire de detecção de cópia indevida).

## Licença

MIT.
