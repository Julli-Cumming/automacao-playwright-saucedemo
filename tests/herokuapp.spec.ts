import { test, expect } from '@playwright/test';

test.describe('Desafios Clássicos de QA - Herokuapp', () => {

  test('Cenário 1: Deve lidar com carregamento dinâmico e esperar o texto aparecer', async ({ page }) => {
    // 1. Acessa a página de carregamento dinâmico (exemplo 1)
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');

    // Validação: Garantir que o texto "Hello World!" NÃO está visível na tela ainda
    const textoFinal = page.locator('#finish h4');
    await expect(textoFinal).not.toBeVisible();

    // 2. Clica no botão "Start" para iniciar o carregamento de 5 segundos
    await page.getByRole('button', { name: 'Start' }).click();

    // 3. Validação: O Playwright possui "espera automática inteligente" (auto-wait). 
    // Ele aguardará a barra de carregamento sumir e o texto aparecer antes de validar!
    await expect(textoFinal).toBeVisible({ timeout: 10000 }); // Damos até 10s de tolerância
    await expect(textoFinal).toHaveText('Hello World!');
  });

  test('Cenário 2: Deve interagir com Checkboxes e Dropdown', async ({ page }) => {
    // 1. Acessa a página de Dropdown
    await page.goto('https://the-internet.herokuapp.com/dropdown');

    // 2. Selecionar a "Option 2" no elemento Dropdown
    const dropdown = page.locator('#dropdown');
    await dropdown.selectOption('2'); // Seleciona pelo valor interno do elemento
    
    // Validação: Garantir que a opção 2 foi selecionada com sucesso
    await expect(dropdown).toHaveValue('2');

    // 3. Navegar para a página de Checkboxes
    await page.goto('https://the-internet.herokuapp.com/checkboxes');

    // 4. Marcar o primeiro checkbox e garantir que o segundo está marcado
    const checkbox1 = page.locator('input[type="checkbox"]').first();
    const checkbox2 = page.locator('input[type="checkbox"]').last();

    // Marca o Checkbox 1 se ele não estiver marcado
    await checkbox1.check();
    
    // Validações de estado
    await expect(checkbox1).toBeChecked();
    await expect(checkbox2).toBeChecked();
  });

});
