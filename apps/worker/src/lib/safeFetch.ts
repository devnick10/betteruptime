import http from "node:http"
import https from "node:https"
import { lookup } from "node:dns/promises"
import { isIP } from "node:net"
import ipaddr from "ipaddr.js"

const isPublic = (ip: string) => ipaddr.process(ip).range() === "unicast"

// Returns one safe IP for the host, or throws
async function resolvePublic(hostname: string) {
  const host = hostname.replace(/^\[|\]$/g, "")
  const list = isIP(host)
    ? [{ address: host, family: isIP(host) }]
    : await lookup(host, { all: true })

  if (!list.length || list.some((a) => !isPublic(a.address))) {
    throw new Error("Blocked address")
  }
  return list[0]!
}

function getOnce(url: URL, ip: string, timeout: number) {
  return new Promise<{ status: number; location?: string }>(
    (resolve, reject) => {
      const client = url.protocol === "https:" ? https : http
      const req = client.request(
        {
          host: ip, // connect to the IP we checked
          port: url.port || (url.protocol === "https:" ? 443 : 80),
          path: url.pathname + url.search,
          headers: { Host: url.host, "User-Agent": "BetterUptime" },
          servername: isIP(url.hostname) ? undefined : url.hostname,
          signal: AbortSignal.timeout(timeout),
        },
        (res) => {
          resolve({
            status: res.statusCode ?? 0,
            location: res.headers.location,
          })
          res.destroy() // body not needed
        }
      )
      req.on("error", reject)
      req.end()
    }
  )
}

export async function safeGet(input: string, maxRedirects = 5) {
  let url = new URL(input)
  const deadline = Date.now() + 5000

  for (let i = 0; i <= maxRedirects; i++) {
    if (!["http:", "https:"].includes(url.protocol))
      throw new Error("Blocked protocol")

    const { address } = await resolvePublic(url.hostname)
    const res = await getOnce(url, address, Math.max(1, deadline - Date.now()))

    if (res.status >= 300 && res.status < 400 && res.location) {
      url = new URL(res.location, url) // checked again on next loop
      continue
    }
    if (res.status < 200 || res.status >= 300)
      throw new Error(`HTTP ${res.status}`)
    return
  }
  throw new Error("Too many redirects")
}
