import { test, expect } from '@playwright/test'

test('Filter - Sort :Name asc', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/')
    const sort = page.locator('[data-test="sort"]')
    await expect(sort).toHaveValue('')
    const firstImage = page.locator('.card-img-top').first();
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
    await sort.selectOption('name,asc');
    await expect(sort).toHaveValue('name,asc')
    await expect(firstImage).toHaveAttribute('alt', 'Adjustable Wrench')
})

test('Filter - Sort :Name desc', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/')
    const sort = page.locator('[data-test="sort"]')
    await expect(sort).toHaveValue('')
    const firstImage = page.locator('.card-img-top').first();
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
    await sort.selectOption('name,desc');
    await expect(sort).toHaveValue('name,desc')
    await expect(firstImage).toHaveAttribute('alt', 'Wood Saw')
})

test('Filter - Sort : Price desc', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/')
    const sort = page.locator('[data-test="sort"]')
    await expect(sort).toHaveValue('')
    const firstImage = page.locator('.card-img-top').first();
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
    await sort.selectOption('price,desc');
    await expect(sort).toHaveValue('price,desc')
    await expect(firstImage).toHaveAttribute('alt', 'Drawer Tool Cabinet')
})

test('Filter - Sort : Price asc', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/')
    const sort = page.locator('[data-test="sort"]')
    await expect(sort).toHaveValue('')
    const firstImage = page.locator('.card-img-top').first();
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
    await sort.selectOption('price,asc');
    await expect(sort).toHaveValue('price,asc')
    await expect(firstImage).toHaveAttribute('alt', 'Washers')
})

test('Filter - Sort : CO2 Rating asc', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/')
    const sort = page.locator('[data-test="sort"]')
    await expect(sort).toHaveValue('')
    const firstImage = page.locator('.card-img-top').first();
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
    await sort.selectOption('co2_rating,asc');
    await expect(sort).toHaveValue('co2_rating,asc')
    await expect(firstImage).toHaveAttribute('alt', 'Wood Saw')
})

test('Filter - Sort : C02 Rating desc', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/')
    const sort = page.locator('[data-test="sort"]')
    await expect(sort).toHaveValue('')
    const firstImage = page.locator('.card-img-top').first();
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
    await sort.selectOption('co2_rating,desc');
    await expect(sort).toHaveValue('co2_rating,desc')
    await expect(firstImage).toHaveAttribute('alt', 'Cordless Drill 12V')
})

test('Filter - Price Range - Default values', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/')
    const priceMin = page.locator('.ngx-slider-pointer-min')
    const priceMax = page.locator('.ngx-slider-pointer-max')
    await expect(priceMin).toHaveAttribute('aria-valuenow', '1')
    await expect(priceMax).toHaveAttribute('aria-valuenow', '100')
})

test('Filter - Search', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/')
    const firstImage = page.locator('.card-img-top').first();
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
    await page.locator('[data-test="search-query"]').fill('Hammer')
    await page.locator('[data-test="search-submit"]').click()
    await expect(firstImage).toHaveAttribute('alt', 'Claw Hammer with Shock Reduction Grip')
    await page.locator('[data-test="search-reset"]').click()
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
})

test('Filter - By Category', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/')
    const firstImage = page.locator('.card-img-top').first();
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
    await page.getByLabel('Hand Tools').check()
    await expect(page.getByLabel('Hand Tools')).toBeChecked()
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
    await page.getByLabel('Hand Tools').uncheck()
    await page.getByLabel('Hammer').check()
    await expect(firstImage).toHaveAttribute('alt', 'Claw Hammer with Shock Reduction Grip')
    await page.getByLabel('Hammer').uncheck()
    await page.getByLabel('Hand Saw').check()
    await expect(firstImage).toHaveAttribute('alt', 'Wood Saw')
    await page.getByLabel('Hand Saw').uncheck()
    await page.getByLabel('Wrench').check()
    await expect(firstImage).toHaveAttribute('alt', 'Adjustable Wrench')
    await page.getByLabel('Wrench').uncheck()
    await page.getByLabel('Screwdriver').check()
    await expect(firstImage).toHaveAttribute('alt', 'Phillips Screwdriver')
    await page.getByLabel('Screwdriver').uncheck()
    await page.getByLabel('Pliers').check()
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
    await page.getByLabel('Pliers').uncheck()
    await page.getByLabel('Chisels').check()
    await expect(firstImage).toHaveAttribute('alt', 'Chisels Set')
    await page.getByLabel('Chisels').uncheck()
    await page.getByLabel('Measures').check()
    await expect(firstImage).toHaveAttribute('alt', 'Tape Measure 7.5m')
})

