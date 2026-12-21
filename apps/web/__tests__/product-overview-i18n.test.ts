import { createTranslator } from "next-intl"
import { describe, expect, it } from "vitest"

import { routing } from "../i18n/routing"
import englishCatalog from "../messages/en.json"

function messagesByKey(value: unknown, prefix = ""): Record<string, string> {
  if (typeof value === "string") return { [prefix]: value }
  if (!value || typeof value !== "object") throw new Error(`Invalid message at ${prefix}`)
  return Object.fromEntries(Object.entries(value).flatMap(([key, child]) =>
    Object.entries(messagesByKey(child, prefix ? `${prefix}.${key}` : key))
  ))
}

describe("localized Dubhe homepage and wallet", () => {
  const english = messagesByKey(englishCatalog.productOverview)

  it.each(routing.locales)("loads every homepage and wallet message in %s", async (locale) => {
    const { default: { productOverview: copy } } = await import(`../messages/${locale}.json`)
    const translated = messagesByKey(copy)
    const translate = createTranslator({ locale, messages: copy })

    expect(Object.keys(translated).sort()).toEqual(Object.keys(english).sort())
    for (const [key, value] of Object.entries(translated)) {
      expect(value.trim(), key).not.toBe("")
      expect(translate(key), key).toBe(value)
    }
    if (locale !== "en") {
      for (const key of ["home.caseDescription", "wallet.title", "wallet.metaDescription"]) {
        expect(translated[key], key).not.toBe(english[key])
      }
    }
  })
})
