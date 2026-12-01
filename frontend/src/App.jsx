import { useEffect, useState } from "react";
import "./App.css";
import Formulario from "./components/Formulario";
import Lista from "./components/Lista";
import Resumo from "./components/Resumo";

const API = "http://127.0.0.1:8000/api/albuns/";
const API_RESUMO = "http://127.0.0.1:8000/api/albuns/resumo/";

function App() {
  const [albuns, setAlbuns] = useState([]);
  const [resumo, setResumo] = useState({ total: 0, media_avaliacao: 0, melhor: null });
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");

  function carregarTudo() {
    fetch(API)
      .then((res) => res.json())
      .then((dados) => setAlbuns(dados));
    fetch(API_RESUMO)
      .then((res) => res.json())
      .then((dados) => setResumo(dados));
  }

  useEffect(() => {
    carregarTudo();
  }, []);

  async function cadastrar(dados) {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });

    if (res.ok) {
      setErro("");
      carregarTudo();
      return true;
    }

    const corpo = await res.json();
    setErro(corpo.erro);
    return false;
  }

  const albunsVisiveis = albuns.filter((album) =>
    album.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="pagina">
      <h1>Minha Coleção de Álbuns</h1>
      <Resumo resumo={resumo} />
      <Formulario aoCadastrar={cadastrar} erro={erro} />
      <h2>Álbuns cadastrados</h2>
      <input
        placeholder="Buscar por título..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />
      <Lista albuns={albunsVisiveis} />
    </div>
  );
}

export default App;