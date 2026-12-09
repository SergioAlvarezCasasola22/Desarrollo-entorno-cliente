import DeseoItem from "./DeseoItem";
import PropTypes from "prop-types";
import "../App.css";

export default function DeseoList({ listaDeseos, onHechoChange }) {
  function imprimirDeseo(deseo) {
    console.log("Deseo: " + deseo.titulo);
    console.log("Hecho: " + deseo.hecho);
    console.log("Fecha: " + deseo.fecha);
  }

  // Si quieres imprimirlos en consola, usa forEach fuera del JSX
  listaDeseos.forEach((deseo) => imprimirDeseo(deseo));

  return (
    <>
      <h1>Lista de deseos</h1>
      <ul className="Deseo-List">
        {listaDeseos.map((des, index) => (
          <DeseoItem
            key={index}
            deseo={des}
            onHechoChange={(hecho) => onHechoChange(index, hecho)}
          />
        ))}
      </ul>
    </>
  );
}

DeseoList.propTypes = {
  listaDeseos: PropTypes.arrayOf(
    // Corregido: coincide con el nombre de la prop
    PropTypes.shape({
      titulo: PropTypes.string,
      hecho: PropTypes.bool,
      fecha: PropTypes.string,
    }),
  ).isRequired,
  onHechoChange: PropTypes.func.isRequired,
};

DeseoList.defaultProps = {
  listaDeseos: [], // Corregido: 'l' minúscula
};
