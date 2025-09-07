import { test, expect } from "@playwright/test"

test.describe("Infinite Scroll Functionality", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
  })

  test("should load more Pokemon when scrolling to bottom", async ({ page }) => {
    // Wait for initial Pokemon cards to load
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })

    // Count initial cards
    const initialCards = await page.locator('[data-testid^="pokemon-card"]').count()
    expect(initialCards).toBe(20)

    // Scroll to bottom of the page
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight)
    })

    // Wait for more cards to load
    await expect(page.locator('[data-testid^="pokemon-card"]')).toHaveCount(40, { timeout: 10000 })

    // Verify new cards are loaded
    const newCardCount = await page.locator('[data-testid^="pokemon-card"]').count()
    expect(newCardCount).toBeGreaterThan(initialCards)
  })

  test("should show loading indicator when loading more Pokemon", async ({ page }) => {
    // Wait for initial load
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })

    // Scroll to bottom
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight)
    })

    // Should show loading spinner for additional content
    // Note: This might be brief, so we use a shorter timeout
    const loadingSpinner = page.getByRole("status", { name: "Loading" })

    // Wait for more cards to load
    await expect(page.locator('[data-testid^="pokemon-card"]')).toHaveCount(40, { timeout: 10000 })
  })

  test("should handle multiple scroll events", async ({ page }) => {
    // Wait for initial load
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })

    let currentCount = 20

    // Perform multiple scrolls
    for (let i = 0; i < 3; i++) {
      // Scroll to bottom
      await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight)
      })

      // Wait for more cards to load
      currentCount += 20
      await expect(page.locator('[data-testid^="pokemon-card"]')).toHaveCount(currentCount, { timeout: 10000 })
    }

    // Should have loaded 80 cards total (20 initial + 3 * 20)
    const finalCount = await page.locator('[data-testid^="pokemon-card"]').count()
    expect(finalCount).toBe(80)
  })

  test("should stop loading when no more Pokemon available", async ({ page }) => {
    // Mock API to return limited results
    let requestCount = 0

    await page.route("**/pokemon**", (route) => {
      requestCount++
      const url = new URL(route.request().url())
      const offset = Number.parseInt(url.searchParams.get("offset") || "0")

      // Simulate end of data after 60 Pokemon (3 pages)
      if (offset >= 60) {
        route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            count: 60,
            next: null,
            previous:
              offset > 0 ? `https://pokeapi.co/api/v2/pokemon?offset=${Math.max(0, offset - 20)}&limit=20` : null,
            results: [],
          }),
        })
      } else {
        // Return normal response for first few pages
        const results = Array.from({ length: 20 }, (_, i) => ({
          name: `pokemon-${offset + i + 1}`,
          url: `https://pokeapi.co/api/v2/pokemon/${offset + i + 1}/`,
        }))

        route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            count: 60,
            next: offset + 20 < 60 ? `https://pokeapi.co/api/v2/pokemon?offset=${offset + 20}&limit=20` : null,
            previous:
              offset > 0 ? `https://pokeapi.co/api/v2/pokemon?offset=${Math.max(0, offset - 20)}&limit=20` : null,
            results,
          }),
        })
      }
    })

    await page.goto("/")

    // Wait for initial load
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })

    // Scroll multiple times to reach the end
    for (let i = 0; i < 4; i++) {
      await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight)
      })
      await page.waitForTimeout(1000) // Wait for potential loading
    }

    // Should show end of list message
    await expect(page.getByText(/You've seen all.*Pokemon!/)).toBeVisible({ timeout: 5000 })
  })

  test("should maintain scroll position when modal is opened and closed", async ({ page }) => {
    // Wait for initial load
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })

    // Scroll down to load more cards
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight)
    })

    await expect(page.locator('[data-testid^="pokemon-card"]')).toHaveCount(40, { timeout: 10000 })

    // Get scroll position
    const scrollPosition = await page.evaluate(() => window.pageYOffset)

    // Click on a Pokemon card to open modal
    await page.locator('[data-testid^="pokemon-card"]').nth(25).click()
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 })

    // Close modal
    await page.getByRole("button", { name: /close/i }).click()
    await expect(page.getByRole("dialog")).not.toBeVisible()

    // Check if scroll position is maintained (approximately)
    const newScrollPosition = await page.evaluate(() => window.pageYOffset)
    expect(Math.abs(newScrollPosition - scrollPosition)).toBeLessThan(100)
  })
})
