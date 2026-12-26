# Contributing

The most useful contribution is a correction with a primary source. A new method is welcome too if it meets the criteria in the [README](README.md#what-gets-listed).

## Reporting

- A wrong or outdated value: open a [correction](https://github.com/0-draft/ai-methods.sh/issues/new?template=correction.yml). Quote the current value and link the source that shows the right one.
- A method to add: open a [proposal](https://github.com/0-draft/ai-methods.sh/issues/new?template=new-method.yml) with its primary sources.

## Editing entries

Everything the site shows comes from Markdown files in `content/`. Each collection has a template in `templates/`, and `npm run validate` checks the templates against the schema, so they stay current.

| Collection | Folder | Template | File name |
| --- | --- | --- | --- |
| Methods | `content/methods/` | `templates/method.md` | `<id>.md`, kebab-case |
| Older ideas | `content/roots/` | `templates/root.md` | `<id>.md` |
| History eras | `content/history/` | `templates/era.md` | `<id>.md` |
| Adoption guide | `content/guides/` | `templates/guide.md` | `adopt.md`, the only one |
| Glossary | `content/glossary/` | `templates/glossary.md` | `<id>.md` |
| Catch-up log | `content/log/` | `templates/log.md` | `YYYY-MM-DD-<slug>.md` |
| Trials | `content/trials/` | `templates/trial.md` | `YYYY-MM-DD-<slug>.md`, the start date |

### Sources

- Every claim is `{value, src, note}`. `src` lists ids from the file's `sources`.
- Each source has `kind: primary` (the proposer's own words, official repository or docs) or `kind: secondary`, and a `checked` date for the day you read it.
- Each entry needs at least one primary source. In methods and history eras every listed source has to be cited somewhere.
- If you cannot confirm a value, write `value: unknown` and say what is missing in `note`. Do not guess.
- When you change a value, update `checked` on the sources you re-read and `updated` on the entry.

### Adoption reports

- Only named organizations. "A Fortune 500 bank" does not count.
- The page must say the organization used (or restricted) this method, not just an AI coding tool.
- Set `evidence` to `self` for the organization's own post or talk, `vendor` for a write-up by the method's owner (including customer stories), and `independent` for third-party reporting.
- Put numbers in `outcome` only as the source states them, in quotes, and say when the source gives no baseline.
- Bans, restrictions and public incidents go in with `stance: restricted`.

### Trials

The practice page lists methods used on real work. Copy `templates/trial.md` and fill in the fields; there is no body text.

- Only real tasks. Do not run a trial to fill the page.
- Write what has happened so far. Leave `worked` and `heavy` as `[]` until there is something to report.
- `status: trial` is for recurring work and is shown as "Trial, not proven". `in-progress` is for a single task. `finished` needs `ended` and `verdict`, and the other two must leave both as `null`.
- The verdict note names what in the task led to it.
- Set `prototype: true` when the method is one author's draft. The page then says it is not an established method.
- `sources` holds the evidence: the pull request, issue or file that shows it. If the work is private, say so in `now` and link what is public.
- Update `now`, `log` and `updated` in the same file as the trial goes on.

### Rings

A ring change is a new row in `radar.history` with the date, the new ring, the movement (`in` or `out`) and a reason. The last row must match `radar.ring`. [docs/radar.md](docs/radar.md) describes when rings move.

### Japanese overlay

English is the source of truth. The Japanese file at `content/<collection>/ja/<id>.md` holds only translated strings (`name`, `summary`, `task`, `now`, `note`, `what`, `rationale`, `how`, `label`, `minimal` and the like) and the Japanese body. Lists must have the same order and length as in the English file. Values, sources and dates are never repeated there. If you cannot write Japanese, say so in the pull request and someone will add it; CI will fail until then.

### Writing

Follow [docs/style.md](docs/style.md). In short: facts with sources, short sentences, no promotional adjectives, no em dashes in English, である調 in Japanese.

## Checks

```sh
npm ci
npm run validate     # schema, sources, translations, section order, templates
npm run lint:md      # markdownlint
npm run export:map   # regenerates docs/map.svg and the README tables
npm run check        # astro check
npm run build        # validate + build to dist/
npm run check:links  # internal links in dist/
```

CI runs all of these on every pull request, and fails if `export:map` changes any file. A weekly job checks every source URL.

## Code

The site in `src/` only renders `content/`. Shared logic lives in `src/lib/` and `src/schema/` without Astro imports so the scripts can use it. Keep pages working in both languages and in dark mode, and check a phone-width layout before opening a pull request.

## License

By contributing you agree that code is released under the MIT License and content under CC BY 4.0, as described in the [README](README.md#license).
