import { useState } from "react";
import Header from "./components/Header/Header";
import Agenda from "./pages/Agenda/view/Agenda";
import Produtos from "./pages/Produtos/view/Produtos";

export default function App() {
  const [abaAtiva, setAbaAtiva] = useState("agenda");

  return (
    <>
      <Header abaAtiva={abaAtiva} onTrocarAba={setAbaAtiva} />
      <main>
        {abaAtiva === "agenda" && <Agenda />}
        {abaAtiva === "produtos" && <Produtos />}
      </main>
    </>
  );
}
