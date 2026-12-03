import { useEffect, useState } from "react";
import * as ProdutosModel from "../models/ProdutosModel";

export default function useProdutosViewModel() {
  const [produtos, setProdutos] = useState([]);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [termoBusca, setTermoBusca] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todas");

  useEffect(() => {
    let ativo = true;

    async function carregarProdutos() {
      const produtosCarregados = await ProdutosModel.carregarProdutos();
      if (ativo) {
        setProdutos(produtosCarregados);
      }
    }

    carregarProdutos();

    return () => {
      ativo = false;
    };
  }, []);

  async function criarProduto(dados) {
    const novoProduto = await ProdutosModel.criarProduto(dados);
    setProdutos((produtosAtuais) => [...produtosAtuais, novoProduto]);
  }

  async function salvarEdicao(produtoEditado) {
    const produtoSalvo = await ProdutosModel.salvarEdicao(produtoEditado);
    setProdutos((produtosAtuais) =>
      produtosAtuais.map((produto) =>
        produto.id === produtoSalvo.id ? produtoSalvo : produto
      )
    );
    setProdutoSelecionado(null);
  }

  function selecionarProduto(produto) {
    setProdutoSelecionado(produto);
  }

  function cancelarEdicao() {
    setProdutoSelecionado(null);
  }

  function normalizarTexto(valor) {
    return valor.trim().toLowerCase();
  }

  const categoriasDisponiveis = [
    "Todas",
    ...Array.from(
      new Set(
        produtos
          .map((produto) => produto.categoria)
          .filter((categoria) => Boolean(categoria))
      )
    ).sort((a, b) => a.localeCompare(b)),
  ];

  const termoNormalizado = normalizarTexto(termoBusca);
  const produtosFiltrados = produtos.filter((produto) => {
    const correspondeCategoria =
      categoriaSelecionada === "Todas" || produto.categoria === categoriaSelecionada;
    if (!correspondeCategoria) {
      return false;
    }

    if (!termoNormalizado) {
      return true;
    }

    return normalizarTexto(produto.nome).includes(termoNormalizado);
  });

  const totalProdutos = produtosFiltrados.length;
  const idSelecionado = produtoSelecionado?.id ?? null;
  const temProdutoSelecionado = Boolean(produtoSelecionado);
  const filtrosAtivos = Boolean(termoNormalizado) || categoriaSelecionada !== "Todas";

  function limparFiltros() {
    setTermoBusca("");
    setCategoriaSelecionada("Todas");
  }

  return {
    produtos: produtosFiltrados,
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
  };
}
