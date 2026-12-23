import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const file = path.join(process.cwd(), "app", "gold-standard-herbs", "email.html");
  return new Response(await readFile(file, "utf8"), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
