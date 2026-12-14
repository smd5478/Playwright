export async function login(page, email, password) {

    await page.getByRole('link', { name: 'Sign in' }).click();

    await page.locator('#email').fill(email);
    await page.locator('#password').fill(password);

    await page.locator('[data-test="login-submit"]').click();
}