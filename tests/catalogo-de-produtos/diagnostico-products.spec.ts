
import { test, expect } from '../../fixtures/test-fixture';

test('Diagnóstico de acesso à página Products', async ({ page }, testInfo) => {
    let resposta;

    try {
        resposta = await page.goto(
            'https://automationexercise.com/products',
            {
                waitUntil: 'domcontentloaded',
                timeout: 60000
            }
        );
    } catch (erro) {
        console.log('Erro na navegação:', erro);
    }

    console.log('Status HTTP:', resposta?.status() ?? 'Sem resposta');
    console.log('URL final:', page.url());
    console.log('Título:', await page.title().catch(() => 'Não disponível'));

    const conteudo = await page.locator('body').innerText().catch(() => 'Sem conteúdo');

    console.log('Conteúdo da página:', conteudo.slice(0, 1000));

    const screenshot = await page.screenshot({ fullPage: true });

    await testInfo.attach('diagnostico-products', {
        body: screenshot,
        contentType: 'image/png'
    });

    await expect(
        page.getByRole('heading', { name: 'All Products' })
    ).toBeVisible({ timeout: 15000 });
});
