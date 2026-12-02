import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { listarProdutos, excluirProduto } from '../services/api.js'

const moeda = (v) => Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function Produtos() {
  const [produtos, setProdutos] = useState([])
  const [erro, setErro] = useState('')
  const navigate = useNavigate()

  async function carregar() {
    try {
      setProdutos(await listarProdutos())
    } catch (err) {
      setErro(err.message)
    }
  }

  useEffect(() => { carregar() }, [])

  async function excluir(id) {
    if (!confirm('Excluir este produto?')) return
    try {
      await excluirProduto(id)
      carregar()
    } catch (err) {
      setErro(err.message)
    }
  }

  return (
    <main className="centro">
      <div className="cartao largo">
        <h1>Meus produtos</h1>
        {erro && <p className="erro">{erro}</p>}
        {produtos.length === 0 && <p className="sub">Nenhum produto salvo ainda.</p>}
        <div className="rolagem">
          <table>
            <thead>
              <tr><th>Produto</th><th>Preço</th><th>Lucro</th><th>Margem</th><th></th></tr>
            </thead>
            <tbody>
              {produtos.map((p) => (
                <tr key={p.id}>
                  <td>{p.nome}</td>
                  <td>{moeda(p.preco_venda)}</td>
                  <td className={Number(p.lucro) < 0 ? 'neg' : 'pos'}>{moeda(p.lucro)}</td>
                  <td>{Number(p.margem).toFixed(2)}%</td>
                  <td><button className="pequeno" onClick={() => excluir(p.id)}>Excluir</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button className="link" onClick={() => navigate('/')}>Voltar</button>
      </div>
    </main>
  )
}