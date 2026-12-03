import styles from "./CardAgendamento.module.css";

const ROTULOS_STATUS = {
  agendado: "Agendado",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

export default function CardAgendamento({ agendamento, nomeServico }) {
  return (
    <article className={styles.card}>
      <span className={styles.hora}>{agendamento.hora}</span>
      <div className={styles.info}>
        <strong>{agendamento.cliente}</strong>
        <span className={styles.servico}>{nomeServico}</span>
      </div>
      <span className={`${styles.status} ${styles[agendamento.status]}`}>
        {ROTULOS_STATUS[agendamento.status]}
      </span>
    </article>
  );
}
