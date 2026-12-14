import { test, expect } from '@playwright/test'
import { generateRandomEmail, registerUser } from '../../helpers/RegisterHelper'

test('Registo válido', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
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
    const email = generateRandomEmail();
    await page.locator('#email').fill(email);
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo inválido com todos os espaços em branco', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('');
    await page.locator('#last_name').fill('');
    await page.locator('#dob').fill('');
    await page.locator('#postal_code').fill('');
    await page.locator('#house_number').fill('');
    await page.locator('#street').fill('');
    await page.locator('#city').fill('');
    await page.locator('#state').fill('');
    await page.locator('#phone').fill('');
    await page.locator('#email').fill('');
    await page.locator('#password').fill('');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#first_name-error')).toHaveText('First name is required')
    await expect(page.locator('#last_name-error')).toHaveText('Last name is required')
    await expect(page.locator('#dob-error')).toHaveText('Please enter a valid date in YYYY-MM-DD format. Date of Birth is required');
    await expect(page.locator('#country-error')).toHaveText('Country is required')
    await expect(page.locator('#postal_code-error')).toHaveText('Postcode is required.')
    await expect(page.locator('#house_number-error')).toHaveText('House number is required')
    await expect(page.locator('#street-error')).toHaveText('Street is required')
    await expect(page.locator('#city-error')).toHaveText('City is required')
    await expect(page.locator('#state-error')).toHaveText('State is required')
    await expect(page.locator('#phone-error')).toHaveText('Phone number is required.')
    await expect(page.locator('#email-error')).toHaveText('Email is required')
    await expect(page.locator('#password-error')).toHaveText('Password is required Password must be minimal 6 characters long. Password can not include invalid characters.')
})

test('Registo inválido apenas com first name em branco', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-01-01');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#first_name-error')).toHaveText('First name is required')
})

test('Registo inválido apenas com last name em branco', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('');
    await page.locator('#dob').fill('2000-01-01');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#last_name-error')).toHaveText('Last name is required')
})

test('Registo inválido apenas com dob em branco', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#dob-error')).toHaveText('Please enter a valid date in YYYY-MM-DD format. Date of Birth is required')
})

test('Registo inválido apenas com country em branco', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-01-01');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#country-error')).toHaveText('Country is required')
})

test('Registo inválido apenas com postal code em branco', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-01-01');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#postal_code-error')).toHaveText('Postcode is required')
})

test('Registo inválido apenas com house number em branco', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-01-01');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#house_number-error')).toHaveText('House number is required')
})

test('Registo inválido apenas com street em branco', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-01-01');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#street-error')).toHaveText('Street is required')
})

test('Registo inválido apenas com city em branco', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-01-01');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#city-error')).toHaveText('City is required')
})

test('Registo inválido apenas com state em branco', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-01-01');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#state-error')).toHaveText('State is required')
})

test('Registo inválido apenas com phone em branco', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-01-01');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#phone-error')).toHaveText('Phone is required.')
})

test('Registo inválido apenas com email em branco', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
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
    await page.locator('#email').fill('');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#email-error')).toHaveText('Email is required')
})

test('Registo inválido apenas com password em branco', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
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
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#password-error')).toHaveText('Password is required Password must be minimal 6 characters long. Password can not include invalid characters.')
})

test('Registo inválido com email já existente', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    const email = generateRandomEmail();
    registerUser(page, email);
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
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#register-error')).toHaveText('A customer with this email address already exists.')
})

test('Registo válido excepto com idade inferior a 18 anos', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2020-01-01');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#register-error')).toHaveText('Customer must be 18 years old.')
})

test('Registo válido excepto com letras no campo dob', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('aaa');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#dob-error')).toHaveText('Please enter a valid date in YYYY-MM-DD format.')
})

test('Registo válido excepto com caracteres especiais no campo dob', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('!!!');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#dob-error')).toHaveText('Please enter a valid date in YYYY-MM-DD format.')
})

test('Registo válido excepto com data muito antiga no campo dob', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('1920-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#register-error')).toHaveText('Customer must be younger than 75 years old.')
})

test('Registo válido excepto com data muito recente no campo dob', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2100-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#register-error')).toHaveText('Customer must be 18 years old.')
})

test('Registo válido excepto com campo first name com caracteres especiais e números', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Test123%%');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    const email = generateRandomEmail();
    await page.locator('#email').fill(email);
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com campo last name com caracteres especiais e números', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Test123%%');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    const email = generateRandomEmail();
    await page.locator('#email').fill(email);
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com campo postal code com caracteres especiais e números', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567&&&');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#postal_code-error')).toHaveText('Please enter a valid postal code for the selected country.')
})

