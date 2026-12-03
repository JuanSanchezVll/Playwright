import api from "../../../api/api";

export async function carregarServiços() {
  const resposta = await api.get("/servicos");
  return resposta.data;
}

export async function carregarAgendamentos(data) {
  const resposta = await api.get("/agendamentos", {
    params: { data, _sort: "hora" },
  });
  return resposta.data;
}

export async function salvarAgendamento(dados) {
  const resposta = await api.post("/agendamentos", {
    ...dados,
    status: "agendado",
  });
  return resposta.data;
}
