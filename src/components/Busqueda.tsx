import { useState } from "react"

function Busqueda() {
  const [oracion, setOracion] = useState("")
  const [palabra, setPalabra] = useState("")
  const [resultado, setResultado] = useState("")

  function busquedaBinaria(lista, buscar) {
    let inicio = 0
    let fin = lista.length - 1

    while (inicio <= fin) {
      let medio = Math.floor((inicio + fin) / 2)

      if (lista[medio] === buscar) {
        return medio
      } else if (lista[medio] < buscar) {
        inicio = medio + 1
      } else {
        fin = medio - 1
      }
    }
    return -1
  }

  function buscarPalabra() {
    let palabras = oracion
      .toLowerCase()
        .split(" ")
            .filter((w) => w !== "")
      .sort()

    let palabraBuscada = palabra.toLowerCase()
    let pos = busquedaBinaria(palabras, palabraBuscada)

    if (pos !== -1) {
      setResultado(`La palabra "${palabra}" está en la posición ${pos}`)
    } else {
      setResultado(`La palabra "${palabra}" no se encontró`)
    }
  }

  return (
    <div>
      <h2>Busqueda Binaria de Palabras</h2>
      <textarea
        value={oracion}
        onChange={(e) => setOracion(e.target.value)}
      />
      <br />
      <input
        type="text"
        value={palabra}
        onChange={(e) => setPalabra(e.target.value)}
      />
      <br />
      <button onClick={buscarPalabra}>Buscar</button>
      <p>{resultado}</p>
    </div>
  )
}

export default Busqueda
