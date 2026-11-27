import { test, expect } from '@playwright/test';

test.describe('E-commerce Dinâmico - Demoblaze', () => {

  test('Deve adicionar um notebook ao carrinho lidando com pop-up nativo', async ({ page }) => {
    // 1. Acessa a página principal do Demoblaze
    await page.goto('https://www.demoblaze.com/');

    // 2. Clicar na categoria "Laptops" no menu lateral
    // O site carrega os laptops de forma dinâmica usando chamadas assíncronas (Ajax)
    await page.getByRole('link', { name: 'Laptops' }).click();

    // 3. Clicar no produto "MacBook Pro"
    // O Playwright espera inteligentemente o produto carregar na tela antes de clicar
    await page.getByRole('link', { name: 'MacBook Pro' }).click();
    await expect(page).toHaveURL(/.*prod.html.*/);

    // 4. PREPARAÇÃO DO ALERTA (O segredo do Playwright!):
    // Quando clicarmos em "Add to cart", o navegador abrirá um pop-up nativo escrito "Product added".
    // Dizemos para o Playwright aceitar (clicar em Ok) assim que ele aparecer.
    page.once('dialog', async dialog => {
      expect(dialog.message()).toContain('Product added'); // Valida a mensagem do pop-up
      await dialog.accept(); // Clica no botão "OK" do pop-up
    });

    // 5. Clicar no botão "Add to cart"
    await page.getByRole('link', { name: 'Add to cart' }).click();

    // 6. Ir para o menu "Cart" no topo da página
    await page.getByRole('link', { name: 'Cart', exact: true }).click();
    await expect(page).toHaveURL(/.*cart.html/);

    // 7. Validação Final: Garantir que o "MacBook Pro" está listado na tabela do carrinho
    const itemNoCarrinho = page.locator('#tbodyid').getByRole('cell', { name: 'MacBook Pro' });
    await expect(itemNoCarrinho).toBeVisible({ timeout: 8000 });
  });

});
