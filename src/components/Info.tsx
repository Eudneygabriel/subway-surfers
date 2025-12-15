import "./Info.css";
import image1 from "../assets/image1.jpg"; // caminho relativo à pasta Info.tsx

function Info() {
  return (
    <main className="info">
      <h1>Introdução ao Subway Surfers</h1>
      <img src={image1} alt="Subway Surfers" className="info-image" />
      <p>
        Subway Surfers é um jogo mobile do tipo endless runner, em que os
        jogadores controlam um personagem que corre pelos trilhos do comboio,
        desviando-se de obstáculos, coletando moedas e completando desafios. O
        jogo tornou-se um dos mais populares do mundo graças à sua jogabilidade
        simples, colorida e viciante, e é destinado a todos os públicos. Este
        site tem caráter informativo e sem fins lucrativos, criado para
        partilhar curiosidades e informações sobre o jogo.
      </p>

      <h2>História e dados do jogo</h2>
      <ul>
        <li>
          <strong>Ano de lançamento:</strong> 2012 (iOS em maio e Android no
          mesmo ano).
        </li>
        <li>
          <strong>Desenvolvedores:</strong> SYBO Games em parceria inicial com a
          Kiloo.
        </li>
        <li>
          <strong>Empresa responsável atualmente:</strong> SYBO Games, parte do
          grupo Miniclip desde 2022.
        </li>
        <li>
          <strong>Motor do jogo:</strong> Unity, permitindo portabilidade e
          atualizações constantes.
        </li>
        <li>
          <strong>Plataformas:</strong> iOS, Android, Amazon, versões web e
          outras plataformas móveis.
        </li>
        <li>
          <strong>Objetivo do jogo:</strong> Correr o máximo possível, coletar
          moedas, evitar obstáculos e completar desafios diários e semanais.
        </li>
      </ul>

      <h2>Curiosidades sobre a evolução do jogo</h2>
      <ul>
        <li>
          O jogo apresenta o World Tour, levando os jogadores a diferentes
          cidades do mundo com cenários temáticos.
        </li>
        <li>
          Personagens, hoverboards e itens especiais são adicionados
          regularmente para manter o jogo atualizado e atrativo.
        </li>
        <li>
          É um jogo free-to-play, com microtransações opcionais para desbloquear
          itens e personagens.
        </li>
        <li>
          Desde o seu lançamento, o jogo já ultrapassou mais de 2,7 mil milhões
          de downloads em todo o mundo.
        </li>
      </ul>
    </main>
  );
}

export default Info;
