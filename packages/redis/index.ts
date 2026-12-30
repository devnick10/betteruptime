import { createClient } from "redis"
import "dotenv/config"

const STREAM_NAME = process.env.REDIS_STREAM_NAME || "betteruptime:website"
const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379"

type WebsiteEvent = { url: string; id: string }
type Messages = {
  id: string
  message: { url: string; id: string }
}

const client = await createClient({
  url: REDIS_URL,
})
  .on("error", (err) => console.error("Redis Client Error", err))
  .connect()

async function xAdd({ url, id }: WebsiteEvent) {
  await client.xAdd(
    STREAM_NAME,
    "*",
    {
      url,
      id,
    },
    { TRIM: { strategy: "MAXLEN", strategyModifier: "~", threshold: 10000 } } // keep newest 10k messages in the stream and remove the oldest ones
  )
}

export async function xAddBulk(websites: WebsiteEvent[]) {
  for (const w of websites) {
    await xAdd({
      url: w.url,
      id: w.id,
    })
  }
}

export async function xReadGroup(
  consumerGroup: string,
  workerId: string
): Promise<Messages[] | undefined> {
  const res = await client.xReadGroup(
    consumerGroup,
    workerId,
    {
      key: STREAM_NAME,
      id: ">",
    },
    {
      COUNT: 5,
      BLOCK: 5000, // Wait for 5 seconds if no messages are available
    }
  )

  if (!res) {
    return undefined
  }

  // @ts-ignore
  const messages: Messages[] | undefined = res[0]?.messages
  return messages
}

async function xAck(consumerGroup: string, streamId: string) {
  await client.xAck(STREAM_NAME, consumerGroup, streamId)
}

export async function xAckBulk(consumerGroup: string, enventIds: string[]) {
  for (const id of enventIds) {
    await xAck(consumerGroup, id)
  }
}

export async function createConsumerGroup(consumerGroup: string) {
  try {
    await client.xGroupCreate(STREAM_NAME, consumerGroup, "$", {
      MKSTREAM: true,
    })
  } catch (err) {
    console.error("Error creating consumer group:", err)
    if (!(err as Error).message.includes("BUSYGROUP")) throw err
  }
}

//
export async function xClaimStale(
  group: string,
  workerId: string
): Promise<Messages[]> {
  const res = await client.xAutoClaim(
    STREAM_NAME,
    group,
    workerId,
    60_000,
    "0-0",
    { COUNT: 5 }
  )
  return res.messages.filter(Boolean) as unknown as Messages[]
}
