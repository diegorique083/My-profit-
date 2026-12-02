import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login, cadastrar } from '../services/api.js'

export default function Login() {
  const [modo, setModo] = useState('entrar')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const navigate = useNavigate()

  async function enviar(e) {
    e.preventDefault()
    setErro('')
    try {
      if (modo === 'criar') await cadastrar(email, senha)
      const dados = await login(email, senha)
      localStorage.setItem('token', dados.access_token || 'ok')
      navigate('/')
    } catch (err) {
      setErro(err.message)
    }
  }

  return (
    <main className="centro">
      <form className="cartao" onSubmit={enviar}>
        <h1>My Profit</h1>
        <p className="sub">{modo === 'entrar' ? 'Entre na sua conta' : 'Crie sua conta'}</p>
        <input type="email" placeholder="E-mail" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Senha" value={senha}
          onChange={(e) => setSenha(e.target.value)} required minLength={6} />
        {erro && <p className="erro">{erro}</p>}
        <button type="submit">{modo === 'entrar' ? 'Entrar' : 'Cadastrar'}</button>
        <button type="button" className="link"
          onClick={() => setModo(modo === 'entrar' ? 'criar' : 'entrar')}>
          {modo === 'entrar' ? 'Não tenho conta' : 'Já tenho conta'}
        </button>
      </form>
    </main>
  )
}