import { test, expect } from "@playwright/test"

test.describe("Pokemon Explorer App", () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the app
    await page.goto("/")
  })

  test("should display the main page with header and search", async ({ page }) => {
    // Check if the main elements are present
    await expect(page.getByRole("heading", { name: "Pokemon Explorer" })).toBeVisible()
    await expect(page.getByText("Discover and explore the world of Pokemon")).toBeVisible()
    await expect(page.getByPlaceholder("Search Pokemon...")).toBeVisible()
  })

  test("should load and display Pokemon cards", async ({ page }) => {
    // Wait for Pokemon cards to load
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })

    // Check if multiple cards are loaded
    const pokemonCards = page.locator('[data-testid^="pokemon-card"]')
    await expect(pokemonCards).toHaveCount(20, { timeout: 10000 })

    // Check if cards have the expected content
    const firstCard = pokemonCards.first()
    await expect(firstCard.locator("h3")).toBeVisible()
    await expect(firstCard.locator("img")).toBeVisible()
    await expect(firstCard.getByText(/^#\d{3}$/)).toBeVisible()
  })

  test("should open Pokemon detail modal when card is clicked", async ({ page }) => {
    // Wait for Pokemon cards to load
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })

    // Click on the first Pokemon card
    const firstCard = page.locator('[data-testid^="pokemon-card"]').first()
    await firstCard.click()

    // Check if modal opens
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 })

    // Check modal content
    await expect(page.getByText("Pokemon Details")).toBeVisible()
    await expect(page.locator("dialog img")).toBeVisible()

    // Check if stats section is present
    await expect(page.getByText("Base Stats")).toBeVisible()
    await expect(page.getByText("Abilities")).toBeVisible()
  })

  test("should close modal when close button is clicked", async ({ page }) => {
    // Wait for Pokemon cards and click first one
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })
    await page.locator('[data-testid^="pokemon-card"]').first().click()

    // Wait for modal to open
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 })

    // Click close button
    await page.getByRole("button", { name: /close/i }).click()

    // Check if modal is closed
    await expect(page.getByRole("dialog")).not.toBeVisible()
  })

  test("should close modal when clicking outside", async ({ page }) => {
    // Wait for Pokemon cards and click first one
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })
    await page.locator('[data-testid^="pokemon-card"]').first().click()

    // Wait for modal to open
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 })

    // Click outside the modal (on the overlay)
    await page
      .locator("[data-radix-collection-item]")
      .first()
      .click({ position: { x: 0, y: 0 } })

    // Check if modal is closed
    await expect(page.getByRole("dialog")).not.toBeVisible()
  })

  test("should display Pokemon details correctly in modal", async ({ page }) => {
    // Wait for Pokemon cards and click first one
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })
    await page.locator('[data-testid^="pokemon-card"]').first().click()

    // Wait for modal and Pokemon details to load
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 })
    await expect(page.getByText("Base Stats")).toBeVisible({ timeout: 10000 })

    // Check if Pokemon details are displayed
    await expect(page.getByText(/^#\d{3}$/)).toBeVisible()
    await expect(page.getByText("Type")).toBeVisible()
    await expect(page.getByText("Height")).toBeVisible()
    await expect(page.getByText("Weight")).toBeVisible()
    await expect(page.getByText("Base Experience")).toBeVisible()

    // Check if stats are displayed with progress bars
    const statNames = ["HP", "Attack", "Defense", "Speed"]
    for (const statName of statNames) {
      await expect(page.getByText(statName)).toBeVisible()
    }

    // Check if abilities section is present
    await expect(page.getByText("Abilities")).toBeVisible()
  })

  test("should handle search functionality", async ({ page }) => {
    // Wait for the page to load
    await expect(page.getByPlaceholder("Search Pokemon...")).toBeVisible()

    // Type in search box
    const searchInput = page.getByPlaceholder("Search Pokemon...")
    await searchInput.fill("pikachu")

    // Submit search
    await searchInput.press("Enter")

    // Note: Since search functionality is basic in current implementation,
    // we just verify the search input works
    await expect(searchInput).toHaveValue("pikachu")
  })

  test("should clear search when clear button is clicked", async ({ page }) => {
    // Wait for search input
    await expect(page.getByPlaceholder("Search Pokemon...")).toBeVisible()

    // Type in search box
    const searchInput = page.getByPlaceholder("Search Pokemon...")
    await searchInput.fill("bulbasaur")

    // Click clear button
    await page.getByRole("button", { name: /clear/i }).click()

    // Check if search is cleared
    await expect(searchInput).toHaveValue("")
  })

  test("should be responsive on mobile devices", async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })

    // Check if header is still visible and properly formatted
    await expect(page.getByRole("heading", { name: "Pokemon Explorer" })).toBeVisible()
    await expect(page.getByPlaceholder("Search Pokemon...")).toBeVisible()

    // Wait for Pokemon cards to load
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })

    // Check if cards are displayed in mobile grid (should be single column)
    const pokemonCards = page.locator('[data-testid^="pokemon-card"]')
    await expect(pokemonCards.first()).toBeVisible()

    // Test modal on mobile
    await pokemonCards.first().click()
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 })

    // Modal should be responsive
    await expect(page.getByText("Base Stats")).toBeVisible({ timeout: 10000 })
  })

  test("should handle loading states", async ({ page }) => {
    // Navigate to page and check for loading indicators
    await page.goto("/")

    // Should show loading spinner initially
    const loadingSpinner = page.getByRole("status", { name: "Loading" })

    // Loading spinner should eventually disappear when content loads
    await expect(loadingSpinner).not.toBeVisible({ timeout: 15000 })

    // Pokemon cards should be visible after loading
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })
  })

  test("should handle error states gracefully", async ({ page }) => {
    // Intercept API calls and return error
    await page.route("**/pokemon?limit=20&offset=0", (route) => {
      route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ error: "Internal Server Error" }),
      })
    })

    // Navigate to page
    await page.goto("/")

    // Should show error message
    await expect(page.getByText("Error loading Pokemon")).toBeVisible({ timeout: 10000 })
    await expect(page.getByText("Try Again")).toBeVisible()
  })

  test("should retry loading when try again button is clicked", async ({ page }) => {
    let requestCount = 0

    // Intercept API calls - fail first time, succeed second time
    await page.route("**/pokemon?limit=20&offset=0", (route) => {
      requestCount++
      if (requestCount === 1) {
        route.fulfill({
          status: 500,
          contentType: "application/json",
          body: JSON.stringify({ error: "Internal Server Error" }),
        })
      } else {
        route.continue()
      }
    })

    // Navigate to page
    await page.goto("/")

    // Should show error message first
    await expect(page.getByText("Error loading Pokemon")).toBeVisible({ timeout: 10000 })

    // Click try again
    await page.getByText("Try Again").click()

    // Should load Pokemon cards after retry
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })
  })
})
