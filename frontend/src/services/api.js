const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

async function chamar(caminho, { metodo = 'GET', dados } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  const token = localStorage.getItem('token')
  if (token) headers.Authorization = `Bearer ${token}`

  const resp = await fetch(API + caminho, {
    method: metodo,
    headers,
    body: dados ? JSON.stringify(dados) : undefined,
  })

  if (resp.status === 401 && token) {
    localStorage.removeItem('token')
    window.location.href = '/login'
  }
  if (resp.status === 204) return null

  const corpo = await resp.json().catch(() => ({}))
  if (!resp.ok) {
    const d = corpo.detail
    throw new Error(typeof d === 'string' ? d : 'Dados inválidos')
  }
  return corpo
}

export const login = (email, senha) =>
  chamar('/auth/login', { metodo: 'POST', dados: { email, senha } })
export const cadastrar = (email, senha) =>
  chamar('/auth/register', { metodo: 'POST', dados: { email, senha } })
export const listarProdutos = () => chamar('/produtos')
export const criarProduto = (dados) => chamar('/produtos', { metodo: 'POST', dados })
export const excluirProduto = (id) => chamar(`/produtos/${id}`, { metodo: 'DELETE' })