
  import aluno from "./components/AlunoCard/aluno.json"
import './App.css'
import Aluno from "./components/AlunoCard/Aluno"

function App() {
  return (
    <>
      <h1>Lista de Alunos</h1>

      {aluno.map((aluno, index) => (
        <Aluno
          key={index}
          nome={aluno.nome}
          idade={aluno.idade}
          curso={aluno.curso}
        />
      ))}
    </>
  )
}

export default App
