import DeseoItem from "./DeseoItem";
import PropTypes from "prop-types";
import "../App.css";

export default function DeseoList({ listaDeseos, onHechoChange }) {
  return (
    <>
      <div className="componente2">
        <h1 className="Deseo-lista">
          Lista de deseos {listaDeseos.reduce((acc, des) => acc + (des.hecho ? 0 : 1), 0) === 0 ? " ya realizados" : ""}
        </h1>

        <ul className="Deseo-lista">
          {listaDeseos.map((des, index) => (
            <DeseoItem
              key={index}
              deseo={des}
              onHechoChange={(hecho) => onHechoChange(index, hecho)}
            />
          ))}
        </ul>
      </div>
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
