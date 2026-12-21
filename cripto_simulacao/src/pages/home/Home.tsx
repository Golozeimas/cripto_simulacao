import { BsSearch } from 'react-icons/bs'
import styles from './home.module.css'
import { Link } from 'react-router-dom'

export function Home(){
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

            <table>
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
                    <tr>
                        <td data-label="Moeda" ><Link to={"/detail/bitcoin"}><label>Bitcoin</label> | BTC </Link></td>
                        <td data-label="Valor Mercado" > 1T </td>
                        <td data-label="Preço" >8.000</td>
                        <td data-label="Volume" >2B</td>
                        <td data-label="Mudança 24h" > 2% </td>
                    </tr>
                </tbody>
            </table>
        </main>
    )
}

