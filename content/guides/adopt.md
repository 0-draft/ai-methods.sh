---
title: Adopting a method in your team
summary: Five steps, from listing the work your team does to deciding whether to widen the use of a method or stop.
sources:
  - id: benevity
    url: https://benevity.com/blog/ai-dlc-software-development-agile-unleashed
    title: "Agile Was the Last Revolution: Now It's AI-DLC (Benevity blog, 2026-05-22)"
    kind: primary
    checked: 2026-12-26
  - id: kanly
    url: https://note.com/canly/n/n85ba9c85de57
    title: "PdM・エンジニア33名でAI-DLCワークショップを2日間実施しました (Kanly official note, 2026-05-15)"
    kind: primary
    checked: 2026-12-26
  - id: dynata
    url: https://aws.amazon.com/blogs/architecture/how-dynata-scaled-ai-across-the-development-lifecycle-with-ai-dlc-and-kiro-ide/
    title: "How Dynata scaled AI across the development lifecycle with AI-DLC and Kiro IDE (AWS Architecture Blog, 2026-10-15)"
    kind: primary
    checked: 2026-12-26
  - id: connectiverx
    url: https://aws.amazon.com/blogs/publicsector/how-connectiverx-accelerated-innovation-with-ai-dlc/
    title: "How ConnectiveRx Accelerated Innovation with AI-DLC (AWS Public Sector Blog, 2026-09-20)"
    kind: primary
    checked: 2026-12-26
updated: 2026-12-26
---

## What four companies did

These four published how they introduced AI-DLC, step by step. The evidence below therefore comes from one method. Two of the four accounts are on AWS's own blog, and none of them describes stopping.

