import { test, expect } from '@playwright/test'
import { registerUser, generateRandomEmail } from '../../helpers/RegisterHelper'

test('Forgot Password válido', async ({page}) => {
    const email = generateRandomEmail()
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerUser(page, email, 'Test1408.')
    await page.locator('[data-test="nav-sign-in"]').click();
    await page.locator('[data-test="forgot-password-link"]').click();
    await page.locator('[data-test="email"]').fill(email);
    await page.locator('[data-test="forgot-password-submit"]').click();
    await expect(page.getByText('page.forgot-password.confirm')).toBeVisible();
})