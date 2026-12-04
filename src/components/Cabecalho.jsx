function Cabecalho() {
  return (
    <header className="bg-dark text-white border-bottom border-secondary py-4">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        <div>
          <h1 className="h3 fw-bold mb-1 text-white">
            Meu Perfil Musical &amp; Estudos
          </h1>
          <p className="text-light mb-0">
            Trilha sonora de foco, rotina de estudos e projetos em desenvolvimento
          </p>
        </div>
        <span className="badge rounded-pill text-bg-primary fs-6 px-3 py-2">
          React + Bootstrap
        </span>
      </div>
    </header>
  );
}

export default Cabecalho;