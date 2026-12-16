import { expect, test } from "bun:test"
import { chatRequestSchema } from "../src/schema.js"

test("structured output preserves arbitrary JSON Schema string keys", () => {
  const outputSchema = {
    type: "object",
    properties: { answer: { type: "string" } },
    required: ["answer"],
    additionalProperties: false,
  }
  const parsed = chatRequestSchema.parse({
    messages: [{ role: "user", content: "Return an answer" }],
    outputSchema,
  })
  expect(parsed.outputSchema).toEqual(outputSchema)
})
