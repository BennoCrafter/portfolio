// Vercel runs this before every request: app subdomains (stash.bennowo.de) show their folder in
// public/apps/, old /apps/ addresses redirect there. The rule itself is in subdomains.mjs.
import { next, rewrite } from "@vercel/functions";
import { route } from "./subdomains.mjs";

export default function middleware(request: Request) {
  const url = new URL(request.url);
  const to = route(request.headers.get("host") || url.host, url.pathname, url.search);
  if (to?.redirect) return Response.redirect(to.redirect, 308);
  if (to?.rewrite) return rewrite(new URL(to.rewrite + url.search, url));
  return next();
}
