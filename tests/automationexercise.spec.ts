import { test, expect } from '@playwright/test';

test.describe('Formulários e Upload de Arquivos - Automation Exercise', () => {

  test('Deve preencher o formulário de contato e realizar upload de arquivo', async ({ page }) => {
    // 1. Acessar a página principal do Automation Exercise
    await page.goto('https://automationexercise.com/');

    // 2. Clicar no menu "Contact us" (Fale Conosco) no cabeçalho
    await page.getByRole('link', { name: 'Contact us' }).click();
    
    // Validação: Garantir que o título "GET IN TOUCH" está visível na tela
    await expect(page.getByRole('heading', { name: 'Get In Touch' })).toBeVisible();

    // 3. Preencher os campos do formulário de contato
    await page.locator('[data-qa="name"]').fill('Julli Silva');
    await page.locator('[data-qa="email"]').fill('jullicumming@gmail.com');
    await page.locator('[data-qa="subject"]').fill('Dúvida sobre automação de testes');
    await page.locator('[data-qa="message"]').fill('Olá! Este é um teste automatizado utilizando Playwright.');

    // 4. FAZER UPLOAD DE ARQUIVO (File Upload)
    // O Playwright resolve caminhos relativos a partir da raiz do projeto automaticamente!
    // Vamos anexar o próprio arquivo 'package.json' que está na raiz do seu projeto.
    await page.locator('input[name="upload_file"]').setInputFiles('./package.json');

    // 5. LIDAR COM O CONFIRM (Alerta de Confirmação)
    // Ao clicar em Enviar, o site exibe um alerta perguntando se você tem certeza.
    // Vamos dizer para o Playwright aceitar o pop-up clicando em "OK"
    page.once('dialog', async dialog => {
      await dialog.accept(); // Clica em OK
    });

    // 6. Clicar no botão "Submit" para enviar o formulário
    await page.locator('[data-qa="submit-button"]').click();

    // 7. Validação Final: Garantir que a mensagem de sucesso está visível
    const mensagemSucesso = page.locator('.status.alert-success');
    await expect(mensagemSucesso).toBeVisible({ timeout: 10000 });
    await expect(mensagemSucesso).toHaveText('Success! Your details have been submitted successfully.');
  });

});
