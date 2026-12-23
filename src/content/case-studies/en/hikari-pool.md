---
title: Investigating database CPU spikes
summary: I adjusted a HikariCP time setting and monitored database signals in Datadog.
company: Mercado Pago
role: Senior Software Engineer
stack: [Java, HikariCP, Datadog]
readingMinutes: 2
featured: true
order: 3
---

## Problem

The database had recurring CPU spikes and periods of instability. Even after index improvements and added capacity, I still observed slow queries and long-running transactions.

## My contribution

I investigated the behavior and identified a HikariCP connection pool setting worth testing. I adjusted a time setting and monitored the metrics in Datadog.

## Decision and trade-off

I chose to adjust the pool configuration and observe its behavior in production.

## Result and learning

During the period I monitored, I observed fewer long-running transactions, and the CPU spikes and outages stopped. I learned to check connection and transaction behavior alongside database signals.
