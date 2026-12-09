import { useState } from "react";

import NewDeseo from "./DeseoInput/NewDeseo";
import "./App.css";
import DeseoList from "./DeseoOutput/DeseoList";

export default function App() {
  const [deseos, setDeseos] = useState(() => [
    { titulo: "ir a a Luna", hecho: false, fecha: Date.now() },
    { titulo: "ir al quiropráctico", hecho: true, fecha: Date.now() },
    { titulo: "unas nike nuevas", hecho: false, fecha: Date.now() },
  ]);

  function addDeseo(descDeseo) {
    setDeseos((prevDeseos) => [
      ...prevDeseos,
      { titulo: descDeseo, hecho: false, fecha: Date.now() },
    ]);

    /*[
      ...deseos,
      { titulo: descDeseo, hecho: false, fecha: Date.now() },
    ]);*/
    console.log("Deseo añadido: " + descDeseo);
    console.log("numero de deseos: " + deseos.length);
  }

  function onCambiarDeseo(index, hecho) {
    setDeseos((prevDeseos) => {
      const newDeseos = [...prevDeseos];
      newDeseos[index].hecho = hecho;
      return newDeseos;
    });
  }

  return (
    <>
      <div background-color="red">
        <h1>Deseos</h1>
        <NewDeseo onAddDeseo={addDeseo} />
        <DeseoList listaDeseos={deseos} onHechoChange={onCambiarDeseo} />
        <button
          className="Deseo-lista__button"
          onClick={() => {
            setDeseos((prevDeseos) =>
              prevDeseos.filter((deseo) => !deseo.hecho),
            );
          }}
        >
          Limpiar hechos
        </button>
      </div>
    </>
  );
}
