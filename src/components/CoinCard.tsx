import type { CoinCardProps } from "../utils/types"

const CoinCard: React.FC<CoinCardProps> = ({ coinData }) => {
    const formatUS = (num?: number) => {
        if (num == null) return "--"
        return num.toLocaleString("en-US")
    }
    const checkChange = (num?: number) => ({
        value: num,
        negativeChange: (num ?? 0) < 0,
    })


    const { value, negativeChange } = checkChange(coinData?.price_change_percentage_24h)

    return (
        <div className="bg-darkGray p-4 flex-1 rounded-xl shadow-xl text-white hover:bg-darkBlue hover:-translate-y-2">
            {/* HEADER */}
            <div className="flex items-start gap-2">
                <img src={coinData?.image} className="max-w-8" alt="" />
                {/* NAMES */}
                <div className="mb-4">
                    <p className="text-xl font-bold ellipsis">{coinData?.market_cap_rank}. {coinData?.name}</p>
                    <p className="text-lightGray text-sm uppercase">{coinData?.symbol}</p>
                </div>
            </div>
            {/* MID */}
            <div>
                {/* PRICE */}
                <div className="flex text-base capitalize">
                    <p>price:&nbsp; ${formatUS(coinData?.current_price)}</p>
                </div>
                {/* CHANGE */}
                <p className={`text-base`}>Change 24h:&nbsp;<span className={`${negativeChange ? 'text-red-500' : 'text-green-500'}`}>{value}%</span></p>
                {/* MARKET CAP */}
                <div className="capitalize text-base">
                    <p>market cap:&nbsp;${formatUS(coinData?.market_cap)}</p>
                </div>
                {/* LOW */}
                <p>Low: ${formatUS(coinData?.low_24h)}</p>
                {/* ATH */}
                <p>All time high: ${formatUS(coinData?.ath)}</p>
            </div>
        </div>
    )
}

export default CoinCard