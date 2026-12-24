import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { BsArrowLeft } from "react-icons/bs"
import styles from "./detail.module.css"

interface CoinProps {
    id: string;
    name: string;
    symbol: string;
    rank?: string;
    priceUsd: string;
    marketCapUsd: string;
    volumeUsd24Hr: string;
    changePercent24Hr: string;
    formatedPrice?: string;
    formatedMarket?: string;
    formatedVolume?: string;
}

export function Detail() {
    const navigate = useNavigate()
    const { cripto } = useParams()
    const [loading, setLoading] = useState(true)
    const [moeda, setMoeda] = useState<CoinProps>()

    useEffect(() => {
        async function buscaDados() {
            if (!cripto) {
                navigate("/")
                return
            }

            const apiKey = import.meta.env.VITE_COINCAP_API_KEY

            try {
                const response = await fetch(
                    `https://rest.coincap.io/v3/assets/${cripto.trim().toLowerCase()}?apiKey=${apiKey}`
                )

                if (!response.ok) {
                    throw new Error(`Erro HTTP: ${response.status}`)
                }

                const json = await response.json()

                if (!json.data || "error" in json) {
                    navigate("/")
                    return
                }

                const price = Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                })

                const priceCompact = Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                    notation: "compact",
                })

                const resultData: CoinProps = {
                    ...json.data,
                    formatedPrice: price.format(Number(json.data.priceUsd) || 0),
                    formatedMarket: priceCompact.format(Number(json.data.marketCapUsd) || 0),
                    formatedVolume: priceCompact.format(Number(json.data.volumeUsd24Hr) || 0),
                }

                setMoeda(resultData)
            } catch (err) {
                console.error("Erro ao buscar moeda:", err)
                navigate("/")
            } finally {
                setLoading(false)
            }
        }

        buscaDados()
    }, [cripto, navigate])

    if (loading || !moeda) {
        return (
            <main className={styles.loadingContainer}>
                <div className={styles.loadingCard} role="status" aria-live="polite">
                    <span className={styles.spinner} aria-hidden="true" />
                    <h1 className={styles.loadingTitle}>Carregando moeda...</h1>
                    <p className={styles.loadingText}>Buscando cotações atualizadas</p>
                </div>
            </main>
        )
    }

    const changePercent = Number(moeda.changePercent24Hr) || 0
    const changeFormatted = `${changePercent > 0 ? "+" : ""}${changePercent.toFixed(2).replace(".", ",")}%`

    return (
        <main className={styles.container}>
            <div className={styles.topBar}>
                <button
                    type="button"
                    className={styles.backButton}
                    onClick={() => navigate("/")}
                >
                    <BsArrowLeft size={18} aria-hidden="true" />
                    <span>Voltar</span>
                </button>
                {moeda.rank && (
                    <span className={styles.rankBadge}>Rank #{moeda.rank}</span>
                )}
            </div>

            <section className={styles.detailCard}>
                <header className={styles.coinHeader}>
                    <div className={styles.coinIdentity}>
                        <img
                            src={`https://assets.coincap.io/assets/icons/${moeda.symbol.toLowerCase()}@2x.png`}
                            alt={`Logo ${moeda.name}`}
                            className={styles.coinLogo}
                        />
                        <div className={styles.coinTitleGroup}>
                            <h1 className={styles.coinName}>{moeda.name}</h1>
                            <span className={styles.coinSymbol}>{moeda.symbol}</span>
                        </div>
                    </div>

                    <div className={styles.priceHighlight}>
                        <span className={styles.priceLabel}>Preço atual</span>
                        <strong className={styles.priceValue}>{moeda.formatedPrice}</strong>
                        <span
                            className={`${styles.changeBadge} ${
                                changePercent > 0
                                    ? styles.badgeProfit
                                    : changePercent < 0
                                        ? styles.badgeLoss
                                        : styles.badgeNeutral
                            }`}
                        >
                            {changeFormatted} (24h)
                        </span>
                    </div>
                </header>

                <div className={styles.divider} />

                <div className={styles.statsGrid}>
                    <article className={styles.statCard}>
                        <span className={styles.statLabel}>Preço</span>
                        <strong className={styles.statValue}>{moeda.formatedPrice}</strong>
                    </article>

                    <article className={styles.statCard}>
                        <span className={styles.statLabel}>Valor de Mercado</span>
                        <strong className={styles.statValue}>{moeda.formatedMarket}</strong>
                    </article>

                    <article className={styles.statCard}>
                        <span className={styles.statLabel}>Volume (24h)</span>
                        <strong className={styles.statValue}>{moeda.formatedVolume}</strong>
                    </article>

                    <article className={styles.statCard}>
                        <span className={styles.statLabel}>Mudança 24h</span>
                        <strong
                            className={`${styles.statValue} ${
                                changePercent > 0
                                    ? styles.profit
                                    : changePercent < 0
                                        ? styles.loss
                                        : styles.neutral
                            }`}
                        >
                            {changeFormatted}
                        </strong>
                    </article>
                </div>
            </section>
        </main>
    )
}
