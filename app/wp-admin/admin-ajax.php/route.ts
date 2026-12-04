import { mailConfigured, sendMail } from "@/lib/mail";

// Stand-in for WordPress's /wp-admin/admin-ajax.php. The mirrored Elementor Pro form script posts here
// (action=elementor_pro_forms_send_form) and expects Elementor's JSON response format. Validation rules
// and messages match the live WordPress site; instead of WordPress mail, the lead is emailed via Resend.

const MSG = {
  success: "Your submission was successful.",
  error: "Your submission failed because of an error.",
  serverError: "Your submission failed because of a server error.",
  required: "This field is required.",
  phone: "The field accepts only numbers and phone characters (#, -, *, etc).",
};

// Fields of the "Lead form" used on every page (all forms share the same field IDs).
const FIELDS = [
  { id: "name", label: "Name", required: false },
  { id: "email", label: "Email", required: true },
  { id: "field_6811ba1", label: "Phone Number", required: true },
  { id: "message", label: "Message", required: false },
] as const;

// WordPress is_email().
function isEmail(email: string) {
  if (email.length < 6 || email.indexOf("@", 1) === -1) return false;
  const [local, domain, ...rest] = email.split("@");
  if (rest.length || !local || !domain) return false;
  if (!/^[a-zA-Z0-9!#$%&'*+/=?^_`{|}~.-]+$/.test(local)) return false;
  if (/\.{2,}/.test(domain) || /^[\s.]|[\s.]$/.test(domain)) return false;
  const subs = domain.split(".");
  if (subs.length < 2) return false;
  return subs.every((s) => /^[a-z0-9-]+$/i.test(s) && !/^-|-$/.test(s));
}

const fail = (errors: Record<string, string>, message = MSG.error) =>
  Response.json({ success: false, data: { message, errors: { ...errors, "": "" }, data: [] } });

async function handleElementorForm(form: FormData) {
  const value = (id: string) => String(form.get(`form_fields[${id}]`) ?? "").trim().slice(0, 5000);

  const errors: Record<string, string> = {};
  for (const f of FIELDS) {
    const v = value(f.id);
    if (f.required && !v) errors[f.id] = MSG.required;
  }
  const email = value("email");
  if (email && !isEmail(email)) errors.email = MSG.required;
  const phone = value("field_6811ba1");
  if (phone && !/^[0-9()#&+*-=.]+$/.test(phone)) errors.field_6811ba1 = MSG.phone;
  if (Object.keys(errors).length) return fail(errors);

  if (!mailConfigured()) {
    console.error("[admin-ajax] RESEND_API_KEY is not set; lead not emailed:", { email, phone });
    return fail({}, MSG.serverError);
  }

  const page = String(form.get("referer_title") ?? "").trim();
  const referrer = String(form.get("referrer") ?? "");
  try {
    await sendMail({
      subject: `New message from "Alhuda Tutors"`,
      replyTo: email,
      rows: [
        ...FIELDS.map((f) => [f.label, value(f.id)] as [string, string]),
        ["Page", [page, referrer].filter(Boolean).join(" - ")],
      ],
    });
  } catch (e) {
    console.error("[admin-ajax] sending failed:", e);
    return fail({}, MSG.serverError);
  }
  return Response.json({ success: true, data: { message: MSG.success, data: {} } });
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    form = new FormData();
  }
  if (form.get("action") === "elementor_pro_forms_send_form") return handleElementorForm(form);
  // WordPress answers unknown actions with status 400 and body "0".
  return new Response("0", { status: 400, headers: { "Content-Type": "text/html; charset=UTF-8" } });
}

export function GET() {
  return new Response("0", { status: 400, headers: { "Content-Type": "text/html; charset=UTF-8" } });
}
