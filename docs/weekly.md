# Weekly catch-up

Every Monday the [Weekly workflow](../.github/workflows/weekly.yml) refreshes repository stats, regenerates the README tables and map, redeploys the site, checks every source URL and opens an issue titled "Weekly catch-up YYYY-Www". This page is the procedure for working through that issue.

## 1. Releases

The issue lists every tracked repository whose latest release changed since the previous run. For each one, read the release notes and decide:

- Nothing changed for users of the method (dependency bumps, fixes): no entry.
- The procedure, the artifacts, the gates or the install command changed: update the method entry, add an `events` row, and write a log entry from `templates/log.md` with `change: release`.
- Also compare the install commands, skill names and direct quotes on the method page with the new release. Quote a rule in full: an ellipsis must not hide an exception.
- The release replaces the method or ends it: log entry with `change: deprecation`, and consider a ring review ([radar.md](radar.md)).

## 2. Watch list

Look for new methods and for ring evidence in these places:

| Where | What to look for |
| --- | --- |
| [Thoughtworks Technology Radar](https://www.thoughtworks.com/radar) | New volume: blips that match listed methods or new ones. |
| [martinfowler.com](https://martinfowler.com/) | Articles in the generative AI series that evaluate a method. |
| [AWS DevOps Blog](https://aws.amazon.com/blogs/devops/) | AI-DLC announcements. |
| [GitHub Blog](https://github.blog/) | spec-kit and Copilot agent workflows. |
| [Anthropic Engineering](https://www.anthropic.com/engineering) | Context engineering, Agent Skills, Claude Code practice. |
| [Simon Willison's Weblog](https://simonwillison.net/) | Early write-ups of new terms and their definitions. |
| [Agentic AI Foundation](https://www.linuxfoundation.org/press) | AGENTS.md and MCP governance. |

A new name goes into a [proposal issue](https://github.com/0-draft/ai-methods.sh/issues/new?template=new-method.yml) first. It is added only once it meets the criteria in the README.

When two operations methods are listed, add an `entryPoint` field (intent, alert, request, schedule) to the schema. See [#10](https://github.com/0-draft/ai-methods.sh/issues/10).

## 3. Dead links

The "Source links" section of the issue says whether every source URL answered. For each failure, find the moved page or an archived copy, update `url` and `checked`, and re-read it to confirm the claim still holds. If the claim no longer holds, change the value or set it to `unknown`.

## 4. Close the issue

Commit the changes, run the checks in [CONTRIBUTING.md](../CONTRIBUTING.md#checks), and close the issue with a comment that lists the log entries added. An issue with nothing to do is closed with "No changes".
