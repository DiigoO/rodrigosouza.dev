---
title: Migrating the Payment Gateway to AWS while keeping PCI DSS
summary: From on-premise to ECS with zero production incidents and improved observability, while keeping PCI DSS compliance across every handoff.
year: 2020
company: Finnet
role: Java Developer Analytics
stack: [Java, Spring Boot, AWS KMS, ECS, Datadog, GitLab CI]
readingMinutes: 8
featured: true
order: 1
---

## The problem

A Java/Spring Boot payment gateway running on-premise needed to move to AWS.
Constraints: PCI DSS compliance had to hold throughout the transition,
there was no APM, deploys were manual, and the service processed card data
every second — we couldn't afford an outage.

## Approach

- Started by building a gap analysis against PCI DSS requirements and
  mapping every point where cardholder data was stored, transmitted, or
  transformed.
- Refactored the encryption service to use AWS KMS for key storage and
  algorithm metadata, replacing a homegrown key-rotation script that was
  hard to audit.
- Introduced Datadog APM to gain distributed tracing before touching any
  other system — you can't migrate what you can't observe.
- Migrated workloads to ECS behind an ALB, keeping SonarQube gates on
  the GitLab pipeline to keep PCI compliance requirements enforced in
  the CI stage.

## Trade-offs

- Went with ECS instead of EKS because the team was small and we wanted
  to avoid the operational surface area of Kubernetes.
- Kept the database on-prem initially — migrating the data layer was a
  separate, later project with its own audit.
- Accepted a temporary deploy slowdown while we tightened the SonarQube
  rules; this caught real issues before they reached production.

## What I learned

- Compliance is a design constraint, not a checklist. Modeling PCI
  boundaries into the service architecture up front made audits cheaper.
- Observability before migration pays for itself. Every unknown before
  the cutover becomes a risk during the cutover.
- Small, boring steps beat a big bang. We moved one endpoint at a time
  and validated metrics before the next one.
