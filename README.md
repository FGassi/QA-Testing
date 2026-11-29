# Armazenamento de Relatórios

Esta branch é destinada exclusivamente ao armazenamento dos relatórios HTML gerados pelo pipeline de CI/CD do GitHub Actions, mantendo os artefatos de execução separados do código-fonte.

## Organização dos relatórios

Os relatórios são organizados de acordo com o tipo de execução, Epic e User Story:

```text
reports/
├── Smoke-tests/
├── All-tests/
├── conta-autenticacao/
│   ├── Epic/
│   ├── AQ-2/
│   │   └── API/
│   ├── AQ-3/
│   │   └── API/
│   ├── AQ-4/
│   └── AQ-5/
└── catalogo-de-produtos/
    ├── Epic/
    ├── AQ-9/
    │   └── API/
    ├── AQ-10/
    ├── AQ-11/
    │   └── API/
    └── AQ-12/
```

Cada diretório corresponde a uma categoria de execução:

- **Smoke-tests:** testes Smoke executados automaticamente a cada push na branch `main` ou por execução manual.
- **All-tests:** execução de todos os testes automatizados.
- **conta-autenticacao/Epic:** execução de todos os testes pertencentes à Epic Conta e autenticação.
- **AQ-2 a AQ-5:** relatórios das respectivas User Stories, separados por UI e API quando aplicável.
- **catalogo-de-produtos/Epic:** execução de todos os testes pertencentes à Epic Catálogo de produtos.
- **AQ-9 a AQ-12:** relatórios das respectivas User Stories, separados por UI e API quando aplicável.
- **Relatórios com erro 404:** relatórios que estão pendentes de execução. Dessa forma, seus respectivos testes não foram iniciados.

## Relatórios publicados

Os relatórios HTML podem ser acessados diretamente pelo GitHub Pages.

### Execuções gerais

| Categoria | Relatório |
|---|---|
| Todos os testes | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/All-tests/index.html) |
| Testes Smoke | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/Smoke-tests/index.html) |

### Epic — Conta e autenticação

| Categoria | Relatório |
|---|---|
| Epic completa | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/conta-autenticacao/Epic/index.html) |
| AQ-2 — UI | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/conta-autenticacao/AQ-2/index.html) |
| AQ-2 — API | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/conta-autenticacao/AQ-2/API/index.html) |
| AQ-3 — UI | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/conta-autenticacao/AQ-3/index.html) |
| AQ-3 — API | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/conta-autenticacao/AQ-3/API/index.html) |
| AQ-4 — UI | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/conta-autenticacao/AQ-4/index.html) |
| AQ-5 — UI | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/conta-autenticacao/AQ-5/index.html) |
| AQ-5 — API | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/conta-autenticacao/AQ-5/API/index.html) |

### Epic — Catálogo de produtos

| Categoria | Relatório |
|---|---|
| Epic completa | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/catalogo-de-produtos/Epic/index.html) |
| AQ-9 — UI | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/catalogo-de-produtos/AQ-9/index.html) |
| AQ-9 — API | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/catalogo-de-produtos/AQ-9/API/index.html) |
| AQ-10 — UI | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/catalogo-de-produtos/AQ-10/index.html) |
| AQ-11 — UI | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/catalogo-de-produtos/AQ-11/index.html) |
| AQ-11 — API | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/catalogo-de-produtos/AQ-11/API/index.html) |
| AQ-12 — UI | [Visualizar relatório](https://fgassi.github.io/QA-Testing/reports/catalogo-de-produtos/AQ-12/index.html) |

## Atualização dos relatórios

Após cada execução do workflow, o relatório HTML correspondente à seleção realizada é atualizado automaticamente.

As execuções podem ser iniciadas de duas maneiras:

- **Automática:** execução dos testes Smoke a cada push na branch `main`.
- **Manual:** execução pelo GitHub Actions, permitindo selecionar todos os testes, Smoke, Epic, User Story ou testes de API, conforme as opções disponíveis no workflow.

Somente o relatório da categoria executada é substituído. Os relatórios das demais categorias são preservados, mantendo disponível o resultado mais recente de cada tipo de execução.

Mesmo quando algum teste falha, o workflow está configurado para gerar e publicar o relatório da execução, permitindo consultar os resultados e as evidências.

## Publicação

Os relatórios são publicados pelo GitHub Pages a partir desta branch, permitindo a consulta dos resultados diretamente pelo navegador.

A branch `relatorios` mantém os artefatos gerados pelo pipeline independentes do código-fonte, evitando que os relatórios sejam armazenados junto aos arquivos de desenvolvimento do projeto.