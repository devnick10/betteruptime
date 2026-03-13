import { websiteSchema, websiteStatusSchema } from "../schema.js";
import { prisma } from "@repo/db/client"
import { Router } from "express";

const router = Router();

router.post('/', async (req, res) => {
    const { success, data } = websiteSchema.safeParse(req.body)
    const userId = req.userId;
    if (!success) {
        res.status(411).json({
            message: "Invalid inputs"
        })
        return;
    }

    try {
        await prisma.website.create({
            data: {
                url: data.url,
                userId
            }
        })
        res.status(201).json({
            message: "website registered."
        })
    } catch (error) {
        console.log(error)
    }
})

router.get('/', async (req, res) => {
    const userId = req.userId;
    try {
        const websites = await prisma.website.findMany(
            {
                where: {
                    userId
                },
                include: {
                    websiteTicks: {
                        orderBy: {
                            "createdAt": "desc"
                        }
                    }
                }
            }
        )
        res.status(200).json({
            message: "websites fetched!",
            websites
        })
    } catch (error) {
        console.log(error)
    }
})

router.get('/status/:websiteId', async (req, res) => {
    const userId = req.userId;
    const { success, data } = websiteStatusSchema.safeParse(req.params)
    if (!success) {
        res.status(411).json({
            message: "Invalid inputs"
        })
        return;
    }

    try {
        const website = await prisma.website.findUnique({
            where: {
                id: data.websiteId,
                userId
            },
            include: {
                websiteTicks: {
                    select: {
                        status: true,
                        response_time_ms: true,
                    },
                    orderBy: {
                        "createdAt": "desc"
                    },
                    take: 1
                },
                regions: true
            }
        })
        if (!website) {
            res.status(404).json({
                message: "website not found!",
                website
            })
            return;
        }
        res.status(200).json({
            message: "website fetched!",
            website
        })
    } catch (error) {
        console.log(error)
    }
})


export { router };