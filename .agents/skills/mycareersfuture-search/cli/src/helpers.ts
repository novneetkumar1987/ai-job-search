// Data source: MyCareersFuture public REST API (api.mycareersfuture.gov.sg/v2).
// No authentication required. Singapore government job portal.

export const SEARCH_API = "https://api.mycareersfuture.gov.sg/v2/jobs"
export const POSTING_BASE = "https://www.mycareersfuture.gov.sg/job"

export function writeError(error: string, code: string): void {
  process.stderr.write(JSON.stringify({ error, code }) + "\n")
}

const UA = "Mozilla/5.0 (compatible; mycareersfuture-cli/1.0)"

/** Fetch JSON with exponential backoff on 429/5xx. Returns null on 404. */
export async function jsonFetch<T = unknown>(url: string): Promise<T | null> {
  const maxRetries = 6
  let delay = 500
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const response = await fetch(url, {
      headers: {
        "User-Agent": UA,
        Accept: "application/json",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    })
    if (response.status === 429 || response.status >= 500) {
      if (attempt === maxRetries) {
        throw new Error(`Request failed: ${response.status} ${response.statusText}`)
      }
      const jitter = Math.floor(Math.random() * 500)
      await new Promise((r) => setTimeout(r, delay + jitter))
      delay = Math.min(delay * 2, 8000)
      continue
    }
    if (response.status === 404) return null
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status} ${response.statusText}`)
    }
    return response.json() as Promise<T>
  }
  throw new Error("Request failed after max retries")
}

export interface McfSalary {
  minimum: number | null
  maximum: number | null
  type: { salaryType: string } | null
}

export interface McfRawJob {
  uuid: string
  title: string
  postedCompany?: { name?: string }
  hiringCompany?: { name?: string }
  address?: {
    postalCode?: string
    block?: string
    building?: string
    streetName?: string
    unitNumber?: string
  }
  metadata?: {
    newPostingDate?: string
    expiryDate?: string
    jobPostUrl?: string
  }
  salary?: McfSalary
  employmentTypes?: Array<{ employmentType: string }>
  positionLevels?: Array<{ position: string }>
  description?: string
  skills?: Array<{ skill: string }>
  minimumYearsExperience?: number
  screeningQuestions?: Array<{ question: string }>
}

export interface McfSearchResponse {
  results: McfRawJob[]
  total: number
  countWithoutFilters?: number
  _links?: {
    next?: { href: string }
    last?: { href: string }
  }
}

export interface JobResult {
  id: string
  title: string
  company: string | null
  location: string | null
  date: string | null
  url: string
  salary: string | null
  employmentType: string | null
  expiryDate: string | null
}

export interface JobDetail extends JobResult {
  description: string | null
  skills: string[]
  minYearsExperience: number | null
  applyUrl: string | null
  positionLevel: string | null
}

/** Extract company name, preferring hiringCompany over postedCompany. */
export function extractCompany(job: McfRawJob): string | null {
  return job.hiringCompany?.name ?? job.postedCompany?.name ?? null
}

/** Format salary as human-readable string. */
export function formatSalary(salary: McfSalary | undefined): string | null {
  if (!salary) return null
  const { minimum, maximum, type } = salary
  if (!minimum && !maximum) return null
  const period = type?.salaryType ?? "month"
  const fmt = (n: number) => `SGD ${n.toLocaleString("en-SG")}`
  if (minimum && maximum) return `${fmt(minimum)}–${fmt(maximum)}/${period}`
  if (minimum) return `From ${fmt(minimum)}/${period}`
  if (maximum) return `Up to ${fmt(maximum)}/${period}`
  return null
}

/** Format employment types array as comma-separated string. */
export function formatEmploymentTypes(types: McfRawJob["employmentTypes"]): string | null {
  if (!types?.length) return null
  return types.map((t) => t.employmentType).join(" / ")
}

/** Build posting URL from UUID. */
export function postingUrl(uuid: string): string {
  return `${POSTING_BASE}/${uuid}`
}

/** Extract UUID from a UUID string or a full mycareersfuture.gov.sg/job/<uuid> URL. */
export function extractUuid(input: string): string | null {
  const stripped = input.trim()
  // Full URL: https://www.mycareersfuture.gov.sg/job/<uuid>
  const urlMatch = stripped.match(/mycareersfuture\.gov\.sg\/job\/([0-9a-f]{32})/i)
  if (urlMatch) return urlMatch[1]
  // Bare UUID: 32 hex chars
  if (/^[0-9a-f]{32}$/i.test(stripped)) return stripped
  return null
}

/** Strip HTML tags and decode common entities. Preserves paragraph breaks. */
export function stripHtml(html: string): string {
  if (!html) return ""
  // Replace block-level close tags with newlines before stripping
  let text = html
    .replace(/<\/(p|li|div|br|h[1-6])[^>]*>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<li[^>]*>/gi, "• ")
    .replace(/<[^>]+>/g, "")
    // Decode common HTML entities
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&rsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
  // Collapse multiple blank lines
  text = text.replace(/\n{3,}/g, "\n\n").trim()
  return stripInvisible(text)
}

/**
 * Remove invisible/control characters from output text.
 * Strips: control chars (except \t \n), bidi, zero-width, variation selectors,
 * Unicode tag block characters.
 */
export function stripInvisible(text: string): string {
  return text
    .replace(
      /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g,
      ""
    )
    .replace(/[\u200B-\u200F\u00AD\u202A-\u202E\u2060-\u206F]/g, "")
    .replace(/[\uFEFF\uFFFE\uFFFF]/g, "")
    .replace(/[\u{E0000}-\u{E007F}]/gu, "")
    .replace(/[\uFE00-\uFE0F]/g, "")
}

/** Map a McfRawJob to JobResult. */
export function toJobResult(job: McfRawJob): JobResult {
  return {
    id: job.uuid,
    title: stripInvisible(job.title ?? ""),
    company: job.hiringCompany?.name ? stripInvisible(job.hiringCompany.name) : (job.postedCompany?.name ? stripInvisible(job.postedCompany.name) : null),
    location: job.address?.block || job.address?.streetName
      ? stripInvisible([job.address.block, job.address.streetName].filter(Boolean).join(" "))
      : "Singapore",
    date: job.metadata?.newPostingDate ?? null,
    url: postingUrl(job.uuid),
    salary: formatSalary(job.salary),
    employmentType: formatEmploymentTypes(job.employmentTypes),
    expiryDate: job.metadata?.expiryDate ?? null,
  }
}

/** Render results as a human-readable table. */
export function renderTable(results: JobResult[]): string {
  if (!results.length) return "(no results)"
  const lines: string[] = []
  for (const r of results) {
    lines.push(`${r.date ?? "??"} | ${r.id.slice(0, 8)} | ${r.title}`)
    lines.push(`         Company: ${r.company ?? "?"}`)
    if (r.salary) lines.push(`         Salary:  ${r.salary}`)
    if (r.employmentType) lines.push(`         Type:    ${r.employmentType}`)
    lines.push(`         URL:     ${r.url}`)
    lines.push("")
  }
  return lines.join("\n")
}
