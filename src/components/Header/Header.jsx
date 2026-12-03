import styles from "./Header.module.css";

const ABAS = [
  { id: "agenda", rotulo: "Agenda" },
  { id: "produtos", rotulo: "Produtos" },
];

export default function Header({ abaAtiva, onTrocarAba }) {
  return (
    <header className={styles.header}>
      <div className={styles.conteudo}>
        <span className={styles.logo}>Studio</span>
        <nav className={styles.abas}>
          {ABAS.map((aba) => (
            <button
              key={aba.id}
              className={aba.id === abaAtiva ? styles.abaAtiva : styles.aba}
              onClick={() => onTrocarAba(aba.id)}
            >
              {aba.rotulo}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
