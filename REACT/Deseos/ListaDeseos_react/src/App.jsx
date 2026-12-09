import { useState } from "react";

import NewDeseo from "./DeseoInput/NewDeseo";
import "./App.css";
import DeseoList from "./DeseoOutput/DeseoList";

export default function App() {
  const [deseos, setDeseos] = useState(() => [
    { titulo: "unas mancuernas", hecho: false, fecha: Date.now() },
    { titulo: "un chupetón", hecho: true, fecha: Date.now() },
    { titulo: "una huelga", hecho: false, fecha: Date.now() },
  ]);

  function addDeseo(descDeseo) {
    setDeseos((prevDeseos) => [
      ...prevDeseos,
      { titulo: descDeseo, hecho: false, fecha: Date.now() },
    ]);

    console.log("Deseo añadido: " + descDeseo);
    console.log("numero de deseos: " + deseos.length);
  }

  function onCambiarDeseo(index, hecho) {
    setDeseos((prevDeseos) => {
      const newDeseos = [...prevDeseos];
      newDeseos[index].hecho = hecho;
      return newDeseos;
      /*fijaos que este ejemplo es exactamente igual que la función anterior (addDeseo), pero con una 
      diferencia. En la función anterior, cuando se añade un deseo, al conjunto que ya hay, se le manipula, y por tanto se establece
      En este caso, obtenemos un nuevo array, que es una copia del anterior, y a ese nuevo array le manipulamos el elemento que nos interesa. 
      Y luego devolvemos ese nuevo array, que es el que se establece como estado. */
    });
  }

  return (
    <>
      <div background-color="red">
        <h1>Deseos para este curso</h1>
        <NewDeseo onAddDeseo={addDeseo} />
        <DeseoList listaDeseos={deseos} onHechoChange={onCambiarDeseo} />
        <button
          className="Deseo-clear"
          onClick={() => setDeseos(deseos.filter((d) => !d.hecho))}
        >
          Borrar los deseos hechos
        </button>
      </div>
    </>
  );
}
