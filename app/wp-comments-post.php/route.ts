import { mailConfigured, sendMail } from "@/lib/mail";

// Stand-in for WordPress's /wp-comments-post.php (the comment form under blog posts). There is no
// database, so a new comment is emailed for moderation (like WordPress's "held for moderation" flow)
// and the visitor is sent back to the post.

const KNOWN = new Set(["author", "email", "url", "comment", "submit", "comment_post_ID", "comment_parent", "wp-comment-cookies-consent"]);

// WordPress's wp_die() error page.
function wpDie(message: string, status = 400) {
  const html = `<!DOCTYPE html>
<html lang="en-US">
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<meta name='robots' content='max-image-preview:large, noindex, follow' />
	<title>Comment Submission Failure</title>
	<style type="text/css">
		html { background: #f1f1f1; }
		body { background: #fff; border: 1px solid #ccd0d4; color: #444; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif; margin: 2em auto; padding: 1em 2em; max-width: 700px; -webkit-box-shadow: 0 1px 1px rgba(0, 0, 0, .04); box-shadow: 0 1px 1px rgba(0, 0, 0, .04); }
		#error-page { margin-top: 50px; }
		#error-page .wp-die-message, #error-page p { font-size: 14px; line-height: 1.5; margin: 25px 0 20px; }
		a { color: #2271b1; }
	</style>
</head>
<body id="error-page">
	<div class="wp-die-message"><p>${message}</p></div><p><a href='javascript:history.back()'>&laquo; Back</a></p>
</body>
</html>`;
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=UTF-8" } });
}

export async function POST(request: Request) {
  const form = await request.formData().catch(() => new FormData());
  const get = (k: string) => String(form.get(k) ?? "").trim();

  // The visible textarea has a per-page random name; "comment" itself is a hidden honeypot.
  if (get("comment")) return wpDie("<strong>Error:</strong> Your comment could not be posted.", 403);
  let comment = "";
  for (const [k, v] of form.entries()) {
    if (!KNOWN.has(k) && typeof v === "string" && v.trim()) comment = v.trim();
  }

  const author = get("author");
  const email = get("email");
  if (!author || !email) return wpDie("<strong>Error:</strong> Please fill the required fields.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return wpDie("<strong>Error:</strong> Please enter a valid email address.");
  if (!comment) return wpDie("<strong>Error:</strong> Please type your comment text.");

  const referer = request.headers.get("referer");
  const back = referer && new URL(referer).origin === new URL(request.url).origin ? referer.split("#")[0] : "/blog/";

  if (mailConfigured()) {
    try {
      await sendMail({
        subject: "[Alhuda Tutors] Please moderate a new comment",
        replyTo: email,
        rows: [
          ["Post", back],
          ["Author", author],
          ["Email", email],
          ["Website", get("url")],
          ["Comment", comment.slice(0, 10000)],
        ],
      });
    } catch (e) {
      console.error("[wp-comments-post] sending failed:", e);
    }
  } else {
    console.error("[wp-comments-post] RESEND_API_KEY is not set; comment not emailed.");
  }

  return Response.redirect(new URL(`${back}#respond`, request.url), 302);
}
