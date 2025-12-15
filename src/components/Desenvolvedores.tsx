import "./Desenvolvedores.css";
import syboImage from "../assets/SYBO Games.jpg";

function Desenvolvedores() {
  return (
    <main className="developers">
      <h1>Desenvolvedores de Subway Surfers</h1>

      <img src={syboImage} alt="SYBO Games" className="developers-image" />
      <p>
        Subway Surfers foi criado e desenvolvido principalmente pela{" "}
        <strong>SYBO Games</strong>, uma empresa de jogos dinamarquesa, em
        colaboração inicial com a <strong>Kiloo</strong>, outra empresa
        dinamarquesa de desenvolvimento de jogos. O objetivo das duas empresas
        era criar um jogo mobile divertido e acessível, baseado num conceito
        simples: um grafiteiro fugindo da polícia nos trilhos de comboio.
      </p>

      <h2>SYBO Games</h2>
      <p>
        Fundada por Sylvester Rishøj Jensen e Bodie Jahn-Mulliner, a SYBO Games
        iniciou-se como uma produtora de animações, criando curtas-metragens. A
        ideia de Subway Surfers surgiu de um desses projetos de animação.
      </p>
      <p>
        A empresa é responsável pelo desenvolvimento contínuo do jogo, incluindo
        a criação de personagens, cenários, mecânicas de jogo e eventos.
      </p>
      <p>
        Em 2022, a SYBO foi adquirida pelo grupo Miniclip, uma grande empresa
        suíça de jogos online, garantindo recursos adicionais para expandir e
        manter Subway Surfers.
      </p>

      <h2>Kiloo</h2>
      <p>
        Kiloo colaborou no lançamento inicial do jogo, principalmente no suporte
        técnico, marketing e distribuição.
      </p>
      <p>
        Em 2020, a Kiloo deixou de trabalhar ativamente no projeto, e o
        desenvolvimento passou a ser totalmente gerido pela SYBO Games.
      </p>

      <h2>Desafios enfrentados pelos desenvolvedores</h2>
      <ul>
        <li>
          <strong>Manter o jogo atualizado:</strong> novas cidades, personagens,
          hoverboards e eventos especiais.
        </li>
        <li>
          <strong>Compatibilidade:</strong> iOS, Android, Amazon e web, exigindo
          atenção constante à performance e correção de bugs.
        </li>
        <li>
          <strong>Monetização equilibrada:</strong> microtransações sem
          prejudicar a experiência gratuita.
        </li>
        <li>
          <strong>Gestão de equipa:</strong> saída da Kiloo em 2020 e aquisição
          pela Miniclip em 2022 exigiram reorganização do projeto.
        </li>
      </ul>

      <h2>Evolução do jogo pelos desenvolvedores</h2>
      <ul>
        <li>Introdução do World Tour com cidades e desafios únicos.</li>
        <li>Criação de dezenas de personagens e hoverboards desbloqueáveis.</li>
        <li>Eventos semanais e temáticos para engajar os jogadores.</li>
        <li>Adaptação constante às novas tecnologias usando o motor Unity.</li>
      </ul>

      <h2>Curiosidades</h2>
      <ul>
        <li>
          Inspirado num curta-metragem da SYBO sobre um grafiteiro a fugir da
          polícia.
        </li>
        <li>
          Um dos jogos mobile mais baixados da história, com mais de 2,7 mil
          milhões de downloads até hoje.
        </li>
        <li>
          A equipa da SYBO continua a expandir o jogo com novas cidades, eventos
          e personagens.
        </li>
      </ul>
    </main>
  );
}

export default Desenvolvedores;
