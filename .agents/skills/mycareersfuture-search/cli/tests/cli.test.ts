import { describe, test, expect } from "bun:test"
import { join } from "path"
import { runCLI, parseJSON, runSearchWithFixture } from "./helpers.js"

const FIXTURE_SEARCH = join(import.meta.dir, "fixtures/search-esg.json")
const FIXTURE_DETAIL = join(import.meta.dir, "fixtures/detail-f0c2d87b.json")

describe("CLI argument validation", () => {
  test("no args prints help and exits 1", async () => {
    const r = await runCLI([])
    expect(r.exitCode).toBe(1)
    expect(r.stdout).toContain("mcf-cli")
  })

  test("search --help exits 0", async () => {
    const r = await runCLI(["search", "--help"])
    expect(r.exitCode).toBe(0)
    expect(r.stdout).toContain("--query")
  })

  test("search without --query exits 1 with JSON error on stderr", async () => {
    const r = await runCLI(["search", "--jobage", "14"])
    expect(r.exitCode).toBe(1)
    const err = JSON.parse(r.stderr)
    expect(err.code).toBe("NO_QUERY")
  })

  test("search with unknown flag exits 1 with JSON error on stderr", async () => {
    const r = await runCLI(["search", "-q", "ESG", "--bogus-flag", "x"])
    expect(r.exitCode).toBe(1)
    const err = JSON.parse(r.stderr)
    expect(err.code).toBe("UNKNOWN_FLAG")
  })

  test("detail without id exits 1", async () => {
    const r = await runCLI(["detail"])
    expect(r.exitCode).toBe(1)
    const err = JSON.parse(r.stderr)
    expect(err.code).toBe("NO_ID")
  })

  test("detail with malformed id exits 1", async () => {
    const r = await runCLI(["detail", "not-a-uuid"])
    expect(r.exitCode).toBe(1)
    const err = JSON.parse(r.stderr)
    expect(err.code).toBe("BAD_ID")
  })

  test("--jobage non-integer exits 1", async () => {
    const r = await runCLI(["search", "-q", "ESG", "--jobage", "abc"])
    expect(r.exitCode).toBe(1)
    const err = JSON.parse(r.stderr)
    expect(err.code).toBe("BAD_ARG")
  })

  test("--format invalid exits 1", async () => {
    const r = await runCLI(["search", "-q", "ESG", "--format", "xml"])
    expect(r.exitCode).toBe(1)
    const err = JSON.parse(r.stderr)
    expect(err.code).toBe("BAD_ARG")
  })

  test("unknown command exits 1", async () => {
    const r = await runCLI(["badcmd"])
    expect(r.exitCode).toBe(1)
    const err = JSON.parse(r.stderr)
    expect(err.code).toBe("BAD_CMD")
  })
})

describe("Search fixture parsing", () => {
  test("search returns JSON with meta and results from fixture", async () => {
    const { result } = await runSearchWithFixture(
      ["search", "-q", "ESG", "--jobage", "30", "--format", "json"],
      FIXTURE_SEARCH
    )
    expect(result.exitCode).toBe(0)
    const data = parseJSON<{ meta: unknown; results: unknown[] }>(result)
    expect(data).toHaveProperty("meta")
    expect(data).toHaveProperty("results")
    expect(Array.isArray(data.results)).toBe(true)
  })

  test("first result has id, title, url", async () => {
    const { result } = await runSearchWithFixture(
      ["search", "-q", "ESG", "--jobage", "30", "--limit", "1"],
      FIXTURE_SEARCH
    )
    const data = parseJSON<{ results: Array<{ id: string; title: string; url: string }> }>(result)
    expect(data.results.length).toBeGreaterThan(0)
    const r = data.results[0]
    expect(r.id).toMatch(/^[0-9a-f]{32}$/i)
    expect(r.title.length).toBeGreaterThan(0)
    expect(r.url).toContain("mycareersfuture.gov.sg/job/")
  })

  test("table format returns non-empty string", async () => {
    const { result } = await runSearchWithFixture(
      ["search", "-q", "ESG", "--jobage", "30", "--format", "table"],
      FIXTURE_SEARCH
    )
    expect(result.exitCode).toBe(0)
    expect(result.stdout.length).toBeGreaterThan(0)
  })

  test("--limit caps results", async () => {
    const { result } = await runSearchWithFixture(
      ["search", "-q", "ESG", "--jobage", "30", "--limit", "1"],
      FIXTURE_SEARCH
    )
    const data = parseJSON<{ results: unknown[] }>(result)
    expect(data.results.length).toBeLessThanOrEqual(1)
  })
})

describe("Helper unit tests", () => {
  test("extractUuid parses bare UUID", async () => {
    const { extractUuid } = await import("../src/helpers.js")
    expect(extractUuid("808fb49dca8ed365f966d779fe8fc2a3")).toBe("808fb49dca8ed365f966d779fe8fc2a3")
  })

  test("extractUuid parses full URL", async () => {
    const { extractUuid } = await import("../src/helpers.js")
    expect(extractUuid("https://www.mycareersfuture.gov.sg/job/808fb49dca8ed365f966d779fe8fc2a3")).toBe(
      "808fb49dca8ed365f966d779fe8fc2a3"
    )
  })

  test("extractUuid rejects invalid input", async () => {
    const { extractUuid } = await import("../src/helpers.js")
    expect(extractUuid("not-a-uuid")).toBeNull()
    expect(extractUuid("12345")).toBeNull()
  })

  test("stripHtml removes tags and decodes entities", async () => {
    const { stripHtml } = await import("../src/helpers.js")
    expect(stripHtml("<p>Hello &amp; <strong>World</strong></p>")).toContain("Hello & World")
  })

  test("formatSalary formats range correctly", async () => {
    const { formatSalary } = await import("../src/helpers.js")
    expect(
      formatSalary({ minimum: 6500, maximum: 8500, type: { salaryType: "Monthly" } })
    ).toContain("6,500")
  })

  test("stripInvisible removes zero-width chars", async () => {
    const { stripInvisible } = await import("../src/helpers.js")
    expect(stripInvisible("hello​world")).toBe("helloworld")
  })
})
