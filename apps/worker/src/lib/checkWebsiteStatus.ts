import { prisma } from "@repo/db/client"
import { safeGet } from "./safeFetch.js"

export async function checkWebsite(url: string, websiteId: string) {
  const startTime = Date.now()
  let status: "Up" | "Down" = "Up"

  try {
    await safeGet(url)
  } catch {
    status = "Down"
  }

  try {
    await prisma.websiteTick.create({
      data: { websiteId, status, response_time_ms: Date.now() - startTime },
    })
  } catch (error) {
    console.error("Could not save tick", websiteId, error)
  }
}
