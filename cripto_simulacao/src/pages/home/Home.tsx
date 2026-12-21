import { BsSearch } from 'react-icons/bs'
import styles from './home.module.css'
import { Link } from 'react-router-dom'

export function Home(){
    const change24h = 10

    const changeClass =
        change24h > 0
            ? styles.tdProfit
            : change24h < 0
                ? styles.tdLoss
                : styles.tdNeutral

    return(
        <main className={styles.container}>
            <form className={styles.form}>
                <input
                    type="text"
                    placeholder="Digite o nome da moeda..."
                />
                <button type="submit" aria-label="Pesquisar">
                    <BsSearch size={20} color="#FFFFFF" />
                </button>
            </form>

            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th scope='col'>Moeda</th>
                            <th scope='col'>Valor Mercado</th>
                            <th scope='col'>Preço</th>
                            <th scope='col'>Volume</th>
                            <th scope='col'>Mudança 24h</th>
                        </tr>
                    </thead>
                    <tbody id='tbody'>
                        <tr className={styles.tr}>
                            <td className={styles.tdLabel} data-label="Moeda">
                                <Link to={"/detail/bitcoin"} className={styles.coinLink}>
                                    <span className={styles.coinName}>Bitcoin</span>
                                    <span className={styles.coinDivider}>|</span>
                                    <span className={styles.coinSymbol}>BTC</span>
                                </Link>
                            </td>
                            <td className={styles.tdValue} data-label="Valor Mercado">1T</td>
                            <td className={styles.tdValue} data-label="Preço">8.000</td>
                            <td className={styles.tdValue} data-label="Volume">2B</td>
                            <td className={changeClass} data-label="Mudança 24h">
                                {change24h}%
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </main>
    )
}