test('Filter - By Category - Power Tools', async ({ page }) => {
    page.setDefaultTimeout(60000);
    await page.goto("https://practicesoftwaretesting.com/")
    const firstImage = page.locator('.card-img-top').first();
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
    await page.getByLabel('Power Tools').check()
    await expect(firstImage).toHaveAttribute('alt', 'Sheet Sander')
    await page.getByLabel('Power Tools').uncheck()
    await page.getByLabel('Grinder').check()
    await expect(page.getByText('There are no products found.')).toBeVisible()
    await page.getByLabel('Grinder').uncheck()
    await page.getByLabel('Sander').check()
    await expect(firstImage).toHaveAttribute('alt', 'Sheet Sander')
    await page.getByLabel('Sander').uncheck()
    await page.locator('[data-test="category-01M99BS2CJ0C4TDCDDHG1R96D4"]').check()
    await expect(firstImage).toHaveAttribute('alt', 'Circular Saw')
    await page.locator('[data-test="category-01M99BS2CJ0C4TDCDDHG1R96D4"]').uncheck()
    await page.getByLabel('Drill').check()
    await expect(firstImage).toHaveAttribute('alt', 'Cordless Drill 24V')
    await page.getByLabel('Drill').uncheck()
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')  
})

test('Filter - By Category - Other', async ({ page }) => {
    await page.goto("https://practicesoftwaretesting.com/")
    const firstImage = page.locator('.card-img-top').first();
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
    await page.getByLabel('Other').check()
    await expect(firstImage).toHaveAttribute('alt', 'Safety Goggles')
    await page.getByLabel('Other').uncheck()
    await page.getByLabel('Tool Belts').check()
    await expect(firstImage).toHaveAttribute('alt', 'Leather toolbelt')
    await page.getByLabel('Tool Belts').uncheck()
    await page.getByLabel('Storage Solutions').check()
    await expect(firstImage).toHaveAttribute('alt', 'Drawer Tool Cabinet')
    await page.getByLabel('Storage Solutions').uncheck()
    await page.getByLabel('Workbench').check()
    await expect(page.getByText('There are no products found.')).toBeVisible()
    await page.getByLabel('Workbench').uncheck()
    await page.getByLabel('Safety Gear').check()
    await expect(firstImage).toHaveAttribute('alt', 'Safety Goggles')
    await page.getByLabel('Safety Gear').uncheck()
    await page.getByLabel('Fasteners').check()
    await expect(firstImage).toHaveAttribute('alt', 'Screws')
    await page.getByLabel('Fasteners').uncheck()
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers') 
})

test('Filter - By Category - Brand', async ({ page }) => {
    await page.goto("https://practicesoftwaretesting.com/")
    const firstImage = page.locator('.card-img-top').first();
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
    await page.getByLabel('ForgeFlex Tools').check()
    await expect(firstImage).toHaveAttribute('alt', 'Claw Hammer with Shock Reduction Grip')
    await page.getByLabel('ForgeFlex Tools').uncheck()
    await page.getByLabel('MightyCraft Hardware').check()
    await expect(firstImage).toHaveAttribute('alt', 'Claw Hammer')
    await page.getByLabel('MightyCraft Hardware').uncheck()
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
})

test('Filter - Sustainability', async ({ page }) => {
    await page.goto("https://practicesoftwaretesting.com/")
    const firstImage = page.locator('.card-img-top').first();
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
    await page.getByLabel('Show only eco-friendly products').check()
    await expect(firstImage).toHaveAttribute('alt', 'Wood Saw')
    await page.getByLabel('Show only eco-friendly products').uncheck()
    await expect(firstImage).toHaveAttribute('alt', 'Combination Pliers')
})