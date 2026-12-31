## Automação de Testes de API com JEST (JavaScript Testing)

![API Tests](https://github.com/horadoqa/teste-api-jest/actions/workflows/api-tests.yml/badge.svg)

Projeto de automação de testes de API REST desenvolvido com JavaScript, Node.js, Jest e Fetch API, utilizando a plataforma [ServeRest.dev](https://serverest.dev/) como ambiente de testes.

O objetivo é validar os principais comportamentos de uma API por meio de testes automatizados, garantindo a integridade das operações HTTP, os códigos de resposta e os dados retornados pelos endpoints.

## O que é Jest?

O [Jest](https://jestjs.io/) é um framework de testes automatizados para JavaScript e TypeScript.

Ele permite testar funções, componentes e funcionalidades de uma aplicação para verificar se estão funcionando como esperado.

É muito utilizado em projetos com:

- JavaScript e TypeScript.
- React.
- Node.js.
- Aplicações web e APIs.


## Objetivo do projeto

Desenvolver uma estrutura de testes automatizados para validar operações CRUD (Create, Read, Update e Delete) de usuários, aplicando boas práticas de qualidade de software e automação de testes de API.

## Tecnologias utilizadas

| Tecnologia | Descrição |
|---|---|
| JavaScript | Linguagem utilizada no desenvolvimento dos testes. |
| Node.js | Ambiente de execução JavaScript. |
| Jest | Framework de testes automatizados. |
| Fetch API | Cliente HTTP para realizar requisições. |
| ServeRest | API REST utilizada como ambiente de testes. |
| Git e GitHub | Versionamento e hospedagem do projeto. |

## Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- Node.js (https://nodejs.org/)
- npm (gerenciador de pacotes instalado junto com o Node.js)
- Git (https://git-scm.com/) (opcional, para clonar o projeto)

Para verificar as versões instaladas:

```bash
node -v
npm -v
```

## Estrutura do projeto

```bash
testes-api-jest/
│
├── .github
│   └── workflows
│       └── api-tests.yml
│
├── tests/
│   └── usuarios.test.js
│
├── node_modules/
│
├── package.json
├── package-lock.json
└── README.md
```

## Instalação e configuração

1. Clone o repositório

```bash
git clone git@github.com:horadoqa/teste-api-jest.git
```

2. Acesse a pasta do projeto

```bash
cd teste-api-jest
```

3. Instale as dependências

```bash
npm install
```

4. Configure o Jest

Caso ainda não esteja instalado:

```bash
npm install --save-dev jest
```

No arquivo package.json, configure o script de execução:

```json
"scripts": {
  "test": "jest --runInBand"
}
```

O projeto utiliza a Fetch API nativa do Node.js, portanto não necessita de bibliotecas adicionais para realizar requisições HTTP em versões compatíveis do Node.js.

## Cenários de testes automatizados

O projeto contempla o fluxo CRUD completo de usuários.

1. CREATE – Cadastro de usuário

    Método: POST

    Endpoint: /usuarios

    Validações realizadas:

    - Verifica se o usuário foi cadastrado com sucesso.
    - Valida o status HTTP 201.
    - Verifica a mensagem de sucesso.
    - Valida a geração do identificador _id.
    - Confirma os dados retornados pela API.

2. READ – Consulta de usuários

    Método: GET

    Endpoints:

    - /usuarios
    - /usuarios/{_id}

    Validações realizadas:

    - Verifica se a listagem retorna status HTTP 200.
    - Valida a existência da propriedade usuarios.
    - Verifica se o retorno é uma lista.
    - Consulta um usuário específico pelo identificador.
    - Valida os dados retornados.

3. UPDATE – Atualização de usuário

    Método: PUT

    Endpoint: /usuarios/{_id}

    Validações realizadas:

    - Atualiza os dados do usuário cadastrado.
    - Verifica o status HTTP 200.
    - Valida a mensagem de sucesso.
    - Realiza uma nova consulta para confirmar a atualização.

4. DELETE – Exclusão de usuário

    Método: DELETE

    Endpoint: /usuarios/{_id}

    Validações realizadas:

    - Exclui o usuário criado durante o teste.
    - Verifica o status HTTP 200.
    - Valida a mensagem de exclusão.
    - Realiza uma consulta posterior para verificar se o registro foi removido.

## Executando os testes

Para executar todos os testes automatizados:

```bash
npm test
```

O Jest executará os cenários definidos no arquivo usuarios.test.js, apresentando os resultados de aprovação ou falha no terminal.

## Resultado esperado

O fluxo de testes contempla oito validações automatizadas:

``````bash
npm test

> jest@1.0.0 test
> jest

  console.log
    Usuário cadastrado: jSINf5Zi7SRUMwAz

      at Object.log (api.test.js:51:13)

 PASS  ./api.test.js (5.509 s)
  CRUD de Usuários - ServeRest
    ✓ GET - Verifica se a API retorna status 200 (1065 ms)
    ✓ POST - Deve cadastrar um novo usuário e retornar status 201 (842 ms)
    ✓ GET - Deve listar todos os usuários e retornar status 200 (877 ms)
    ✓ GET - Deve consultar um usuário pelo ID e retornar status 200 (189 ms)
    ✓ PUT - Deve atualizar os dados do usuário e retornar status 200 (178 ms)
    ✓ GET - Deve validar os dados atualizados e retornar status 200 (168 ms)
    ✓ DELETE - Deve excluir o usuário cadastrado e retornar status 200 (169 ms)
    ✓ GET - Deve retornar erro ao consultar usuário excluído e retornar status 400 (172 ms)

Test Suites: 1 passed, 1 total
Tests:       8 passed, 8 total
Snapshots:   0 total
Time:        6.388 s
Ran all test suites.
``````

Os resultados acima representam os códigos esperados para os cenários implementados, não uma execução efetivamente realizada.

## Fluxo de execução


```mermaid
flowchart TD
    A([Início]) --> B[POST - CREATE]
    B --> C[Cadastrar novo usuário]
    C --> D{Status HTTP 201?}

    D -->|Sim| E[Armazenar ID do usuário]
    D -->|Não| X([Falha no teste])

    E --> F[GET - READ]
    F --> G[Listar todos os usuários]
    G --> H{Status HTTP 200?}

    H -->|Sim| I[GET - Consultar usuário por ID]
    H -->|Não| X

    I --> J{Dados do usuário corretos?}
    J -->|Sim| K[PUT - UPDATE]
    J -->|Não| X

    K --> L[Atualizar dados do usuário]
    L --> M{Status HTTP 200?}

    M -->|Sim| N[GET - Validar atualização]
    M -->|Não| X

    N --> O{Dados atualizados corretamente?}
    O -->|Sim| P[DELETE - Excluir usuário]
    O -->|Não| X

    P --> Q{Status HTTP 200?}
    Q -->|Sim| R[GET - Consultar usuário excluído]
    Q -->|Não| X

    R --> S{Status HTTP 400?}
    S -->|Sim| T([Todos os testes passaram])
    S -->|Não| X

    style A fill:#2563eb,color:#fff
    style T fill:#16a34a,color:#fff
    style X fill:#dc2626,color:#fff
```

## Boas práticas aplicadas

- Utilização de async/await para operações assíncronas.
- Utilização de expect() para validação dos resultados.
- Geração dinâmica de e-mails para evitar conflitos de cadastro.
- Reutilização do identificador do usuário entre as operações CRUD.
- Validação dos códigos de resposta HTTP.
- Validação das mensagens e propriedades retornadas pela API.
- Organização dos testes utilizando describe() e test().
- Execução sequencial para respeitar a dependência entre os cenários.

## Melhorias futuras

Como evolução do projeto, estão previstas as seguintes implementações:

- [ ]Separação dos testes por funcionalidades.
- [ ]Implementação de testes positivos e negativos.
- [ ]Validação de contratos e schemas JSON.
- [ ]Testes de autenticação e autorização com Bearer Token.
- [ ]Gerenciamento de massa de dados.
- [ ]Configuração de variáveis de ambiente.
- [ ]Implementação de relatórios HTML.
- [ ]Integração contínua com GitHub Actions.
- [ ]Implementação de testes de desempenho.

## Referências

- Jest – Documentação oficial (https://jestjs.io/docs/getting-started)
- Node.js – Documentação oficial (https://nodejs.org/docs/latest/api/)
- ServeRest – API para testes (https://serverest.dev/)
- ServeRest – Repositório GitHub (https://github.com/ServeRest/ServeRest)

## Sobre o projeto

Este projeto foi desenvolvido com foco no aprendizado e na aplicação prática de Quality Assurance (QA), automação de testes de API REST e validação de serviços utilizando JavaScript.

- Tecnologias: JavaScript | Node.js | Jest | Fetch API | API REST
- Categoria: API Testing | Test Automation | Quality Assurance

## Sugestões para deixar seu GitHub ainda mais profissional

Recomendo três melhorias para a apresentação do repositório:

1. Adicionar um GIF ou imagem da execução dos testes: demonstra visualmente a automação funcionando.
2. Adicionar badges no README: identificação das tecnologias e do status do projeto.
3. Adicionar GitHub Actions: executar os testes automaticamente a cada novo push ou pull request.

Um detalhe importante: no código atual, os testes compartilham o mesmo usuário e dependem da ordem de execução. Isso funciona para esse fluxo sequencial, mas uma evolução profissional seria implementar preparação e limpeza de dados com beforeAll e afterAll, além de garantir a limpeza mesmo quando algum teste falhar.