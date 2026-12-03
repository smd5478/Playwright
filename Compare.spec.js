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
        material: page.locator('[data-test="compare-spec"]'),
        warranty: page.locator('[data-test="compare-warranty"]'),
        weight: page.locator('[data-test="compare-weight"]'),
        description: page.locator('[data-test="compare-description"]'),
    }
    await expect(comparison.name.nth(0)).toHaveText('Claw Hammer')
    await expect(comparison.name.nth(1)).toHaveText('Sledgehammer')
    await expect(comparison.price).toHaveText('Price')
    await expect(comparison.price.nth(0)).toHaveText('$11.48')
    await expect(comparison.price.nth(1)).toHaveText('$17.75')
    await expect(comparison.brand).toHaveText('Brand')
    await expect(comparison.brand.nth(0)).toHaveText('MightyCraft Hardware')
    await expect(comparison.brand.nth(1)).toHaveText('ForgeFlex Tools')
    await expect(comparison.category).toHaveText('Category')
    await expect(comparison.category.nth(0)).toHaveText('Hammer')
    await expect(comparison.category.nth(1)).toHaveText('Hammer')
    await expect(comparison.availability).toHaveText('Availability')
    await expect(comparison.availability.nth(0)).toHaveText('In Stock')
    await expect(comparison.availability.nth(1)).toHaveText('In Stock')
    await expect(comparison.co2).toHaveText('CO₂ Rating')
    await expect(comparison.co2.nth(0)).toHaveText('B')
    await expect(comparison.co2.nth(1)).toHaveText('B')
    await expect(comparison.eco).toHaveText('Eco-Friendly')
    await expect(comparison.eco.nth(0)).toHaveText('-')
    await expect(comparison.eco.nth(1)).toHaveText('-')
    await expect(comparison.material).toHaveText('Specifications')
    await expect(comparison.material.nth(0)).toHaveText('')
    await expect(comparison.material.nth(1)).toHaveText('')
    await expect(comparison.material.nth(0)).toHaveText('Handle Material')
    await expect(comparison.material.nth(0)).toHaveText('Rubber')
    await expect(comparison.material.nth(1)).toHaveText('Fiberglass')
    await expect(comparison.warranty).toHaveText('Warranty')
    await expect(comparison.warranty.nth(0)).toHaveText('3 years')
    await expect(comparison.warranty.nth(1)).toHaveText('3 years')
    await expect(comparison.weight).toHaveText('Weight')
    await expect(comparison.weight.nth(0)).toHaveText('500g')
    await expect(comparison.weight.nth(1)).toHaveText('4500g')
    await expect(comparison.description).toHaveText('Description')
    await expect(comparison.description.nth(0)).toHaveText('Traditional claw hammer with a polished carbon steel head engineered for driving and removing nails with precision and confidence. The rubber-wrapped handle provides a secure, comfortable grip even in wet, dusty, or cold conditions where bare metal or wood handles would slip. At 500g, it offers the ideal balance between striking power and maneuverability for general carpentry, framing, and construction tasks. The curved claw design allows for smooth nail extraction without gouging or marring wood surfaces, protecting your finished work. The head-to-handle connection uses an epoxy-bonded wedge system that prevents loosening over time. A reliable, no-nonsense tool that professional carpenters and weekend builders alike reach for every day.')
    await expect(comparison.description.nth(1)).toHaveText('Powerful sledgehammer designed for heavy demolition, driving stakes, breaking concrete, and splitting masonry with devastating efficiency. The 3.6kg forged steel head delivers tremendous impact force concentrated through a hardened striking face that resists chipping and mushrooming. A 900mm fiberglass handle provides excellent shock absorption, superior reach, and the flexibility needed to generate maximum swing velocity. Anti-vibration technology embedded in the handle dampens recoil forces, significantly reducing operator fatigue during extended demolition sessions. The overmolded grip zone prevents the handle from twisting or slipping out of sweaty or gloved hands during overhead swings. Built for construction workers, landscapers, and demolition crews who demand professional-grade striking tools that perform reliably under the most punishing conditions.')

});
