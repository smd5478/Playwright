import { test, expect } from '@playwright/test';
import { login } from '../../helpers/login.js';
import { registerUser, generateRandomEmail } from '../../helpers/RegisterHelper.js';

//Without login
test('Add to favorites without login', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/')
    await page.getByRole('img', { name: 'Slip Joint Pliers' }).click()
    await expect(page.locator('[data-test="add-to-favorites"]')).toBeVisible();
    await page.locator('[data-test="add-to-favorites"]').click();
    await expect(page.getByRole('alert')).toHaveText('Unauthorized, can not add product to your favorite list.')
})

//With login
test('Add to Cart and favorites with login', async ({ page }) => {
    test.setTimeout(60000);
    const email = generateRandomEmail();
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await registerUser(page, email)
    await login(page, email, 'Test1408.')
    await page.locator('a.navbar-brand').click()
    await page.getByRole('img', { name: 'Thor Hammer' }).click()
    await page.locator('[data-test="add-to-favorites"]').click()
    await expect(page.locator('[data-test="add-to-cart"]')).toBeVisible()
    await expect(page.getByRole('alert')).toHaveText('Product added to your favorites list.')
    await page.locator('[data-test="add-to-favorites"]').click()
    await expect(page.getByRole('alert', { name : 'Product already in your favorites list.' })).toHaveText('Product already in your favorites list.')
    await page.locator('[data-test="nav-menu"]').click()
    await page.locator('[data-test="nav-my-favorites"]').click()
    const image = page.getByRole('img', { name: 'Thor Hammer' })
    await expect(page.getByRole('heading', { name: 'Favorites' })).toBeVisible()
    await expect(page.locator('[data-test="product-name"]')).toHaveText('Thor Hammer')
    await expect(image).toBeVisible()
    await expect(image).toHaveAttribute('src', /hammer04\.avif/)
    await expect(page.locator('[data-test="product-description"]')).toHaveText('The legendary Thor Hammer combines premium craftsmanship with raw striking power in a tool that is truly built to last generations. Forged from Uru metal with a hand-wrapped leather grip, this extraordinary 5kg masterpiece delivers unmatched impact f...')
    await expect(page.locator('[data-test="delete"]')).toBeVisible()
    await page.locator('[data-test="delete"]').click()
    await expect(page.getByText('There are no favorites yet. In order to add favorites, please go to the product listing and mark some products as your favorite.')).toBeVisible()
    await page.locator('a.navbar-brand').click()
    await page.getByRole('img', { name: 'Thor Hammer' }).click()
    await page.locator('[data-test="add-to-cart"]').click()
    await expect(page.getByRole('alert')).toHaveText('Product added to shopping cart.')
    await expect(page.locator('[data-test="cart-quantity"]')).toHaveText('1')
    await page.locator('[data-test="nav-cart"]').click()
    const currentStep = page.locator('ul.steps-4.steps-indicator > li.current')
    await expect(currentStep).toBeVisible()
    await expect(currentStep).toContainText('1')
    await expect(currentStep).toContainText('Cart')
    await expect(page.locator('[data-test="product-title"]')).toHaveText('Thor Hammer')
})