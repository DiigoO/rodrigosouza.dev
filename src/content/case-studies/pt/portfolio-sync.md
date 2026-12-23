---
title: Sincronização de associações entre vendedores e carteiras
summary: Desenhei e entreguei um fluxo diário para sincronizar associações de vendedores e revisar inconsistências.
company: Mercado Pago
role: Senior Software Engineer
stack: [Java, BigQuery, Datadog]
readingMinutes: 3
featured: true
order: 2
---

## Problema

As associações entre vendedores e carteiras divergiam entre BigQuery, ERP e outros sistemas. Isso gerava correções manuais e chamados de suporte.

## Minha contribuição

Defini o roadmap técnico, escrevi a RFC e desenhei, implementei, entreguei e sustentei o fluxo. A sincronização diária, baseada em eventos, processava associações em lote. Incluí limites de chamadas, validações configuráveis e uma etapa para o negócio revisar inconsistências. Cada execução e associação tinha registro de resultado; também implementei reprocessamento total ou parcial, dashboards e alertas no Datadog.

## Decisões e trade-offs

O fluxo precisava automatizar a sincronização sem ocultar registros inconsistentes do negócio. Por isso, combinei validações e rastreabilidade com revisão das exceções e reprocessamento seletivo.

## Resultado e aprendizado

Observamos bases mais consistentes, menos correções manuais e menos chamados de suporte. Aprendi a combinar entendimento do domínio com observabilidade por registro e mecanismos de recuperação.
