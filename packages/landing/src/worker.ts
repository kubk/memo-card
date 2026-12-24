import { links } from "api";
import { translatedPages } from "./shared/landingPaths";

// www.memocard.org is routed here so it redirects to the apex instead of
// failing with 522; every other request is a static asset
export default {
  async fetch(request: Request, env: { ASSETS: { fetch: typeof fetch } }) {
    const url = new URL(request.url);
    if (url.hostname === "www.memocard.org") {
      url.protocol = "https:";
      url.hostname = "memocard.org";
      return Response.redirect(url.toString(), 301);
    }

    const page = translatedPages.find(
      ({ path, markdownPath }) =>
        path === url.pathname || markdownPath === url.pathname,
    );
    if (!page) {
      return env.ASSETS.fetch(request);
    }

    const isMarkdown =
      url.pathname === page.markdownPath ||
      prefersMarkdown(request.headers.get("Accept") ?? "");
    url.pathname = isMarkdown ? page.markdownPath : page.path;
    const asset = await env.ASSETS.fetch(new Request(url, request));

    const response = new Response(asset.body, asset);
    response.headers.append("Vary", "Accept");
    if (isMarkdown) {
      response.headers.set("Content-Type", "text/markdown; charset=utf-8");
      response.headers.set(
        "Link",
        `<${links.landing}${page.path}>; rel="canonical"`,
      );
    } else {
      response.headers.set(
        "Link",
        `<${page.markdownPath}>; rel="alternate"; type="text/markdown"`,
      );
    }
    return response;
  },
};

// Browsers accept Markdown only through */*, so a tie goes to HTML unless the
// client names text/markdown
function prefersMarkdown(accept: string) {
  const qualities = new Map(
    accept
      .toLowerCase()
      .split(",")
      .map((range) => {
        const [type, ...params] = range.split(";").map((part) => part.trim());
        const quality = params.find((param) => param.startsWith("q="));
        return [type, quality ? Number(quality.slice(2)) : 1] as const;
      }),
  );
  const getQuality = (type: string) =>
    qualities.get(type) ?? qualities.get("text/*") ?? qualities.get("*/*") ?? 0;

  const markdown = getQuality("text/markdown");
  const html = getQuality("text/html");
  return (
    markdown > html ||
    (markdown > 0 && markdown === html && qualities.has("text/markdown"))
  );
}
