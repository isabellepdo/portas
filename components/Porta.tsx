import styles from "../styles/Porta.module.css"
import PortaModel from '../model/porta'
import Presente from './Presente'


interface PortaProps {
  value: PortaModel
  onChange: (novaPorta: PortaModel) => void
}

export default function Porta(props: PortaProps) {
  const porta = props.value
  const selecionada = porta.selecionada && !porta.aberta ? styles.selecionada : ''

  const alternarSelecao = e => props.onChange(porta.alternarSelecao())
  const abrir = e => {
    e.stopPropagation()
    props.onChange(porta.abrir())
  }

  function renderizarPorta() {
    return(
      <div className={styles.porta}>
        <div className={styles.numeroDaPorta}>{porta.numero}</div>
        <div className={styles.macaneta} onClick={abrir}></div>
      </div>
    )
  }

  function renderConteudo() {
    if (porta.fechada) return renderizarPorta()
    if (porta.temPresente) return <Presente />
    return null
  }

  return (
    <div className={styles.area} onClick={alternarSelecao}>
      <div className={`${styles.estrutura} ${selecionada}`}>
        {renderConteudo()}
      </div>

      <div className={styles.chao} />
    </div>
  )
}