import "./Personagens.css";
import jakeImg from "../assets/Jake.webp";
import trickyImg from "../assets/Tricky.webp";
import FreshImg from "../assets/Fresh.webp";
import YutaniImg from "../assets/Yutani.webp";

function Personagens() {
  return (
    <main className="personagens">
      <h1>Personagens – Subway Surfers</h1>

      <h2>Introdução</h2>
      <p>
        Os personagens de Subway Surfers são uma das partes mais importantes do
        jogo. Cada personagem possui um estilo visual único, roupas distintas e
        inspirações ligadas à cultura urbana, juventude e diversidade.
      </p>
      <p>
        Ao longo dos anos, novos personagens foram adicionados através das
        atualizações do jogo, mas tudo começou com um pequeno grupo que marcou o
        início desta aventura nos trilhos do metro.
      </p>

      <h2>Personagens do jogo (visão geral)</h2>
      <p>
        Atualmente, Subway Surfers conta com dezenas de personagens jogáveis,
        desbloqueáveis através de moedas, chaves, eventos especiais ou compras
        opcionais.
      </p>

      <ul>
        <li>Estilos de roupa variados (streetwear, futurista, cultural)</li>
        <li>Representação de diferentes culturas e cidades do mundo</li>
        <li>Expressões ligadas à arte urbana e juventude</li>
        <li>Versões especiais e outfits alternativos</li>
      </ul>

      <p>
        Apesar da grande variedade, quatro personagens principais foram os
        primeiros a aparecer no jogo e são considerados os fundadores do
        universo Subway Surfers.
      </p>

      <h2>Os 4 personagens principais</h2>

      <h3>🧢 Jake</h3>

      <img
        src={jakeImg}
        alt="Jake - Subway Surfers"
        className="personagem-image"
      />
      <p>
        Jake é o personagem principal e o rosto mais conhecido de Subway
        Surfers.
      </p>
      <p>
        <strong>Características físicas:</strong> cabelo castanho, boné, hoodie,
        calças de ganga e ténis.
      </p>
      <p>
        <strong>Personalidade:</strong> aventureiro, confiante e criativo.
      </p>
      <p>
        <strong>Importância:</strong> primeiro personagem jogável e símbolo do
        espírito do jogo.
      </p>

      <h3>🎀 Tricky</h3>
      <img
        src={trickyImg}
        alt="Tricky - Subway Surfers"
        className="personagem-image"
      />

      <p>Tricky é uma das personagens femininas mais populares do jogo.</p>
      <p>
        <strong>Características físicas:</strong> cabelo loiro, gorro vermelho,
        óculos grandes e roupa colorida.
      </p>
      <p>
        <strong>Personalidade:</strong> confiante, ousada e cheia de atitude.
      </p>

      <h3>🎧 Fresh</h3>
      <img
        src={FreshImg}
        alt="Fresh - Subway Surfers"
        className="personagem-image"
      />
      <p>Fresh destaca-se pelo seu estilo ligado à música.</p>
      <p>
        <strong>Características físicas:</strong> boné grande, headphones, roupa
        inspirada no hip-hop.
      </p>
      <p>
        <strong>Personalidade:</strong> divertido, relaxado e criativo.
      </p>

      <h3>🤖 Yutani</h3>
      <img
        src={YutaniImg}
        alt="Yutani - Subway Surfers"
        className="personagem-image"
      />
      <p>Yutani é a personagem mais diferente do grupo inicial.</p>
      <p>
        <strong>Características físicas:</strong> visual futurista com detalhes
        tecnológicos.
      </p>
      <p>
        <strong>Personalidade:</strong> inteligente, curiosa e misteriosa.
      </p>

      <h2>Evolução dos personagens</h2>
      <ul>
        <li>Novos personagens ligados às cidades do World Tour</li>
        <li>Outfits e roupas alternativas</li>
        <li>Personagens temáticos e comemorativos</li>
      </ul>

      <p className="final">
        Mesmo com tantas novidades, Jake, Tricky, Fresh e Yutani continuam a ser
        a base do jogo e os personagens mais icónicos da sua história.
      </p>
    </main>
  );
}

export default Personagens;
