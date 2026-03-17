import { createClient } from "redis";
import "dotenv/config";
const STREAM_NAME = "betteruptime:website";
type WebsiteEvent = { url: string, id: string };
type Messages = {
    id: string,
    message: { url: string; id: string }
}

const client = await createClient({
    url: process.env.REDIS_URL,
})
    .on("error", (err) => console.error("Redis Client Error", err))
    .connect();

async function xAdd({ url, id }: WebsiteEvent) {
    await client.xAdd(STREAM_NAME, '*', {
        url,
        id
    })
}

export async function xAddBulk(websites: WebsiteEvent[]) {
    for (const w of websites) {
        await xAdd({
            url: w.url,
            id: w.id
        })
    }
}

export async function xReadGroup(consumerGroup: string, workerId: string): Promise<Messages[] | undefined> {
    const res = await client.xReadGroup(
        consumerGroup,
        workerId,
        {
            key: STREAM_NAME,
            id: ">",
        },
        {
            COUNT: 5,
        }
    );

    if(!res){
        return undefined
    }

    // @ts-ignore
    const messages: Messages[] | undefined = res[0]?.messages;
    return messages;
}


async function xAck(consumerGroup: string, streamId: string) {
    await client.xAck(STREAM_NAME, consumerGroup, streamId);
}

export async function xAckBulk(consumerGroup: string, enventIds: string[]) {
    for (const id of enventIds) {
        await xAck(consumerGroup, id);
    }
}