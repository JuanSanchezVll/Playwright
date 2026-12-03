import { useState } from "react";
import styles from "./FormProduto.module.css";

const CATEGORIAS = ["Cabelo", "Barba", "Unhas"];

export default function FormProduto({ onCriar }) {
  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const [preco, setPreco] = useState("");
  const [quantidade, setQuantidade] = useState("");

  async function enviar(e) {
    e.preventDefault();

    if (!nome || !preco || !quantidade) {
      return;
    }

    await onCriar({
      nome,
      categoria,
      preco: Number(preco),
      quantidade: Number(quantidade),
    });

    setNome("");
    setPreco("");
    setQuantidade("");
  }

  return (
    <form className={styles.form} onSubmit={enviar}>
      <h3>Novo produto</h3>
      <div className={styles.campos}>
        <label className={`${styles.campo} ${styles.largo}`}>
          Nome
          <input value={nome} onChange={(e) => setNome(e.target.value)} />
        </label>
        <label className={styles.campo}>
          Categoria
          <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            {CATEGORIAS.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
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
          Quantidade
          <input
            type="number"
            min="0"
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
          />
        </label>
        <button type="submit" className={styles.botao}>
          Cadastrar
        </button>
      </div>
    </form>
  );
}
