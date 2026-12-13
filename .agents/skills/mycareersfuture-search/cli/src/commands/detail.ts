import { jsonFetch, extractUuid, toJobResult, stripHtml, stripInvisible, writeError, postingUrl, formatSalary, formatEmploymentTypes, type McfRawJob, SEARCH_API } from "../helpers.js"

export interface DetailOpts {
  id: string
  format: "json" | "plain"
}

export async function runDetail(opts: DetailOpts): Promise<number> {
  const { id, format } = opts

  const uuid = extractUuid(id)
  if (!uuid) {
    writeError(
      `Invalid id "${id}": expected a 32-character UUID or a mycareersfuture.gov.sg/job/<uuid> URL`,
      "BAD_ID"
    )
    return 1
  }

  const url = `${SEARCH_API}/${uuid}`

  let data: McfRawJob | null
  try {
    data = await jsonFetch<McfRawJob>(url)
  } catch (e) {
    writeError(e instanceof Error ? e.message : String(e), "FETCH_ERROR")
    return 1
  }

  if (!data) {
    writeError(`Job ${uuid} not found (404)`, "NOT_FOUND")
    return 1
  }

  const base = toJobResult(data)
  const detail = {
    ...base,
    description: data.description ? stripHtml(data.description) : null,
    skills: (data.skills ?? []).map((s) => s.skill),
    minYearsExperience: data.minimumYearsExperience ?? null,
    applyUrl: data.metadata?.jobPostUrl ?? null,
    positionLevel: data.positionLevels?.[0]?.position ?? null,
  }

  if (format === "json") {
    process.stdout.write(JSON.stringify(detail) + "\n")
  } else {
    const lines: string[] = [
      `Title:       ${detail.title}`,
      `Company:     ${detail.company ?? "?"}`,
      `Location:    ${detail.location ?? "Singapore"}`,
      `Posted:      ${detail.date ?? "?"}`,
      `Expires:     ${detail.expiryDate ?? "?"}`,
      `Type:        ${detail.employmentType ?? "?"}`,
      `Level:       ${detail.positionLevel ?? "?"}`,
      `Min Exp:     ${detail.minYearsExperience != null ? `${detail.minYearsExperience} years` : "?"}`,
      `Salary:      ${detail.salary ?? "Not stated"}`,
      `Skills:      ${detail.skills.join(", ") || "?"}`,
      `URL:         ${detail.url}`,
      detail.applyUrl ? `Apply URL:   ${detail.applyUrl}` : "",
      "",
      "--- Description ---",
      detail.description ?? "(no description)",
    ]
    process.stdout.write(lines.filter((l) => l !== "").join("\n") + "\n")
  }

  return 0
}
