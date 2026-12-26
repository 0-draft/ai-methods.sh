---
# content/trials/<YYYY-MM-DD>-<slug>.md. The file name must start with `started`. No body text.
method:
  name: Method name
  url: https://github.com/owner/repo
  id: superpowers # id in content/methods. Leave this line out when the method is not listed
  prototype: false # true for a draft that is not an established method
layer: craft # development | spec | craft | operations | support | verification
status: finished # trial (recurring work, not proven) | in-progress (one task) | finished (has a verdict)
task: The real task, in one sentence.
taskUrl: https://github.com/owner/repo/issues/1 # leave out when it is not public
started: 2026-12-14
ended: 2026-12-20 # null until finished
timeSpent: about 3 hours # or unknown
now: Where it stands today, in one or two sentences.
log:
  - date: 2026-12-14
    what: One thing that happened.
    src: [evidence]
worked:
  - What helped, with the case it helped in. Use [] when there is nothing yet.
heavy:
  - What took too much effort or was missing.
verdict: # null until finished
  value: limited # keep | limited | drop
  note: Which work to use it for, and what in this task shows that.
sources:
  - id: evidence
    url: https://github.com/owner/repo/pull/1
    title: "owner/repo #1, the change made in this trial"
    kind: primary
    checked: 2026-12-20
updated: 2026-12-20
---
