// App.jsx: tela principal do Livro de Receitas. o

import { useEffect, useState } from 'react'
import Cabecalho from './components/Cabecalho.jsx'
import Rodape from './components/Rodape.jsx'
import CampoBusca from './components/CampoBusca.jsx'
import ListaVazia from './components/ListaVazia.jsx'
import Carregando from './components/Carregando.jsx'
import MensagemErro from './components/MensagemErro.jsx'
import CartaoReceita from './components/CartaoReceita.jsx'

function App() {
  const [receitas, setReceitas] = useState([])
  const [busca, setBusca] = useState('')
  const [favoritas, setFavoritas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)

  useEffect(() => {
    async function carregarReceitas() {
      try {
        setCarregando(true)
        setErro(false)

        const resposta = await fetch('https://dummyjson.com/recipes')

        if (!resposta.ok) {
          throw new Error('Não foi possível carregar as receitas.')
        }

        const dados = await resposta.json()
        setReceitas(dados.recipes)
      } catch (erroDaBusca) {
        setErro(true)
      } finally {
        setCarregando(false)
      }
    }

    carregarReceitas()
  }, [])

  function alternarFavorita(id) {
    setFavoritas((listaAtual) => {
      if (listaAtual.includes(id)) {
        return listaAtual.filter((idFavorito) => idFavorito !== id)
      }
      return [...listaAtual, id]
    })
  }

  const visiveis = receitas.filter((receita) =>
    receita.name.toLowerCase().includes(busca.toLowerCase())
  )

  let conteudo

  if (carregando) {
    conteudo = <Carregando />
  } else if (erro) {
    conteudo = <MensagemErro texto="Não foi possível carregar as receitas." />
  } else if (visiveis.length === 0) {
    conteudo = <ListaVazia busca={busca} />
  } else {
    conteudo = (
      <div className="grade">
        {visiveis.map((receita) => (
          <CartaoReceita
            key={receita.id}
            nome={receita.name}
            foto={receita.image}
            cozinha={receita.cuisine}
            minutos={receita.prepTimeMinutes + receita.cookTimeMinutes}
            dificuldade={receita.difficulty}
            porcoes={receita.servings}
            nota={receita.rating}
            favorita={favoritas.includes(receita.id)}
            aoFavoritar={() => alternarFavorita(receita.id)}
          />
        ))}
      </div>
    )
  }

  return (
    <>
      <Cabecalho totalFavoritas={favoritas.length} />
      <main className="conteudo">
        <CampoBusca valor={busca} aoMudar={setBusca} />
        {conteudo}
      </main>
      <Rodape autor="Seu nome" />
    </>
  )
}

export default App
