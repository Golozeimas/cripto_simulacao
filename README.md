# DevCripto

Aplicação web desenvolvida em **React + TypeScript + Vite** para consulta e acompanhamento de cotações de criptomoedas em tempo real utilizando a **API CoinCap v3**.

<p align="center">
  <img src="cripto_simulacao/src/assets/devcripto-logo.png" alt="Logo DevCripto" width="220" />
</p>

## Funcionalidades

- **Listagem de criptomoedas (`/`)**: tabela responsiva (adaptada em cards no mobile) com ícone, nome, símbolo, valor de mercado, preço em USD, volume em 24h (formato compacto) e variação percentual das últimas 24h com destaque visual para alta e baixa.
- **Busca direta**: campo de pesquisa para acessar rapidamente a página de detalhes de uma moeda pelo seu identificador (ex.: `bitcoin`, `ethereum`).
- **Paginação incremental**: botão **Carregar mais** que amplia a lista de 10 em 10 moedas.
- **Detalhes da moeda (`/detail/:cripto`)**: tela dedicada com badge de ranking, preço atual formatado, valor de mercado, volume 24h, variação 24h e botão para retornar à listagem. Em caso de moeda inválida ou erro na requisição, redireciona automaticamente para a página inicial.
- **Feedback de carregamento**: telas de loading com spinner animado durante o consumo da API.
- **Página 404 (`*`)**: tratamento de rotas inexistentes com link de retorno para a home.

## Tecnologias

- [React 19](https://react.dev/) + React Compiler (`babel-plugin-react-compiler`)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [React Router DOM](https://reactrouter.com/)
- [React Icons](https://react-icons.github.io/react-icons/)
- **CSS Modules** (tema escuro e layout responsivo)
- [Oxlint](https://oxc.rs/docs/guide/usage/linter)
- [CoinCap API v3](https://coincap.io/)

## Rotas da aplicação

| Rota | Página | Descrição |
| --- | --- | --- |
| `/` | `Home` | Lista de criptomoedas, busca e botão "Carregar mais" |
| `/detail/:cripto` | `Detail` | Detalhes e métricas formatadas de uma moeda específica |
| `*` | `Erro404` | Página exibida para endereços não encontrados |

## Estrutura do projeto

```text
cripto_simulacao/
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── assets/
    │   └── devcripto-logo.png
    ├── components/
    │   ├── Header/
    │   │   ├── Header.tsx
    │   │   └── header.module.css
    │   └── Layout/
    │       └── Layout.tsx
    ├── pages/
    │   ├── home/
    │   │   ├── Home.tsx
    │   │   └── home.module.css
    │   ├── detail/
    │   │   ├── Detail.tsx
    │   │   └── detail.module.css
    │   └── error/
    │       ├── Erro404.tsx
    │       └── erro.module.css
    └── routes/
        └── router.tsx
```

## Como executar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 20+ recomendada)
- [pnpm](https://pnpm.io/) (ou `npm`)

### Passo a passo

1. Clone o repositório:

```bash
git clone https://github.com/Golozeimas/cipto_simulacao.git
```

2. Acesse a pasta da aplicação:

```bash
cd cipto_simulacao/cripto_simulacao
```

3. Instale as dependências:

```bash
pnpm install
```

4. Configure a chave da API CoinCap criando o arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

Preencha a variável `VITE_COINCAP_API_KEY` no arquivo `cripto_simulacao/.env` com a sua chave da [CoinCap](https://coincap.io/).

5. Inicie o servidor de desenvolvimento:

```bash
pnpm dev
```

6. Acesse o endereço exibido no terminal (geralmente `http://localhost:5173`).

## Scripts disponíveis

Execute os comandos dentro de `cripto_simulacao/`:

| Comando | Descrição |
| --- | --- |
| `pnpm dev` | Inicia o servidor de desenvolvimento com HMR |
| `pnpm build` | Executa a checagem de tipos (`tsc -b`) e gera o build de produção (`vite build`) |
| `pnpm preview` | Pré-visualiza localmente o build gerado |
| `pnpm lint` | Executa a análise estática de código com `oxlint` |

## Observações sobre a API

Os dados de mercado são consumidos dos endpoints da **CoinCap API v3** (`https://rest.coincap.io/v3/assets` e `https://rest.coincap.io/v3/assets/:id`), e os ícones das moedas são carregados via `assets.coincap.io`.

A chave da API é lida via variável de ambiente `VITE_COINCAP_API_KEY` (definida em `cripto_simulacao/.env`, que está ignorado no `.gitignore`).

> **Dica:** a API CoinCap possui limite de requisições por minuto (HTTP `429`). Em ambientes de produção, recomenda-se fazer as chamadas através de um backend/proxy para não expor a chave no bundle do navegador.
