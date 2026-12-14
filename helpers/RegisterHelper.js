export function generateRandomEmail() {
    const uniqueId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    return `qa-${uniqueId}@email.com`;
}

export async function registerUser(page, email) {
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-01-01');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill(email);
    await page.locator('#password').fill('Test1408.');
    await page.locator('[data-test="register-submit"]').click();
}
