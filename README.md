# API de Usuários

API REST para gerenciamento de usuários com autenticação JWT.

## Funcionalidades

- ✅ Registro de usuários
- ✅ Login com JWT
- ✅ Validação de senha com bcrypt
- ✅ Banco de dados MySQL

## Configuração

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
Copie o arquivo `env.example` para `.env` e configure as variáveis:

```bash
cp env.example .env
```

Edite o arquivo `.env` com suas configurações:
- `DB_HOST`: Host do MySQL
- `DB_USER`: Usuário do MySQL
- `DB_PASSWORD`: Senha do MySQL
- `DB_NAME`: Nome do banco de dados
- `JWT_SECRET`: Chave secreta para JWT
- `PORT`: Porta do servidor (padrão: 3000)

### 3. Configurar banco de dados
Execute o script SQL em seu MySQL:
```bash
mysql -u root -p < database.sql
```

### 4. Executar o servidor

**Desenvolvimento:**
```bash
npm run dev
```

**Produção:**
```bash
npm run build
npm start
```

## Endpoints

### POST /auth/register
Registra um novo usuário.

**Body:**
```json
{
  "name": "Nome do Usuário",
  "email": "usuario@email.com",
  "password": "senha123"
}
```

### POST /auth/login
Faz login do usuário.

**Body:**
```json
{
  "email": "usuario@email.com",
  "password": "senha123"
}
```

**Resposta:**
```json
{
  "accessToken": "jwt_token_aqui",
  "tokenType": "Bearer"
}
```

### GET /auth/me
Retorna os dados do usuário autenticado.

**Headers:**
```
Authorization: Bearer SEU_TOKEN_AQUI
```

**Resposta:**
```json
{
  "id": 1,
  "name": "Nome do Usuário",
  "email": "usuario@email.com",
  "created_at": "2024-01-01T00:00:00.000Z"
}
```

## Tecnologias

- Node.js + TypeScript
- Express.js
- MySQL2
- JWT para autenticação
- bcryptjs para hash de senhas
- dotenv para variáveis de ambiente

## Estrutura do Projeto

```
src/
├── server.ts          # Servidor principal
├── db.ts             # Conexão com banco de dados
└── routes/
    └── auth.ts       # Rotas de autenticação
```
