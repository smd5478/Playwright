import { test, expect } from '@playwright/test'

//falta criar pasta de test-data para ficheiros
test('Contact Formulário sem login', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/')
    await page.locator('[data-test="nav-contact"]').click()
    await page.locator('[data-test="first-name"]').fill("Test")
    await page.locator('[data-test="last-name"]').fill("Test01")
    await page.locator('[data-test="email"]').fill("Test01@email.com")
    await page.locator('[data-test="subject"]').selectOption("Customer service")
    await page.locator('[data-test="attachment"]').setInputFiles("/home/smd54789/Automação_Git/Test.docx")
    await page.locator('[data-test="message"]').fill("testdoc")
    await page.locator('[data-test="contact-submit"]').click()
    await expect(page.getByRole('alert').filter({ hasText: 'Thanks for your message! We will contact you shortly.' })).toBeVisible()
})