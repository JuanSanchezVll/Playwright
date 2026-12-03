import { formatarMoeda } from "../../utils/formatadores";
import styles from "./TabelaProdutos.module.css";

const ESTOQUE_MINIMO = 3;

export default function TabelaProdutos({ produtos, idSelecionado, onEditar }) {
  return (
    <table className={styles.tabela}>
      <thead>
        <tr>
          <th>Produto</th>
          <th>Categoria</th>
          <th>Preço</th>
          <th>Estoque</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {produtos.map((produto) => (
          <tr
            key={produto.id}
            className={produto.id === idSelecionado ? styles.selecionado : undefined}
          >
            <td>{produto.nome}</td>
            <td className={styles.suave}>{produto.categoria}</td>
            <td>{formatarMoeda(produto.preco)}</td>
            <td>
              <span className={produto.quantidade <= ESTOQUE_MINIMO ? styles.baixo : undefined}>
                {produto.quantidade} un.
              </span>
            </td>
            <td className={styles.direita}>
              <button className={styles.editar} onClick={() => onEditar(produto)}>
                Editar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
