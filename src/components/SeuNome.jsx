function SeuNome({ setNome }) {
  return (
    <div className="campo-nome">
      <label htmlFor="nome">Digite seu nome:</label>
      
      <input
        type="text"
        id="nome"
        placeholder="Qual seu Nome ?"
        onChange={(e) => setNome(e.target.value)}
      />
    </div>
  );
}

export default SeuNome;
