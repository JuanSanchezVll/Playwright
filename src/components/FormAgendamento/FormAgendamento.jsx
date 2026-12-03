import { useEffect, useState } from "react";
import styles from "./FormAgendamento.module.css";

const ICONE_RELOGIO = encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><text x='2' y='26' font-size='24'>⏰</text></svg>"
);
const CURSOR_RELOGIO = `url("data:image/svg+xml,${ICONE_RELOGIO}") 16 16, auto`;
const CURSOR_ORGINAL = `auto`;

export default function FormAgendamento({ servicos, dataInicial, onSalvar, onCancelar }) {
  const [cliente, setCliente] = useState("");
  const [servicoId, setServicoId] = useState("");
  const [data, setData] = useState(dataInicial);
  const [hora, setHora] = useState("");
  const [erro, setErro] = useState("");


  useEffect(() => {
    document.body.style.cursor = CURSOR_RELOGIO;
      return ()=>{
        document.body.style.cursor = "";
    }
  }, []);

  function enviar(e) {
    e.preventDefault();

    if (!cliente || !servicoId || !data || !hora) {
      setErro("Preencha todos os campos.");
      return;
    }

    onSalvar({ cliente, servicoId: Number(servicoId), data, hora });
  }

  return (
    <form className={styles.form} onSubmit={enviar}>
      <label className={styles.campo}>
        Cliente
        <input value={cliente} onChange={(e) => setCliente(e.target.value)} />
      </label>

      <label className={styles.campo}>
        Serviço
        <select value={servicoId} onChange={(e) => setServicoId(e.target.value)}>
          <option value="">Selecione…</option>
          {servicos.map((servico) => (
            <option key={servico.id} value={servico.id}>
              {servico.nome}
            </option>
          ))}
        </select>
      </label>

      <div className={styles.linha}>
        <label className={styles.campo}>
          Data
          <input type="date" value={data} onChange={(e) => setData(e.target.value)} />
        </label>
        <label className={styles.campo}>
          Horário
          <input type="time" value={hora} onChange={(e) => setHora(e.target.value)} />
        </label>
      </div>

      {erro && <p className={styles.erro}>{erro}</p>}

      <div className={styles.acoes}>
        <button type="button" className={styles.secundario} onClick={onCancelar}>
          Cancelar
        </button>
        <button type="submit" className={styles.primario}>
          Agendar
        </button>
      </div>
    </form>
  );
}
