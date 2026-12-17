# API RESTful de vídeos

API REST de cadastro e consulta de usuários, categorias e vídeos. O projeto usa Node.js, TypeScript, Express, TypeORM e PostgreSQL. As senhas de usuários são armazenadas com hash bcrypt e o login emite tokens JWT.

## Funcionalidades

- CRUD de usuários, categorias e vídeos.
- Login de usuários com JWT.
- Relacionamento entre vídeos e categorias.
- Migrations TypeORM para criar as tabelas.

## Tecnologias

- Node.js 24.11 ou superior (recomendado: Node 24 LTS).
- npm.
- TypeScript.
- Express 4.
- TypeORM 1.
- PostgreSQL 16 em Docker para desenvolvimento local.

## Pré-requisitos

- Node.js e npm instalados.
- Docker Engine e Docker Compose plugin instalados.

Confirme as versões:

```bash
node --version
npm --version
docker compose version
```

O arquivo `.tool-versions` registra a versão Node usada no desenvolvimento. O projeto exige Node `>=24.11.0`.

## Instalação e configuração local

Na raiz do repositório, instale as dependências:

```bash
npm install
```

Crie o arquivo local de ambiente a partir do exemplo:

```bash
cp .env.example .env
```

Gere um segredo exclusivo para `JWT_SECRET`:

```bash
openssl rand -hex 32
```

Copie o valor gerado para `JWT_SECRET` em `.env`. Não compartilhe nem versione esse arquivo. O `.gitignore` já exclui `.env` do Git.

As variáveis do `.env` são:

| Variável | Descrição | Valor local sugerido |
|---|---|---|
| `PORT` | Porta HTTP da API | `3000` |
| `JWT_SECRET` | Segredo usado para assinar e verificar tokens | Gere com `openssl rand -hex 32` |
| `DB_HOST` | Host PostgreSQL acessado pela aplicação local | `localhost` |
| `DB_PORT` | Porta publicada do PostgreSQL | `5432` |
| `DB_USERNAME` | Usuário do banco local | `api_restful` |
| `DB_PASSWORD` | Senha local do PostgreSQL; use apenas para desenvolvimento | Escolha uma senha local |
| `DB_DATABASE` | Nome do banco local | `api_restful` |

O `.env.example` contém valores demonstrativos, não credenciais de produção. Substitua o segredo JWT antes de iniciar a API.

## Banco de dados local

Inicie o PostgreSQL pelo Docker Compose:

```bash
docker compose up -d
```

Confira se o serviço ficou saudável:

```bash
docker compose ps
```

O Compose usa a imagem PostgreSQL 16, lê usuário, senha, database e porta do `.env`, e mantém os dados em um volume nomeado `postgres_data`. A aplicação conecta ao endereço definido por `DB_HOST` e `DB_PORT`.

Se a porta `5432` já estiver ocupada, altere `DB_PORT` em `.env`. Essa porta é publicada no host; dentro do container o PostgreSQL continua usando a porta `5432`.

## Migrations

O projeto já possui migrations para criar as tabelas `categories`, `videos` e `users`. A migration de vídeos cria a chave estrangeira `category_id` para `categories.id`. O TypeORM está configurado com `synchronize: false`; o schema é controlado pelas migrations para evitar alterações automáticas no banco.

Com o PostgreSQL saudável, aplique as migrations:

```bash
npm run migration:run
```

Confira o estado das migrations:

```bash
npm run migration:show
```

Para reverter somente a última migration:

```bash
npm run migration:revert
```

## Executar a API

```bash
npm run dev
```

A API fica disponível em `http://localhost:3000` por padrão. Para usar outra porta HTTP, altere `PORT` no `.env`.

## Estrutura principal

```text
src/
  app.ts
  server.ts
  database/
    data-source.ts
    migrations/
  features/
    categories/
      category.entity.ts
      category.repository.ts
      typeorm-category.repository.ts
      category.service.ts
      category.controller.ts
      category.routes.ts
    users/
      user.entity.ts
      user.repository.ts
      typeorm-user.repository.ts
      user.service.ts
      user.controller.ts
      user.routes.ts
      jwt.service.ts
    videos/
      video.entity.ts
      video.repository.ts
      typeorm-video.repository.ts
      video.service.ts
      video.controller.ts
      video.routes.ts
  routes/
    index.ts
```

### Organização e responsabilidades

- `src/features/` agrupa o código por funcionalidade. Cada feature contém:
  - `*.entity.ts`: entidade TypeORM e mapeamento da tabela.
  - `*.repository.ts`: contrato de persistência usado pelo serviço.
  - `typeorm-*.repository.ts`: implementação do contrato com TypeORM.
  - `*.service.ts`: operações da aplicação; regras como hash de senha e validação das credenciais ficam em `users/user.service.ts`.
  - `*.controller.ts`: converte requisições HTTP em chamadas aos serviços e respostas.
  - `*.routes.ts`: registra endpoints e conecta controller, serviço e repositório.
- `src/features/users/jwt.service.ts` concentra a criação e verificação de tokens.
- `src/database/` contém o DataSource e as migrations; as features não configuram conexão por conta própria.
- `src/routes/index.ts` agrega as rotas das features.
- `src/app.ts` configura Express e middleware.
- `src/server.ts` valida configurações, conecta ao banco e inicia o servidor.

Esta é uma organização por funcionalidade com separação leve entre HTTP, aplicação e persistência. As entidades atuais são modelos TypeORM, não um domínio independente do ORM; não há uma camada de domínio separada porque as regras existentes ainda não justificam essa complexidade.

Ainda não há testes automatizados nem diretório de testes no projeto.

## Referências

- [TypeORM](https://typeorm.io/)
- [Tutorial de referência](https://youtu.be/9AO2hZJsHrs?si=tIkT9fCkbOgzOOp7)
- [Frontend relacionado](https://github.com/Iran-Ferreira/frontend)
