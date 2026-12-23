---
title: Investigación de picos de CPU en la base de datos
summary: Ajusté una configuración de tiempo en HikariCP y observé los indicadores de la base de datos en Datadog.
company: Mercado Pago
role: Senior Software Engineer
stack: [Java, HikariCP, Datadog]
readingMinutes: 2
featured: true
order: 3
---

## Problema

La base de datos presentaba picos recurrentes de CPU y períodos de inestabilidad. Incluso después de mejorar índices y aumentar la capacidad, seguía observando consultas lentas y transacciones abiertas durante mucho tiempo.

## Mi contribución

Investigué el comportamiento e identifiqué una configuración del pool de conexiones HikariCP que valía la pena probar. Ajusté un parámetro de tiempo y observé las métricas en Datadog.

## Decisión y trade-off

Opté por ajustar la configuración del pool y observar el comportamiento en producción.

## Resultado y aprendizaje

Durante el período observado, vi menos transacciones prolongadas y dejaron de ocurrir los picos de CPU y las caídas. Aprendí a revisar el comportamiento de las conexiones y transacciones junto con los indicadores de la base de datos.
