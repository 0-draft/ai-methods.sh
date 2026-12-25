---
title: "Before AI: humans held the spec and the gates"
order: 1
from: "1970"
to: "2018"
driver: human
summary: "People wrote the specs, the tests and the code. The argument was about when to freeze a spec and who signs off, and later about short cycles and shared rituals."
events:
  - date: "1970-08"
    label: "Royce describes the sequential model and calls it \"risky and invites failure\""
    src: [royce]
    methods: []
    roots: [waterfall]
  - date: "1983"
    label: "Bainbridge publishes \"Ironies of Automation\""
    src: [bainbridge]
    methods: []
    roots: [human-in-the-loop]
  - date: "1984"
    label: "Knuth publishes \"Literate Programming\""
    src: [knuth]
    methods: []
    roots: [literate-programming]
  - date: "1992-10"
    label: "Meyer, \"Applying Design by Contract\" in IEEE Computer"
    src: [meyer]
    methods: []
    roots: [design-by-contract]
  - date: "1995"
    label: "Schwaber and Sutherland present Scrum at OOPSLA"
    src: [scrum]
    methods: []
    roots: [scrum]
  - date: "1999-10-05"
    label: "Beck, \"Extreme Programming Explained\""
    src: [xp]
    methods: []
    roots: [extreme-programming]
  - date: "2000-11"
    label: "OMG white paper on Model Driven Architecture"
    src: [mda]
    methods: []
    roots: [model-driven-development]
  - date: "2001-02"
    label: "Agile Manifesto written at Snowbird"
    src: [agile]
    methods: []
    roots: [agile-manifesto]
  - date: "2002-11-08"
    label: "Beck, \"Test-Driven Development: By Example\""
    src: [tdd]
    methods: []
    roots: [test-driven-development]
  - date: "2003-08-20"
    label: "Evans, \"Domain-Driven Design\""
    src: [ddd]
    methods: []
    roots: [domain-driven-design]
  - date: "2003"
    label: "Treynor Sloss takes over a seven-person \"Production Team\" at Google, the start of SRE"
    src: [sre]
    methods: [agentic-sre]
    roots: [devops]
  - date: "2006-03"
    label: "North introduces BDD and Given / When / Then"
    src: [bdd]
    methods: []
    roots: [behavior-driven-development]
  - date: "2009-06"
    label: "\"10+ Deploys Per Day\" at Velocity; the first devopsdays follows in Ghent the same year"
    src: [flickr, devopsdays]
    methods: []
    roots: [devops]
  - date: "2009"
    label: "EARS requirement templates presented at RE 2009 (later used by Kiro)"
    src: [ears]
    methods: []
    roots: []
  - date: "2011-11-15"
    label: "Nygard proposes Architecture Decision Records"
    src: [adr]
    methods: []
    roots: [architecture-decision-records]
  - date: "2014"
    label: "Zuill reports on mob programming at Agile2014 (practised since 2011)"
    src: [mob]
    methods: []
    roots: [mob-programming]
  - date: "2016-12-22"
    label: "AWS presents EC2 Systems Manager, with an Automation feature for building and updating AMIs"
    src: [ssm]
    methods: []
    roots: []
  - date: "2017-08-09"
    label: "Gartner explains AIOps, \"originally called Algorithmic IT Operations\""
    src: [aiops]
    methods: [agentic-sre]
    roots: []
