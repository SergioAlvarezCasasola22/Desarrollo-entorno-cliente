import { useState } from "react";

import "../App.css";

export default function NewDeseo({ onAddDeseo }) {
  const [newDeseo, setNewDeseo] = useState("");

  function devolverDeseo(deseo) {
    //realmente esta función devuelve el texto del deseo al componente padre

    //ojo. habria que comprobar que el deseo no sea vacio. Ahh y vaciar también el cuadro de texto
    if (deseo.trim() !== "") {
      onAddDeseo(deseo);
      setNewDeseo("");
      document.getElementById("deseo").value = "";
    }
  }

  //       Ojo cuidao. no dejarse los estilos , que luego queda cualqueir cosa

  return (
    <fieldset id="fieldset" className="Deseo-Input">
      <label htmlFor="deseo" className="Deseo-Input__label">
        introduce tu deseo
      </label>
      <input
        type="text"
        value={newDeseo}
        id="deseo"
        placeholder="Escribe tu deseo"
        className="Deseo-Input__field"
        onChange={(e) => setNewDeseo(e.target.value)}
      />
      <p>
        <button
          type="button"
          className="Deseo-Input__button"
          onClick={() => devolverDeseo(newDeseo)}
        >
          Añadir
        </button>
      </p>
    </fieldset>
  );
}

// ojo cuidao. las props que se pasan al componente hijo son como los parámetros de una función. Se pueden pasar todas las que se quieran, y el hijo puede recibirlas en un objeto.
