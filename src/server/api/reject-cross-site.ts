import "server-only";

/**
 * Other sites must not act for the person (CSRF), such as signing them out.
 * Browsers always send this header; other clients, like n8n, do not. Returns
 * the 403 response, or `null` when the request may continue.
 */
export function rejectCrossSite(req: Request) {
  const site = req.headers.get("sec-fetch-site") ?? "none";
  return site === "none" || site === "same-origin"
    ? null
    : Response.json({ message: "Origem não permitida." }, { status: 403 });
}
