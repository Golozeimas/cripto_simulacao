import { Link } from 'react-router-dom'
import styles from './header.module.css'
import logoImg from '../../assets/devcripto-logo.png'

export function Header(){
    return(
        <div className={styles.container}>
            <Link to="/" className={styles.logoLink} aria-label="Ir para a página inicial da DevCripto">
                <img
                    src={logoImg}
                    alt="Logo DevCripto"
                    className={styles.logo}
                />
            </Link>
        </div>
    )
}