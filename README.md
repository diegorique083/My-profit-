# My Profit

Calculadora de lucro para pequenos comerciantes e vendedores autônomos. A pessoa informa custo, frete, embalagem, impostos, comissão, taxas e preço de venda, e o sistema calcula o custo total, o lucro, a margem e o markup de cada produto. Os produtos podem ser salvos e consultados depois, em uma lista própria de cada usuário.

Projeto open source (licença MIT) desenvolvido na UNIFACISA, no curso de Análise e Desenvolvimento de Sistemas.

## Aplicação online

| Parte | Endereço |
| --- | --- |
| Aplicação (front-end) | https://my-profit-web.onrender.com |
| API (back-end) | https://my-profit.onrender.com |
| Documentação da API | https://my-profit.onrender.com/docs |
| Teste de funcionamento da API | https://my-profit.onrender.com/saude |

**Conta de teste para avaliação:**

- E-mail: `professor@teste.com`
- Senha: `Professor@123`

> **Atenção:** a hospedagem usa o plano gratuito do Render. Depois de 15 minutos sem acesso, o back-end "dorme", e o primeiro acesso seguinte pode levar cerca de 1 minuto para responder. Se a tela de login demorar, é só aguardar.

## Tecnologias

- **Front-end:** React, Vite e Recharts
- **Back-end:** Python com FastAPI e SQLAlchemy
- **Banco de dados:** SQLite no desenvolvimento local e PostgreSQL em produção
- **Autenticação:** JWT com senha em hash
- **Hospedagem:** Render (Static Site, Web Service e PostgreSQL)

## Estrutura do projeto

```
my-profit/
├── backend/
│   ├── app/
│   │   ├── routers/        # rotas da API (auth, produtos)
│   │   ├── services/       # regras de negócio (cálculos)
│   │   ├── config.py       # leitura das variáveis de ambiente
│   │   ├── database.py     # conexão com o banco
│   │   ├── models.py       # tabelas
│   │   ├── schemas.py      # validação de entrada e saída
│   │   ├── security.py     # senha em hash e JWT
│   │   └── main.py         # inicialização da API
│   ├── tests/              # testes automatizados
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── pages/          # telas
│   │   └── services/api.js # comunicação com a API
│   └── package.json
├── docs/                   # documentação e evidências
├── TestCasePlan.md
├── .env.example
└── README.md
```

## Requisitos

- Python 3.13
- Node.js 20 ou superior
- Git

## Como rodar (desenvolvimento)

1. Clone o repositório:

```bash
git clone https://github.com/diegorique083/My-profit-.git
cd My-profit-
```

2. Na raiz do projeto, copie `.env.example` para `.env` e ajuste os valores (veja a seção de configuração). O back-end procura o `.env` na raiz do projeto ou dentro da pasta `backend`. Se o arquivo não existir, ele usa valores padrão de desenvolvimento (SQLite local).

3. Back-end:

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate    |    Linux/Mac: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

4. Front-end (em outro terminal):

```bash
cd frontend
npm install
npm run dev
```

5. Abra `http://localhost:5173`, crie uma conta e faça login. A documentação da API fica em `http://127.0.0.1:8000/docs`.

As tabelas do banco são criadas automaticamente quando o back-end inicia.

## Configuração (variáveis de ambiente)

### Back-end

| Variável | Para que serve | Exemplo |
| --- | --- | --- |
| `DATABASE_URL` | Endereço do banco | `sqlite:///./my_profit.db` (local) ou `postgresql+psycopg://usuario:senha@host/banco` (produção) |
| `SECRET_KEY` | Chave que assina os tokens de login. Deve ser longa, aleatória e secreta | gerar com `python -c "import secrets; print(secrets.token_urlsafe(48))"` |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Tempo de validade do login, em minutos | `60` |
| `CORS_ORIGINS` | Endereço do front-end permitido pela API | `http://localhost:5173` (local) ou `https://my-profit-web.onrender.com` (produção) |

### Front-end

