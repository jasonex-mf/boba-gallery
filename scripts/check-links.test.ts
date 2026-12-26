import { describe, expect, test, vi } from "vitest";
import { DRINKS, type BobaDrink } from "@/lib/drinks";
import {
  checkLink,
  checkLinks,
  collectLinks,
  formatReport,
} from "@/scripts/check-links";

const url = "https://shop.example/menu";

function drink(overrides: Partial<BobaDrink>): BobaDrink {
  return {
    ...DRINKS[0],
    name: "Drink",
    imageUrl: "https://shop.example/photo.png",
    menuUrl: url,
    status: "current",
    ...overrides,
  };
}

function respondWith(...statuses: number[]) {
  const fetchStub = vi.fn<typeof fetch>();
  for (const status of statuses) {
    fetchStub.mockResolvedValueOnce(new Response(null, { status }));
  }
  return fetchStub;
}

function failWith(error: Error) {
  return vi.fn<typeof fetch>().mockRejectedValue(error);
}

describe("collectLinks", () => {
  test("lists each address once, with every drink that uses it", () => {
    const links = collectLinks([
      drink({ name: "A", imageUrl: "https://shop.example/a.png" }),
      drink({
        name: "B",
        imageUrl: "https://shop.example/b.png",
        menuUrl: `${url}#slush`,
      }),
    ]);

    expect(links).toEqual([
      { url: "https://shop.example/a.png", drinks: ["A"] },
      { url, drinks: ["A", "B"] },
      { url: "https://shop.example/b.png", drinks: ["B"] },
    ]);
  });

  test("names a drink once when its photo and menu share an address", () => {
    const links = collectLinks([drink({ name: "A", imageUrl: url })]);

    expect(links).toEqual([{ url, drinks: ["A"] }]);
  });

  test("skips missing photos and discontinued drinks", () => {
    const links = collectLinks([
      drink({ name: "No photo", imageUrl: "" }),
      drink({
        name: "Gone",
        menuUrl: "https://shop.example/old",
        status: "discontinued",
      }),
    ]);

    expect(links).toEqual([{ url, drinks: ["No photo"] }]);
  });
});

describe("checkLink", () => {
  test("a working link needs only one HEAD request", async () => {
    const fetchStub = respondWith(200);

    expect((await checkLink(url, fetchStub)).status).toBe("ok");
    expect(fetchStub).toHaveBeenCalledTimes(1);
    expect(fetchStub.mock.calls[0][1]?.method).toBe("HEAD");
  });

  test("tries GET when HEAD is rejected", async () => {
    const fetchStub = respondWith(405, 200);

    expect((await checkLink(url, fetchStub)).status).toBe("ok");
    expect(fetchStub.mock.calls.map(([, init]) => init?.method)).toEqual([
      "HEAD",
      "GET",
    ]);
  });

  test("tries GET when the HEAD connection is dropped", async () => {
    const fetchStub = vi
      .fn<typeof fetch>()
      .mockRejectedValueOnce(new TypeError("fetch failed"))
      .mockResolvedValueOnce(new Response(null, { status: 404 }));

    expect(await checkLink(url, fetchStub)).toEqual({
      status: "broken",
      detail: "HTTP 404",
    });
  });

  test.each([404, 410])("%i means broken", async (status) => {
    expect(await checkLink(url, respondWith(status, status))).toEqual({
      status: "broken",
      detail: `HTTP ${status}`,
    });
  });

  test.each([403, 429, 500, 503])("%i means not checked", async (status) => {
    expect(await checkLink(url, respondWith(status, status))).toEqual({
      status: "unchecked",
      detail: `HTTP ${status}`,
    });
  });

  test("a website that no longer exists is broken", async () => {
    const error = new TypeError("fetch failed", {
      cause: Object.assign(new Error(), { code: "ENOTFOUND" }),
    });

    expect((await checkLink(url, failWith(error))).status).toBe("broken");
  });

  test("timeouts and other network errors mean not checked", async () => {
    const timeout = new DOMException("Timed out", "TimeoutError");
    const reset = new TypeError("fetch failed", {
      cause: Object.assign(new Error(), { code: "ECONNRESET" }),
    });

    expect((await checkLink(url, failWith(timeout))).status).toBe("unchecked");
    expect((await checkLink(url, failWith(reset))).status).toBe("unchecked");
  });
});

describe("checkLinks", () => {
  test("keeps the order and limits how many run at once", async () => {
    let running = 0;
    let mostRunning = 0;
    const fetchStub: typeof fetch = async () => {
      running += 1;
      mostRunning = Math.max(mostRunning, running);
      await new Promise((resolve) => setTimeout(resolve, 1));
      running -= 1;
      return new Response(null, { status: 200 });
    };
    const links = Array.from({ length: 10 }, (_, index) => ({
      url: `${url}/${index}`,
      drinks: ["Drink"],
    }));

    const results = await checkLinks(links, fetchStub, 3);

    expect(results.map((result) => result.url)).toEqual(
      links.map((link) => link.url)
    );
    expect(mostRunning).toBe(3);
  });
});

describe("formatReport", () => {
  test("separates broken links from links that could not be checked", () => {
    const report = formatReport([
      { url: `${url}/ok`, drinks: ["Fine"], status: "ok", detail: "HTTP 200" },
      {
        url: `${url}/gone`,
        drinks: ["A", "B"],
        status: "broken",
        detail: "HTTP 404",
      },
      {
        url: `${url}/busy`,
        drinks: ["C"],
        status: "unchecked",
        detail: "HTTP 429",
      },
    ]);

    expect(report).toBe(`Checked 3 links: 1 broken, 1 could not be checked.

## Broken

- ${url}/gone (HTTP 404), used by A, B

## Could not check

These may be fine. The website blocked the check, had an error or didn't answer.

- ${url}/busy (HTTP 429), used by C
`);
  });

  test("leaves out empty sections", () => {
    expect(formatReport([])).toBe(
      "Checked 0 links: 0 broken, 0 could not be checked.\n"
    );
  });
});
