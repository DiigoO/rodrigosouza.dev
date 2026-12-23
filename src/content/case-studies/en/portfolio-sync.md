---
title: Syncing seller and portfolio assignments
summary: I designed and delivered a daily flow to sync seller assignments and review inconsistencies.
company: Mercado Pago
role: Senior Software Engineer
stack: [Java, BigQuery, Datadog]
readingMinutes: 3
featured: true
order: 2
---

## Problem

Seller-to-portfolio assignments differed across BigQuery, the ERP, and other systems. This led to manual corrections and support tickets.

## My contribution

I defined the technical roadmap, wrote the RFC, and designed, implemented, delivered, and supported the flow. The event-based daily sync processed assignments in batches. I added request limits, configurable validations, and a step for the business team to review inconsistencies. Each run and assignment had a recorded outcome; I also implemented full or partial reprocessing, dashboards, and Datadog alerts.

## Decisions and trade-offs

The flow needed to automate synchronization while keeping inconsistent records visible to the business. I combined validations and traceability with exception review and selective reprocessing.

## Result and learning

We saw more consistent data and fewer manual corrections and support tickets. I learned to combine domain understanding with record-level observability and recovery mechanisms.
