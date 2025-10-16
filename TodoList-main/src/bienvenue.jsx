// src/components/Bienvenue.jsx
import PropTypes from "prop-types";

export default function Bienvenue({ nom }) {
  return <h2>Bienvenue, {nom} !</h2>;
}

// (Optionnel) Valider les props en dev
Bienvenue.propTypes = {
  nom: PropTypes.string.isRequired,
};
