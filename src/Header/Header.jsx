import "./Header.css";

function Header({ onNavigate }) {
  return (
    <header className="header">
      {/* Transformar o título em link para a página inicial */}
      <button onClick={() => onNavigate("home")} className="header-title-link">
        <h1 className="header-title">Subway Surfers</h1>
      </button>

      <div className="header-buttons">
        <button onClick={() => onNavigate("info")} className="header-button">
          Sobre o Jogo
        </button>

        <button
          onClick={() => onNavigate("developers")}
          className="header-button"
        >
          Desenvolvedores
        </button>

        {/* NOVO BOTÃO */}
        <button
          onClick={() => onNavigate("personagens")}
          className="header-button"
        >
          Personagens
        </button>
      </div>
    </header>
  );
}

export default Header;
