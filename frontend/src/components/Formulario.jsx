import { useState } from "react";

function Formulario({ aoCadastrar, erro }) {
  const [titulo, setTitulo] = useState("");
  const [artista, setArtista] = useState("");
  const [ano, setAno] = useState("");
  const [avaliacao, setAvaliacao] = useState("");

  async function enviar(evento) {
    evento.preventDefault();
    const ok = await aoCadastrar({
      titulo,
      artista,
      ano: Number(ano),
      avaliacao: Number(avaliacao),
    });
    if (ok) {
      setTitulo("");
      setArtista("");
      setAno("");
      setAvaliacao("");
    }
  }

  return (
    <form onSubmit={enviar}>
      <input placeholder="Título" value={titulo}
        onChange={(e) => setTitulo(e.target.value)} required />
      <input placeholder="Artista" value={artista}
        onChange={(e) => setArtista(e.target.value)} required />
      <input placeholder="Ano" type="number" value={ano}
        onChange={(e) => setAno(e.target.value)} required />
      <input placeholder="Avaliação" type="number" step="0.1" value={avaliacao}
        onChange={(e) => setAvaliacao(e.target.value)} required />
      <button type="submit">Cadastrar</button>
      {erro && <p className="erro">{erro}</p>}
    </form>
  );
}

export default Formulario;