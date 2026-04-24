---
title: Migrando o Payment Gateway pra AWS mantendo PCI DSS
summary: De on-premise pra ECS com zero incidente em produção e observabilidade ganha, mantendo PCI DSS em todos os pontos de custódia.
year: 2020
company: Finnet
role: Java Developer Analytics
stack: [Java, Spring Boot, AWS KMS, ECS, Datadog, GitLab CI]
readingMinutes: 8
featured: true
order: 1
---

## O problema

Um payment gateway em Java/Spring Boot rodando on-premise precisava ir
pra AWS. Restrições: PCI DSS tinha que se manter em toda a transição,
não havia APM, deploys eram manuais, e o serviço processava dado de
cartão todo segundo — indisponibilidade não era opção.

## Abordagem

- Primeiro passo foi um gap analysis contra os requisitos de PCI DSS,
  mapeando cada ponto onde dado de cartão era armazenado, transmitido
  ou transformado.
- Refactor do serviço de criptografia pra usar AWS KMS como storage de
  chave e metadados de algoritmo, substituindo um script caseiro de
  rotação que era difícil de auditar.
- Datadog APM entrou primeiro, pra ganhar tracing distribuído antes de
  tocar em qualquer outro sistema — você não migra o que não observa.
- Migração das workloads pra ECS atrás de ALB, mantendo SonarQube no
  pipeline GitLab pra manter os requisitos PCI checados já em CI.

## Trade-offs

- ECS em vez de EKS porque o time era pequeno e queríamos evitar a
  superfície operacional de Kubernetes.
- Banco ficou on-prem num primeiro momento — migração de dados foi um
  projeto separado e posterior, com sua própria auditoria.
- Aceitamos um deploy mais devagar enquanto apertávamos as regras do
  SonarQube; valeu a pena, pegou coisa real antes de chegar em produção.

## O que aprendi

- Compliance é restrição de design, não checklist. Modelar fronteiras
  PCI na arquitetura desde o começo tornou auditoria mais barata.
- Observabilidade antes da migração se paga. Todo desconhecido antes do
  cutover vira risco durante o cutover.
- Passos pequenos e chatos ganham de big bang. Movemos um endpoint de
  cada vez e validamos métricas antes do próximo.
