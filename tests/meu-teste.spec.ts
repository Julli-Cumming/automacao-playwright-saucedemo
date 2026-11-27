import { test, expect } from '@playwright/test';

test.describe('Fluxo de Compra no Sauce Demo', () => {

  test('Deve realizar o login, adicionar produto ao carrinho e concluir a compra com sucesso', async ({ page }) => {
    // 1. Acessar o site do Sauce Demo
    await page.goto('https://www.saucedemo.com/v1/');

    // 2. Realizar o Login
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').or(page.locator('#login-button')).click();

    // Validação pós-login: Verifica a URL e o título visível "Products" de forma resiliente
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    // 3. Adicionar o primeiro produto ao carrinho
    // Usa o locator data-test oficial ou o primeiro botão "Add to cart" visível
    const addCarrinhoBotao = page.locator('[data-test^="add-to-cart"]').first().or(page.getByRole('button', { name: 'Add to cart' }).first());
    await addCarrinhoBotao.click();

    // Validação: Garantir que o ícone do carrinho no topo agora mostra o número "1"
    const badgeCarrinho = page.locator('.shopping_cart_badge');
    await expect(badgeCarrinho).toHaveText('1');

    // 4. Ir para a página do Carrinho de Compras
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/.*cart.html/);

    // Validação: Clicar no botão "Checkout"
    const botaoCheckout = page.locator('[data-test="checkout"]').or(page.locator('.checkout_button'));
    await expect(botaoCheckout).toBeVisible();
    await botaoCheckout.click();

    // 5. Preencher as informações de Checkout (Etapa 1)
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    await page.locator('[data-test="firstName"]').fill('Julli');
    await page.locator('[data-test="lastName"]').fill('Silva');
    await page.locator('[data-test="postalCode"]').fill('13000-000');
    
    // Clicar no botão Continue
    await page.locator('[data-test="continue"]').or(page.locator('.btn_primary.cart_button')).click();

    // 6. Revisar as informações e Finalizar a compra (Etapa 2)
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    
    // Clicar no botão "Finish"
    await page.locator('[data-test="finish"]').or(page.locator('.btn_action.cart_button')).click();

    // 7. Validação Final: Garantir que a compra foi concluída com sucesso
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' }).or(page.locator('.complete-header'))).toBeVisible();
  });

});


