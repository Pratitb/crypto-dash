import type { Ref } from "react"

export interface ContextProps {
    children: React.ReactNode
}
export interface CoinDataProps {
    id: string
    symbol: string
    name: string
    image: string
    current_price: number
    market_cap: number
    market_cap_rank: number
    fully_diluted_valuation: number
    total_volume: number
    high_24h: number
    low_24h: number
    price_change_24h: number
    price_change_percentage_24h: number
    market_cap_change_24h: number
    market_cap_change_percentage_24h: number
    circulating_supply: number
    total_supply: number
    max_supply?: number
    ath: number
    ath_change_percentage: number
    ath_date: string
    atl: number
    atl_change_percentage: number
    atl_date: string
    roi?: RoiProps
    last_updated: string
}
export interface RoiProps {
    times: number
    currency: string
    percentage: number
}
export interface CoinContextProps {
    debounceLoader?: boolean
    updateDebounceLoader?: (value: boolean) => void
    filteredCoinData?: CoinDataProps[]
    updateFilteredCoinData?: (data?: CoinDataProps[]) => void
    searchValue?: string
    updateSearchValue?: (value: string) => void
    optsVisible?: boolean
    updateOptsVisible?: () => void
    resetLimitOption?: () => void
    limitOption?: string
    updateLimitOption?: (value: string) => void
    coinsData?: CoinDataProps[]
    updateCoinsData: (data: CoinDataProps[]) => void
}
export interface CoinCardProps {
    coinData?: CoinDataProps
}
export interface DropDownProps {
    data?: GenericOption[]
    getOptionFn?: (value: string) => void
    optVisible?: boolean
}
export interface GenericOption {
    label?: string,
    value?: string
}
export interface SearchProps {
    searchRef?: Ref<HTMLInputElement>
    searchId?: string
    searchType?: string
    searchName?: string
    searchPlaceHolder?: string
    getChangeFn?: (inputEvent: React.ChangeEvent<HTMLInputElement>) => void
    getClearFn?: () => void
}
export interface LoaderProps {
    customCls?: string
}
export interface DotOptionsProps {
    optsType?: string
    data?: GenericOption[]
    getDotFn?: (value?: string) => void
}