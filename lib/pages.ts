import { promises as fs } from "fs";
import path from "path";

export type PageSlug = "about" | "services" | "contact";

const contentPath = path.join(process.cwd(), "content", "pages.json");

export async function getPageContent(slug: PageSlug): Promise<string> {
  const data = await fs.readFile(contentPath, "utf-8");
  const pages = JSON.parse(data) as Record<string, string>;
  return pages[slug] ?? "";
}
