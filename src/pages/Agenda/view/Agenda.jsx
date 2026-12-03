import useAgendaViewModel from "../viewModel/useAgendaViewModel.jsx";
import CardAgendamento from "../../../components/CardAgendamento/CardAgendamento";
import FormAgendamento from "../../../components/FormAgendamento/FormAgendamento";
import Modal from "../../../components/Modal/Modal";
import SeletorData from "../../../components/SeletorData/SeletorData";
import styles from "./Agenda.module.css";

export default function Agenda() {
  const {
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
  } = useAgendaViewModel();

  return (
    <section className={styles.pagina}>
      <div className={styles.topo}>
        <div>
          <h1>Agenda</h1>
          <p className={styles.data}>{dataFormatada}</p>
        </div>
        <button className={styles.novo} onClick={abrirModal}>
          + Novo agendamento
        </button>
      </div>

      <div className={styles.barra}>
        <SeletorData data={dataSelecionada} onMudarData={mudarData} />
        {!carregando && (
          <span className={styles.total}>
            {totalAgendamentos} atendimento(s)
          </span>
        )}
      </div>

      {carregando && <p className={styles.vazio}>Carregando agenda…</p>}

      {agendaVazia && (
        <p className={styles.vazio}>Nenhum atendimento neste dia.</p>
      )}

      {!carregando && (
        <div className={styles.lista}>
          {agendamentos.map((agendamento) => (
            <CardAgendamento
              key={agendamento.id}
              agendamento={agendamento}
              nomeServico={nomeDoServico(agendamento.servicoId)}
            />
          ))}
        </div>
      )}

      {modalAberto && (
        <Modal titulo="Novo agendamento" onFechar={fecharModal}>
          <FormAgendamento
            servicos={servicos}
            dataInicial={dataSelecionada}
            onSalvar={salvarAgendamento}
            onCancelar={fecharModal}
          />
        </Modal>
      )}
    </section>
  );
}
