import { test, expect } from "@playwright/test"
import { auth } from "../auth.test"

test("dashboard shows user name", async ({ context, page }) => {
    const ctx = await auth.$context
    const testUtils = ctx.test

    const userName = "E2E User 018"

    // Create and save user
    const user = testUtils.createUser({
        email: "e2e018@example.com",
        password: "Free_2004$",
        name: userName
    })
    await testUtils.saveUser(user)

    // Get cookies and inject into browser
    const cookies = await testUtils.getCookies({
        userId: user.id,
        domain: "localhost"
    })
    await context.addCookies(cookies)

    // Navigate to protected page
    await page.goto("http://localhost:3000/dashboard")

    // Assert user name is visible
    // await expect(page.getByText(userName)).toBeVisible()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Welcome ' + userName);
    // Cleanup
    await testUtils.deleteUser(user.id)
})