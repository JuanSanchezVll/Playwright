import { hoje, somarDias } from "../../utils/formatadores";
import styles from "./SeletorData.module.css";

export default function SeletorData({ data, onMudarData }) {
  return (
    <div className={styles.seletor}>
      <button className={styles.seta} onClick={() => onMudarData(somarDias(data, -1))}>
        ◀
      </button>
      <input
        type="date"
        className={styles.campo}
        value={data}
        onChange={(e) => onMudarData(e.target.value)}
      />
      <button className={styles.seta} onClick={() => onMudarData(somarDias(data, 1))}>
        ▶
      </button>
      <button className={styles.hoje} onClick={() => onMudarData(hoje())}>
        Hoje
      </button>
    </div>
  );
}