| Variável | Para que serve | Exemplo |
| --- | --- | --- |
| `VITE_API_URL` | Endereço da API. Se não for definida, usa `http://127.0.0.1:8000` | `https://my-profit.onrender.com` |

Nunca envie o arquivo `.env` nem a `SECRET_KEY` de produção para o GitHub.

## Testes

```bash
cd backend
pytest
```

O plano e os casos de teste estão em `TestCasePlan.md`.

## Implantação (Render)

A aplicação roda em três serviços do Render, todos na mesma região (Virginia, US East) e no plano gratuito.

### 1. Banco de dados (PostgreSQL)

1. Em **New > Postgres**, crie o banco `my-profit-db` com o plano **Free**.
2. Copie a **Internal Database URL** e troque o começo `postgresql://` por `postgresql+psycopg://`.

### 2. Back-end (Web Service)

| Campo | Valor |
| --- | --- |
| Root Directory | `backend` |
| Build Command | `pip install -r requirements.txt` |
| Start Command | `uvicorn app.main:app --host 0.0.0.0 --port $PORT` |
| Branch | `main` |

Variáveis de ambiente: `DATABASE_URL`, `SECRET_KEY`, `ACCESS_TOKEN_EXPIRE_MINUTES`, `CORS_ORIGINS` e `PYTHON_VERSION` (`3.13.5`).

### 3. Front-end (Static Site)

| Campo | Valor |
| --- | --- |
| Root Directory | `frontend` |
| Build Command | `npm install && npm run build` |
| Publish Directory | `dist` |
| Branch | `main` |

Variável de ambiente: `VITE_API_URL` (endereço da API, sem barra no final).

Em **Redirects/Rewrites**, crie a regra `/*` → `/index.html` com a ação **Rewrite**. Sem ela, abrir ou atualizar uma página interna (por exemplo `/produtos`) retorna erro 404.

## Manutenção

- **Atualizar a aplicação:** envie as alterações para a branch `main` (via pull request). O Render publica a nova versão automaticamente.
- **Ver erros:** no Render, abra o serviço e use a aba **Logs**.
- **Mudar uma variável:** em **Environment** do serviço, edite o valor e salve. O serviço reinicia sozinho.
- **Trocar a `SECRET_KEY`:** gere uma nova, atualize no Render e salve. Quem estiver logado precisará entrar de novo.
- **Banco gratuito:** o PostgreSQL do plano gratuito expira 30 dias depois de criado (neste projeto, em 14/01/2027). Depois disso é preciso criar outro banco ou migrar para um plano pago, e atualizar a `DATABASE_URL`.
- **Dependências:** para adicionar uma biblioteca do back-end, inclua no `requirements.txt`. No front-end, use `npm install nome-da-biblioteca`.

### Problemas comuns

| Sintoma | Causa provável | Solução |
| --- | --- | --- |
| Primeiro acesso muito lento | Back-end gratuito "dormindo" | Aguardar cerca de 1 minuto |
| Erro de CORS no navegador | `CORS_ORIGINS` diferente do endereço do front-end | Corrigir o valor, sem barra no final |
| Front-end não consegue chamar a API | `VITE_API_URL` ausente ou errada | Corrigir e refazer o deploy do front-end |
| 404 ao atualizar uma página | Regra de Rewrite ausente | Criar a regra `/*` → `/index.html` |
| Erro de conexão com o banco | `DATABASE_URL` sem o prefixo `postgresql+psycopg://` | Ajustar a URL |

## Documentação

- `TestCasePlan.md`: plano e casos de teste
- `docs/registro-ia.md` e `Registro_de_Utilizacao_da_IA.pdf`: registro de utilização da IA durante o desenvolvimento
- `docs/evidencias/`: evidências da execução dos testes
- `Manual_do_Usuario.pdf`: orientações sobre as principais funcionalidades e fluxos de utilização
- `Relatorio_de_Utilizacao_de_IA.pdf`: análise das ferramentas de IA utilizadas, contribuições e dificuldades

## Licença

MIT. Veja o arquivo `LICENSE`.
