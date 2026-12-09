---
name: escrever-cenarios-gherkin
description: Gera cenários em Gherkin a partir de uma user story com critérios de aceitação. Use quando o usuário pedir para gerar cenários dessa story, escrever os casos de teste ou criar o BDD de uma funcionalidade.
---

# Escrever cenários Gherkin

## 1. O que receber

Antes de gerar os cenários, confirme que você recebeu:

1. O código e o nome da user story, e o código e o nome do requisito (usado como Feature).
2. Os critérios de aceitação da user story.
3. Os detalhes do que será testado:
   - Teste de interface: os detalhes do site, como telas, campos, botões e o texto exato das mensagens que o site exibe (como a confirmação de uma inscrição).
     - Mensagens nativas do navegador (como campo obrigatório ou e-mail inválido): não peça o texto, pois ele muda conforme o navegador. Descreva de forma genérica, como "o navegador exibe a mensagem nativa de campo obrigatório".
   - Teste de API: o método da requisição, o endpoint, os parâmetros obrigatórios e a resposta esperada.

Se faltar alguma dessas informações, reúna tudo o que falta e pergunte de uma só vez, antes de gerar os cenários. Não invente.

## 2. Padrão de escrita

### Regras gerais
1. O título começa com `[UI]` ou `[API]`, seguido da descrição do cenário.
2. Logo abaixo ficam duas tags: a tag da story, com o código recebido (como `@AQ-2`) e a do requisito (como `@AQ-REQ-1`).
3. A `Feature` é o nome do requisito.
4. A linha `Scenario` repete o título, sem o prefixo `[UI]` ou `[API]`.
5. As palavras-chave do Gherkin ficam em inglês, e o restante em português.
6. `Given` descreve uma situação inicial antes da ação. `When` é a ação que a pessoa faz. `And` continua o passo anterior, sem repetir a palavra-chave. `Then` traz o resultado esperado.
7. `Given`, `When` e `Then` aparecem uma vez cada, e os passos extras do mesmo tipo entram com `And`. 

### Por tipo de teste
1. Interface: `Given` é um lugar, `When` são as ações do visitante e `Then` é o que ele vê na tela. 
2. API: `Given` é um dado, `When` é uma requisição a um endpoint e `Then` confere status, `responseCode` e mensagem.

## 3. Exemplos

Os exemplos abaixo mostram o formato esperado. Use-os como modelo de estrutura, sem copiar os valores (códigos, nomes e textos).

### Exemplo de UI
```gherkin
[UI] Cadastro bem-sucedido com campos obrigatórios
@AQ-2
@AQ-REQ-1
Feature: Cadastrar novo usuário
Scenario: Cadastro bem-sucedido com campos obrigatórios
Given que o visitante se encontra na segunda tela de cadastro
When o visitante preenche os demais campos obrigatórios com dados válidos
And clica no botão "Criar conta"
Then o sistema direciona o usuário cadastrado para uma tela de confirmação
```

### Exemplo de API
```gherkin
[API] Cadastro bem-sucedido com parâmetros obrigatórios
@AQ-2
@AQ-REQ-1
Feature: Cadastrar novo usuário
Scenario: Cadastro bem-sucedido com parâmetros obrigatórios
Given que existem dados válidos para um novo usuário
When enviar uma requisição POST para "/api/createAccount" com todos os parâmetros obrigatórios
Then a resposta deve ter status HTTP 201
And o responseCode deve ser 201
And a mensagem deve ser "User created!"
```

## 4. O que devolver

- Devolva os cenários em Gherkin, só em texto, no formato dos exemplos.
- Não cadastre no BesTest, não crie arquivos e não escreva código de automação. A automação é uma etapa posterior feita depois da revisão do usuário.
- Ao final, em uma lista separada dos cenários, para cada critério de aceitação da story, indique os cenários que o cobrem. Se nenhum cenário cobrir um critério, informe que ele não foi coberto.