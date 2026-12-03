import { useState } from "react";
import styles from "./PainelEdicaoProduto.module.css";

export default function PainelEdicaoProduto({ produto, onSalvar, onCancelar }) {
  const [preco, setPreco] = useState(produto.preco);
  const [quantidade, setQuantidade] = useState(produto.quantidade);

  function enviar(e) {
    e.preventDefault();
    const copiaProduto = { ...produto };
    copiaProduto.preco = Number(preco);
    copiaProduto.quantidade = Number(quantidade);
    onSalvar(copiaProduto);
  }

  return (
    <aside className={styles.painel}>
      <span className={styles.rotulo}>Editando</span>
      <h3>{produto.nome}</h3>
      <span className={styles.categoria}>{produto.categoria}</span>

      <form className={styles.form} onSubmit={enviar}>
        <label className={styles.campo}>
          Preço (R$)
          <input
            type="number"
            step="0.01"
            min="0"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
          />
        </label>
        <label className={styles.campo}>
          Quantidade em estoque
          <input
            type="number"
            min="0"
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
          />
        </label>

        <div className={styles.acoes}>
          <button type="button" className={styles.secundario} onClick={onCancelar}>
            Cancelar
          </button>
          <button type="submit" className={styles.primario}>
            Salvar
          </button>
        </div>
      </form>
    </aside>
  );
}
