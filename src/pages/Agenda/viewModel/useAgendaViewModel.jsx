import { useEffect, useState } from "react";
import * as AgendaModel from "../models/AgendaModel";
import { formatarDataLonga, hoje } from "../../../utils/formatadores";

export default function useAgendaViewModel() {
  const [dataSelecionada, setDataSelecionada] = useState(hoje);
  const [agendamentos, setAgendamentos] = useState([]);
  const [servicos, setServicos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [modalAberto, setModalAberto] = useState(false);

  useEffect(() => {
    let ativo = true;

    async function carregarServicos() {
      const servicosCarregados = await AgendaModel.carregarServiços();
      if (ativo) {
        setServicos(servicosCarregados);
      }
    }

    carregarServicos();

    return () => {
      ativo = false;
    };
  }, []);

  useEffect(() => {
    let ativo = true;

    async function carregarAgendamentos() {
      setCarregando(true);
      const agendamentosCarregados = await AgendaModel.carregarAgendamentos(
        dataSelecionada
      );
      if (ativo) {
        setAgendamentos(agendamentosCarregados);
        setCarregando(false);
      }
    }

    carregarAgendamentos();

    return () => {
      ativo = false;
    };
  }, [dataSelecionada]);

  function mudarData(data) {
    setDataSelecionada(data);
  }

  function abrirModal() {
    setModalAberto(true);
  }

  function fecharModal() {
    setModalAberto(false);
  }

  function nomeDoServico(servicoId) {
    const servico = servicos.find((item) => item.id === servicoId);
    return servico ? servico.nome : "";
  }

  async function salvarAgendamento(dados) {
    const novoAgendamento = await AgendaModel.salvarAgendamento(dados);

    if (novoAgendamento.data === dataSelecionada) {
      setAgendamentos((agendamentosAtuais) =>
        [...agendamentosAtuais, novoAgendamento].sort((a, b) =>
          a.hora.localeCompare(b.hora)
        )
      );
    }

    fecharModal();
  }

  const dataFormatada = formatarDataLonga(dataSelecionada);
  const totalAgendamentos = agendamentos.length;
  const agendaVazia = !carregando && totalAgendamentos === 0;

  return {
    dataSelecionada,
    dataFormatada,
    agendamentos,
    servicos,
    carregando,
    modalAberto,
    totalAgendamentos,
    agendaVazia,
    mudarData,
    abrirModal,
    fecharModal,
    nomeDoServico,
    salvarAgendamento,
  };
}
