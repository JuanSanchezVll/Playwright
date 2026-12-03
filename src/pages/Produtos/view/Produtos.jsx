import useProdutosViewModel from "../viewModel/useProdutosViewModel.jsx";
import FormProduto from "../../../components/FormProduto/FormProduto";
import PainelEdicaoProduto from "../../../components/PainelEdicaoProduto/PainelEdicaoProduto";
import TabelaProdutos from "../../../components/TabelaProdutos/TabelaProdutos";
import styles from "./Produtos.module.css";

export default function Produtos() {
  const {
    produtos,
    produtoSelecionado,
    totalProdutos,
    idSelecionado,
    temProdutoSelecionado,
    termoBusca,
    categoriaSelecionada,
    categoriasDisponiveis,
    filtrosAtivos,
    criarProduto,
    salvarEdicao,
    selecionarProduto,
    cancelarEdicao,
    setTermoBusca,
    setCategoriaSelecionada,
    limparFiltros,
  } = useProdutosViewModel();

  return (
    <section className={styles.pagina}>
      <div className={styles.topo}>
        <h1>Produtos</h1>
        <span className={styles.total}>{totalProdutos} produto(s) cadastrado(s)</span>
      </div>

      <div className={styles.filtros}>
        <label className={styles.campo}>
          <span>Buscar</span>
          <input
            type="search"
            placeholder="Buscar produto..."
            value={termoBusca}
            onChange={(event) => setTermoBusca(event.target.value)}
          />
        </label>

        <label className={styles.campo}>
          <span>Categoria</span>
          <select
            value={categoriaSelecionada}
            onChange={(event) => setCategoriaSelecionada(event.target.value)}
          >
            {categoriasDisponiveis.map((categoria) => (
              <option key={categoria} value={categoria}>
                {categoria}
              </option>
            ))}
          </select>
        </label>

        {filtrosAtivos && (
          <button className={styles.limpar} type="button" onClick={limparFiltros}>
            Limpar filtros
          </button>
        )}
      </div>

      <FormProduto onCriar={criarProduto} />

      {produtos.length === 0 && (
        <p className={styles.semResultados}>
          Nenhum produto encontrado para os filtros aplicados.
        </p>
      )}

      <div className={temProdutoSelecionado ? styles.gradeComPainel : styles.grade}>
        <TabelaProdutos
          produtos={produtos}
          idSelecionado={idSelecionado}
          onEditar={selecionarProduto}
        />

        {temProdutoSelecionado && (
          <PainelEdicaoProduto
            key={produtoSelecionado.id}
            produto={produtoSelecionado}
            onSalvar={salvarEdicao}
            onCancelar={cancelarEdicao}
          />
        )}
      </div>
    </section>
  );
}
