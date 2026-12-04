function Rodape() {
  return (
    <footer className="bg-dark text-light border-top border-secondary py-3 mt-auto">
      <div className="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
        <span className="small text-light">
          Meu Perfil Musical &amp; Estudos • Desenvolvido por <strong className="fw-semibold text-white">Luigi</strong>
        </span>
        <span className="small text-info fw-semibold">
          React + Vite + Bootstrap
        </span>
      </div>
    </footer>
  );
}

export default Rodape;