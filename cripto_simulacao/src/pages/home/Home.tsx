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
    
    const [loading, setLoading] = useState(true)
    const [listaDeMoedas, setListaDeMoedas] = useState<CoinProps[]>([])
    const [limit, setLimit] = useState(10)

    useEffect(()=>{ 
        async function buscaDados(){
            const apiKey = import.meta.env.VITE_COINCAP_API_KEY

            await fetch(`https://rest.coincap.io/v3/assets?limit=${limit}&offset=0&apiKey=${apiKey}`)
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
            .finally(()=>{
                setLoading(false)
            })
        }

        buscaDados()
    }, [limit])


    const navigate = useNavigate()

    const [input, setInput] = useState("")

    


    function formataUSA(price: number){
        const moedaBrl = new Intl.NumberFormat("en-US",{
            style: "currency",
            currency: "USD"
        }).format(price)

        return moedaBrl
    }
    const formataCompacto = (price: number) =>{
        const formatado = new Intl.NumberFormat("en-US",{
            style: "currency",
            currency: "USD",
            notation: "compact"
        }).format(price)

        return formatado
    }

    function handleSubmit(e: FormEvent){
        e.preventDefault();

        if(input === "") return
        
        navigate(`detail/${input}`)

    }

    function handleMore(e){
        e.preventDefault();
        
        setLimit(limit + 10)
    }

    if(loading){
        return (
            <main className={styles.loadingContainer}>
                <div className={styles.loadingCard} role="status" aria-live="polite">
                    <span className={styles.spinner} aria-hidden="true" />
                    <h1 className={styles.loadingTitle}>Carregando moedas...</h1>
                    <p className={styles.loadingText}>Buscando cotações atualizadas</p>
                </div>
            </main>
        )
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
                                <Link to={`detail/${item.id}`} className={styles.coinLink}>
                                    <img
                                        src={`https://assets.coincap.io/assets/icons/${item.symbol.toLowerCase()}@2x.png`}
                                        alt={item.name}
                                        className={styles.coinLogo}
                                    />
                                    <span className={styles.coinName}>{item.name}</span>
                                    <span className={styles.coinDivider}>|</span>
                                    <span className={styles.coinSymbol}>{item.symbol}</span>
                                </Link>
                            </td>
                            <td className={styles.tdValue} data-label="Valor Mercado">{formataUSA(Number(item.marketCapUsd))}</td>
                            <td className={styles.tdValue} data-label="Preço">{formataUSA(Number(item.priceUsd))}</td>
                            <td className={styles.tdValue} data-label="Volume">{formataCompacto(Number(item.volumeUsd24Hr))}</td>
                            <td className={Number(item.changePercent24Hr) > 0 ? styles.tdProfit: styles.tdLoss} data-label="Mudança 24h">
                                {Number(item.changePercent24Hr).toFixed(2).replace(".", ",")}%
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

