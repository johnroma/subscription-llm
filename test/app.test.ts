import { expect, test } from "bun:test"
import { createApp } from "../src/app.js"
import { loadConfig } from "../src/config.js"

const app = createApp(loadConfig({ CODEX_BIN: "/never-invoke-real-provider" }))

test("Hono health response preserves the application contract", async () => {
  const response = await app.request("/health")
  expect(response.status).toBe(200)
  expect(await response.json()).toEqual({ status: "ok", activeRequests: 0 })
})

test("invalid chat input is rejected before any provider can execute", async () => {
  const response = await app.request("/v1/chat/completions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ messages: [] }),
  })
  expect(response.status).toBe(400)
  const body = await response.json() as { error: { code: string } }
  expect(body.error.code).toBe("invalid_request")
})
