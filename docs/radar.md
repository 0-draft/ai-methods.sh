# Ring reviews

Rings say what we would tell a team that asked whether to use a method now. They are an editorial judgment, so each one carries a written reason and a dated history.

## Rings

| Ring | Meaning | Typical evidence |
| --- | --- | --- |
| Adopt | Use it when the conditions fit. | Independent reports of use beyond the authors, a stable definition, and known limits. |
| Trial | Worth a real project, with the risks understood. | Concrete procedure and install path, active maintenance, some use outside the authors. |
| Assess | Understand it; too early for production use. | A defined procedure but little outside use, or a definition still changing between versions. |
| Hold | Do not start new work with it. | Known failure modes without a mitigation, abandonment, or a successor that replaces it. |

Umbrella terms (`kind: concept`) get no ring: `radar: null`.

## When a ring moves

Review the rings once a quarter, and also when one of these happens:

- A major version changes the procedure (for example AI-DLC v0.1 to v2, BMAD v6 to v7).
- The Thoughtworks Technology Radar places or moves the method. Their ring is evidence, not a decision for us.
- The main repository is archived or stops getting pushes for six months.
- A primary source documents a limit or failure that the current rationale does not mention.

## How to record it

1. Change `radar.ring`.
2. Rewrite `radar.rationale` so it explains the new ring from facts already in the entry.
3. Append a row to `radar.history`:

   ```yaml
   - date: 2027-03-02
     ring: trial
     movement: in # in = toward Adopt, out = toward Hold
     note: v2 adds per-stage approval and a decision log
   ```

4. Add a `content/log/` entry with `change: analysis` that links the method.
5. Update the Japanese overlay: the new `rationale` and the new history `note`.

`npm run validate` fails if the last history row does not match `radar.ring`, or if the first row is not `movement: new`.
