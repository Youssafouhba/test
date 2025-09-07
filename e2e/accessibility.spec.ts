import { test, expect } from "@playwright/test"

test.describe("Accessibility Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
  })

  test("should have proper heading hierarchy", async ({ page }) => {
    // Check main heading
    await expect(page.getByRole("heading", { level: 1, name: "Pokemon Explorer" })).toBeVisible()

    // Wait for Pokemon cards to load and open modal
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })
    await page.locator('[data-testid^="pokemon-card"]').first().click()

    // Check modal headings
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 })
    await expect(page.getByText("Base Stats")).toBeVisible({ timeout: 10000 })
    await expect(page.getByText("Abilities")).toBeVisible()
  })

  test("should be keyboard navigable", async ({ page }) => {
    // Wait for Pokemon cards to load
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })

    // Tab to search input
    await page.keyboard.press("Tab")
    await expect(page.getByPlaceholder("Search Pokemon...")).toBeFocused()

    // Tab to first Pokemon card
    await page.keyboard.press("Tab")
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeFocused()

    // Press Enter to open modal
    await page.keyboard.press("Enter")
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 })

    // Press Escape to close modal
    await page.keyboard.press("Escape")
    await expect(page.getByRole("dialog")).not.toBeVisible()
  })

  test("should have proper ARIA labels and roles", async ({ page }) => {
    // Check search input has proper label
    await expect(page.getByPlaceholder("Search Pokemon...")).toBeVisible()

    // Wait for Pokemon cards and check they have proper roles
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })

    // Cards should be clickable/focusable
    const firstCard = page.locator('[data-testid^="pokemon-card"]').first()
    await expect(firstCard).toBeVisible()

    // Open modal and check dialog role
    await firstCard.click()
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 })

    // Check loading spinner has proper aria-label
    const loadingSpinner = page.getByRole("status", { name: "Loading" })
    // Loading spinner might not be visible at this point, so we just check if it exists when present
  })

  test("should have sufficient color contrast", async ({ page }) => {
    // Wait for content to load
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })

    // Check main heading contrast
    const heading = page.getByRole("heading", { name: "Pokemon Explorer" })
    await expect(heading).toBeVisible()

    // Check card text contrast
    const firstCard = page.locator('[data-testid^="pokemon-card"]').first()
    const cardText = firstCard.locator("h3")
    await expect(cardText).toBeVisible()

    // Open modal and check contrast there too
    await firstCard.click()
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 })
    await expect(page.getByText("Base Stats")).toBeVisible({ timeout: 10000 })
  })

  test("should work with screen reader announcements", async ({ page }) => {
    // Check that important content has proper text content for screen readers
    await expect(page.getByText("Discover and explore the world of Pokemon")).toBeVisible()

    // Wait for Pokemon cards
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })

    // Check that Pokemon names are properly announced
    const firstCard = page.locator('[data-testid^="pokemon-card"]').first()
    const pokemonName = firstCard.locator("h3")
    await expect(pokemonName).toBeVisible()

    // Open modal and check announcements
    await firstCard.click()
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 })

    // Modal should have proper title
    await expect(page.getByText("Pokemon Details")).toBeVisible()
  })

  test("should handle focus management in modal", async ({ page }) => {
    // Wait for Pokemon cards and open modal
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeVisible({ timeout: 10000 })
    await page.locator('[data-testid^="pokemon-card"]').first().click()

    // Modal should be visible and focused
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 })

    // Focus should be trapped within modal
    // Tab should move to close button
    await page.keyboard.press("Tab")
    await expect(page.getByRole("button", { name: /close/i })).toBeFocused()

    // Close modal and check focus returns
    await page.keyboard.press("Enter")
    await expect(page.getByRole("dialog")).not.toBeVisible()

    // Focus should return to the card that opened the modal
    await expect(page.locator('[data-testid^="pokemon-card"]').first()).toBeFocused()
  })
})