test('Registo válido excepto com campo house number com caracteres especiais', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123&&&');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    const email = generateRandomEmail();
    await page.locator('#email').fill(email);
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com campo street com caracteres especiais', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste&&&');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    const email = generateRandomEmail();
    await page.locator('#email').fill(email);
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com campo city com caracteres especiais e números', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('55Judenburg%%');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    const email = generateRandomEmail();
    await page.locator('#email').fill(email);
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com campo state com caracteres especiais e números', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('55Judenburg%%');
    await page.locator('#phone').fill('123456789');
    const email = generateRandomEmail();
    await page.locator('#email').fill(email);
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com campo phone com caracteres especiais e letras', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Judenburg');
    await page.locator('#phone').fill('123456789as&&');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#phone-error')).toHaveText('Only numbers are allowed.')
})

test('Registo válido excepto com password com menos de 8 characteres', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Judenburg');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test10.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#password-error')).toHaveText('Password must be minimal 6 characters long.')
})

test('Registo válido excepto com password com mais de 20 characteres', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Judenburg');
    await page.locator('#phone').fill('123456789');
    const email = generateRandomEmail();
    await page.locator('#email').fill(email);
    await page.locator('#password').fill('Test1310.45645654654645645646456456546fg');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com password apenas com uppercase', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Judenburg');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('TEST1310.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#password-error')).toHaveText('Password can not include invalid characters.')    
})

test('Registo válido excepto com password apenas com lowercase', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Judenburg');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('test1310.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#password-error')).toHaveText('Password can not include invalid characters.')    
})

test('Registo válido excepto com password apenas com números', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Judenburg');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('1123123123123');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#password-error')).toHaveText('Password can not include invalid characters.')    
})

test('Registo válido excepto com password apenas com letras', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Judenburg');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('asddsaasd');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#password-error')).toHaveText('Password can not include invalid characters.')
})

test('Registo válido excepto com password apenas com caracteres especiais', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Judenburg');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('%$#%%#$%$');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#password-error')).toHaveText('Password can not include invalid characters.')
}) 

test('Registo válido com verificação de visibilidade da password', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Judenburg');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test1310.');
    await expect(page.locator('#password')).toHaveAttribute('type', 'password');
    await expect(page.locator("[data-icon='eye']")).toBeVisible();
    await page.locator("[data-icon='eye']").click();
    await expect(page.locator('#password')).toHaveAttribute('type', 'text');
    await expect(page.locator('[data-icon="eye.slash"]')).toBeVisible();
    console.log(await page.locator('#password').evaluate(el =>
    el.parentElement.parentElement.innerHTML
    ))
    await page.locator('[data-icon="eye.slash"]').click();
    await expect(page.locator('#password')).toHaveAttribute('type', 'password');
    await expect(page.locator("[data-icon='eye']")).toBeVisible();
})

test('Registo válido excepto com password sem caracteres especiais', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Judenburg');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test1310');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#password-error')).toHaveText('Password can not include invalid characters.')
})

test('Registo válido excepto com espaços nos campos no inicio e no fim', async ({ page }) => {
 await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('  Test ');
    await page.locator('#last_name').fill('  Test ');
    await page.locator('#dob').fill('  10-10-2000  ');
    await expect(page.locator('#dob-error')).toHaveText('Please enter a valid date in YYYY-MM-DD format.')
    await page.locator('#country').selectOption('Austria');
    await page.locator('#postal_code').fill(' 1110 ');
    await page.locator('#house_number').fill('  45 ');
    await page.locator('#street').fill('  Koglerweg ');
    await page.locator('#city').fill('  Gmunden  ');
    await page.locator('#state').fill('  Wien  ');
    await page.locator('#phone').fill('   123456789  ');
    await expect(page.locator('#phone-error')).toHaveText('Only numbers are allowed.')
    await page.locator('#email').fill(' Test2010@email.com ');
    await expect(page.locator('#email-error')).toHaveText('Email format is invalid')
    await page.locator('#password').fill(' Test1310. ');
})

test('Registo válido excepto com email inválido', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2000-12-10');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Judenburg');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test261email.com');
    await expect(page.locator('#email-error')).toHaveText('Email format is invalid')
    await page.locator('#email').fill('Test261@email.com');
    await page.locator('#password').fill('Test1310.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido com idade igual a 18 anos', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    const today = new Date();
    const dob = `${today.getFullYear() - 18}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    await page.locator('#dob').fill(dob);
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    const email = generateRandomEmail();
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2610.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com password com exatamente 6 caracteres', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/auth/register')
    await page.locator('#first_name').fill('Teste');
    await page.locator('#last_name').fill('Teste');
    await page.locator('#dob').fill('2002-01-01');
    await page.locator('#country').selectOption('Portugal');
    await page.locator('#postal_code').fill('1234-567');
    await page.locator('#house_number').fill('123');
    await page.locator('#street').fill('Rua Teste');
    await page.locator('#city').fill('Lisboa');
    await page.locator('#state').fill('Lisboa');
    await page.locator('#phone').fill('123456789');
    await page.locator('#email').fill('Test2610@email.com');
    await page.locator('#password').fill('Test2.');
    await page.locator('[data-test="register-submit"]').click();
    await expect(page.locator('#register-error')).toHaveText('Password must be minimal 6 characters long.')
})