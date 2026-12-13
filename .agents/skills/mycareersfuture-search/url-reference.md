# MyCareersFuture URL Reference

Investigated 2026-12-13.

## Base URLs

| Purpose | URL |
|---------|-----|
| Search API | `https://api.mycareersfuture.gov.sg/v2/jobs` |
| Detail API | `https://api.mycareersfuture.gov.sg/v2/jobs/<uuid>` |
| Posting page | `https://www.mycareersfuture.gov.sg/job/<uuid>` |
| robots.txt | `User-agent: * / Disallow:` (empty = allow all) |

## Search Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `search` | string | Keywords (required) |
| `limit` | int | Page size (default appears to be 20) |
| `page` | int | 0-indexed page number |
| `pageSize` | int | Page size (alias for `limit`) |
| `sortBy` | string | `new_posting_date` (newest first) or `relevance` |
| `salary` | int | Minimum salary filter (use `0` to include all) |

**Example request:**
```
GET https://api.mycareersfuture.gov.sg/v2/jobs?search=ESG&limit=20&page=0&pageSize=20&sortBy=new_posting_date&salary=0
```

## Search Response Shape

```json
{
  "results": [ { ...job object } ],
  "total": 110,
  "countWithoutFilters": 110,
  "_links": {
    "self": { "href": "..." },
    "first": { "href": "..." },
    "next": { "href": "..." },
    "last": { "href": "..." }
  }
}
```

## Job Object Fields (search result)

| Field | Type | Notes |
|-------|------|-------|
| `uuid` | string | Unique ID, 32 hex chars |
| `title` | string | Job title |
| `postedCompany.name` | string | Company that posted |
| `hiringCompany.name` | string | Actual hiring company (may differ) |
| `address.postalCode` | string | Singapore postal code |
| `address.block` | string | Block/street |
| `metadata.newPostingDate` | string | ISO date (YYYY-MM-DD) |
| `metadata.expiryDate` | string | ISO date |
| `salary.minimum` | number | Min salary in SGD |
| `salary.maximum` | number | Max salary in SGD |
| `salary.type.salaryType` | string | `Monthly`, `Annual`, etc. |
| `employmentTypes` | array | `[{id, employmentType}]` e.g. `Permanent`, `Full Time` |
| `positionLevels` | array | `[{id, position}]` e.g. `Senior Executive` |
| `description` | string | HTML |

## Detail Object Additional Fields

| Field | Notes |
|-------|-------|
| `screeningQuestions` | Array of questions |
| `skills` | `[{skill: string}]` |
| `minimumYearsExperience` | integer |
| `metadata.jobPostUrl` | Direct apply URL (may be external ATS) |

## Pagination

- `page` is 0-indexed in the API; the CLI maps 1-indexed `--page` to `page-1`
- `_links.next` href contains the next page parameters
- Stop when `page * pageSize >= total` or when `metadata.newPostingDate` falls outside the jobage window

## Access

- No authentication required
- No CAPTCHA observed
- `User-agent: *` with `Disallow:` empty in robots.txt (all paths allowed)
- Returns JSON with `Content-Type: application/json`
- Singapore government API (Workforce Singapore / WSG)
