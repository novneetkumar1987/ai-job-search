---
name: mycareersfuture-search
version: 1.0.0
description: >
  Search MyCareersFuture (MCF), Singapore's national job portal run by Workforce Singapore
  (WSG). Finds sustainability, ESG, climate risk, and corporate governance roles in
  Singapore. Trigger phrases: "search MCF", "Singapore jobs", "MyCareersFuture",
  "Singapore government job portal", "WSG jobs", "find jobs in Singapore",
  "ESG roles Singapore", "sustainability Singapore".
context: fork
enabled: true
allowed-tools:
  - Bash(bun run .agents/skills/mycareersfuture-search/cli/src/cli.ts *)
---

# MyCareersFuture Search

Searches Singapore's national job portal at **mycareersfuture.gov.sg** via its public REST
API. No authentication required. Mandatory posting by many Singapore employers makes MCF the
most complete source for Singapore job listings, including government-linked companies and
statutory boards.

## Command Reference

### `search`

```
bun run .agents/skills/mycareersfuture-search/cli/src/cli.ts search -q "<query>" [flags]
```

| Flag | Default | Description |
|------|---------|-------------|
| `--query`/`-q` | (required) | Job title or keywords |
| `--jobage <days>` | 14 | Posted within N days (client-side filter on `newPostingDate`) |
| `--page <n>` | 1 | 1-indexed page number |
| `--limit <n>` | 20 | Max results to return |
| `--format json\|table\|plain` | json | Output format |

**Query syntax:** The MCF API matches all words as separate tokens; word order does not
affect results. Phrase quoting is not supported — multi-word queries return anything
containing any of those words. Keep queries to 2–3 distinctive terms. `OR` is not
supported.

### `detail`

```
bun run .agents/skills/mycareersfuture-search/cli/src/cli.ts detail <uuid|url> [--format json|plain]
```

Accepts a UUID (32 hex chars) or a full `mycareersfuture.gov.sg/job/<uuid>` URL.

## Examples

```bash
# ESG Director roles in Singapore, last 14 days
bun run .agents/skills/mycareersfuture-search/cli/src/cli.ts search -q "ESG Director" --jobage 14 --format table

# Sustainability Manager roles
bun run .agents/skills/mycareersfuture-search/cli/src/cli.ts search -q "Sustainability Manager" --jobage 30 --limit 10 --format table

# Climate risk roles
bun run .agents/skills/mycareersfuture-search/cli/src/cli.ts search -q "Climate Risk" --jobage 14 --format json

# Head of ESG
bun run .agents/skills/mycareersfuture-search/cli/src/cli.ts search -q "Head ESG" --jobage 30 --format table

# Detail by UUID
bun run .agents/skills/mycareersfuture-search/cli/src/cli.ts detail 808fb49dca8ed365f966d779fe8fc2a3 --format plain

# Detail by URL
bun run .agents/skills/mycareersfuture-search/cli/src/cli.ts detail "https://www.mycareersfuture.gov.sg/job/808fb49dca8ed365f966d779fe8fc2a3" --format plain
```

## Output (JSON)

```json
{
  "meta": { "count": 5, "page": 1, "total": 110 },
  "results": [
    {
      "id": "f0c2d87b...",
      "title": "Sustainability & Compliance Executive",
      "company": "Acme Pte Ltd",
      "location": "Central, Singapore",
      "date": "2026-12-12",
      "url": "https://www.mycareersfuture.gov.sg/job/f0c2d87b...",
      "salary": "SGD 5000–7000/month",
      "employmentType": "Permanent / Full Time",
      "expiryDate": "2027-01-12"
    }
  ]
}
```

## Notes

- **Coverage:** Only Singapore. MCF is mandated — many employers must post here before
  hiring foreign talent (Fair Consideration Framework). Stronger for PME roles than for
  manual/trade work.
- **Date filter:** The API has no native date-range parameter. The CLI sorts by
  `new_posting_date` descending and stops fetching pages once dates fall outside the
  `--jobage` window, so it stays efficient.
- **Salary:** MCF API returns `salary.minimum`/`salary.maximum` and `salary.type`
  (`Monthly`, `Annual`, etc.). The CLI formats these as a human-readable range in the
  `salary` field.
- **Company field:** MCF returns both `postedCompany` and `hiringCompany`. The CLI uses
  `hiringCompany.name` when present, falling back to `postedCompany.name`.
- **API base:** `https://api.mycareersfuture.gov.sg/v2/jobs`
- **Posting URL:** `https://www.mycareersfuture.gov.sg/job/<uuid>`
