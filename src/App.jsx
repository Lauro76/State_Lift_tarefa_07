import { useState } from "react";
import "./App.css";
import SeuNome from "./components/SeuNome";
import Saudacao from "./components/Saudacao";

function App() {
  const [nome, setNome] = useState("");

  return (
    <div className="container">
       <h1>  State Lift !</h1>
       <SeuNome setNome={setNome} />
       {nome && <Saudacao nome={nome} />}

       <footer>
        <p>Aluno: <strong>lauro.etec@example.com</strong></p>
      </footer>
    </div>
  );
}

export default App;
