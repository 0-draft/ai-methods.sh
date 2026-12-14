---
name: Domain-driven design
aka: [DDD, Domain-Driven Design]
kind: practice
summary: A design approach that puts the model and vocabulary of the business domain at the center, and splits complexity with bounded contexts and aggregates.
proposers: [Eric Evans]
firstSeen:
  value: 2003-08-20
  src: [evans]
sources:
  - id: evans
    url: https://www.informit.com/store/domain-driven-design-tackling-complexity-in-the-heart-9780321125217
    title: "Evans: Domain-Driven Design (Addison-Wesley, 2003-08-20)"
    kind: primary
    checked: 2026-12-14
updated: 2026-12-14
---

## The idea

Developers and domain experts use a shared vocabulary (the ubiquitous language), and the domain model is reflected directly in the code. A large system is split into bounded contexts and built from tactical patterns such as entities and aggregates.

## How it carried into the AI era

AI-DLC likens its Unit of Work to a DDD subdomain and uses aggregates and entities in the Domain Design step of Construction. DDD's way of drawing boundaries is used to decide the units the AI breaks work into.
