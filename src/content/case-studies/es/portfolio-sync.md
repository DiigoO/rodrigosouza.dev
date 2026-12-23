---
title: Sincronización de asociaciones entre vendedores y carteras
summary: Diseñé y entregué un flujo diario para sincronizar asociaciones de vendedores y revisar inconsistencias.
company: Mercado Pago
role: Senior Software Engineer
stack: [Java, BigQuery, Datadog]
readingMinutes: 3
featured: true
order: 2
---

## Problema

Las asociaciones entre vendedores y carteras diferían entre BigQuery, el ERP y otros sistemas. Esto generaba correcciones manuales y solicitudes de soporte.

## Mi contribución

Definí el roadmap técnico, escribí la RFC y diseñé, implementé, entregué y mantuve el flujo. La sincronización diaria basada en eventos procesaba asociaciones en lotes. Incluí límites de llamadas, validaciones configurables y una etapa para que el negocio revisara las inconsistencias. Cada ejecución y asociación tenía un resultado registrado; también implementé reprocesamiento total o parcial, dashboards y alertas en Datadog.

## Decisiones y trade-offs

El flujo debía automatizar la sincronización sin ocultar al negocio los registros inconsistentes. Por eso combiné validaciones y trazabilidad con revisión de excepciones y reprocesamiento selectivo.

## Resultado y aprendizaje

Observamos datos más consistentes, menos correcciones manuales y menos solicitudes de soporte. Aprendí a combinar el conocimiento del dominio con observabilidad por registro y mecanismos de recuperación.
