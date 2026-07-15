# Teste Técnico - Estágio em Desenvolvimento Backend (Node.js + TypeScript)

## Contexto do Desafio
Este projeto consiste em uma API desenvolvida para receber, validar e consultar dados de propostas e beneficiários de uma operadora de saúde. 
O objetivo principal é demonstrar boas práticas de arquitetura, validação rígida de dados de entrada, tratamento correto de regras de negócio e cobertura de testes automatizados.

## Tecnologias Utilizadas
* **Runtime:** Node.js (v18+)
* **Linguagem:** TypeScript
* **Framework Web:** Express
* **Validação de Dados:** Zod
* **Testes Automatizados:** Jest & Supertest
* **Qualidade de Código:** ESLint
* **Formatação:** Prettier

---

## Arquitetura e Organização do Projeto
O projeto foi estruturado seguindo o padrão de camadas, garantindo que cada parte do código tenha uma única responsabilidade:

```text
📁 src
├── 📁 controllers    # Interceptação de requisições HTTP e respostas da API
├── 📁 mock           # Fonte de dados em memória (conversão do array original)
├── 📁 schemas        # Contratos de validação de entrada com Zod
├── 📁 services       # Regras de negócio, cálculos (IMC, Idade) e filtros
├── 📁 tests          # Os 10 cenários de testes automatizados solicitados
├── app.ts            # Configuração e rotas do Express (isolado para testes)
└── server.ts         # Inicialização e boot do servidor HTTP

```
## Instalação

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Woallex/testePlanium.git
    cd testePlanium
    ```

2.  **Instale as dependências:**
    ```bash
    $ npm install
    ```

3.  **Execução:**
    ```bash
    $ npm run dev
    ```

4.  **Rodar os testes:**
    ```bash
    $ npx jest
    ```

5.  **Acessar localmente:**
    ```bash
    $ http://localhost:3000/propostas
    ```

## Qualidade de Código

```bash
$ npm run lint
```

## Rodar o formatador

```bash
$ npm run format
```

## Endpoints

**`POST /propostas → Consulta de propostas com filtros por IDs ou intervalo de datas.`**