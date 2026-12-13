import { jsonFetch, toJobResult, renderTable, writeError, type McfSearchResponse, type JobResult, SEARCH_API } from "../helpers.js"

export interface SearchOpts {
  query: string
  jobage: number
  page: number
  limit: number
  format: "json" | "table" | "plain"
}

export async function runSearch(opts: SearchOpts): Promise<number> {
  const { query, jobage, page, limit, format } = opts

  // Calculate cutoff date for client-side jobage filter
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - jobage)
  const cutoffStr = cutoff.toISOString().slice(0, 10) // YYYY-MM-DD

  const pageSize = 20
  const apiPage = page - 1 // API is 0-indexed

  const params = new URLSearchParams({
    search: query,
    limit: String(pageSize),
    page: String(apiPage),
    pageSize: String(pageSize),
    sortBy: "new_posting_date",
    salary: "0",
  })

  const url = `${SEARCH_API}?${params.toString()}`

  let data: McfSearchResponse | null
  try {
    data = await jsonFetch<McfSearchResponse>(url)
  } catch (e) {
    writeError(e instanceof Error ? e.message : String(e), "FETCH_ERROR")
    return 1
  }

  if (!data) {
    writeError("No results returned from MCF API", "NO_DATA")
    return 1
  }

  const rawResults = data.results ?? []
  const total = data.total ?? 0

  // Apply client-side jobage filter (API sorted by newPostingDate desc)
  const filtered: JobResult[] = []
  for (const job of rawResults) {
    const jobDate = job.metadata?.newPostingDate ?? null
    if (jobDate && jobDate < cutoffStr) break // sorted desc — stop once we hit old jobs
    filtered.push(toJobResult(job))
  }

  // Apply client-side limit
  const limited = limit < filtered.length ? filtered.slice(0, limit) : filtered

  if (format === "json") {
    process.stdout.write(
      JSON.stringify({
        meta: { count: limited.length, page, total },
        results: limited,
      }) + "\n"
    )
  } else if (format === "table") {
    process.stdout.write(renderTable(limited) + "\n")
    process.stdout.write(`(${limited.length} of ${total} total)\n`)
  } else {
    for (const r of limited) {
      process.stdout.write(`${r.title}\n${r.company ?? ""}\n${r.date ?? ""}\n${r.url}\n\n`)
    }
  }

  return 0
}
