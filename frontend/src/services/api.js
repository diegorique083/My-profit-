const API = 'http://127.0.0.1:8000'

async function enviar(caminho, dados) {
  const resp = await fetch(API + caminho, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  })
  const corpo = await resp.json().catch(() => ({}))
  if (!resp.ok) throw new Error(corpo.detail || 'Erro na requisição')
  return corpo
}

export const login = (email, senha) => enviar('/auth/login', { email, senha })
export const cadastrar = (email, senha) => enviar('/auth/register', { email, senha })