function Resumo({ resumo }) {
  return (
    <div>
      <p>Total: {resumo.total}</p>
      <p>Média: {resumo.media_avaliacao}</p>
      <p>Melhor: {resumo.melhor ?? "-"}</p>
    </div>
  );
}

export default Resumo;