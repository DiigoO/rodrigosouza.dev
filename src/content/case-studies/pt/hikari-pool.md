---
title: Investigação de picos de CPU no banco
summary: Ajustei uma configuração de tempo no HikariCP e acompanhei os indicadores do banco no Datadog.
company: Mercado Pago
role: Senior Software Engineer
stack: [Java, HikariCP, Datadog]
readingMinutes: 2
featured: true
order: 3
---

## Problema

O banco apresentava picos recorrentes de CPU e períodos de instabilidade. Mesmo após melhorias em índices e aumento de capacidade, eu ainda observava consultas lentas e transações abertas por muito tempo.

## Minha contribuição

Investiguei o comportamento e identifiquei uma configuração do pool de conexões HikariCP que valia testar. Ajustei um parâmetro de tempo e acompanhei as métricas no Datadog.

## Decisão e trade-off

Optei por ajustar a configuração do pool e observar o comportamento em produção.

## Resultado e aprendizado

No período acompanhado, observei menos transações longas, e os picos de CPU e as quedas cessaram. Aprendi a verificar o comportamento das conexões e transações junto com os indicadores do banco.
