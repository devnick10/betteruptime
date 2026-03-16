import { xAddBulk } from "@repo/redis/client";
import { prisma } from "@repo/db/client";
import "dotenv/config";

async function main() {
  while (true) {
    const websites = await prisma.website.findMany({
      select: {
        id: true,
        url: true
      }
    });

    await xAddBulk(websites);
    // wait 3 minute before scheduling again
    await new Promise((r) => setTimeout(r, 3 * 60 *1000));
  }
}

main();