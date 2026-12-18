import { test, expect } from '@playwright/test'
import { generateRandomEmail, registerUser } from '../../helpers/RegisterHelper'
import { RegisterPage } from '../../pages/RegisterPage';

test('Registo válido', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo inválido com todos os espaços em branco', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: '',
        lastName: '',
        dob: '',
        country: '',
        postalCode: '',
        houseNumber: '',
        street: '',
        city: '',
        state: '',
        phone: '',
        email: '',
        password: ''
    })
    await registerPage.submitRegistration();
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
        const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: '',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#first_name-error')).toHaveText('First name is required')
})

test('Registo inválido apenas com last name em branco', async ({ page }) => {
        const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: '',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#last_name-error')).toHaveText('Last name is required')
})

test('Registo inválido apenas com dob em branco', async ({ page }) => {
       const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#dob-error')).toHaveText('Please enter a valid date in YYYY-MM-DD format. Date of Birth is required')
})

test('Registo inválido apenas com country em branco', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: '',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#country-error')).toHaveText('Country is required')
})

test('Registo inválido apenas com postal code em branco', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#postal_code-error')).toHaveText('Postcode is required')
})

test('Registo inválido apenas com house number em branco', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#house_number-error')).toHaveText('House number is required')
})

test('Registo inválido apenas com street em branco', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: '',
        city: 'Porto',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#street-error')).toHaveText('Street is required')
})

test('Registo inválido apenas com city em branco', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: '',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#city-error')).toHaveText('City is required')
})

test('Registo inválido apenas com state em branco', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: '',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#state-error')).toHaveText('State is required')
})

test('Registo inválido apenas com phone em branco', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#phone-error')).toHaveText('Phone is required.')
})

test('Registo inválido apenas com email em branco', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: '',
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#email-error')).toHaveText('Email is required')
})

test('Registo inválido apenas com password em branco', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: ''
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#password-error')).toHaveText('Password is required Password must be minimal 6 characters long. Password can not include invalid characters.')
})

test('Registo inválido com email já existente', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const email = generateRandomEmail();
    registerUser(page, email);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: email,
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#register-error')).toHaveText('A customer with this email address already exists.')
})

test('Registo válido excepto com idade inferior a 18 anos', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2015-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#register-error')).toHaveText('Customer must be 18 years old.')
})

test('Registo válido excepto com letras no campo dob', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: 'aaa',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#dob-error')).toHaveText('Please enter a valid date in YYYY-MM-DD format.')
})

test('Registo válido excepto com caracteres especiais no campo dob', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '!!!',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#dob-error')).toHaveText('Please enter a valid date in YYYY-MM-DD format.')
})

test('Registo válido excepto com data muito antiga no campo dob', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '1920-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#register-error')).toHaveText('Customer must be younger than 75 years old.')
})

test('Registo válido excepto com data muito recente no campo dob', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2100-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#register-error')).toHaveText('Customer must be 18 years old.')
})

test('Registo válido excepto com campo first name com caracteres especiais e números', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste$$',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com campo last name com caracteres especiais e números', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste$$',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com campo postal code com caracteres especiais e números', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567###',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#postal_code-error')).toHaveText('Please enter a valid postal code for the selected country.')
})

test('Registo válido excepto com campo house number com caracteres especiais', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123##',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com campo street com caracteres especiais', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste$$',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com campo city com caracteres especiais e números', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa$$',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com campo state com caracteres especiais e números', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa$$',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com campo phone com caracteres especiais e letras', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789$$',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#phone-error')).toHaveText('Only numbers are allowed.')
})

test('Registo válido excepto com password com menos de 8 characteres', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Tes261.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#password-error')).toHaveText('Password must be minimal 6 characters long.')
})

test('Registo válido excepto com password com mais de 20 characteres', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Tttteeesssttt2666666111110000.'
    })
    await registerPage.submitRegistration();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com password apenas com uppercase', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'TEST2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#password-error')).toHaveText('Password can not include invalid characters.')    
})

test('Registo válido excepto com password apenas com lowercase', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#password-error')).toHaveText('Password can not include invalid characters.')    
})

test('Registo válido excepto com password apenas com números', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: '2610738471'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#password-error')).toHaveText('Password can not include invalid characters.')    
})

test('Registo válido excepto com password apenas com letras', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'testtesttest'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#password-error')).toHaveText('Password can not include invalid characters.')
})

test('Registo válido excepto com password apenas com caracteres especiais', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: '!!$$%&$"#$.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#password-error')).toHaveText('Password can not include invalid characters.')
}) 

test('Registo válido com verificação de visibilidade da password', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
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
    await registerPage.submitRegistration();
})

test('Registo válido excepto com password sem caracteres especiais', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#password-error')).toHaveText('Password can not include invalid characters.')
})

test('Registo válido excepto com espaços nos campos no inicio e no fim', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: '  Teste  ',
        lastName: '  Teste  ',
        dob: '  2000-01-01  ',
        country: '  Portugal  ',
        postalCode: '  1234-567  ',
        houseNumber: '  123  ',
        street: '  Rua Teste  ',
        city: '  Lisboa  ',
        state: '  Lisboa',
        phone: '  123456789  ',
        email: generateRandomEmail(),
        password: '  Test2610.  '
    })
    await registerPage.submitRegistration();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com email inválido', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: 'test45.com',
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
})

test('Registo válido com idade igual a 18 anos', async ({ page }) => {
    const today = new Date();
    const dob = `${today.getFullYear() - 18}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: dob,
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})

test('Registo válido excepto com password com exatamente 6 caracteres', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    await page.goto('https://practicesoftwaretesting.com/auth/register');
    await registerPage.fillRegistrationForm({
        firstName: 'Teste',
        lastName: 'Teste',
        dob: '2000-01-01',
        country: 'Portugal',
        postalCode: '1234-567',
        houseNumber: '123',
        street: 'Rua Teste',
        city: 'Lisboa',
        state: 'Lisboa',
        phone: '123456789',
        email: generateRandomEmail(),
        password: 'Test2610.'
    })
    await registerPage.submitRegistration();
    await expect(page.locator('#register-error')).toHaveText('Password must be minimal 6 characters long.')
})