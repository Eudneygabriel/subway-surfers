// @ts-ignore
import { useState } from "react";
// @ts-ignore
import Header from "./Header/Header";
import Main from "./components/Main";
import Info from "./components/Info";
import Desenvolvedores from "./components/Desenvolvedores";
import Personagens from "./components/Personagens";
import Footer from "./components/Footer/Footer";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "info":
        return <Info />;
      case "developers":
        return <Desenvolvedores />;
      case "personagens":
        return <Personagens />;
      default:
        return <Main />;
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh", // altura mínima da tela
      }}
    >
      <Header onNavigate={setCurrentPage} />
      <main
        style={{
          flex: 1, // ocupa todo o espaço restante
          marginTop: "70px", // espaço abaixo do header fixo
        }}
      >
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
