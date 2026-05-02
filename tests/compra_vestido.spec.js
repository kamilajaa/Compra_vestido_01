const { test, expect } = require('@playwright/test')

test('Realizar o fluxo de compra do vestido', async ({ page }) => {
    await page.context().clearCookies()
    await page.route("**/*", route => {
        const url = route.request().url()
        const blocked = [
            'googleads', 'doubleclick', 'googlesyndication',
            'google-analytics', 'googletagmanager', 'google_vignette', 'vignette'
        ];
        if (blocked.some(host => url.includes(host))) route.abort()
        else route.continue()
    });

    await page.goto('https://automationexercise.com/')
    await expect(page).toHaveURL('https://automationexercise.com/')

    await page.locator('a[href="/login"]').click()
    await expect(page).toHaveURL('https://automationexercise.com/login')
    
    
    await page.locator('[data-qa="login-email"]').fill('joao.ssilva@teste.com')
    await page.locator('[data-qa="login-password"]').fill('Teste@123')
    await page.locator('[data-qa="login-button"]').click()
    await expect(page).toHaveURL('https://automationexercise.com/')
    
    await page.goto('https://automationexercise.com/view_cart')
    const deleteButtons = page.locator('.cart_delete a')
    const count = await deleteButtons.count()
    for (let i = 0; i < count; i++) {
        await deleteButtons.first().click()
    }

    await page.goto('https://automationexercise.com/');
    await expect(page.locator('#header')).toBeVisible() 
    await expect(page.locator('.nav.navbar-nav')).toBeVisible() 
    
    await page.locator('a[href="/products"]').click()
    await expect(page).toHaveURL('https://automationexercise.com/products')
    
    await page.locator('a[href="/product_details/3"]').click();
    await expect(page).toHaveURL('https://automationexercise.com/product_details/3')
    
    
    await page.locator('.btn.btn-default.cart').click() 
    
    
    await expect(page.locator('.product-information h2')).toHaveText('Sleeveless Dress')
    await expect(page.locator('.product-information').getByText('Rs. 1000')).toBeVisible()
    
    
    await page.locator('#cartModal').getByText('View Cart').click()
    await expect(page).toHaveURL('https://automationexercise.com/view_cart')
    
    
    const productRow = page.locator('tr#product-3')
    await expect(productRow).toContainText('Sleeveless Dress')
    await expect(productRow).toContainText('Rs. 1000')
    await expect(productRow.locator('.cart_quantity')).toHaveText('1')  
    await expect(productRow.locator('.cart_total')).toHaveText('Rs. 1000')
    await page.locator('.btn.btn-default.check_out').click()

    const productRow2 = page.locator('tr#product-3')
    await expect(productRow2).toContainText('Sleeveless Dress')
    await expect(productRow2.locator('.cart_quantity')).toHaveText('1')  
    await expect(productRow2.locator('.cart_total')).toHaveText('Rs. 1000')
    await page.locator('.btn.btn-default.check_out').click()
     
    await expect(page).toHaveURL('https://automationexercise.com/payment')
    await page.locator('[data-qa="name-on-card"]').fill('Joao Silva')
    await page.locator('[data-qa="card-number"]').fill('42424242424242424')
    await page.locator('[data-qa="cvc"]').fill('123')
    await page.locator('[data-qa="expiry-month"]').fill('12')
    await page.locator('[data-qa="expiry-year"]').fill('2028')
    await page.locator('#submit').click()

    await expect(page).toHaveURL('https://automationexercise.com/payment_done/1000')
    await expect(page.locator('[data-qa="order-placed"]')).toHaveText('Order Placed!')
    
})