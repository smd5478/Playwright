import { test , expect } from "@playwright/test";

//Without login
test('Compare two products without login', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/')
    await page.getByText('Claw Hammer', { exact: true }).click()
    await page.locator('[data-test="add-to-compare"]').click()
    await page.locator('#Layer_1').click()
    await page.locator('[data-test="search-query"]').fill('Sledgehammer')
    await page.locator('[data-test="search-submit"]').click()
    await page.locator('[data-test="product-name"]').filter({ hasText: 'Sledgehammer' }).click()
    await page.locator('[data-test="add-to-compare"]').click()
    await expect(page.locator('[data-test="comparison-bar"]')).toBeVisible()
    await expect(page.locator('[data-test="clear-comparison"]')).toBeVisible()
    await expect(page.locator('[data-test="compare-link"]')).toBeVisible()
    await page.locator('[data-test="compare-link"]').click()
    await expect(page.locator('[data-test="comparison-title"]')).toHaveText('Product Comparison')
    await expect(page.locator('.form-check-label.me-3')).toBeVisible()
    await expect(page.locator('[data-test="show-differences"]')).toBeVisible()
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
        material: page.locator('[data-test="compare-spec"]'),
        warranty: page.locator('[data-test="compare-warranty"]'),
        weight: page.locator('[data-test="compare-weight"]'),
        description: page.locator('[data-test="compare-description"]'),
    }
    await expect(comparison.name.nth(0)).toHaveText('Claw Hammer')
    await expect(comparison.name.nth(1)).toHaveText('Sledgehammer')
    await expect(page.getByRole('row', { name: /Price/ })).toBeVisible()
    await expect(comparison.price.nth(0)).toHaveText('$11.48')
    await expect(comparison.price.nth(1)).toHaveText('$17.75')
    await expect(page.getByRole('row', { name: /Brand/ })).toBeVisible()
    await expect(comparison.brand.nth(0)).toHaveText('MightyCraft Hardware')
    await expect(comparison.brand.nth(1)).toHaveText('ForgeFlex Tools')
    await expect(page.getByRole('row', { name: /Category/ })).toBeVisible()
    await expect(comparison.category.nth(0)).toHaveText('Hammer')
    await expect(comparison.category.nth(1)).toHaveText('Hammer')
    await expect(page.getByRole('row', { name: /Availability/ })).toBeVisible()
    await expect(comparison.availability.nth(0)).toHaveText('In Stock')
    await expect(comparison.availability.nth(1)).toHaveText('In Stock')
    await expect(page.getByRole('row', { name: /CO₂ Rating/ })).toBeVisible()
    await expect(comparison.co2.nth(0)).toHaveText('D')
    await expect(comparison.co2.nth(1)).toHaveText('D')
    await expect(page.getByRole('row', { name: /Eco-Friendly/ })).toBeVisible()
    await expect(comparison.eco.nth(0)).toHaveText('-')
    await expect(comparison.eco.nth(1)).toHaveText('-')
    const materialRow = page.locator('tr.spec-diff').filter({
        has: page.getByRole('rowheader', { name: 'Handle Material' })
    })
    await expect(materialRow).toBeVisible()
    await expect(materialRow.locator('[data-test="compare-spec"]').nth(0)).toHaveText('Rubber')
    await expect(materialRow.locator('[data-test="compare-spec"]').nth(1)).toHaveText('Fiberglass')
    const warrantyRow = page.getByRole('row', { name: /Warranty/ })
    await expect(warrantyRow.getByRole('cell').nth(0)).toHaveText('3 years')
    await expect(warrantyRow.getByRole('cell').nth(1)).toHaveText('3 years')
    const weightRow = page.getByRole('row', { name: /^Weight/ })
    await expect(weightRow).toBeVisible()
    await expect(weightRow.getByRole('cell').nth(0)).toHaveText('500 g')
    await expect(weightRow.getByRole('cell').nth(1)).toHaveText('4500 g')
    await expect(page.getByRole('row', { name: /Description/ })).toBeVisible()
    await expect(comparison.description.nth(0)).toHaveText('Traditional claw hammer with a polished carbon steel head engineered for driving and removing nails with precision and confidence. The rubber-wrapped handle provides a secure, comfortable grip even in wet, dusty, or cold conditions where bare metal or wood handles would slip. At 500g, it offers the ideal balance between striking power and maneuverability for general carpentry, framing, and construction tasks. The curved claw design allows for smooth nail extraction without gouging or marring wood surfaces, protecting your finished work. The head-to-handle connection uses an epoxy-bonded wedge system that prevents loosening over time. A reliable, no-nonsense tool that professional carpenters and weekend builders alike reach for every day.')
    await expect(comparison.description.nth(1)).toHaveText('Powerful sledgehammer designed for heavy demolition, driving stakes, breaking concrete, and splitting masonry with devastating efficiency. The 3.6kg forged steel head delivers tremendous impact force concentrated through a hardened striking face that resists chipping and mushrooming. A 900mm fiberglass handle provides excellent shock absorption, superior reach, and the flexibility needed to generate maximum swing velocity. Anti-vibration technology embedded in the handle dampens recoil forces, significantly reducing operator fatigue during extended demolition sessions. The overmolded grip zone prevents the handle from twisting or slipping out of sweaty or gloved hands during overhead swings. Built for construction workers, landscapers, and demolition crews who demand professional-grade striking tools that perform reliably under the most punishing conditions.')

});
