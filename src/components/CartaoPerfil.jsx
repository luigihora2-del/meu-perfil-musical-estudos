import { useState } from 'react';

const frasesMotivacao = [
  'Uma sessão focada de cada vez: não precisa resolver o projeto inteiro de uma só vez; avance um passo sólido hoje e o código já estará maior do que ontem.',
  'Constância vence a pressa: estudar um pouco todos os dias com atenção constrói mais repertório do que tentar correr tudo de última hora.',
  'Erro no código não é fracasso: cada mensagem de erro ou bug resolvido mostra que você está testando de verdade e entendendo como o sistema funciona.',
  'Clima certo, mente alerta: coloque uma batida tranquila para organizar as ideias ou uma faixa mais agitada quando precisar embalar na prática.',
  'Teoria ganha vida na tela: escrever componentes, testar no navegador e ver o layout responder é o que transforma conceito em experiência real.',
  'Pausas curtas mantêm o ritmo: levantar, respirar alguns minutos e voltar com a cabeça fresca costuma destravar muito mais rápido do que insistir cansado.',
  'Simplicidade ajuda na manutenção: código limpo e bem organizado evita dor de cabeça depois, tanto para você quanto para quem for revisar.',
  'Pequenas vitórias somam muito: deixar um componente funcionando ou limpar um arquivo desnecessário já é progresso real no seu projeto.',
  'Foco no que está ao seu alcance agora: escolha uma tarefa clara para este bloco de tempo e dê atenção total a ela até concluir.',
  'Cada projeto deixa uma marca: o que você constrói hoje vira base para os próximos desafios de desenvolvimento web, banco de dados e programação.'
];

function CartaoPerfil() {
  const [indiceFrase, setIndiceFrase] = useState(0);

  function gerarNovaFrase() {
    let novoIndice = Math.floor(Math.random() * frasesMotivacao.length);
    while (novoIndice === indiceFrase) {
      novoIndice = Math.floor(Math.random() * frasesMotivacao.length);
    }
    setIndiceFrase(novoIndice);
  }

  return (
    <section className="card bg-dark text-white shadow-lg border-0">
      <div className="card-body p-4 p-md-5">
        <span className="badge bg-info text-dark mb-2">Estudante &amp; Dev</span>
        <h2 className="card-title h3 fw-bold mb-1">Luigi</h2>
        <p className="text-light opacity-75 mb-4">
          Técnico em Informática • Foco em programação, banco de dados, desenvolvimento web e música
        </p>

        <div className="row g-4">
          <div className="col-md-6">
            <div className="card bg-white text-dark h-100 border-0 shadow-sm">
              <div className="card-body p-4">
                <h3 className="h6 text-uppercase fw-bold text-primary mb-3">
                  Perfil Musical
                </h3>
                <p className="card-text small mb-3">
                  <strong>Estilo de foco:</strong> Batidas calmas para sustentar a concentração nos detalhes técnicos e faixas mais energizadas que despertam a vontade de colocar a mão na massa e ver o projeto evoluir.
                </p>
                <p className="card-text small mb-3">
                  <strong>Momento ideal:</strong> Ideal para tardes de estudo e prática em que eu quero unir concentração limpa com motivação para construir coisas concretas.
                </p>
                <p className="card-text small mb-0">
                  <strong>Objetivo:</strong> Ajustar a energia do ambiente conforme a tarefa pede, garantindo foco contínuo e muita disposição para finalizar o que comecei.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card bg-white text-dark h-100 border-0 shadow-sm">
              <div className="card-body p-4">
                <h3 className="h6 text-uppercase fw-bold text-success mb-3">
                  Rotina de Estudos
                </h3>
                <p className="card-text small mb-3">
                  <strong>Frentes atuais:</strong> Trabalho diariamente conceitos de programação, banco de dados, desenvolvimento web, React e Bootstrap para fortalecer tanto a lógica quanto a parte visual.
                </p>
                <p className="card-text small mb-3">
                  <strong>Organização:</strong> Estruturo sessões objetivas com metas claras para cada bloco e pausas rápidas para recarregar as energias entre as atividades.
                </p>
                <p className="card-text small mb-0">
                  <strong>Prática:</strong> Levo os conteúdos direto para o código, criando telas, componentes e testes reais para fixar o que estou aprendendo.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="alert alert-secondary bg-body-tertiary text-dark border-0 mt-4 mb-0 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div>
            <span className="badge bg-primary me-2">Dica de foco</span>
            <span className="small">{frasesMotivacao[indiceFrase]}</span>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm text-nowrap"
            onClick={gerarNovaFrase}
          >
            Nova dica
          </button>
        </div>
      </div>
    </section>
  );
}

export default CartaoPerfil;