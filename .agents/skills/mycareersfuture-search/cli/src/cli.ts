#!/usr/bin/env bun
// CLI for searching Singapore's MyCareersFuture (mycareersfuture.gov.sg) via its
// public REST API. No authentication required. Zero runtime dependencies.
//
// Singapore government job portal run by Workforce Singapore (WSG). Many employers
// must post jobs here (Fair Consideration Framework) before hiring foreign workers,
// making MCF the most complete source for Singapore PME roles.

import { runSearch, type SearchOpts } from "./commands/search.js"
import { runDetail, type DetailOpts } from "./commands/detail.js"
import { writeError } from "./helpers.js"

interface Flags {
  _: string[]
  [k: string]: string | boolean | string[]
}

function parseFlags(argv: string[]): Flags {
  const flags: Flags = { _: [] }
  const alias: Record<string, string> = { q: "query", l: "location", n: "limit" }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a.startsWith("--") || (a.startsWith("-") && a.length === 2)) {
      const key = alias[a.replace(/^-+/, "")] ?? a.replace(/^-+/, "")
      const next = argv[i + 1]
      if (next === undefined || next.startsWith("-")) {
        flags[key] = true
      } else {
        flags[key] = next
        i++
      }
    } else {
      ;(flags._ as string[]).push(a)
    }
  }
  return flags
}

const HELP = `mcf-cli — search Singapore's MyCareersFuture job portal

USAGE
  bun run src/cli.ts search -q "<keywords>" [flags]
  bun run src/cli.ts detail <uuid|url> [--format json|plain]

SEARCH FLAGS
  --query, -q <text>      Keywords (required). e.g. "ESG Director", "Sustainability Manager"
  --jobage <days>         Posted within N days (client-side filter). Default: 14
  --page <n>              1-indexed page (20 results/page). Default: 1
  --limit, -n <n>         Cap results returned (client-side). Default: 20
  --format <fmt>          json (default) | table | plain

EXAMPLES
  bun run src/cli.ts search -q "ESG Director" --jobage 14 --format table
  bun run src/cli.ts search -q "Sustainability Manager" --jobage 30 --limit 10 --format table
  bun run src/cli.ts search -q "Climate Risk" --jobage 14 --format json
  bun run src/cli.ts detail 808fb49dca8ed365f966d779fe8fc2a3 --format plain
  bun run src/cli.ts detail "https://www.mycareersfuture.gov.sg/job/808fb49dca8ed365f966d779fe8fc2a3" --format plain

Data source: api.mycareersfuture.gov.sg/v2 (public, no auth required)
Coverage: Singapore only. Posting mandated under Singapore's Fair Consideration Framework.
`

const KNOWN_FLAGS: Record<string, Set<string>> = {
  search: new Set(["query", "location", "jobage", "page", "limit", "format", "help", "h"]),
  detail: new Set(["format", "help", "h"]),
}

function parseIntFlag(name: string, raw: string | boolean | string[]): number | null {
  const val = typeof raw === "string" ? Number(raw.trim()) : NaN
  if (!Number.isInteger(val) || val < 1) {
    writeError(`--${name} must be a whole number of at least 1, got "${raw}"`, "BAD_ARG")
    return null
  }
  return val
}

async function main(): Promise<number> {
  const argv = process.argv.slice(2)
  const flags = parseFlags(argv)
  const cmd = (flags._ as string[])[0]

  if (!cmd || flags.help || flags.h) {
    process.stdout.write(HELP)
    return cmd ? 0 : 1
  }

  const knownFlags = KNOWN_FLAGS[cmd]
  if (knownFlags) {
    for (const key of Object.keys(flags)) {
      if (key === "_" || knownFlags.has(key)) continue
      writeError(
        `unknown flag --${key} for '${cmd}'; see --help for supported flags`,
        "UNKNOWN_FLAG"
      )
      return 1
    }
  }

  if (cmd === "search") {
    if (!flags.query || typeof flags.query !== "string" || !flags.query.trim()) {
      writeError("--query/-q is required (e.g. -q \"ESG Director\")", "NO_QUERY")
      return 1
    }

    const fmt = flags.format !== undefined ? String(flags.format) : "json"
    if (!["json", "table", "plain"].includes(fmt)) {
      writeError(`--format must be one of json|table|plain, got "${fmt}"`, "BAD_ARG")
      return 1
    }

    let jobage = 14
    if (flags.jobage !== undefined) {
      const v = parseIntFlag("jobage", flags.jobage)
      if (v === null) return 1
      jobage = v
    }

    let page = 1
    if (flags.page !== undefined) {
      const v = parseIntFlag("page", flags.page)
      if (v === null) return 1
      page = v
    }

    let limit = 20
    if (flags.limit !== undefined) {
      const v = parseIntFlag("limit", flags.limit)
      if (v === null) return 1
      limit = v
    }

    const opts: SearchOpts = {
      query: flags.query,
      jobage,
      page,
      limit,
      format: fmt as SearchOpts["format"],
    }
    return runSearch(opts)
  }

  if (cmd === "detail") {
    const id = (flags._ as string[])[1]
    if (!id) {
      writeError("detail requires a <uuid|url>", "NO_ID")
      return 1
    }

    const fmt = flags.format !== undefined ? String(flags.format) : "json"
    if (!["json", "plain"].includes(fmt)) {
      writeError(`--format must be one of json|plain, got "${fmt}"`, "BAD_ARG")
      return 1
    }

    const opts: DetailOpts = { id, format: fmt as DetailOpts["format"] }
    return runDetail(opts)
  }

  writeError(`Unknown command "${cmd}". Try: search, detail`, "BAD_CMD")
  return 1
}

main()
  .then((code) => process.exit(code))
  .catch((e) => {
    writeError(e instanceof Error ? e.message : String(e), "INTERNAL_ERROR")
    process.exit(1)
  })
