import { NextResponse, type NextRequest } from "next/server";
import constituencyList from "@/lib/constituencies.json";
import lokSabhaList from "@/lib/loksabha.json";

// Proxy runs on the server before a page is sent. It is used for one job only:
// giving unknown constituency and comparison links a real "404 Not Found" status.
//
// Why here: pages are sent in pieces (streaming), and the first piece fixes the
// status as "200 OK" before the page itself can say "not found". Checking the
// address first, against the same allow-list the pages use, keeps the status
// honest. The page still shows its friendly "not found" message.
// (See node_modules/next/dist/docs/app/api-reference/file-conventions/loading.md, "Status codes".)

const assemblySlugs = new Set(constituencyList.map((c) => c.slug));
const lokSabhaSlugs = new Set(lokSabhaList.map((s) => s.slug));

// Marks the proxy's own request for the page, so it isn't checked twice
const INNER = "x-state-karnataka-not-found";

export async function proxy(request: NextRequest) {
  if (request.headers.get(INNER)) return NextResponse.next();
  // "/kn/explore/ron" -> "/explore/ron"
  const path = request.nextUrl.pathname.replace(/^\/kn(?=\/)/, "");
  const lokSabha = path.match(/^\/explore\/lok-sabha\/([^/]+)\/?$/);
  const assembly = !lokSabha && path.match(/^\/explore\/([^/]+)\/?$/);
  // /compare/sira or /compare/sira/ron: each must be known, and the two different
  const compare = path.match(/^\/compare\/([^/]+)(?:\/([^/]+))?\/?$/);

  const unknown =
    (lokSabha && !lokSabhaSlugs.has(lokSabha[1])) ||
    (assembly && assembly[1] !== "lok-sabha" && !assemblySlugs.has(assembly[1])) ||
    (compare &&
      (!assemblySlugs.has(compare[1]) ||
        (compare[2] !== undefined && (!assemblySlugs.has(compare[2]) || compare[2] === compare[1]))));
  if (unknown) {
    // Fetch the normal page (it shows the friendly not-found message in the right
    // language) and send it on with a real 404 status. Only unknown links get here.
    const page = await fetch(request.nextUrl, { headers: { [INNER]: "1", accept: "text/html" } });
    return new Response(page.body, {
      status: 404,
      headers: { "content-type": page.headers.get("content-type") ?? "text/html; charset=utf-8", "cache-control": "no-store" },
    });
  }
  return NextResponse.next();
}

// Only constituency and comparison pages; everything else (pictures, data files,
// other pages) never runs through here.
export const config = {
  matcher: [
    "/explore/:slug",
    "/explore/lok-sabha/:slug",
    "/kn/explore/:slug",
    "/kn/explore/lok-sabha/:slug",
    "/compare/:a",
    "/compare/:a/:b",
    "/kn/compare/:a",
    "/kn/compare/:a/:b",
  ],
};
