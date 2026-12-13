import { join } from "path"
import { mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"

const CLI_PATH = join(import.meta.dir, "../src/cli.ts")

export interface CLIResult {
  stdout: string
  stderr: string
  exitCode: number
}

export async function runCLI(args: string[], preload?: string): Promise<CLIResult> {
  const spawnArgs = preload
    ? ["bun", "run", "--preload", preload, CLI_PATH, ...args]
    : ["bun", "run", CLI_PATH, ...args]

  const proc = Bun.spawn(spawnArgs, {
    stdout: "pipe",
    stderr: "pipe",
  })

  const [stdout, stderr, exitCode] = await Promise.all([
    new Response(proc.stdout).text(),
    new Response(proc.stderr).text(),
    proc.exited,
  ])

  return { stdout: stdout.trim(), stderr: stderr.trim(), exitCode }
}

export function parseJSON<T = unknown>(result: CLIResult): T {
  if (result.exitCode !== 0) {
    throw new Error(`CLI exited with code ${result.exitCode}. stderr: ${result.stderr}`)
  }
  try {
    return JSON.parse(result.stdout) as T
  } catch {
    throw new Error(`Failed to parse JSON. stdout: ${result.stdout}\nstderr: ${result.stderr}`)
  }
}

/** Run the search CLI with a local HTTP server serving a fixture file. */
export async function runSearchWithFixture(
  args: string[],
  fixturePath: string
): Promise<{ result: CLIResult; requests: URL[] }> {
  const requests: URL[] = []
  const server = Bun.serve({
    hostname: "127.0.0.1",
    port: 0,
    async fetch(request) {
      requests.push(new URL(request.url))
      return Response.json(await Bun.file(fixturePath).json())
    },
  })

  const dir = mkdtempSync(join(tmpdir(), "mcf-fixture-"))
  const preload = join(dir, "fetch-preload.ts")
  const origin = server.url.origin

  writeFileSync(
    preload,
    `
const originalFetch = globalThis.fetch;
globalThis.fetch = (input, init) => {
  const url = new URL(input instanceof Request ? input.url : String(input));
  if (url.origin === "https://api.mycareersfuture.gov.sg") {
    return originalFetch("${origin}" + url.pathname + url.search, init);
  }
  throw new Error("Unexpected external request to: " + url.origin);
};
`
  )

  try {
    return { result: await runCLI(args, preload), requests }
  } finally {
    server.stop(true)
    rmSync(dir, { recursive: true, force: true })
  }
}
