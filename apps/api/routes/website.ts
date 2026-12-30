import { websiteSchema, websiteStatusSchema } from "../schema.js"
import { prisma } from "@repo/db/client"
import { Router } from "express"

const router = Router()

router.post("/", async (req, res) => {
  const { success, data } = websiteSchema.safeParse(req.body)
  const userId = req.userId
  if (!success) {
    res.status(411).json({
      message: "Invalid inputs",
    })
    return
  }

  try {
    await prisma.website.create({
      data: {
        url: data.url,
        userId,
      },
    })
    res.status(201).json({
      message: "website registered.",
    })
  } catch (error) {
    console.log(error)
  }
})

router.get("/", async (req, res) => {
  const userId = req.userId
  try {
    const websites = await prisma.website.findMany({
      where: {
        userId,
      },
      include: {
        websiteTicks: {
          orderBy: {
            createdAt: "desc",
          },
          take: 5,
        },
      },
    })
    res.status(200).json({
      message: "websites fetched!",
      websites,
    })
  } catch (error) {
    console.log(error)
  }
})

router.get("/status/:websiteId", async (req, res) => {
  const userId = req.userId

  const { success, data } = websiteStatusSchema.safeParse(req.params)

  if (!success) {
    return res.status(411).json({
      message: "Invalid inputs",
    })
  }

  try {
    // ✅ dynamic range
    const range = Number(req.query.range) === 7 ? 7 : 30

    const startDate = new Date()
    startDate.setDate(startDate.getDate() - range)

    // ✅ helper (FIXES TIMEZONE BUG 🔥)
    const getLocalDateKey = (date: Date) => {
      return new Date(date.getFullYear(), date.getMonth(), date.getDate())
        .toISOString()
        .split("T")[0]
    }

    // ✅ validate website
    const website = await prisma.website.findFirst({
      where: {
        id: data.websiteId,
        userId,
      },
      select: {
        id: true,
        url: true,
        createdAt: true,
        regions: true,
      },
    })

    if (!website) {
      return res.status(404).json({
        message: "Website not found!",
      })
    }

    // ✅ fetch ticks
    const ticks = await prisma.websiteTick.findMany({
      where: {
        websiteId: data.websiteId,
        createdAt: {
          gte: startDate,
        },
      },
      select: {
        status: true,
        createdAt: true,
      },
    })

    // ✅ aggregate (NO TS ERROR + NO UTC BUG)
    const map = new Map<string, { total: number; up: number }>()

    ticks.forEach((tick) => {
      const dateKey = getLocalDateKey(new Date(tick.createdAt))

      const existing = map.get(dateKey!) ?? { total: 0, up: 0 }

      existing.total += 1

      if (tick.status === "Up") {
        existing.up += 1
      }

      map.set(dateKey!, existing)
    })

    // ✅ fill missing days (ALSO FIXED)
    const uptimeData: { date: string; uptime: number }[] = []
    const today = new Date()

    for (let i = range - 1; i >= 0; i--) {
      const d = new Date()
      d.setDate(today.getDate() - i)

      const key = getLocalDateKey(d)

      const val = map.get(key!) ?? { total: 0, up: 0 }

      const uptime =
        val.total === 0 ? 0 : Math.round((val.up / val.total) * 100 * 100) / 100

      uptimeData.push({
        date: key!,
        uptime,
      })
    }

    return res.status(200).json({
      message: "Website fetched!",
      website,
      uptime: uptimeData,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({
      message: "Internal server error",
    })
  }
})

router.delete("/:websiteId", async (req, res) => {
  const { websiteId } = req.params

  const website = await prisma.website.findFirst({
    where: { id: websiteId, userId: req.userId },
  })
  if (!website) {
    res.status(404).json({ message: "Website not found!" })
    return
  }

  await prisma.$transaction([
    prisma.websiteTick.deleteMany({ where: { websiteId } }),
    prisma.region.deleteMany({ where: { websiteId } }),
    prisma.website.delete({ where: { id: websiteId } }),
  ])

  res.json({ message: "Website deleted" })
})

export { router }
