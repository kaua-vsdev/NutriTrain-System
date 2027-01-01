import { useState } from "react";
import CadastroUsuario from "./components/cadastroUsuario";
import PainelUsuario from "./components/PainelUsuario";
import "./App.css";

function App() {
  const [usuario, setUsuario] = useState(null);

  if (!usuario) {
    return <CadastroUsuario onCadastrar={setUsuario} />;
  }

  return <PainelUsuario usuario={usuario} onSair={() => setUsuario(null)} />;
}

export default App;
