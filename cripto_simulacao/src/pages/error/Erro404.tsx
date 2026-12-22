import { Link } from "react-router-dom"
import styles from "./erro.module.css"

function Erro404(){

    return(
        <main className={styles.container}>
            <section className={styles.card}>
                <span className={styles.code}>404</span>
                <h1 className={styles.title}>Página não encontrada!</h1>
                <p className={styles.description}>
                    O endereço que você tentou acessar não existe ou foi movido.
                </p>
                <Link to={"/"} className={styles.homeLink}>
                    Clique para ir para a home
                </Link>
            </section>
        </main>
    )
}

export default Erro404