---
title: Migrando el Payment Gateway a AWS manteniendo PCI DSS
summary: De on-premise a ECS con cero incidentes en producción y mejor observabilidad, manteniendo PCI DSS en cada punto de custodia.
year: 2020
company: Finnet
role: Java Developer Analytics
stack: [Java, Spring Boot, AWS KMS, ECS, Datadog, GitLab CI]
readingMinutes: 8
featured: true
order: 1
---

## El problema

Un payment gateway en Java/Spring Boot corriendo on-premise tenía que
pasar a AWS. Restricciones: PCI DSS tenía que mantenerse durante toda
la transición, no había APM, los deploys eran manuales, y el servicio
procesaba datos de tarjeta cada segundo — no podíamos permitirnos
una caída.

## Abordaje

- El primer paso fue un gap analysis contra los requisitos de PCI DSS,
  mapeando cada punto donde datos de tarjeta eran almacenados,
  transmitidos o transformados.
- Refactor del servicio de encriptación para usar AWS KMS como storage
  de clave y metadatos de algoritmo, reemplazando un script propio de
  rotación de claves difícil de auditar.
- Datadog APM entró primero, para obtener tracing distribuido antes de
  tocar cualquier otro sistema — no migrás lo que no podés observar.
- Migración de las workloads a ECS detrás de ALB, manteniendo SonarQube
  en el pipeline GitLab para mantener los requisitos PCI validados en CI.

## Trade-offs

- ECS en vez de EKS porque el equipo era chico y queríamos evitar la
  superficie operativa de Kubernetes.
- La base de datos quedó on-prem inicialmente — migrar la capa de datos
  fue un proyecto aparte y posterior, con su propia auditoría.
- Aceptamos un deploy más lento mientras ajustábamos las reglas de
  SonarQube; valió la pena, atrapó problemas reales antes de producción.

## Lo que aprendí

- Compliance es una restricción de diseño, no un checklist. Modelar los
  límites de PCI en la arquitectura desde el inicio abarató las auditorías.
- Observabilidad antes de la migración se paga sola. Cada incógnita
  antes del cutover se transforma en riesgo durante el cutover.
- Pasos chicos y aburridos ganan al big bang. Movimos un endpoint por
  vez y validamos métricas antes del próximo.
