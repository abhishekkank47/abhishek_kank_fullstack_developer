export async function POST(req: Request) {
  try {
    const data = await req.json();
    // Minimal validation
    if (
      !data ||
      typeof data.name !== "string" ||
      !data.name.trim() ||
      typeof data.email !== "string" ||
      !/^\S+@\S+\.\S+$/.test(data.email) ||
      typeof data.message !== "string" ||
      !data.message.trim()
    ) {
      return Response.json({ ok: false, error: "Invalid fields" }, { status: 400 });
    }
    // No mail service is configured   log and return success.
    // Replace this with Nodemailer / Resend / Formspree in deployment.
    console.log("[contact]", {
      scope: data.scope,
      name: data.name,
      email: data.email,
      message: data.message,
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "Bad request" }, { status: 400 });
  }
}
