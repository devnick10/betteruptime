import z from "zod"

export const websiteSchema = z.object({
  url: z.url({ protocol: /^https?$/ }),
})

export const websiteStatusSchema = z.object({
  websiteId: z.string(),
})

export const AuthSchema = z.object({
  email: z.email(),
  password: z.string(),
})
