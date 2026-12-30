import { AuthSchema } from "../schema.js"
import { prisma } from "@repo/db/client"
import { Router } from "express"
import jwt from "jsonwebtoken"
import { config } from "../config.js"
import bcrypt from "bcrypt"

const router = Router()

router.post("/signup", async (req, res) => {
  const { success, data } = AuthSchema.safeParse(req.body)
  if (!success) {
    res.status(411).json({
      message: "Invalid inputs",
    })
    return
  }

  const existingUser = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  })

  if (existingUser) {
    res.status(409).json({ message: "Email already registered" })
    return
  }

  try {
    const hash = await bcrypt.hash(data.password, 10)
    const user = await prisma.user.create({
      data: {
        email: data.email,
        password: hash,
      },
    })

    const token = jwt.sign({ userId: user.id }, config.JWT_SECRET)

    res.status(201).json({
      message: "signup successfully",
      token,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Internal server error" })
  }
})

router.post("/signin", async (req, res) => {
  const { success, data } = AuthSchema.safeParse(req.body)
  if (!success) {
    res.status(411).json({
      message: "Invalid inputs",
    })
    return
  }

  try {
    const user = await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    })

    if (!user) {
      res.status(411).json({
        message: "Invalid credentials",
      })
      return
    }

    const isValidPassword = await bcrypt.compare(data.password, user.password)

    if (!isValidPassword) {
      res.status(411).json({
        message: "Invalid credentials",
      })
      return
    }

    const token = jwt.sign({ userId: user.id }, config.JWT_SECRET)

    res.status(200).json({
      message: "signin successfully",
      token,
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Internal server error" })
  }
})

export { router }