Benevity and Kanly wrote before v1.0.0, and Dynata was still planning its move to v2. The tool you install today [differs a lot](https://0-draft.github.io/ai-methods.sh/methods/ai-dlc/) from the one they used. ConnectiveRx does not name a version.

- [Benevity](https://benevity.com/blog/ai-dlc-software-development-agile-unleashed): found it in December 2025, sent a small team to a workshop in February 2026, moved half of engineering in April, planned the rest for June. What went wrong: "Our first teams spent three weeks on inception and construction phases that should have taken days." The worst team "underperformed" a comparable traditional sprint.
- [Kanly](https://note.com/canly/n/n85ba9c85de57): sent 4 people to an AWS workshop in February 2026, then ran a two-day one for 33 people in April. What went wrong: missing context stalled teams most. The AI ran for over 10 minutes at a time, and several approvers had to agree with each other.
- [Dynata](https://aws.amazon.com/blogs/architecture/how-dynata-scaled-ai-across-the-development-lifecycle-with-ai-dlc-and-kiro-ide/): a few volunteers tried it, then prepared the inputs and session leaders, then ran a three-day workshop on one feature. What went wrong: early code needed adjusting until the files that describe team standards were tuned.
- [ConnectiveRx](https://aws.amazon.com/blogs/publicsector/how-connectiverx-accelerated-innovation-with-ai-dlc/): chose use cases, ran two workshops with small teams, then an 11-team hackathon. What went wrong: nothing reported.

All four began with a small group, and three of them say that group attended or ran a workshop before the wider rollout. Step 3 below follows them. **The other steps are mostly our own advice**, because the four accounts say little about them. Each step says which is which.

## 1. List the work

Our advice. Take the last month of tickets and count them in five groups. The methods on this site cover the first group well and most of the others poorly.

| Work | Starts from | Methods here |
| --- | --- | --- |
| Development | Something to build | Most of them |
| Requests | Someone asks for access, data or a setting | None |
| Questions | Someone who is stuck | [Support](https://0-draft.github.io/ai-methods.sh/methods/support/): KCS |
| Incidents | An alert | [Agentic SRE](https://0-draft.github.io/ai-methods.sh/methods/agentic-sre/), a label with no procedure |
| Changes | An upgrade, a patch or a migration | Development methods, when the change is code |

If most of the month is requests and incidents, a development method covers little of it. ConnectiveRx does report "2-4x faster resolution for production support issues" with its AI tools, without saying how it was measured. Start with that work instead. Give the agent read-only access, let it collect the evidence and write a proposal, and have a person act. The [Agentic SRE page](https://0-draft.github.io/ai-methods.sh/methods/agentic-sre/) lists tools to try. The author of this site has also drafted [Bainbridge](https://github.com/kanywst/bainbridge), a method for this kind of work. No team has run it yet. The author's trial is on the [practice page](https://0-draft.github.io/ai-methods.sh/practice/).

## 2. Pick a method

Our advice. Pick by what goes wrong today. The rings are explained on the [radar](https://0-draft.github.io/ai-methods.sh/radar/).

| What goes wrong today | Look at | Ring |
| --- | --- | --- |
| The agent does not know your conventions | [Context engineering](https://0-draft.github.io/ai-methods.sh/methods/context-engineering/) | Adopt |
| The agent builds something other than what was asked | [Spec-driven development](https://0-draft.github.io/ai-methods.sh/methods/spec-driven-development/) | Trial |
| The agent skips tests and review | [Superpowers](https://0-draft.github.io/ai-methods.sh/methods/superpowers/) | Trial |
| You need a record of who approved what | [AI-DLC](https://0-draft.github.io/ai-methods.sh/methods/ai-dlc/) | Assess |

Assess means that we consider it too early for production use. AI-DLC also needs an approver who is available throughout.

Context engineering comes first whichever you choose. Kanly names missing context as the largest cause of stalling, and Dynata says the quality of the output is "directly connected to the completeness of the context it is given".

## 3. Try it on one piece of work

Choose work that is small and well defined. Benevity's best result came where "the team was small, the work was well-defined and the scope was contained". Its struggling one had a requirements document and an architecture document that contradicted each other.

Before the first session:

- Have one person run the method alone, start to finish. Dynata's early sessions were led by developers from its pilot.
- Collect the tickets, specifications and coding standards in one place, and settle any contradictions between them.
- Decide what the approver looks at before saying yes, such as test coverage or a local run. Kanly's participants asked for this. We would also name a single approver, since they found several to be a bottleneck.
- Tell everyone what the session is and what their part in it is.

During the session:

- Give the agent small pieces, so that it stops for a check within a few minutes.
- If a result is wrong, throw it away. Benevity calls the code "disposable" when it "doesn't come out right the first time". We would then fix the specification before generating again.

Kanly's workshop used new projects, and it lists existing products as its largest open question. If your team mostly maintains an existing product, try the method there and not on a new sample app.

## 4. Measure

Our advice. Write these down before you start, for two or three finished pieces of similar work:

- Days from the start of the work to its release
- Hours people spent, including review and rework
- Bugs and rollbacks in the first month after release

Record the same three for the trial. The reported numbers do not replace this. Benevity's best team reached roughly six times the velocity of a comparable traditional sprint, and its worst did less than one. Dynata's reduction of about 70 percent is "by Dynata's own estimate". ConnectiveRx reports 68 to 87 percent less effort and does not say how it was measured.

Count review hours in particular. Time saved on writing code can come back as time spent reading it.

## 5. Widen it or stop

Our advice. Agree on these before the trial, while nobody has a result to defend.

**Widen it** when two or three pieces of work took fewer hours in total, with no more bugs than before, and someone who was not in the trial can run the method from your notes. Then:

- Let people from the trial lead the next teams' first sessions, as Dynata did.
- Put one person per team in a group that shares what worked, as Kanly did.
- Use only the parts that help. Dynata's teams now run the requirements phase or the design phase alone when that is all they need.

**Stop, or go back a step,** when review takes longer than doing the work did, when approvals are given without reading, or when three pieces of work show no gain.

Benevity disagrees with starting as a trial. It says organizations that treat AI-DLC "as a pilot or a side experiment are unlikely to see the full benefit", and it had support from its board. Without that support, we would still start with one piece of work.
