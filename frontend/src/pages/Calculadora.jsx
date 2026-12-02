import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { criarProduto } from '../services/api.js'

const n = (v) => Number(v) || 0
const moeda = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

function calcular(f) {
  const preco = n(f.preco_venda)
  const extra = (valor, tipo) => (tipo === '%' ? (preco * n(valor)) / 100 : n(valor))
  const total =
    n(f.custo) + n(f.frete) + n(f.embalagem) +
    extra(f.imposto, f.imposto_tipo) +
    extra(f.comissao, f.comissao_tipo) +
    extra(f.taxa, f.taxa_tipo)
  const lucro = preco - total
  return {
    total,
    lucro,
    margem: preco ? (lucro / preco) * 100 : 0,
    markup: total ? (lucro / total) * 100 : 0,
  }
}

const inicial = {
  nome: '', custo: '', frete: '', embalagem: '',
  imposto: '', imposto_tipo: '%',
  comissao: '', comissao_tipo: '%',
  taxa: '', taxa_tipo: '%',
  preco_venda: '',
}

function Extra({ rotulo, nome, f, mudar }) {
  return (
    <div className="linha">
      <input type="number" step="0.01" min="0" placeholder={rotulo}
        value={f[nome]} onChange={(e) => mudar(nome, e.target.value)} />
      <select value={f[nome + '_tipo']} onChange={(e) => mudar(nome + '_tipo', e.target.value)}>
        <option value="%">%</option>
        <option value="R$">R$</option>
      </select>
    </div>
  )
}

export default function Calculadora() {
  const [f, setF] = useState(inicial)
  const [erro, setErro] = useState('')
  const [ok, setOk] = useState('')
  const navigate = useNavigate()
  const r = calcular(f)

  const mudar = (campo, valor) => setF({ ...f, [campo]: valor })
  const campo = (nome, rotulo) => (
    <input type="number" step="0.01" min="0" placeholder={rotulo}
      value={f[nome]} onChange={(e) => mudar(nome, e.target.value)} />
  )

  async function salvar(e) {
    e.preventDefault()
    setErro('')
    setOk('')
    try {
      await criarProduto({
        nome: f.nome,
        custo: n(f.custo), frete: n(f.frete), embalagem: n(f.embalagem),
        imposto: n(f.imposto), imposto_tipo: f.imposto_tipo,
        comissao: n(f.comissao), comissao_tipo: f.comissao_tipo,
        taxa: n(f.taxa), taxa_tipo: f.taxa_tipo,
        preco_venda: n(f.preco_venda),
      })
      setOk('Produto salvo!')
      setF(inicial)
    } catch (err) {
      setErro(err.message)
    }
  }

  return (
    <main className="centro">
      <form className="cartao largo" onSubmit={salvar}>
        <h1>Calculadora de lucro</h1>
        <input placeholder="Nome do produto" value={f.nome}
          onChange={(e) => mudar('nome', e.target.value)} required />
        {campo('custo', 'Custo do produto (R$)')}
        {campo('frete', 'Frete (R$)')}
        {campo('embalagem', 'Embalagem (R$)')}
        <Extra rotulo="Imposto" nome="imposto" f={f} mudar={mudar} />
        <Extra rotulo="Comissão" nome="comissao" f={f} mudar={mudar} />
        <Extra rotulo="Taxa" nome="taxa" f={f} mudar={mudar} />
        {campo('preco_venda', 'Preço de venda (R$)')}

        <div className="resultado">
          <p>Custo total: <strong>{moeda(r.total)}</strong></p>
          <p>Lucro: <strong className={r.lucro < 0 ? 'neg' : 'pos'}>{moeda(r.lucro)}</strong></p>
          <p>Margem: <strong>{r.margem.toFixed(2)}%</strong></p>
          <p>Markup: <strong>{r.markup.toFixed(2)}%</strong></p>
        </div>

        {erro && <p className="erro">{erro}</p>}
        {ok && <p className="sucesso">{ok}</p>}
        <button type="submit">Salvar produto</button>
        <button type="button" className="link" onClick={() => navigate('/')}>Voltar</button>
      </form>
    </main>
  )
}