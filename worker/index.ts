import * as z from "zod";
import { contactTopics } from "../src/data/site";

const MAX_BODY = 64_000; // characters: far more than a full form needs

// One line only: a line break in a name or subject could add fake email headers
const oneLine = (max: number) =>
  z
    .string()
    .max(max)
    .transform((text) => text.replace(/\p{Cc}+/gu, " ").trim())
    .pipe(z.string().min(1));

const Ticket = z.object({
  topic: z.enum(contactTopics.map((topic) => topic.id)),
  name: oneLine(100),
  email: z.email().max(254),
  subject: oneLine(120),
  message: z.string().trim().min(1).max(5000),
  "cf-turnstile-response": z.string().min(1).max(2048),
});

function reply(status: number, body: object) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

async function isHuman(token: string, secret: string) {
  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token }),
    },
  );
  const result = await response.json<{ success: boolean }>();
  return result.success;
}

async function handleContact(request: Request, env: Env) {
  if (request.method !== "POST") return reply(405, { error: "Not allowed" });

  // Only our own pages may submit the form
  if (request.headers.get("Origin") !== new URL(request.url).origin) {
    return reply(403, { error: "Not allowed" });
  }

  const body = await request.text();
  if (body.length > MAX_BODY) return reply(413, { error: "Too large" });

  let json: unknown;
  try {
    json = JSON.parse(body);
  } catch {
    return reply(400, { error: "Invalid request" });
  }

  const parsed = Ticket.safeParse(json);
  if (!parsed.success) return reply(400, { error: "Invalid request" });
  const ticket = parsed.data;

  if (!(await isHuman(ticket["cf-turnstile-response"], env.TURNSTILE_SECRET))) {
    return reply(403, { error: "Spam check failed" });
  }

  const id = crypto.randomUUID().slice(0, 8).toUpperCase();
  const queue = contactTopics.find((topic) => topic.id === ticket.topic)?.label;

  await env.EMAIL.send({
    from: { name: "biely.dev contact form", email: "tickets@biely.dev" },
    to: "biely.cdn@gmail.com",
    replyTo: { name: ticket.name, email: ticket.email },
    subject: `[#${id}] ${ticket.subject}`,
    // Plain text only, so nothing a visitor types can run or hide as HTML
    text: [
      `Ticket: #${id}`,
      `Queue: ${queue}`,
      `From: ${ticket.name} <${ticket.email}>`,
      "",
      ticket.message,
    ].join("\n"),
  });

  return reply(200, { ticket: id });
}

async function handleRequest(request: Request, env: Env) {
  const { pathname } = new URL(request.url);

  if (pathname === "/api/contact") {
    try {
      return await handleContact(request, env);
    } catch (error) {
      // Details go to the private log; the visitor gets a generic message
      console.error("contact failed", error);
      return reply(500, { error: "Something went wrong" });
    }
  }

  if (pathname.startsWith("/api/")) return reply(404, { error: "Not found" });

  return env.ASSETS.fetch(request);
}

export default {
  fetch: handleRequest,
} satisfies ExportedHandler<Env>;
