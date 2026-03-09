import './App.css'
import Header from './components/Header.jsx'
import Footer from './Footer.jsx'
import Botao from './components/Botao.jsx'
import Prato from './components/prato.jsx'

function App() {
  return (
    <>
      <Header />

      <div>
        <h1>Olá, Mundo React!</h1>
        <p>Editando o App.jsx</p>
      </div>

      <div>
        <h2>Testando novos elementos</h2>
        <Botao />
        <Prato />
      </div>

      <Footer />
    </>
  )
}

export default App;