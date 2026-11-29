# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: catalogo-de-produtos/AQ-12/avaliar-produtos.spec.ts >> Avaliar produtos - UI >> @AQ-TC-59: Acessar a página de produtos
- Location: tests/catalogo-de-produtos/AQ-12/avaliar-produtos.spec.ts:11:9

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'View Product' }).first()
    7 × waiting for "https://automationexercise.com/products" navigation to finish...
      - navigated to "https://automationexercise.com/products"

```

# Page snapshot

```yaml
- generic [active] [ref=f11e1]: Please wait while your request is being verified...
```

# Test source

```ts
  1   | import { Page, Locator, expect } from '@playwright/test';
  2   | import { Menu } from '../components/menu.component';
  3   | 
  4   | export class TelaProdutos {
  5   |     page:Page;
  6   |     menu:Menu;
  7   |     produtoUm:Locator;
  8   |     emptyCart: Locator;
  9   |     titulo: Locator;
  10  |     listaProdutos: Locator;
  11  |     produtos: Locator;
  12  |     viewProduct: Locator;
  13  |     continuarComprando: Locator;
  14  | 
  15  |     //metodo privado de organização
  16  |     availability!: Locator;
  17  |     condition!: Locator;
  18  |     brand!: Locator;
  19  |     nomeProduto!: Locator;
  20  |     precoProduto!: Locator;
  21  | 
  22  |     //metodo privado de organização
  23  |     writeReview!: Locator;
  24  |     nomeAvaliacao!:Locator;
  25  |     emailAvaliacao!:Locator;
  26  |     reviewAvaliacao!:Locator;
  27  |     submitButton!:Locator;
  28  |     confirmacaoAvaliacao!:Locator;
  29  |     
  30  |     //metodo privado de organização
  31  |     categoria!:Locator;
  32  |     categoriaSelecionada!:string;
  33  |     subcategoriasExibidas!:Locator;
  34  |     subcategoria!: Locator;
  35  |     tituloResultadoFiltro!: Locator;
  36  |     todasCategorias!: Locator;
  37  |     marca!: Locator;
  38  |     marcaSelecionada!: string;  
  39  |     todasMarcas!: Locator;
  40  |     campoPesquisa!:Locator;
  41  |     botaoPesquisar!:Locator;
  42  | 
  43  | 
  44  | 
  45  |     constructor(page: Page) {
  46  |         this.page = page;
  47  |         this.menu = new Menu(page);
  48  |         this.continuarComprando = this.page.getByRole('button', {name: 'Continue Shopping'});
  49  |         this.produtoUm = this.page.locator('a[data-product-id="1"]').first();
  50  |         this.emptyCart = this.page.getByText('Cart is empty!');
  51  |         this.titulo = this.page.getByRole('heading', { name: 'All Products' });
  52  |         this.listaProdutos = this.page.locator('.features_items');
  53  |         this.produtos = this.page.locator('.product-image-wrapper');
  54  |         this.viewProduct = this.page.getByRole('link', { name: 'View Product' }).first();
  55  |         
  56  |         //metodo privado para organização
  57  |         this.inicializarLocatorsDetalhes();  
  58  |         this.inicializarLocatorsAvaliacao();
  59  |         this.inicializarLocatorsCategorias();
  60  |         this.inicializarLocatorsMarcas();
  61  |         this.inicializarLocatorsBuscador()
  62  |     }
  63  | 
  64  |     async acessarPagina() {
  65  |         await this.page.goto('https://automationexercise.com/products', {
  66  |             waitUntil: 'domcontentloaded',
  67  |             timeout: 60000
  68  |         });
  69  |     }
  70  | 
  71  |     async adicionarProduto(){
  72  |         await this.produtoUm.scrollIntoViewIfNeeded();
  73  |         await this.produtoUm.click();
  74  |     }
  75  |     
  76  |     async fecharModalAdicaoCarrinho() {
  77  |         await this.continuarComprando.click();
  78  |         await this.page.locator('#cartModal').waitFor({ state: 'hidden' });
  79  |     }
  80  | 
  81  |     async visualizarProduto() {
  82  | 
> 83  |         await this.viewProduct.click();
      |                                ^ Error: locator.click: Test timeout of 60000ms exceeded.
  84  | 
  85  |         await expect(this.nomeProduto).toBeVisible()
  86  |     }
  87  | 
  88  | 
  89  |     //locators separados em métodos privados - estudo
  90  |     private inicializarLocatorsDetalhes() {
  91  |         this.availability = this.page.locator('.product-information').getByText('Availability:');
  92  |         this.condition = this.page.locator('.product-information').getByText('Condition:');
  93  |         this.brand = this.page.locator('.product-information').getByText('Brand:');
  94  |         this.nomeProduto = this.page.locator('.product-information h2');
  95  |         this.precoProduto = this.page.locator('.product-information > span > span')
  96  |     }
  97  | 
  98  |     
  99  |     //avaliacao
  100 |     private inicializarLocatorsAvaliacao() {
  101 |         //review
  102 |         this.writeReview = this.page.getByRole('link', { name: 'Write Your Review' });
  103 |         this.nomeAvaliacao = this.page.getByPlaceholder('Your Name');
  104 |         this.emailAvaliacao = this.page.getByPlaceholder('Email Address').first();
  105 |         this.reviewAvaliacao = this.page.getByPlaceholder('Add Review Here!');
  106 |         this.submitButton = this.page.getByRole('button', { name: 'Submit' });
  107 |         this.confirmacaoAvaliacao = this.page.getByText('Thank you for your review.');
  108 |     }
  109 | 
  110 |     async inserirNomeAvaliacao(nome:string){
  111 |         await this.nomeAvaliacao.fill(nome);
  112 |     }
  113 | 
  114 |     async inserirEmailAvaliacao(email:string){
  115 |         await this.emailAvaliacao.fill(email);
  116 |     }
  117 | 
  118 |     async inserirTextoAvaliacao(texto:string){
  119 |         await this.reviewAvaliacao.fill(texto);    
  120 |     }
  121 | 
  122 |     async submeterAvaliacao() {
  123 |     await this.submitButton.click();
  124 |     }
  125 | 
  126 |     //categorias
  127 |     private inicializarLocatorsCategorias() {
  128 |         this.todasCategorias = this.page.locator('.panel.panel-default');
  129 |         this.categoria = this.todasCategorias.first();
  130 | 
  131 |         this.subcategoriasExibidas = this.categoria.locator('.panel-collapse');
  132 |         this.subcategoria = this.subcategoriasExibidas.locator('a').first();
  133 | 
  134 |         this.tituloResultadoFiltro = this.page.locator('h2.title');
  135 |     }
  136 | 
  137 |     async selecionarCategoria(indice: number = 0) {
  138 |         const categoriaSelecionada = this.todasCategorias.nth(indice);
  139 | 
  140 |         const categoria = categoriaSelecionada.locator('.panel-heading a');
  141 | 
  142 |         this.categoriaSelecionada = await categoria.innerText();
  143 | 
  144 |         this.subcategoriasExibidas = categoriaSelecionada.locator('.panel-collapse');
  145 |         this.subcategoria = this.subcategoriasExibidas.locator('a').first();
  146 | 
  147 |         await categoria.click();
  148 |     }
  149 | 
  150 |     async selecionarSubCategoria(){
  151 |         await this.subcategoria.click();
  152 |     }
  153 | 
  154 |     //marcas
  155 |     private inicializarLocatorsMarcas() {
  156 |         this.todasMarcas = this.page.locator('.brands-name li a');
  157 |         this.marca = this.todasMarcas.first();
  158 |     }
  159 | 
  160 |     async selecionarMarca(indice: number = 0) {
  161 |         this.marca = this.todasMarcas.nth(indice);
  162 | 
  163 |         this.marcaSelecionada = (await this.marca.textContent() ?? '')
  164 |         .replace(/\(\d+\)/, '')
  165 |         .trim();
  166 | 
  167 |         await this.marca.click();
  168 |     }
  169 | 
  170 |     //buscador
  171 |     private inicializarLocatorsBuscador() {
  172 |         this.campoPesquisa = this.page.locator('#search_product');
  173 |         this.botaoPesquisar = this.page.locator('#submit_search');
  174 |     }
  175 | 
  176 |     //pesquisar
  177 |     async pesquisarProduto(nomeProduto: string) {
  178 |         await this.campoPesquisa.fill(nomeProduto);
  179 |     }
  180 | 
  181 |     async acionarPesquisa() {
  182 |         await this.botaoPesquisar.click();
  183 |     }
```