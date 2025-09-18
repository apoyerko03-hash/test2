import { useState } from 'react'
import './App.css'
import SumForm from './components/SumForm';
import Result from './components/Result';
import Busqueda from './components/Busqueda' 

function App() {
  const [result, setResult] = useState(0)

  return (
<div style={{padding: '20px'}}>
  <h1>Calculadora</h1>
  <SumForm OnSum={setResult}></SumForm>
  <Result value={result}/>
        <hr style={{ margin: '30px 0' }} />
      <h1>Búsqueda Binaria</h1>
      <Busqueda />
</div>
  )
}


export default App
