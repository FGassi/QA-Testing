import { test, expect } from '../../../fixtures/test-fixture';
import { HomePage } from '../../../pages/home-tela.page'; 
import { TelaProdutos } from '../../../pages/produtos-tela.page';

let homePage: HomePage;
let produtosPage: TelaProdutos;

test.describe('Quando usuário está presente na página de produtos', { tag: ['@ui'] }, () => {

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        produtosPage = new TelaProdutos(page);

        await test.step('Given que o visitante esteja na página de produtos', async () => {
            await produtosPage.acessarPagina();
        });
    });

    test('@AQ-TC-38: Buscar produto existente pelo nome completo', {
        tag: ['@smoke','@regression'],
    }, async ({ page }) => {

        const nomeProduto = 'Blue Top';

        await test.step('When informar o nome completo de um produto existente', async () => {
            await produtosPage.pesquisarProduto(nomeProduto);
        });

        await test.step('And acionar o botão de pesquisa', async () => {
            await produtosPage.acionarPesquisa();
        });

        await test.step('Then o sistema deve apresentar o produto correspondente', async () => {
            await expect(produtosPage.produtos).toHaveCount(1);
        });

        await test.step('And os resultados devem corresponder ao termo pesquisado', async () => {
            await expect(produtosPage.produtos.first().locator('.productinfo p')).toHaveText(nomeProduto);
        });

    });

    test('@AQ-TC-39: Buscar produto utilizando parte do nome', {
        tag: ['@regression'],
    }, async ({ page }) => {

         const termoPesquisa = 'Blue';

        await test.step('When informar parte do nome de um produto existente', async () => {
            await produtosPage.pesquisarProduto(termoPesquisa);
        });

        await test.step('And acionar o botão de pesquisa', async () => {
            await produtosPage.acionarPesquisa();
        });

        await test.step('Then o sistema deve apresentar os produtos correspondentes ao termo pesquisado', async () => {
            const quantidadeProdutos = await produtosPage.produtos.count();

            expect(quantidadeProdutos).toBeGreaterThan(0);

            for (let i = 0; i < quantidadeProdutos; i++) {
                const nomeProduto = produtosPage.produtos.nth(i).locator('.productinfo p');

                await expect(nomeProduto).toContainText(termoPesquisa, { ignoreCase: true });
            }
        });

    });

    test('@AQ-TC-40: Buscar produto inexistente', {
        tag: ['@regression'],
    }, async ({ page }) => {

         const nomeProduto = 'Produtoinexistente';

        await test.step('When informar o nome de um produto inexistente', async () => {
            await produtosPage.pesquisarProduto(nomeProduto);
        });

        await test.step('And acionar o botão de pesquisa', async () => {
            await produtosPage.acionarPesquisa();
        });

        await test.step('Then o sistema não deve apresentar produtos nos resultados da pesquisa', async () => {
            await expect(produtosPage.produtos).toHaveCount(0);
        });

    });

    test('@AQ-TC-41: Realizar pesquisa com campo vazio', {
        tag: ['@regression'],
    }, async ({ page }) => {

         await test.step('When manter o campo de pesquisa vazio', async () => {
            await produtosPage.campoPesquisa.clear();
        });

        await test.step('And acionar o botão de pesquisa', async () => {
            await produtosPage.acionarPesquisa();
        });

        await test.step('Then o sistema deve apresentar o comportamento correspondente a uma pesquisa sem termo informado', async () => {
            await expect(produtosPage.produtos.first()).toBeVisible();
        });

    });

    test('@AQ-TC-42: Realizar pesquisa utilizando letras maiúsculas e minúsculas', {
        tag: ['@regression'],
    }, async ({ page }) => {

    const termoPesquisa = 'bLuE tOp';

    await test.step('When informar o nome de um produto utilizando letras maiúsculas e minúsculas', async () => {
        await produtosPage.pesquisarProduto(termoPesquisa);
    });

    await test.step('And acionar o botão de pesquisa', async () => {
        await produtosPage.acionarPesquisa();
    });

    await test.step('Then o sistema deve apresentar os resultados de acordo com o tratamento de letras maiúsculas e minúsculas', async () => {
        await expect(produtosPage.produtos).toHaveCount(1);
    });

    });

    test('@AQ-TC-43: Realizar uma nova pesquisa após uma pesquisa anterior', {
        tag: ['@regression'],
    }, async ({ page }) => {

        const primeiroTermo = 'Blue';
        const segundoTermo = 'Dress';

        await test.step('And ter realizado uma pesquisa anteriormente', async () => {
            await produtosPage.pesquisarProduto(primeiroTermo);
            await produtosPage.acionarPesquisa();

            await expect(produtosPage.produtos.first()).toBeVisible();
        });

        await test.step('When substituir o termo anterior por outro nome de produto', async () => {
            await produtosPage.pesquisarProduto(segundoTermo);
        });

        await test.step('And acionar novamente o botão de pesquisa', async () => {
            await produtosPage.acionarPesquisa();
        });

        await test.step('Then o sistema deve atualizar os resultados conforme o novo termo pesquisado', async () => {
            const quantidadeProdutos = await produtosPage.produtos.count();

            expect(quantidadeProdutos).toBeGreaterThan(0);

            for (let i = 0; i < quantidadeProdutos; i++) {
                const nomeProduto = produtosPage.produtos.nth(i).locator('.productinfo p');

                await expect(nomeProduto).toContainText(segundoTermo);
            }
        });

        await test.step('And os resultados anteriores não devem permanecer indevidamente na listagem', async () => {
            const quantidadeProdutos = await produtosPage.produtos.count();

            for (let i = 0; i < quantidadeProdutos; i++) {
                const nomeProduto = produtosPage.produtos.nth(i).locator('.productinfo p');

                await expect(nomeProduto).not.toContainText(primeiroTermo);
            }
        })

    });

    test('@AQ-TC-44: Buscar produtos utilizando caracteres especiais', {
        tag: ['@regression'],
    }, async ({ page }) => {

        const termoPesquisa = '@#$%&';

        await test.step('When informar caracteres especiais no campo de pesquisa', async () => {
            await produtosPage.pesquisarProduto(termoPesquisa);
        });

        await test.step('And acionar o botão de pesquisa', async () => {
            await produtosPage.acionarPesquisa();
        });

        await test.step('Then o sistema deve processar a pesquisa sem apresentar erros', async () => {
            await expect(produtosPage.listaProdutos).toBeVisible();
        });

        await test.step('And nenhum produto deve ser apresentado quando não houver correspondência', async () => {
            await expect(produtosPage.produtos).toHaveCount(0);
        });

    });

});