import api from "../../../api/api";

export async function carregarProdutos() {
  const resposta = await api.get("/produtos");
  return resposta.data;
}

export async function criarProduto(dados) {
  const resposta = await api.post("/produtos", dados);
  return resposta.data;
}

export async function salvarEdicao(produtoEditado) {
  const resposta = await api.put(`/produtos/${produtoEditado.id}`, produtoEditado);
  return resposta.data;
}
