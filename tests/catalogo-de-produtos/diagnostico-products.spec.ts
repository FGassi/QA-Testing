import { test, expect } from '../../fixtures/test-fixture';

test('Diagnóstico de acesso e navegação em Products', async ({ page }, testInfo) => {

    // 1. Acessar a página Products
    const resposta = await page.goto(
        'https://automationexercise.com/products',
        {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        }
    );

    console.log('Status HTTP:', resposta?.status());
    console.log('URL inicial:', page.url());
    console.log('Título inicial:', await page.title());

    await expect(
        page.getByRole('heading', { name: 'All Products' })
    ).toBeVisible();

    // 2. Identificar o primeiro link View Product
    const viewProduct = page
        .getByRole('link', { name: 'View Product' })
        .first();

    console.log('Link visível:', await viewProduct.isVisible());
    console.log('Link habilitado:', await viewProduct.isEnabled());
    console.log('Href:', await viewProduct.getAttribute('href'));

    // 3. Tentar clicar e acompanhar a navegação
    const navegacao = page.waitForURL(
        /\/product_details\/\d+/,
        {
            waitUntil: 'domcontentloaded',
            timeout: 20000
        }
    ).then(() => 'Navegação concluída')
     .catch(erro => `Navegação não detectada: ${erro.message}`);

    const clique = viewProduct.click({
        timeout: 20000
    }).then(() => 'Clique concluído')
     .catch(erro => `Erro no clique: ${erro.message}`);

    console.log('Resultado do clique:', await clique);
    console.log('Resultado da navegação:', await navegacao);

    // 4. Registrar o estado final
    console.log('URL final:', page.url());
    console.log('Título final:', await page.title());

    const conteudo = await page.locator('body').innerText()
        .catch(() => 'Conteúdo indisponível');

    console.log('Conteúdo final:', conteudo.slice(0, 1000));

    // 5. Salvar evidência
    const screenshot = await page.screenshot({ fullPage: true });

    await testInfo.attach('diagnostico-navegacao-products', {
        body: screenshot,
        contentType: 'image/png'
    });

    // 6. Confirmar se chegou à página de detalhes
    await expect(page).toHaveURL(/\/product_details\/\d+/);
});