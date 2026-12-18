import { test, expect } from '@playwright/test'
import { ProductPage } from '../../pages/ProductPage'

// without login
test('Product - Information', async ({ page }) => {
    const productPage = new ProductPage(page);
    await page.goto('https://practicesoftwaretesting.com/')
    await productPage.selectProduct('Slip Joint Pliers');
    await productPage.addToCart();

    await page.locator('[data-test="search-query"]').fill("slip")
    await page.locator('[data-test="search-submit"]').click()

    const firstImage = page.locator('.card-img-top').first()
    await expect(firstImage).toHaveAttribute('alt', 'Slip Joint Pliers')

    await page.getByRole('img', { name: 'Slip Joint Pliers' }).click()

    await expect(productPage.productName).toHaveText('Slip Joint Pliers');

    await expect(productPage.category).toHaveText('Pliers');

    await expect(productPage.brand).toHaveText('MightyCraft Hardware')

    await expect(productPage.price).toHaveText('9.17')

    await expect(page.locator('.co2-letter.active'))
        .toHaveText('D')

    await expect(productPage.description)
        .toHaveText("Adjustable slip joint pliers that feature a two-position pivot mechanism for switching between regular and wide jaw openings to accommodate different fastener sizes. The PVC-coated handles offer a comfortable, non-slip grip while the precisely machined jaws securely grasp round, flat, and hexagonal objects without slipping. Constructed from durable drop-forged carbon steel that has been heat-treated to withstand heavy daily use in professional environments. The curved jaw section grips pipes and cylindrical objects, while the flat front surface handles nuts, bolts, and sheet materials. A wire cutter integrated near the pivot handles light cutting tasks without reaching for a separate tool. Perfect for plumbing, automotive, HVAC, and general maintenance work where a single versatile gripping tool saves time.")

    await expect(productPage.quantity)
        .toHaveText('1')

    await expect(page.locator('[data-test="increase-quantity"]'))
        .toBeVisible()

    await expect(page.locator('[data-test="increase-quantity"]'))
        .toBeEnabled()

    await productPage.increaseQuantity()

    await expect(page.locator('[data-test="quantity"]'))
        .toHaveText('2')

    await expect(page.locator('[data-test="decrease-quantity"]'))
        .toBeVisible()

    await expect(page.locator('[data-test="decrease-quantity"]'))
        .toBeEnabled()

    await productPage.decreaseQuantity();

    await expect(page.locator('[data-test="quantity"]'))
        .toHaveText('1')

    await expect(page.locator('[data-test="add-to-cart"]'))
        .toBeVisible()

    await expect(page.locator('[data-test="add-to-cart"]'))
        .toBeEnabled()

    await productPage.addToCart();

    await expect(page.getByRole('alert'))
        .toHaveText('Product added to shopping cart.')

    await expect(page.locator('[data-test="add-to-favorites"]'))
        .toBeVisible()

    await expect(page.locator('[data-test="add-to-favorites"]'))
        .toBeEnabled()

    await productPage.addToFavorites();

    await expect(page.getByRole('alert'))
        .toHaveText('Unauthorized can not add product to favorite list.')

    const compareButton = page.locator('[data-test="add-to-compare"]')

    await expect(productPage.addToCompareButton)
        .toHaveClass('btn btn-outline-primary')

    await productPage.addToCompare()

    await expect(productPage.addToCompareButton)
        .toHaveClass('btn btn-primary')

    await expect(page.locator('[data-test="specs-title"]'))
        .toHaveText('Specifications')

    
    const handleMaterial = page.locator(
        '[data-test="spec-row"][data-test-spec="handle-material"]'
    )
    await expect(handleMaterial.locator('[data-test="spec-value-text"]'))
        .toHaveText('PVC')

    const length = page.locator(
        '[data-test="spec-row"][data-test-spec="length"]'
    )
    await expect(length.locator('[data-test="spec-value"]'))
        .toHaveText('200 mm')

    const material = page.locator(
        '[data-test="spec-row"][data-test-spec="material"]'
    )
    await expect(material.locator('[data-test="spec-value-text"]'))
        .toHaveText('Carbon Steel')

    const warranty = page.locator(
        '[data-test="spec-row"][data-test-spec="warranty"]'
    )
    await expect(warranty.locator('[data-test="spec-value-text"]'))
        .toHaveText('1 years')

    const weight = page.locator(
        '[data-test="spec-row"][data-test-spec="weight"]'
    )
    await expect(weight.locator('[data-test="spec-value-text"]'))
        .toHaveText('300 g')

    await expect(page.locator('h2'))
        .toHaveText('Related products')

    await expect(page.getByRole('img', { name: 'Combination Pliers' }))
        .toBeVisible()

    await expect(page.getByText('Combination Pliers'))
        .toBeVisible()

    await expect(page.getByRole('img', { name: 'Pliers' }))
        .toBeVisible()

    await expect(page.getByText('Pliers'))
        .toBeVisible()

    await expect(page.getByRole('img', { name: 'Bolt Cutters' }))
        .toBeVisible()

    await expect(page.getByText('Bolt Cutters'))
        .toBeVisible()

    await expect(page.getByRole('img', { name: 'Long Nose Pliers' }))
        .toBeVisible()

    await expect(page.getByText('Long Nose Pliers'))
        .toBeVisible()

    const products = [
    'Combination Pliers',
    'Pliers',
    'Bolt Cutters',
    'Long Nose Pliers'
    ]

    for (const product of products) {
    const card = page.locator('.card').filter({ 
        has: page.getByRole('img', { name: product })
    })

    await card.getByRole('link', { name: 'More information' }).click()

    await expect(page.locator('[data-test="product-name"]'))
        .toHaveText(product)

    await page.goBack()

    await expect(page.getByRole('heading', { name: 'Related products' }))
        .toBeVisible()
    }
    await expect(page.locator('.card-img-top').first())
        .toHaveAttribute('alt', 'Slip Joint Pliers')

    await expect(page.locator('.figure-caption')).toHaveText('Photo by Yasin Hasan on Unsplash')
    })