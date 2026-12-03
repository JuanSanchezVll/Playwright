import styles from "./Modal.module.css";

export default function Modal({ titulo, onFechar, children }) {
  return (
    <div className={styles.fundo} onClick={onFechar}>
      <div className={styles.caixa} onClick={(e) => e.stopPropagation()}>
        <div className={styles.topo}>
          <h2>{titulo}</h2>
          <button className={styles.fechar} onClick={onFechar} aria-label="Fechar">
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
