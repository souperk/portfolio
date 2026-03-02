---
title: "System Design 101: Thinking in Diagrams"
description: "How I use diagrams to reason about system architecture — from high-level overviews to detailed sequence flows."
date: "2026-02-10"
tags: ["architecture"]
draft: false
---

## Why Diagrams Matter

When designing systems, I always start with diagrams. Not because they're required documentation, but because **drawing forces clarity**. If you can't draw how data flows through your system, you probably don't understand it well enough to build it.

## High-Level Architecture

Let's start with a typical web application architecture. Here's a simplified view of how a request flows through a microservices system:

```mermaid
flowchart LR
    Client[Browser] --> LB[Load Balancer]
    LB --> API[API Gateway]
    API --> Auth[Auth Service]
    API --> Users[User Service]
    API --> Orders[Order Service]
    Users --> DB1[(User DB)]
    Orders --> DB2[(Order DB)]
    Orders --> Queue[Message Queue]
    Queue --> Notifications[Notification Service]
```

The key insight here is the **separation of concerns**: each service owns its data store and communicates through well-defined interfaces.

## Sequence Diagrams for Complex Flows

Static architecture diagrams show *what* exists, but sequence diagrams show *how* things interact over time. Consider a typical authentication flow:

```mermaid
sequenceDiagram
    participant B as Browser
    participant A as API Gateway
    participant S as Auth Service
    participant D as Database

    B->>A: POST /login (credentials)
    A->>S: Validate credentials
    S->>D: Query user by email
    D-->>S: User record
    S->>S: Verify password hash
    S-->>A: JWT token
    A-->>B: 200 OK + Set-Cookie

    Note over B,A: Subsequent requests include the JWT

    B->>A: GET /api/profile (+ JWT)
    A->>A: Verify JWT signature
    A->>S: Get user details
    S->>D: Query user by ID
    D-->>S: User record
    S-->>A: User profile
    A-->>B: 200 OK + profile data
```

This immediately reveals the number of network hops, potential failure points, and where caching might help.

## Event-Driven Architecture

For systems with asynchronous processing, I find flowcharts useful for modeling event flows:

```mermaid
flowchart TD
    A[User places order] --> B[Order Service]
    B --> C{Payment OK?}
    C -->|Yes| D[Publish OrderConfirmed]
    C -->|No| E[Publish OrderFailed]
    D --> F[Inventory Service]
    D --> G[Notification Service]
    D --> H[Analytics Service]
    F --> I{Stock available?}
    I -->|Yes| J[Reserve stock]
    I -->|No| K[Publish BackorderCreated]
    G --> L[Send confirmation email]
```

Notice how the event-driven approach means adding a new consumer (like the Analytics Service) requires zero changes to the Order Service.

## Tips for Effective Diagrams

1. **Start at the highest level.** Show 5-7 boxes maximum. If you need more detail, create a separate diagram for that subsystem.
2. **Label the arrows.** A line between two boxes means nothing without context. Is it an HTTP request? A message queue? A database query?
3. **Show failure paths.** The happy path is easy. The interesting design decisions happen in the error cases.
4. **Version your diagrams.** If they live in markdown (like Mermaid), they're automatically versioned with your code.

## Diagrams as Code

One of the reasons I like Mermaid is that diagrams live alongside the code. No separate diagramming tool, no stale images — just text that renders to SVGs. When the system changes, updating the diagram is as easy as editing a markdown file.

The examples in this post are all rendered from Mermaid syntax embedded in the markdown source. No images were harmed in the making of this blog post.
