# QA-Testing

Projeto de QA com foco em testes funcionais, gestão de testes, BDD e automação de testes Web e de API, utilizando a plataforma [Automation Exercise](https://automationexercise.com/) como aplicação sob teste.

O objetivo é demonstrar um fluxo de QA de ponta a ponta, desde a definição dos requisitos e cenários de teste até a automação, execução em CI/CD, integração com ferramentas de gestão e geração de relatórios.

## Aplicação sob teste

A aplicação utilizada no projeto é a Automation Exercise.

![Página inicial da aplicação](docs/images/HomePage.png)

## Tecnologias e ferramentas

| Tecnologia / Ferramenta | Finalidade |
|---|---|
| Jira | Gestão de épicos, histórias de usuário e acompanhamento dos testes |
| BesTest | Gestão de casos de teste e resultados de execução |
| Markdown, Git e GitHub | Documentação e versionamento |
| Gherkin | Especificação de cenários BDD |
| Postman | Testes exploratórios e validação de APIs |
| Playwright + TypeScript | Automação de testes Web e API |
| Page Object Model (POM) | Organização e reutilização de elementos e ações |
| Node.js + REST API | Desenvolvimento do script de integração com o BesTest |
| GitHub Actions | Execução automatizada em CI/CD |
| GitHub Pages | Publicação dos relatórios de execução |

## Processo de QA

O projeto segue um fluxo de trabalho que contempla:

1. Definição de épicos e histórias de usuário no Jira.
2. Criação e organização dos casos de teste no BesTest.
3. Especificação dos cenários utilizando Gherkin.
4. Elaboração da matriz de rastreabilidade entre histórias e casos de teste.
5. Testes exploratórios e validação de APIs com Postman.
6. Desenvolvimento e versionamento utilizando Git e GitHub.
7. Automação dos cenários Web e API com Playwright e TypeScript.
8. Execução local e automatizada por meio do GitHub Actions.
9. Sincronização dos resultados com o BesTest por meio de integração REST API.
10. Geração e publicação dos relatórios de execução.

### Estratégia de branches

O projeto utiliza três branches com responsabilidades distintas:

- **`dev`:** branch de desenvolvimento, onde são realizadas as implementações e ajustes.
- **`main`:** branch principal, atualizada por meio de Pull Requests a partir da `dev`. O push na `main` dispara a execução automatizada de smoke tests.
- **`relatorios`:** branch destinada ao armazenamento dos relatórios gerados pelo pipeline.

Esse fluxo mantém o desenvolvimento separado da versão principal e dos artefatos de execução.

## Estrutura do projeto

```text
QA-Testing/
├── .github/workflows/
│   └── playwright.yml
├── .postman/
│   └── resources.yaml
├── components/
│   └── menu.component.ts
├── docs/
│   └── epics/
│       └── contaeautenticacao/
│           ├── matriz-rastreabilidade.md
│           ├── stories.md
│           └── findings/
├── features/
│   ├── catalogo-produtos/
│   │   ├── avaliar-produtos.feature
│   │   ├── buscar-produtos-api.feature
│   │   ├── buscar-produtos.feature
│   │   ├── filtrar-produtos.feature
│   │   ├── visualizar-produtos-api.feature
│   │   └── visualizar-produtos.feature
│   └── conta-autenticacao/
│       ├── cadastrar_novo_usuario-api.feature
│       ├── cadastrar_novo_usuario.feature
│       ├── deletar-conta-api.feature
│       ├── deletar-conta.feature
│       ├── realizar-login-api.feature
│       ├── realizar-login.feature
│       └── realizar-logout.feature
├── fixtures/
│   └── test-fixture.ts
├── pages/
│   ├── home-tela.page.ts
│   ├── produtos-tela.page.ts
│   ├── segunda-tela-cadastro.page.ts
│   ├── tela-autenticacao.page.ts
│   └── tela-confirmacao.page.ts
├── postman/
│   ├── collections/
│   ├── environments/
│   └── globals/
├── scripts/
│   └── sincronizar-bestest.js
├── test-data/
│   └── usuarios.ts
├── tests/
│   ├── catalogo-de-produtos/
│   │   ├── AQ-9/
│   │   │   ├── visualizar-produtos-api.spec.ts
│   │   │   └── visualizar-produtos.spec.ts
│   │   ├── AQ-10/
│   │   │   └── filtrar-produtos.spec.ts
│   │   ├── AQ-11/
│   │   │   ├── buscar-produtos-api.spec.ts
│   │   │   └── buscar-produtos.spec.ts
│   │   └── AQ-12/
│   │       └── avaliar-produtos.spec.ts
│   └── conta-autenticacao/
│       ├── AQ-2/
│       │   ├── cadastro-api.spec.ts
│       │   └── cadastro.spec.ts
│       ├── AQ-3/
│       │   ├── login-api.spec.ts
│       │   └── login.spec.ts
│       ├── AQ-4/
│       │   └── logout.spec.ts
│       └── AQ-5/
│           ├── deletar-conta-api.spec.ts
│           └── deletar-conta.spec.ts
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Escopo dos testes

Os testes estão organizados por épicos, que agrupam as funcionalidades e histórias de usuário correspondentes.

| Épic | Funcionalidades cobertas |
|---|---|
| Conta e autenticação | Cadastro, login, logout e exclusão de conta |
| Catálogo de produtos | Visualização, filtros, busca e avaliação de produtos |

Cada caso de teste, originário dos critérios de aceitação de cada User Story, possui uma identificação própria (AQ-TC), permitindo relacionar os cenários automatizados às histórias de usuário e aos registros no BesTest.

## Estratégias e técnicas utilizadas

- Page Object Model (POM) para separar a interação com a interface da lógica dos testes.
- Fixtures para compartilhar configurações e comportamentos entre os testes, incluindo o tratamento de anúncios que podem interferir na automação.
- Testes parametrizados e reutilização de dados.
- Validação de elementos, navegação e respostas HTTP.
- Separação entre testes de interface (UI) e testes de API.
- Organização por tags, como `@smoke`, `@regression`, `@ui` e `@api`.
- Utilização de variáveis de ambiente e secrets para proteger dados sensíveis.
- Execução em diferentes navegadores: Chromium, Firefox e WebKit.

## Execução dos testes

### Execução local

Instalação das dependências e navegadores:

```bash
npm install
npx playwright install
```

Executar todos os testes:

```bash
npx playwright test
```

Executar somente os testes de smoke:

```bash
npx playwright test --grep "@smoke"
```

### Execução por módulo no GitHub Actions

O workflow permite selecionar manualmente o conjunto de testes que será executado, evitando a necessidade de executar toda a suíte quando o objetivo é validar apenas uma parte do projeto.

As opções contemplam:

- Execução completa.
- Execução da suíte de smoke.
- Execução por épico.
- Execução por história de usuário.
- Execução específica de testes de API.

![Seleção dos módulos de execução no GitHub Actions](docs/images/GitHubActions.png)

## Integração com BesTest

O projeto possui um script de integração com a API REST do BesTest (`scripts/sincronizar-bestest.js`), responsável por sincronizar os resultados das execuções automatizadas.

O processo contempla:

- Leitura dos resultados gerados pelo Playwright em JSON.
- Identificação dos casos de teste por seus respectivos IDs (AQ-TC).
- Consolidação dos resultados de testes executados em diferentes navegadores, evitando registros duplicados.
- Associação das execuções aos ciclos correspondentes.
- Atualização dos resultados e comentários por meio da API REST.
- Controle de concorrência utilizando ETag e `If-Match`, evitando atualizações desnecessárias.

A classificação consolidada considera os seguintes critérios:

| Condição | Resultado |
|---|---|
| Pelo menos uma execução falhou | FAILED |
| Todas as execuções passaram | PASSED |
| Todas as execuções foram ignoradas | SKIPPED |
| Combinação de testes aprovados e ignorados | BLOCKED |

O token de acesso é armazenado localmente em `.env` e, no GitHub Actions, em um secret (`BESTEST_API_TOKEN`).

A sincronização é executada mesmo quando há falhas nos testes, permitindo registrar os resultados no BesTest sem ocultar o status final do workflow.

![Dashboard Bestest Jira](docs/images/JiraBestestDashboard.png)

## Relatórios e evidências

Os testes geram relatórios HTML e resultados em JSON. Os relatórios são disponibilizados por meio do GitHub Pages, permitindo consultar as execuções realizadas pelo pipeline.

## Findings

Durante a execução dos testes exploratórios e automatizados, foram identificadas inconsistências entre o comportamento observado e o comportamento esperado da aplicação.

Os findings são documentados com o contexto, o cenário relacionado, o comportamento esperado e o comportamento obtido, acompanhados de evidências.

### Finding — Resultado de busca por Dress apresenta produto cuja correspondência está apenas na categoria

**Caso de teste relacionado:** AQ-TC-43 — Realizar uma nova pesquisa após uma pesquisa anterior.

**Contexto:** Durante a validação da funcionalidade de busca de produtos, foi realizada uma pesquisa utilizando o termo `Dress`.

**Comportamento observado:** Entre os resultados retornados, foi identificado o produto `Sleeves Top and Short - Blue & Pink`. Embora o nome do produto não contenha o termo pesquisado, sua categoria é `Kids > Dress`.

**Comportamento esperado:** Os resultados da pesquisa deveriam apresentar correspondência com o termo informado no nome do produto, conforme o objetivo do cenário de busca.

**Possível inconsistência:** O resultado sugere que a busca também considera a categoria do produto, mesmo quando o nome não contém o termo pesquisado. A situação foi registrada para evidenciar a diferença entre o critério esperado no cenário e o comportamento observado.

**Evidências:**

- Captura da pesquisa com o termo `Dress` e o resultado `Sleeves Top and Short - Blue & Pink`.
- Captura da categoria do produto, exibindo `Kids > Dress`.

![Evidência do resultado de busca por Dress](docs/images/FindingDress.png)

## Limitações conhecidas

Durante as execuções dos testes de interface no GitHub Actions, foi identificada uma limitação relacionada à proteção automática da própria aplicação Automation Exercise.

Em algumas execuções, ao acessar a página de produtos, a aplicação apresenta uma tela de verificação com a mensagem:

```text
Please wait while your request is being verified...
```

Essa verificação é um mecanismo externo de proteção contra acessos automatizados. Como o GitHub Actions executa os testes em um ambiente de CI, a aplicação pode interpretar essas requisições como tráfego automatizado e exigir uma validação antes de liberar o conteúdo da página.

Quando isso acontece, a lista de produtos não é carregada. Consequentemente, os elementos esperados pelos testes, como os links de visualização dos produtos, não ficam disponíveis. Isso pode provocar falhas por timeout que não representam necessariamente um defeito nos seletores ou na implementação da automação.

Para evitar que uma limitação externa seja registrada incorretamente como uma aprovação ou como uma falha funcional do produto, foi implementado um tratamento que identifica a mensagem de verificação e marca o teste afetado como `skipped`.

Dessa forma, o resultado preserva a distinção entre um teste efetivamente executado e uma execução impedida por uma condição externa. Os testes de API não dependem do carregamento dessa página e não são afetados por esse tratamento.

![Página de produtos](docs/images/ProductsPage.png)

## Organização das branches

- `dev`: desenvolvimento e integração das alterações.
- `main`: versão principal do projeto, atualizada por Pull Requests e utilizada como gatilho para a execução de smoke tests.
- `relatorios`: armazenamento dos relatórios gerados pelo pipeline.