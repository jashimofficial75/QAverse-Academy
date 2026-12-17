// Re-verify every resource URL and record the result.
// Usage: npm run links:check   (needs outbound internet access to the resource hosts)
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { checkLink } from "../src/lib/link-check";

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

async function main() {
  const resources = await db.resource.findMany({ where: { status: { not: "ARCHIVED" } }, orderBy: { slug: "asc" } });
  const counts: Record<string, number> = {};
  for (const r of resources) {
    const result = await checkLink(r.originalUrl);
    counts[result.status] = (counts[result.status] ?? 0) + 1;
    await db.$transaction([
      db.resourceVerification.create({
        data: { resourceId: r.id, status: result.status, httpStatus: result.httpStatus, finalUrl: result.finalUrl, method: "link-checker", note: result.note },
      }),
      db.resource.update({
        where: { id: r.id },
        data: { status: result.status, ...(result.status === "VERIFIED" ? { lastVerifiedAt: new Date() } : {}) },
      }),
    ]);
    console.log(`${result.status.padEnd(12)} ${String(result.httpStatus ?? "-").padEnd(4)} ${r.originalUrl}  (${result.note})`);
  }
  console.log(counts);
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => db.$disconnect());
