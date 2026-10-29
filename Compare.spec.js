import { test , expect } from "@playwright/test";

//Without login
test('Compare two products without login', async ({ page }) => {
    await expect(page.getByRole('alt', { name: 'Claw Hammer' })).click()
    await expect(page.locator('[data-test="add-to-compare"]')).click()
    await expect(page.getByRole('alt', { name: 'Sledgehammer' })).click()
    await expect(page.locator('[data-test="add-to-compare"]')).click()
    await expect(page.locator('[data-test="comparison-bar"]')).toBeVisible()
    await expect(page.locator('[data-test="clear-comparison"]')).toBeVisible()
    await expect(page.locator('[data-test="compare-link"]')).toBeVisible()
    await expect(page.locator('[data-test="compare-link"]')).click()
    await expect(page.locator('[data-test="comparison-title"]')).toHaveText('Product Comparison')
    await expect(page.getByRole('class', { name: 'form-check-lable me-3' })).toBeVisible()
    await expect(page.locator('[data-test="clear-comparison"]')).toBeVisible()
    await expect(page.locator('[data-test="comparison-table"]')).toBeVisible()
    const comparison = {
    name: page.locator('[data-test="product-name"]'),
    price: page.locator('[data-test="compare-price"]'),
    brand: page.locator('[data-test="compare-brand"]'),
    category: page.locator('[data-test="compare-category"]'),
    availability: page.locator('[data-test="compare-stock"]'),
    co2: page.locator('[data-test="compare-co2"]'),
    eco: page.locator('[data-test="compare-eco"]'),
    material: page.locator('[data-test="compare-spec"]')
    }
    await expect(comparison.name.nth(0)).toHaveText('Claw Hammer')
    await expect(comparison.name.nth(1)).toHaveText('Sledgehammer')
    await expect(comparison.price).toHaveText('Price')
    await expect(comparison.price.nth(0)).toHaveText('$11.48')
    await expect(comparison.price.nth(1)).toHaveText('$17.75')
    await expect(comparison.brand).toHaveText('Brand')
    await expect(comparison.brand.nth(0)).toHaveText('MightyCraft Hardware')
    await expect(comparison.brand.nth(1)).toHaveText('ForgeFlex Tools')
    const compareCategory = page.locator('[data-test="compare-category"]')
    await expect(compareCategory).toHaveText('Category')
    await expect(compareCategory.nth(0)).toHaveText('Hammer')
    await expect(compareCategory.nth(1)).toHaveText('Hammer')
    const compareAvailability = page.locator('[data-test="compare-stock"]')
    await expect(compareAvailability).toHaveText('Availability')
    await expect(compareAvailability.nth(0)).toHaveText('In Stock')
    await expect(compareAvailability.nth(1)).toHaveText('In Stock')
    const compareCo2 = page.locator('[data-test="compare-co2"]')
    await expect(compareCo2).toHaveText('CO₂ Rating')
    await expect(compareCo2.nth(0)).toHaveText('B')
    await expect(compareCo2.nth(1)).toHaveText('B')
    const compareEco = page.locator('[data-test="compare-eco"]')
    await expect(compareEco).toHaveText('Eco-Friendly')
    await expect(compareEco.nth(0)).toHaveText('-')
    await expect(compareEco.nth(1)).toHaveText('-')
    const compareSpecifications = page.locator('[data-test="compare-specifications"]')
    await expect(compareSpecifications).toHaveText('Specifications')
    await expect(compareSpecifications.nth(0)).toHaveText('')
    await expect(compareSpecifications.nth(1)).toHaveText('')
    const compareMaterial = page.locator('[data-test="compare-spec"]')
    await expect(compareMaterial).toHaveText('Handle Material')
    await expect(compareMaterial.nth(0)).toHaveText('Rubber')
    await expect(compareMaterial.nth(1)).toHaveText('Fiberglass')
    const compare
});
