import { test, expect } from '../../../fixtures/test-fixture';
import { HomePage } from '../../../pages/home-tela.page'; 
import { TelaProdutos } from '../../../pages/produtos-tela.page';
import { usuarioValido } from '../../../test-data/usuarios';

let homePage:HomePage;
let produtosPage: TelaProdutos;

test.describe('Usuário na página de produtos', {tag: ['@ui']} ,() => {
    
    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        produtosPage = new TelaProdutos(page);

        await test.step('Given que o visitante esteja na página de produtos', async () => {
            await produtosPage.acessarPagina();
        });
    });

    test('@AQ-TC-54: Filtrar produtos por categoria', {
            tag: ['@smoke','@regression'],
        }, async ({ page }) => {
            produtosPage = new TelaProdutos(page);
            homePage = new HomePage(page);
            //transformar locator em string
            const titulo = await produtosPage.tituloResultadoFiltro.innerText();


        await test.step('When selecionar uma categoria disponível', async () => {
            await produtosPage.selecionarCategoria();
            await expect(produtosPage.subcategoriasExibidas).toBeVisible();
            await produtosPage.selecionarSubCategoria();
        });

        await test.step('Then o sistema deve apresentar os produtos pertencentes à categoria selecionada', async () => {
            //transformar locator em string
            const titulo = await produtosPage.tituloResultadoFiltro.innerText();
            
            expect(titulo.toLowerCase()).toContain(produtosPage.categoriaSelecionada.toLowerCase());

        });

    });

    test('@AQ-TC-56: Filtrar produtos por marca', {
        tag: ['@smoke','@regression'],
    }, async ({ page }) => {

        await test.step('When selecionar uma marca disponível', async () => {
            await produtosPage.selecionarMarca();
        });

        await test.step('Then o sistema deve apresentar os produtos pertencentes à marca selecionada', async () => {
            //transformar locator em string
            const titulo = await produtosPage.tituloResultadoFiltro.innerText();
            expect(titulo.toLowerCase()).toContain(produtosPage.marcaSelecionada.toLowerCase());
        });

    });

});

test.describe('Usuário com filtro aplicado', { tag: ['@ui'] }, () => {

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        produtosPage = new TelaProdutos(page);

        await produtosPage.acessarPagina();
    });

    test('@AQ-TC-57: Alterar o filtro de categoria aplicado', {
        tag: ['@regression'],
    }, async ({ page }) => {

        await test.step('Given que o visitante esteja visualizando produtos de uma categoria', async () => {
            await produtosPage.acessarPagina();
            await produtosPage.selecionarCategoria();
            await produtosPage.selecionarSubCategoria();
        });

        await test.step('When selecionar outra categoria disponível', async () => {
            await produtosPage.selecionarCategoria(1);
            await expect(produtosPage.subcategoriasExibidas).toBeVisible();
            await produtosPage.selecionarSubCategoria();
        });

        await test.step('Then o sistema deve apresentar os produtos correspondentes à nova categoria selecionada', async () => {

        });

    });

    test('@AQ-TC-58: Alterar a marca selecionada', {
        tag: ['@regression'],
    }, async ({ page }) => {

        await test.step('Given que o visitante esteja visualizando produtos de uma marca', async () => {
            await produtosPage.selecionarMarca();
        });

        await test.step('When selecionar outra marca disponível', async () => {
            await produtosPage.selecionarMarca(1);
        });

        await test.step('Then o sistema deve apresentar os produtos correspondentes à nova marca selecionada', async () => {
            const titulo = await produtosPage.tituloResultadoFiltro.innerText();

            expect(titulo.toLowerCase()).toContain(produtosPage.marcaSelecionada.toLowerCase());
        });

    });

});