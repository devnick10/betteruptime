import "dotenv/config"
import {
  xAckBulk,
  xClaimStale,
  xReadGroup,
  createConsumerGroup,
} from "@repo/redis/client"
import { checkWebsite } from "./lib/checkWebsiteStatus.js"

const CONSUMER_GROUP = process.env.CONSUMER_GROUP || ""
const WORKER_ID = process.env.WORKER_ID || ""

async function main() {
  while (true) {
    await createConsumerGroup(CONSUMER_GROUP)
    let res = await xClaimStale(CONSUMER_GROUP, WORKER_ID)
    if (res.length === 0) {
      res = (await xReadGroup(CONSUMER_GROUP, WORKER_ID)) ?? []
    }
    if (res.length === 0) continue

    const promises = res.map(({ message }) =>
      checkWebsite(message.url, message.id)
    )
    await Promise.all(promises)

    const enventIds = res.map(({ id }) => id)
    await xAckBulk(CONSUMER_GROUP, enventIds)
  }
}

main()
