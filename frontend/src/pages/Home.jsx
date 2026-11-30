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
          <button className="opcao" onClick={() => alert('Em breve: preço ideal')}>
            <span>💰</span>
            <strong>Preço ideal de venda</strong>
            <small>Informe seus custos e a margem desejada</small>
          </button>
          <button className="opcao" onClick={() => alert('Em breve: lucro')}>
            <span>📈</span>
            <strong>Lucro sobre a venda</strong>
            <small>Informe custo e preço e veja margem e markup</small>
          </button>
        </div>
        <button className="link" onClick={sair}>Sair</button>
      </div>
    </main>
  )
}