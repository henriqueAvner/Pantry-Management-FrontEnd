# 📦 Pantry Management - Frontend

Sistema de gerenciamento de produtos para despensa, desenvolvido com Angular 21. A aplicação permite visualizar, adicionar, atualizar e deletar produtos de uma despensa através de uma interface web.

---

## 📋 Sobre o Projeto

**Pantry Management** é um frontend moderno e responsivo para gerenciamento de inventário de produtos. Desenvolvido com as tecnologias mais recentes do Angular, oferece uma experiência de usuário intuitiva e eficiente.

### Tecnologias Utilizadas

- **Angular 21.1.0** - Framework frontend moderno
- **TypeScript 5.9** - Linguagem de programação tipada
- **RxJS 7.8** - Programação reativa
- **Vitest 4.0** - Testes unitários
- **Angular Router** - Roteamento da aplicação
- **HttpClient** - Comunicação com API
- **JSON Server** - API REST mockada para desenvolvimento
- **Concurrently** - Execução paralela de múltiplos comandos

---

## 🚀 Como Começar

### Pré-requisitos

- Node.js 18+ instalado
- npm 11.6.2 ou superior

### Instalação

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd Pantry-Management-FrontEnd
```

2. Instale as dependências:
```bash
npm install
```

### Executar a Aplicação e a API JSON Server simultaneamente:

```bash
npm start
```

Isso iniciará:
- **Frontend**: Angular dev server em `http://localhost:4200/` com hot reload automático
- **API**: JSON Server em `http://localhost:3000/` com dados do arquivo `API/db.json`

#### Opções Adicionais

Se preferir executar apenas o servidor API:
```bash
npm run server
```

A aplicação estará disponível em `http://localhost:4200/`. As mudanças no código são refletidas automaticamente no navegador.

---

## 📚 Estrutura do Projeto

```
src/
├── app/
│   ├── components/
│   │   └── produtos/           # Componente principal de produtos
│   │       ├── produtos.ts
│   │       ├── produtos.html
│   │       ├── produtos.css
│   │       └── produtos.spec.ts
│   ├── models/
│   │   └── IProduto.ts        # Interface de dados do produto
│   ├── service/
│   │   ├── produto.service.ts # Serviço de API
│   │   └── produto.spec.ts
│   ├── app.ts                 # Componente raiz
│   ├── app.html               # Template principal
│   ├── app.css                # Estilos globais
│   ├── app.routes.ts          # Rotas da aplicação
│   └── app.config.ts          # Configurações
├── environments/              # Variáveis de ambiente
├── main.ts                    # Ponto de entrada
├── index.html
└── styles.css

API/
└── db.json                    # Banco de dados local (JSON Server)
```

---

## 🔧 Funcionalidades

### Gerenciamento de Produtos

- ✅ **Listar Produtos** - Visualize todos os produtos cadastrados
- ✅ **Adicionar Produto** - Insira novos itens na despensa
- ✅ **Atualizar Produto** - Edite informações de produtos existentes
- ✅ **Deletar Produto** - Remova produtos do inventário

### API Integration

O serviço `ProdutoService` comunica com a API para realizar operações CRUD:

- `obterTodos()` - Busca todos os produtos
- `obterPorId(id)` - Busca um produto específico
- `adicionar(produto)` Angular + JSON Server em paralelo |
| `npm run server` | Inicia apenas o JSON Server
- `atualizar(produto)` - Atualiza um produto existente

---

## 🛠️ Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm start` | Inicia servidor de desenvolvimento |
| `npm build` | Cria build de produção |
| `npm test` | Executa testes unitários |
| `npm run watch` | Build em modo watch |

---

## ✅ Testes

Execute os testes unitários com:

```bash
npm test
```

Os testes são executados com **Vitest** e incluem testes para componentes e serviços.

---

## 📦 Build para Produção

Para criar uma versão otimizada para produção:

```bash
npm build
```

Os arquivos compilados serão armazenados no diretório `dist/`.

---

## 🔌 Configuração da API
### JSON Server

A aplicação utiliza **JSON Server** para simular uma API REST durante o desenvolvimento. O servidor é configurado através do arquivo `json-server.json`:

```json
{
  "port": 3000,
  "host": "0.0.0.0",
  "watch": true,
  "cors": true
}
```

### Endpoints Disponíveis

A API funciona como um servidor REST completo baseado no arquivo `API/db.json`:

- `GET /products` - Lista todos os produtos
- `GET /products/:id` - Obtém um produto específico
- `POST /products` - Cria novo produto
- `PUT /products/:id` - Atualiza um produto
- `DELETE /products/:id` - Deleta um produto

### Configuração do Endpoint

O endpoint da API é configurado em `src/environments/environment.ts`:

```typescript
export const API_PATH = 'http://localhost:3000/';
```

Para alterar o servidor da API (ex: produção), modifique o arquivo `src/environments/environment.prod.ts`.ort const API_PATH = 'http://localhost:3000/';
```

---

## 📝 Licença

Este projeto é de uso privado. Todos os direitos reservados.

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
