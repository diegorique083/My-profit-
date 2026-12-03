# Plano e Casos de Teste: My Profit

## 1. Objetivo
Validar o cálculo de lucro, margem e markup, a autenticação e o cadastro de produtos do sistema My Profit (React + FastAPI + SQLite).

## 2. Escopo e tipos de teste
- **Automatizados (pytest):** regras de cálculo e rota de saúde da API (`backend/tests`).
- **Manuais via Swagger (`/docs`):** autenticação e CRUD de produtos.
- **Manuais via interface (front-end):** login, calculadora e lista de produtos.

## 3. Ambiente
Windows, Python 3.13, Node.js, navegador Chrome. API em `http://127.0.0.1:8000`, front-end em `http://localhost:5173`.

## 4. Casos de teste

| ID | Caso | Entrada | Resultado esperado | Tipo | Status |
|----|------|---------|--------------------|------|--------|
| CT01 | Caso base do protótipo | custo 250, preço 300 | lucro 50,00; margem 16,67%; markup 20,00% | pytest | Passou |
| CT02 | Taxa em percentual | custo 40, frete 5, embalagem 2, taxa 10%, preço 100 | custo total 57,00; lucro 43,00 | pytest | Passou |
| CT03 | Taxa em reais | taxa R$ 10 (demais iguais ao CT02) | lucro 43,00 | pytest | Passou |
| CT04 | Imposto e comissão em % | custo 100, imposto 6%, comissão 14%, preço 200 | custo total 140,00; lucro 60,00; margem 30% | pytest | Passou |
| CT05 | Prejuízo | custo 100, preço 80 | lucro -20,00; margem -25%; markup -20% | pytest | Passou |
| CT06 | Rota de saúde | GET /saude | status 200 e `{"status": "ok"}` | pytest | Passou |
| CT07 | Cadastro de usuário | POST /auth/register com e-mail e senha válidos | 201 | Manual (Swagger) | Passou |
| CT08 | E-mail duplicado | repetir o CT07 | 400 "E-mail já cadastrado" | Manual (Swagger) | Passou |
| CT09 | Login válido | POST /auth/login com credenciais corretas | 200 com `access_token` | Manual (Swagger) | Passou |
| CT10 | Criar produto autenticado | POST /produtos: custo 40, frete 5, embalagem 2, preço 100 | 201; custo total 47,00; lucro 53,00; margem 53%; markup 112,77% | Manual (Swagger) | Passou |
| CT11 | Login pelo front-end | e-mail e senha cadastrados | redireciona para a tela inicial | Manual (UI) | Passou |
| CT12 | Salvar produto pelo front-end | preencher a calculadora e salvar | mensagem "Produto salvo!" | Manual (UI) | Passou |
| CT13 | Listar produtos | abrir "Meus produtos" | produtos salvos aparecem com preço, lucro e margem | Manual (UI) | Passou |

**Resultado da execução automatizada:** `pytest` executou 17 testes (16 de cálculo e 1 da rota de saúde), todos aprovados (17 passed). Evidência: `docs/evidencias/pytest.png`.

## 5. Evidências
Prints da execução ficam na pasta `docs/evidencias/`.

## 6. Defeitos encontrados e correções
| ID | Defeito | Correção |
|----|---------|----------|
| D01 | Arquivos criados na pasta errada (`routers`) causaram `ImportError` ao iniciar a API | Estrutura de pastas corrigida e `__init__.py` recriado |
| D02 | Estilos do front-end sumiram após colar CSS parcial | `index.css` restaurado por completo |