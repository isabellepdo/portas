"use client";

import { useState } from "react";
import styles from "../styles/Formulario.module.css"
import Card from "../components/Card";
import EntradaNumerica from "../components/EntradaNumerica";
import Link from "next/link"

export default function Formulario() {
  const [qtdePortas, setQtdePortas] = useState(3)
  const [comPresente, setComPresente] = useState(1)

  return (
    <div className={styles.formulario}>
      <div>
        <Card bgcolor="#c0392c">
          <h1>Monty Hall</h1>
        </Card>
        
        <Card>
          <EntradaNumerica text="Porta com Presente?" 
            value={comPresente} 
            onChange={novaPortaComPresente => setComPresente(novaPortaComPresente)}/>
        </Card>
      </div>
      <div>
        <Card>
          <EntradaNumerica text="Qtde Portas?" 
            value={qtdePortas} 
            onChange={novaQtde => setQtdePortas(novaQtde)}/>
        </Card>
        <Card bgcolor="#28a085">
          <Link href={`/jogo/${qtdePortas}/${comPresente}`}>
            <h2  className={styles.link}>Iniciar</h2>
          </Link>
        </Card>
      </div>
    </div>
  )
}
