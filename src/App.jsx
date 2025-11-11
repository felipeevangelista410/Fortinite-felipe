import { useState } from 'react'
import logo from './assets/logo.png'
import fortinite from './assets/fortinite.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
     <header className='header'> 
      <img src={logo} alt="" />
     </header>
    </div>
    
    <body>
      
     <img src={fortinite} alt= "fundo fortite" className='fort-fund'/>
    </body>
    <h1>
    Bem-vindo ao mundo de Fortnite!

    </h1>


    <h2>  Prepare-se para uma experiência eletrizante, onde cada partida é uma nova aventura.
          Em Fortnite, você mergulha em batalhas épicas, constrói estratégias únicas e mostra suas habilidades em
          um universo cheio de ação, criatividade e diversão sem limites.

          A cada atualização, o jogo se transforma,com novas skins, modos de jogo, eventos ao vivo e parcerias
          incríveis que deixam tudo ainda mais emocionante.
          Quer você esteja construindo, competindo ou apenas explorando a ilha, Fortnite está sempre evoluindo 
          para surpreender seus jogadores.
      </h2>
      <button> Começe Já </button>
    </>
  )
}

export default App
