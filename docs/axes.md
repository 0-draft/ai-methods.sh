# Axes

**English** | [日本語](axes.ja.md)

Every method is described on the same axes. The values live in the frontmatter of `content/methods/<id>.md`.

| Axis | What it records |
| --- | --- |
| Who starts the work | Whether the human or the AI proposes and starts work: `human`, `mixed` or `ai`. |
| Who decides | Who settles direction and accepts output. |
| Approval gates | For each gate: the phase, who approves, and what exactly is approved. |
| Artifacts kept | Files that stay in the repository and keep being updated (spec, plan, tasks, context, decision log and so on). |
| Lifecycle | Phases from requirements to operations that the method explicitly covers. |
| Team size | Solo, team or enterprise, as the primary sources describe it. |
| Autonomy | 1 completion, 2 chat, 3 delegated task, 4 gated autonomy (several steps between human gates), 5 unattended. |
| Verification | Human review, tests, AI review, CI, phase gates. |
| Origin | Proposers, organization and first appearance. |
| Maturity | Experimental, emerging, established or declining. |
| Ring | Adopt, Trial, Assess or Hold, with a reason and a dated history. |
| Novelty | What is new, and which existing practices it repackages. |
| Adoption reports | Named organizations that reported using or restricting it, each marked as their own report, the vendor's write-up, or independent reporting. |

The horizontal position on the map is the mean of "who starts", "who decides" (human 0, mixed 0.5, AI 1) and autonomy scaled to 0 to 1. Values marked unverified are left out of the mean.

Umbrella terms such as AIDD and Agentic SDLC have no procedure of their own, so they get no ring. [radar.md](radar.md) describes the rings.

## Data rules

- Each value is `{value, src, note}`. A value with no source fails CI. A value nobody could confirm is written as `unknown` and shown as "Unverified".
- Stars and last-push dates come from the GitHub API through a weekly job, and the snapshots are kept for the 30-day trend.
- The Japanese pages are overlays on the English entries. CI checks that every overlay has the same shape as its English file.
