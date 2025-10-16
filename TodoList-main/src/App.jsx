// src/App.jsx
import Bienvenue from "./components/Bienvenue";

export default function App() {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: 24 }}>
      <h1>Démo Props</h1>

      {/* On passe la prop "nom" au composant */}
      <Bienvenue nom="Sami" />

      {/* Tu peux le réutiliser avec d'autres valeurs */}
      <Bienvenue nom="Aïcha" />
      <Bienvenue nom="Karim" />
    </main>
  );
}