sources:
  - id: royce
    url: https://www.praxisframework.org/files/royce1970.pdf
    title: "Royce: Managing the Development of Large Software Systems (1970)"
    kind: primary
    checked: 2026-12-14
  - id: knuth
    url: https://dl.acm.org/doi/10.1093/comjnl/27.2.97
    title: "Knuth: Literate Programming (1984)"
    kind: primary
    checked: 2026-12-14
  - id: meyer
    url: https://dl.acm.org/doi/10.1109/2.161279
    title: "Meyer: Applying \"Design by Contract\" (1992)"
    kind: primary
    checked: 2026-12-14
  - id: scrum
    url: https://scrumguides.org/scrum-guide.html
    title: "The Scrum Guide"
    kind: primary
    checked: 2026-12-14
  - id: xp
    url: https://www.informit.com/store/extreme-programming-explained-embrace-change-9780201616415
    title: "Beck: Extreme Programming Explained (1999)"
    kind: primary
    checked: 2026-12-14
  - id: mda
    url: http://jeffsutherland.com/papers/OMG/MDA/00-11-05.pdf
    title: "OMG: Model Driven Architecture white paper (2000-11)"
    kind: primary
    checked: 2026-12-14
  - id: agile
    url: https://agilemanifesto.org/history.html
    title: "History: The Agile Manifesto"
    kind: primary
    checked: 2026-12-14
  - id: tdd
    url: https://www.informit.com/store/test-driven-development-by-example-9780321146533
    title: "Beck: Test-Driven Development: By Example (2002)"
    kind: primary
    checked: 2026-12-14
  - id: ddd
    url: https://www.informit.com/store/domain-driven-design-tackling-complexity-in-the-heart-9780321125217
    title: "Evans: Domain-Driven Design (2003)"
    kind: primary
    checked: 2026-12-14
  - id: bdd
    url: https://dannorth.net/blog/introducing-bdd/
    title: "Dan North: Introducing BDD (2006)"
    kind: primary
    checked: 2026-12-14
  - id: flickr
    url: https://code.flickr.net/2009/06/26/slides-from-velocity-2009/
    title: "Flickr: 10+ Deploys Per Day, Velocity 2009"
    kind: primary
    checked: 2026-12-14
  - id: devopsdays
    url: http://legacy.devopsdays.org/events/2009-ghent/
    title: "devopsdays Ghent 2009"
    kind: primary
    checked: 2026-12-14
  - id: ears
    url: https://www.semanticscholar.org/paper/Easy-Approach-to-Requirements-Syntax-(EARS)-Mavin-Wilkinson/b125caf51c17b432010a5b370512695088dad0ce
    title: "Mavin et al.: Easy Approach to Requirements Syntax (EARS), RE 2009"
    kind: secondary
    checked: 2026-12-14
  - id: adr
    url: https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions
    title: "Nygard: Documenting Architecture Decisions (2011)"
    kind: primary
    checked: 2026-12-14
  - id: mob
    url: https://www.agilealliance.org/wp-content/uploads/2015/12/ExperienceReport.2014.Zuill_.pdf
    title: "Zuill: Mob Programming, Agile2014 experience report"
    kind: primary
    checked: 2026-12-14
  - id: bainbridge
    url: http://www.complexcognition.co.uk/2021/06/ironies-of-automation.html
    title: "Bainbridge: Ironies of Automation (Automatica, 1983)"
    kind: primary
    checked: 2026-12-26
  - id: sre
    url: https://sre.google/sre-book/introduction/
    title: "Site Reliability Engineering, Introduction (Google)"
    kind: primary
    checked: 2026-12-26
  - id: ssm
    url: https://aws.amazon.com/blogs/aws/ec2-systems-manager-configure-manage-ec2-and-on-premises-systems/
    title: "AWS News Blog: EC2 Systems Manager (2016-12-22)"
    kind: primary
    checked: 2026-12-26
  - id: aiops
    url: https://web.archive.org/web/20190124134026/http://blogs.gartner.com/andrew-lerner/2017/08/09/aiops-platforms
    title: "Gartner: AIOps Platforms (2017-08-09, archived)"
    kind: primary
    checked: 2026-12-26
updated: 2026-12-26
---
## What happened

Royce's 1970 paper is remembered for the sequential diagram it warned against. Requirements, design, code, test and operations as stages, each closed by a document and a sign-off, became the default for large projects anyway. Model Driven Architecture (2000) pushed the same idea further: make the model the source and generate the code.

From the late 1990s the emphasis moved to short cycles. XP, Scrum and the Agile Manifesto traded comprehensive documents for working software and frequent conversation. TDD turned "what should this do" into executable tests. BDD rewrote tests as behaviour in Given / When / Then. DevOps extended the loop into deployment and operations.

Operations had its own line. At Google, SRE handed operations to software engineers and capped tickets, on-call and manual work at 50% of their time, so that the rest went into development work. AIOps added statistics and machine learning to monitoring. Bainbridge had described the limit of all this in 1983: the more a plant runs itself, the harder the work left to the operator, and the less practice the operator gets.

## Who was driving

People, at every step. The disagreements were about how much to write down before building, and how often humans should check each other's work. The vocabulary from this era (phase gates, sprints, user stories, TDD, mob sessions, ADRs) is what the AI-era methods reuse almost word for word.
