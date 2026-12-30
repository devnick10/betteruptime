import { prisma } from "@repo/db/client"
import axios from "axios"

export async function checkWebsite(url: string, websiteId: string) {
  const startTime = Date.now()
  let status: "Up" | "Down" = "Up"

  try {
    await axios.get(url, { timeout: 5000 })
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
