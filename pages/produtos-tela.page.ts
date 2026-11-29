import { Page, Locator, expect, test } from '@playwright/test';
import { Menu } from '../components/menu.component';

export class TelaProdutos {
    page:Page;
    menu:Menu;
    produtoUm:Locator;
    emptyCart: Locator;
    titulo: Locator;
    listaProdutos: Locator;
    produtos: Locator;
    viewProduct: Locator;
    continuarComprando: Locator;

    //metodo privado de organização
    availability!: Locator;
    condition!: Locator;
    brand!: Locator;
    nomeProduto!: Locator;
    precoProduto!: Locator;

    //metodo privado de organização
    writeReview!: Locator;
    nomeAvaliacao!:Locator;
    emailAvaliacao!:Locator;
    reviewAvaliacao!:Locator;
    submitButton!:Locator;
    confirmacaoAvaliacao!:Locator;
    
    //metodo privado de organização
    categoria!:Locator;
    categoriaSelecionada!:string;
    subcategoriasExibidas!:Locator;
    subcategoria!: Locator;
    tituloResultadoFiltro!: Locator;
    todasCategorias!: Locator;
    marca!: Locator;
    marcaSelecionada!: string;  
    todasMarcas!: Locator;
    campoPesquisa!:Locator;
    botaoPesquisar!:Locator;



    constructor(page: Page) {
        this.page = page;
        this.menu = new Menu(page);
        this.continuarComprando = this.page.getByRole('button', {name: 'Continue Shopping'});
        this.produtoUm = this.page.locator('a[data-product-id="1"]').first();
        this.emptyCart = this.page.getByText('Cart is empty!');
        this.titulo = this.page.getByRole('heading', { name: 'All Products' });
        this.listaProdutos = this.page.locator('.features_items');
        this.produtos = this.page.locator('.product-image-wrapper');
        this.viewProduct = this.page.getByRole('link', { name: 'View Product' }).first();
        
        //metodo privado para organização
        this.inicializarLocatorsDetalhes();  
        this.inicializarLocatorsAvaliacao();
        this.inicializarLocatorsCategorias();
        this.inicializarLocatorsMarcas();
        this.inicializarLocatorsBuscador()
    }

    async acessarPagina() {
        await this.page.goto('https://automationexercise.com/products', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await this.verificarBloqueioAntiBot();

        await expect(this.listaProdutos).toBeVisible({ timeout: 20000 });
    }

    async verificarBloqueioAntiBot() {
        const bloqueio = this.page.getByText(
            'Please wait while your request is being verified...',
            { exact: true }
        );

        if (await bloqueio.isVisible({ timeout: 5000 }).catch(() => false)) {
            test.skip(true, 'Bloqueio anti-bot do Automation Exercise.');
        }
    }

    async adicionarProduto(){
        await this.produtoUm.scrollIntoViewIfNeeded();
        await this.produtoUm.click();
    }
    
    async fecharModalAdicaoCarrinho() {
        await this.continuarComprando.click();
        await this.page.locator('#cartModal').waitFor({ state: 'hidden' });
    }

    async visualizarProduto() {
        await this.viewProduct.click();
        await this.page.waitForURL(/product_details/);
        await expect(this.nomeProduto).toBeVisible();
    }


    //locators separados em métodos privados - estudo
    private inicializarLocatorsDetalhes() {
        this.availability = this.page.locator('.product-information').getByText('Availability:');
        this.condition = this.page.locator('.product-information').getByText('Condition:');
        this.brand = this.page.locator('.product-information').getByText('Brand:');
        this.nomeProduto = this.page.locator('.product-information h2');
        this.precoProduto = this.page.locator('.product-information > span > span')
    }

    
    //avaliacao
    private inicializarLocatorsAvaliacao() {
        //review
        this.writeReview = this.page.getByRole('link', { name: 'Write Your Review' });
        this.nomeAvaliacao = this.page.getByPlaceholder('Your Name');
        this.emailAvaliacao = this.page.getByPlaceholder('Email Address').first();
        this.reviewAvaliacao = this.page.getByPlaceholder('Add Review Here!');
        this.submitButton = this.page.getByRole('button', { name: 'Submit' });
        this.confirmacaoAvaliacao = this.page.getByText('Thank you for your review.');
    }

    async inserirNomeAvaliacao(nome:string){
        await this.nomeAvaliacao.fill(nome);
    }

    async inserirEmailAvaliacao(email:string){
        await this.emailAvaliacao.fill(email);
    }

    async inserirTextoAvaliacao(texto:string){
        await this.reviewAvaliacao.fill(texto);    
    }

    async submeterAvaliacao() {
    await this.submitButton.click();
    }

    //categorias
    private inicializarLocatorsCategorias() {
        this.todasCategorias = this.page.locator('.panel.panel-default');
        this.categoria = this.todasCategorias.first();

        this.subcategoriasExibidas = this.categoria.locator('.panel-collapse');
        this.subcategoria = this.subcategoriasExibidas.locator('a').first();

        this.tituloResultadoFiltro = this.page.locator('h2.title');
    }

    async selecionarCategoria(indice: number = 0) {
        const categoriaSelecionada = this.todasCategorias.nth(indice);

        const categoria = categoriaSelecionada.locator('.panel-heading a');

        this.categoriaSelecionada = await categoria.innerText();

        this.subcategoriasExibidas = categoriaSelecionada.locator('.panel-collapse');
        this.subcategoria = this.subcategoriasExibidas.locator('a').first();

        await categoria.click();
    }

    async selecionarSubCategoria(){
        await this.subcategoria.click();
    }

    //marcas
    private inicializarLocatorsMarcas() {
        this.todasMarcas = this.page.locator('.brands-name li a');
        this.marca = this.todasMarcas.first();
    }

    async selecionarMarca(indice: number = 0) {
        this.marca = this.todasMarcas.nth(indice);

        this.marcaSelecionada = (await this.marca.textContent() ?? '')
        .replace(/\(\d+\)/, '')
        .trim();

        await this.marca.click();
    }

    //buscador
    private inicializarLocatorsBuscador() {
        this.campoPesquisa = this.page.locator('#search_product');
        this.botaoPesquisar = this.page.locator('#submit_search');
    }

    //pesquisar
    async pesquisarProduto(nomeProduto: string) {
        await this.campoPesquisa.fill(nomeProduto);
    }

    async acionarPesquisa() {
        await this.botaoPesquisar.click();
    }
    
}
