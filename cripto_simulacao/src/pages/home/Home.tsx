import { BsSearch } from 'react-icons/bs'
import styles from './home.module.css'
import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState, type FormEvent } from 'react'

interface CoinProps {
    id: string;
    name: string;
    symbol: string;
    priceUsd: string;
    marketCapUsd: string;
    volumeUsd24Hr: string;
    changePercent24Hr: string;
}

export function Home(){

    const [listaDeMoedas, setListaDeMoedas] = useState<CoinProps[]>([])

    useEffect(()=>{ 
        async function buscaDados(){
            await fetch(`https://rest.coincap.io/v3/assets?limit=10&offset=0&apiKey=${import.meta.env.VITE_COINCAP_API_KEY}`)
            .then((response)=> {
                if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`)
                return response.json()
            })
            .then((json)=> {
                if (Array.isArray(json.data)) {
                    setListaDeMoedas(json.data)
                }
            })
            .catch((err)=> console.error("Erro ao buscar moedas:", err))
        }

        buscaDados()
    }, [])

    const navigate = useNavigate()

    const [input, setInput] = useState("")

    const change24h = 10

    const changeClass =
        change24h > 0
            ? styles.tdProfit
            : change24h < 0
                ? styles.tdLoss
                : styles.tdNeutral


    function formataBr(price: number){
        const moedaBrl = new Intl.NumberFormat("USD",{
            style: "currency",
            currency: "USD"
        }).format(price)

        return moedaBrl
    }
    function handleSubmit(e: FormEvent){
        e.preventDefault();

        if(input === "") return
        
        navigate(`detail/${input}`)

    }

    function handleMore(e){
        e.preventDefault();
        alert("Carregando mais")
    }
    

    return(
        <main className={styles.container}>
            <form className={styles.form} onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Digite o nome da moeda..."
                    value={input}
                    onChange={(e)=> setInput(e.target.value)}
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
                    {listaDeMoedas.map((item)=>(
                        <tr className={styles.tr} key={item.id}>
                            <td className={styles.tdLabel} data-label="Moeda">
                                <Link to={"/detail/bitcoin"} className={styles.coinLink}>
                                    <span className={styles.coinName}>{item.name}</span>
                                    <span className={styles.coinDivider}>|</span>
                                    <span className={styles.coinSymbol}>{item.symbol}</span>
                                </Link>
                            </td>
                            <td className={styles.tdValue} data-label="Valor Mercado">{formataBr(Number(item.marketCapUsd))}</td>
                            <td className={styles.tdValue} data-label="Preço">{formataBr(Number(item.priceUsd))}</td>
                            <td className={styles.tdValue} data-label="Volume">{item.volumeUsd24Hr}</td>
                            <td className={changeClass} data-label="Mudança 24h">
                                {change24h}%
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
                <button type="button" className={styles.buttonMore} onClick={handleMore}>
                    Carregar mais
                </button>
            </div>
        </main>
    )
}

