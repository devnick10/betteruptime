import { xReadGroup, xAckBulk } from "@repo/redis/client";
import axios from "axios";
import "dotenv/config";
import { prisma } from "@repo/db/client";

const CONSUMER_GROUP = process.env.CONSUMER_GROUP || "";
const WORKER_ID = process.env.WORKER_ID || "";

async function main() {
  while (true) {
    const res = await xReadGroup(CONSUMER_GROUP, WORKER_ID);
    if (!res) continue;
    
    const promises = res.map(({ message }) => fetchWebsites(message.url, message.id))
    await Promise.all(promises);

    const enventIds = res.map(({ id }) => id)
    await xAckBulk(CONSUMER_GROUP, enventIds);
    console.log(enventIds)
  }
}

async function fetchWebsites(url: string, websiteId: string) {
  return new Promise<void>((resolve) => {
    const startTime = Date.now();
    axios.get(url, { timeout: 5000 }).then(async () => {
      const endTime = Date.now();
      await prisma.websiteTick.create({
        data: {
          websiteId: websiteId,
          response_time_ms: endTime - startTime,
          status: "Up",
        },
      });
      resolve();
    }).catch(async () => {
      const endTime = Date.now();
      await prisma.websiteTick.create({
        data: {
          websiteId: websiteId,
          response_time_ms: endTime - startTime,
          status: "Down",
        },
      });
      resolve();
    });
  })
}

main();