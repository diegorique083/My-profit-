import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  function sair() {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <main className="centro">
      <div className="inicio">
        <h1>O que você quer saber?</h1>
        <div className="opcoes">
          <button className="opcao" onClick={() => navigate('/calculadora')}>
            <span>💰</span>
            <strong>Calcular lucro</strong>
            <small>Informe custo, taxas e preço e veja lucro, margem e markup</small>
          </button>
          <button className="opcao" onClick={() => navigate('/produtos')}>
            <span>📈</span>
            <strong>Meus produtos</strong>
            <small>Veja e gerencie os produtos salvos</small>
          </button>
        </div>
        <button className="link" onClick={sair}>Sair</button>
      </div>
    </main>
  )
}