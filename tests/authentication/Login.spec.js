import { test, expect } from '@playwright/test'
import { login } from '../../helpers/login'
import { registerUser, generateRandomEmail } from '../../helpers/RegisterHelper.js'

test('Login válido', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    const email = generateRandomEmail();
    await registerUser(page, email);
    await login(
        page,
        email,
        'Test1408.'
    )
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/account');
    await expect(page.locator('[data-test="page-title"]')).toHaveText('My account');
    await page.locator('[data-test="nav-menu"]').click();
    await page.getByText('Sign out').click();
})

test('Login inválido sem @', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com');
    await login(
        page,
        'test0808',
        'test12345'
    )
    await expect(page.getByText('Email format is invalid')).toBeVisible();
})

test('Login inválido com email não registado', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/');
    await login(
        page,
        'this.email.does.not.exist.987654@example.com',
        'Test1408.'
    )
    await expect(page.getByText('Invalid email or password')).toBeVisible();
})
test('Login inválido sem password', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    const email = generateRandomEmail();
    await registerUser(page, email);
    await login(
        page,
        email,
        ''
    )
    await expect(page.getByText('Password is required')).toBeVisible();
})
test('Login inválido sem email', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/');
    await login(
        page,
        '',
        'Test1408.'
    )
    await expect(page.getByText('Email is required')).toBeVisible();
})

test('Login inválido com password errada', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    const email = generateRandomEmail();
    await registerUser(page, email);
    await login(
        page,
        email,
        'password123'
    )
    await expect(page.getByText('Invalid email or password')).toBeVisible();
})

test('Login sem email e password', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/');
    await login(
        page,
        '',
        ''
    )
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();
})

test('Login inválido com espaços no inicio e fim no email ', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    const email = generateRandomEmail();
    const emailWithSpaces = ` ${email} `
    await registerUser(page, email)
    await login(
        page,
        emailWithSpaces,
        'Test1408.'
    )
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/account');
    await expect(page.locator('[data-test="page-title"]')).toHaveText('My account');
})

test('Login inválido com espaços no meio no email ', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    const email = generateRandomEmail()
    const emailWithSpaces = email.replace('@', '  @')
    await registerUser(page, email)
    await login(
        page,
        emailWithSpaces,
        'Test1408.'
    )
    await expect(page.getByText('Email format is invalid')).toBeVisible();
})

test('Login inválido com espaços no inicio e fim na password ', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    const email = generateRandomEmail()
    await registerUser(page, email)
    await login(
        page,
        email,
        ' Test1408. '
    )
    await expect(page.getByText('Invalid email or password')).toBeVisible();
})

test('Login inválido com espaços no meio na password ', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    const email = generateRandomEmail()
    await registerUser(page, email)
    await login(
        page,
        email,
        'Test 1408.'
    )
    await expect(page.getByText('Invalid email or password')).toBeVisible();
})

test('Login válido com email em maiúsculas ', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    const email = generateRandomEmail()
    const upperCaseEmail = email.toUpperCase()
    await registerUser(page, email)
    await login(
        page,
        upperCaseEmail,
        'Test1408.'
    )
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/account');
    await expect(page.locator('[data-test="page-title"]')).toHaveText('My account');
})

test('Login inválido com email com maiúsculas/minúsculas aleatórias ', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    const email = generateRandomEmail()
    const mixedCaseEmail = email
        .split('')
        .map((char, index) => index % 2 === 0 ? char.toUpperCase() : char.toLowerCase())
        .join('')
    await login(
        page,
        mixedCaseEmail,
        'Test1408.'
    )
    await expect(page.getByText('Invalid email or password')).toBeVisible()
})

test('Login com login sem domínio válido ', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/');
    await login(
        page,
        'test1408.com',
        'Test1408.'
    )
    await expect(page.getByText('Email format is invalid')).toBeVisible();
})

test('Login com email e password só com espaços ', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/');
    await login(
        page,
        '     ',
        '     '
    )
    await expect(page.getByText('Email is required')).toBeVisible();
})

test('Login inválido com password com maiúsculas/minúsculas aleatórias ', async ({ page }) => {
    const email = generateRandomEmail()
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await registerUser(page, email)
    await login(
        page,
        email,
        'tESt1408.'
    )
    await expect(page.getByText('Invalid email or password')).toBeVisible();
})