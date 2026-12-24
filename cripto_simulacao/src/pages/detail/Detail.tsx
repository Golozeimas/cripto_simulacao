import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import styles from "./detail.module.css"

interface CoinProps {
    id: string;
    name: string;
    symbol: string;
    priceUsd: string;
    marketCapUsd: string;
    volumeUsd24Hr: string;
    changePercent24Hr: string;
}

export function Detail(){

    const {cripto} = useParams()
    const [listaDeMoedas, setListaDeMoedas] = useState<CoinProps[]>([])
    const [loading, setLoading] = useState(true)
    const [moeda, setMoeda] = useState<CoinProps[]>([])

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
            .finally(()=>{
                setLoading(false)
            })
        }

        buscaDados()
    }, [])

    useEffect(()=>{
        function acharId(){
            const moeda_desejada = listaDeMoedas.filter((item)=> item.id === cripto)
            setMoeda(moeda_desejada)
        }
        acharId()
    }, [listaDeMoedas])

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
        <div>
            <h1>Detalhes da Moeda</h1>
            {moeda.map((item)=>{
                return <div key={item.id}>
                    <h1>{item.name}</h1>
                    <h2>{item.symbol}</h2>
                    <h3>{item.volumeUsd24Hr}</h3>
                </div>
            })}
        </div>
    )

}