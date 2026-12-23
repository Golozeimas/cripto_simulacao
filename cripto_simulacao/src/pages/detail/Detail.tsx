import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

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

    useEffect(()=>{
        async function buscaDados(){
            await fetch(`https://rest.coincap.io/v3/assets?limit=0&offset=0&apiKey=${import.meta.env.VITE_COINCAP_API_KEY}`)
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

    return(
        <div>
            <h2>{}</h2>
            <h1>Detalhes</h1>
        </div>
    )

}