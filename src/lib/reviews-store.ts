import { promises as fs } from "node:fs";
import path from "node:path";
import { ClientStory, SEEDED_CLIENT_STORIES } from "./site-data";

const APPROVED_DIR = path.join(process.cwd(), "content", "reviews", "approved");

export async function getApprovedReviews(): Promise<ClientStory[]> {
  try {
    const entries = await fs.readdir(APPROVED_DIR);
    const jsonFiles = entries.filter((f) => f.endsWith(".json")).sort().reverse();
    if (jsonFiles.length === 0) {
      return SEEDED_CLIENT_STORIES;
    }

    const loaded = await Promise.all(
      jsonFiles.map(async (file) => {
        try {
          const raw = await fs.readFile(path.join(APPROVED_DIR, file), "utf8");
          const parsed = JSON.parse(raw) as ClientStory;
          if (!parsed.id || !parsed.quote || !parsed.clientName) return null;
          return parsed;
        } catch {
          return null;
        }
      })
    );

    const valid = loaded.filter((item): item is ClientStory => item !== null);
    return valid.length > 0 ? valid : SEEDED_CLIENT_STORIES;
  } catch {
    return SEEDED_CLIENT_STORIES;
  }
}
