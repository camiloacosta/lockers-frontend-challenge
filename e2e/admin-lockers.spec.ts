import { expect, test } from "@playwright/test"

test.describe("Admin Lockers", () => {
  test("admin can log in and see the Lockers management page", async ({
    page,
  }) => {
    await page.goto("/admin/login")

    await page.getByLabel(/username/i).fill("admin")
    await page.getByRole("button", { name: /sign in/i }).click()

    await expect(page).toHaveURL(/\/admin(?:\/)?$/)

    await page.goto("/admin/lockers")

    await expect(page.getByRole("heading", { name: /lockers/i })).toBeVisible()
    await expect(page.getByRole("link", { name: /add locker/i })).toBeVisible()
  })
})
