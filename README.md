# 🏆 API Champions Express

API REST para gerenciamento de jogadores e clubes de futebol, construída com Node.js, Express e TypeScript.

## 🚀 Tecnologias

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **TypeScript** - Linguagem de programação tipada
- **tsx** - Executor TypeScript para desenvolvimento

## 📁 Estrutura do Projeto

```
src/
├── app.ts                 # Configuração da aplicação Express
├── server.ts             # Servidor HTTP
├── routes.ts             # Definição das rotas da API
├── controllers/          # Controladores da aplicação
│   ├── playersController.ts
│   └── clubsController.ts
├── services/             # Lógica de negócio
│   ├── playersService.ts
│   └── clubsService.ts
├── repositories/         # Acesso a dados
│   ├── PlayersRepositories.ts
│   └── ClubsRepositories.ts
├── models/               # Modelos de dados
│   ├── PlayerModel.ts
│   ├── ClubModel.ts
│   └── HttpResponseModel.ts
└── utils/                # Utilitários
    └── httpHelper.ts
```

## 🛠️ Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd api-champions-express
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

## 🚀 Executando o Projeto

### Desenvolvimento
```bash
npm run watch
```

### Produção
```bash
npm run build
npm start
```

## 📡 Endpoints da API

### Players (Jogadores)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/players` | Lista todos os jogadores |
| GET | `/players/:id` | Busca jogador por ID |
| POST | `/players` | Cria novo jogador |
| PATCH | `/players/:id` | Atualiza jogador existente |
| DELETE | `/players/:id` | Remove jogador |

### Clubs (Clubes)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/clubs` | Lista todos os clubes |
| GET | `/clubs/:id` | Busca clube por ID |
| POST | `/clubs` | Cria novo clube |
| PATCH | `/clubs/:id` | Atualiza clube existente |
| DELETE | `/clubs/:id` | Remove clube |

## 📊 Modelos de Dados

### Player
```typescript
interface PlayerModel {
  id?: number;
  name: string;
  position: string;
  clubId?: number;
  // outros campos...
}
```

### Club
```typescript
interface ClubModel {
  id?: number;
  name: string;
  country: string;
  // outros campos...
}
```

## 🔧 Scripts Disponíveis

- `npm run watch` - Executa em modo desenvolvimento com hot-reload
- `npm run build` - Compila o TypeScript para JavaScript
- `npm start` - Executa a aplicação em produção
- `npm run dev` - Executa em modo desenvolvimento

## 🌐 Configuração

O servidor roda na porta **3333** por padrão.

- **URL de Desenvolvimento**: http://localhost:3333
- **URL da API**: http://localhost:3333/api

## 📝 Exemplos de Uso

### Criar um Jogador
```bash
curl -X POST http://localhost:3333/players \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Lionel Messi",
    "position": "Atacante",
    "clubId": 1
  }'
```

### Buscar Jogador por ID
```bash
curl http://localhost:3333/players/1
```

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Carlos Borges** - Desenvolvedor Full Stack

---

⭐ Se este projeto te ajudou, deixe uma estrela!
