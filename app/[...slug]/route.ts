import notFoundHtml from "@/lib/not-found-html";

// Any URL that isn't a mirrored page or file gets the original theme's 404 page, with a 404 status.
function notFound() {
  return new Response(notFoundHtml, { status: 404, headers: { "Content-Type": "text/html; charset=UTF-8" } });
}

export const GET = notFound;
export const HEAD = notFound;
