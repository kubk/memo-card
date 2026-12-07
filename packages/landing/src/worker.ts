// www.memocard.org is routed here so it redirects to the apex instead of
// failing with 522; every other request is a static asset
export default {
  fetch(request: Request, env: { ASSETS: { fetch: typeof fetch } }) {
    const url = new URL(request.url);
    if (url.hostname === "www.memocard.org") {
      url.protocol = "https:";
      url.hostname = "memocard.org";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
