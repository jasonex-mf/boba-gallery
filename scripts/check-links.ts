/**
 * Checks the photo and menu links of every drink shown in the gallery.
 *
 *   node scripts/check-links.ts
 *
 * Node 24.2 or later runs this file directly, so it and the files it loads must
 * import each other by relative path, not with "@/". Only "import type" may use
 * "@/", because Node removes those lines.
 */
import { appendFileSync, writeFileSync } from "node:fs";
import { DRINKS, getVisibleDrinks, type BobaDrink } from "../lib/drinks.ts";

const TIMEOUT_MS = 15_000;
const MAX_AT_ONCE = 6;

interface Link {
  url: string;
  /** Names of the drinks that use this link. */
  drinks: string[];
}

interface CheckResult {
  /** "unchecked" means the website blocked the check, had an error or didn't answer. */
  status: "ok" | "broken" | "unchecked";
  detail: string;
}

export function collectLinks(drinks: BobaDrink[]): Link[] {
  const drinksByUrl = new Map<string, Set<string>>();

  for (const drink of getVisibleDrinks(drinks)) {
    for (const address of [drink.imageUrl, drink.menuUrl]) {
      if (!address) continue;
      // The part after "#" is never sent to the website.
      const [url] = address.split("#");
      const names = drinksByUrl.get(url) ?? new Set();
      drinksByUrl.set(url, names.add(drink.name));
    }
  }
  return Array.from(drinksByUrl, ([url, names]) => ({
    url,
    drinks: [...names],
  }));
}

export async function checkLink(
  url: string,
  fetcher: typeof fetch = fetch
): Promise<CheckResult> {
  const request = async (method: "HEAD" | "GET") => {
    const response = await fetcher(url, {
      method,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    await response.body?.cancel();
    return response;
  };

  try {
    // Some websites answer only GET correctly, and refuse or drop HEAD.
    let response = await request("HEAD").catch(() => undefined);
    if (!response?.ok) response = await request("GET");

    const detail = `HTTP ${response.status}`;
    if (response.ok) return { status: "ok", detail };
    const isGone = response.status === 404 || response.status === 410;
    return { status: isGone ? "broken" : "unchecked", detail };
  } catch (error) {
    if (getErrorCode(error) === "ENOTFOUND") {
      return { status: "broken", detail: "website not found" };
    }
    return {
      status: "unchecked",
      detail:
        getErrorCode(error) ??
        (error instanceof Error ? error.message : String(error)),
    };
  }
}

/** fetch hides network error codes such as ENOTFOUND inside error.cause. */
function getErrorCode(error: unknown): string | undefined {
  const cause = error instanceof Error ? error.cause : undefined;
  return cause instanceof Error && "code" in cause
    ? String(cause.code)
    : undefined;
}

export async function checkLinks(
  links: Link[],
  fetcher: typeof fetch = fetch,
  maxAtOnce = MAX_AT_ONCE
): Promise<(Link & CheckResult)[]> {
  const results: (Link & CheckResult)[] = [];
  let next = 0;

  const worker = async () => {
    while (next < links.length) {
      const index = next++;
      const link = links[index];
      results[index] = { ...link, ...(await checkLink(link.url, fetcher)) };
    }
  };
  await Promise.all(Array.from({ length: maxAtOnce }, worker));
  return results;
}

export function formatReport(results: (Link & CheckResult)[]): string {
  const broken = results.filter(({ status }) => status === "broken");
  const unchecked = results.filter(({ status }) => status === "unchecked");
  const list = (items: (Link & CheckResult)[]) =>
    items
      .map(
        ({ url, detail, drinks }) =>
          `- ${url} (${detail}), used by ${drinks.join(", ")}`
      )
      .join("\n");

  const sections = [
    `Checked ${results.length} links: ${broken.length} broken, ${unchecked.length} could not be checked.`,
  ];
  if (broken.length > 0) sections.push("## Broken", list(broken));
  if (unchecked.length > 0) {
    sections.push(
      "## Could not check",
      "These may be fine. The website blocked the check, had an error or didn't answer.",
      list(unchecked)
    );
  }
  return `${sections.join("\n\n")}\n`;
}

async function main() {
  const results = await checkLinks(collectLinks(DRINKS));
  const report = formatReport(results);
  console.log(report);

  // For automated runs: GitHub Actions sets GITHUB_OUTPUT itself.
  const { REPORT_FILE, GITHUB_OUTPUT } = process.env;
  if (REPORT_FILE) writeFileSync(REPORT_FILE, report);
  if (GITHUB_OUTPUT) {
    const hasBroken = results.some(({ status }) => status === "broken");
    appendFileSync(GITHUB_OUTPUT, `broken=${hasBroken}\n`);
  }
}

if (import.meta.main) await main();
