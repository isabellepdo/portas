"use client";

import styles from "../../../../styles/Jogo.module.css"
import { useEffect, useState } from "react";
import Porta from "../../../../components/Porta";
import {atualizarPortas, criarPortas } from "../../../../functions/portas";
import Link from "next/link"
import { useParams } from "next/navigation";

export default function jogo() {
  const params = useParams();
  const [portas, setPortas] = useState(criarPortas(3,2))

  useEffect(() => {
    if (params?.portas && params?.temPresente) {
      const qtdPortas = +params.portas;
      const temPresente = +params.temPresente;

      setPortas(criarPortas(qtdPortas, temPresente));
    }
  }, [params]);

  function renderizarPortas(){
    return portas.map(porta => {
      return <Porta key={porta.numero} value={porta}
        onChange={novaPorta => setPortas(atualizarPortas(portas, novaPorta))} />
    })
  }

  return (
    <div id={styles.jogo}>
      <div className={styles.portas}>
        {renderizarPortas()}
      </div>
      <div className={styles.botoes}>
        <Link href="/">
          <button>Reiniciar Jogo</button>
        </Link>
      </div>      
    </div>
  )
}
