# Registro de utilização da IA

Cada entrada documenta um uso relevante de IA: ferramenta, objetivo, prompt, resposta, o que foi revisado ou corrigido por mim e a decisão tomada.

## Modelo de entrada

```text
### NNN — Título curto
- Data:
- Ferramenta:
- Objetivo:
- Prompt (resumo ou trecho):
- Resposta gerada (resumo):
- Intervenção humana (o que revisei, corrigi ou recusei):
- Decisão técnica:
```

## Entradas

### 001 — Levantamento de requisitos (Fase 1)
- Data: 31/10/2026
- Ferramenta: Claude (chat)
- Objetivo: transformar a ideia de uma calculadora de lucro em requisitos e backlog
- Prompt (resumo): descrição do problema, público (pequeno comerciante), custos a considerar e diferencial visual
- Resposta gerada (resumo): Documento de Visão, requisitos funcionais e não funcionais, histórias de usuário e backlog
- Intervenção humana: incluí o cálculo por markup e por margem, defini a tela inicial com duas opções (lucro ou preço ideal) e removi a busca de produtos na web e as fotos, para manter o sistema prático e sem API externa
- Decisão técnica: MVP com login, cálculos, gestão de produtos, gráfico e ranking

### 002 — Erro encontrado no protótipo da calculadora (Fase 2)
- Data: 31/10/2026
- Ferramenta: Claude (chat)
- Objetivo: prototipar a calculadora de lucro com cálculo ao vivo
- Resposta gerada (resumo): protótipo interativo com campo de taxa do marketplace preenchido com 10 por padrão
- Intervenção humana: ao testar com custo 250 e preço 300, percebi que o lucro esperado era 50 e margem 16,67%, mas o protótipo mostrava 40 e 13,3%. A causa era um custo oculto (taxa padrão de 10)
- Decisão técnica: todos os campos de custo começam vazios; percentuais exibidos com duas casas decimais; esse caso virou teste obrigatório das fórmulas 

### 003 — Autenticação JWT e CRUD de produtos no back-end (Fase 3)
- Data: 30/11/2026
- Ferramenta: Claude (chat)
- Objetivo: criar cadastro, login e CRUD de produtos na API FastAPI existente
- Prompt (resumo): enviei prints de `main.py`, `database.py` e `config.py` e pedi as rotas de autenticação e de produtos, reaproveitando o cálculo de lucro já testado
- Resposta gerada (resumo): `models.py`, `schemas.py`, `security.py` (hash de senha com bcrypt e token JWT) e rotas em `routers/auth.py` e `routers/produtos.py`
- Intervenção humana: organizei os arquivos nas pastas corretas (`routers` foi criada com estrutura errada e causou ImportError, corrigi e recriei o `__init__.py`); testei cadastro, login, e-mail duplicado e criação de produto no Swagger; adicionei `*.db` ao `.gitignore` para não versionar o banco local
- Decisão técnica: autenticação com JWT, cada usuário acessa só os seus produtos, valores monetários com Decimal

### 004 — Front-end React com login e tela inicial (Fase 3)
- Data: 30/11/2026
- Ferramenta: Claude (chat)
- Objetivo: criar a base do front-end e as telas de login e inicial
- Prompt (resumo): pedi a criação do projeto com Vite e React e as telas de login/cadastro e a tela com as duas opções
- Resposta gerada (resumo): estrutura com React Router, `services/api.js`, `Login.jsx`, `Home.jsx` e CSS
- Intervenção humana: executei os comandos e corrigi erros de digitação e de posição dos arquivos (pasta `pages` criada dentro de `services`); validei o resultado no navegador; fiz commits por etapa em branch própria
- Decisão técnica: rotas protegidas por token guardado no navegador e comunicação com a API centralizada em um único arquivo

### 005 — Integração do front-end com a API (Fase 3)
- Data: 02/12/2026
- Ferramenta: Claude (chat)
- Objetivo: ligar a calculadora e a lista de produtos à API
- Prompt (resumo): pedi o passo a passo para salvar e listar produtos reais, com o token no cabeçalho
- Resposta gerada (resumo): `Calculadora.jsx` (cálculo ao vivo e botão salvar), `Produtos.jsx` (lista e exclusão) e novas rotas no `App.jsx`
- Intervenção humana: testei o fluxo completo (login, salvar, listar); identifiquei rótulos errados na tela ("Impostor", "Preço de Liquid") e constatei que vinham da tradução automática do Chrome, não do código; apliquei as alterações em `Home.jsx` e `index.css`
- Decisão técnica: o front calcula o resultado ao vivo para feedback imediato e a API recalcula ao salvar, mantendo uma única fonte confiável dos valores

### 006 — Plano e casos de teste (Fase 3)
- Data: 02/12/2026
- Ferramenta: Claude (chat)
- Objetivo: documentar e executar os testes da entrega
- Prompt (resumo): pedi um plano com casos automatizados e manuais a partir do que o sistema já faz
- Resposta gerada (resumo): `TestCasePlan.md` com 13 casos, ambiente e defeitos encontrados
- Intervenção humana: rodei o `pytest` (17 testes aprovados) e salvei a evidência em `docs/evidencias/pytest.png`; conferi o plano com o que foi realmente executado
- Decisão técnica: cálculos validados por testes automatizados; autenticação, produtos e interface validados manualmente
