# mycareersfuture-cli

CLI for searching [MyCareersFuture](https://www.mycareersfuture.gov.sg/) — Singapore's
national job portal run by Workforce Singapore (WSG). Uses the public REST API at
`api.mycareersfuture.gov.sg/v2`. No authentication required.

## Usage

```bash
# Search (requires --query/-q)
bun run src/cli.ts search -q "ESG Director" --jobage 14 --format table
bun run src/cli.ts search -q "Sustainability Manager" --jobage 30 --limit 10 --format json

# Detail by UUID or URL
bun run src/cli.ts detail 808fb49dca8ed365f966d779fe8fc2a3 --format plain
bun run src/cli.ts detail "https://www.mycareersfuture.gov.sg/job/808fb49dca8ed365f966d779fe8fc2a3"
```

## Install dev types (for typecheck only — zero runtime deps)

```bash
bun install
bun run typecheck
```

## Test

```bash
bun test
```

Network-free: tests use fixture responses from `tests/fixtures/`. Live calls are
done manually in Step 4 of `/add-portal`.

## Notes

- Singapore only. MCF covers PME roles well (Fair Consideration Framework mandates posting).
- Date filter is client-side: results are sorted newest-first; the CLI stops fetching
  pages when dates fall outside the `--jobage` window.
- Zero runtime dependencies. Requires bun.
