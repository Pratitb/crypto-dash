import React, { useState } from 'react'
import { CoinContext } from './coinContext'
import type { CoinDataProps, ContextProps } from '../../utils/types'

export const CoinProvider: React.FC<ContextProps> = ({ children }) => {

    // STATES
    const [coinsData, setCoinData] = useState<CoinDataProps[]>([])
    const [limitOption, setLimitOption] = useState('10')
    const [optsVisible, setOptsVisible] = useState(false)
    const [searchValue, setSearchValue] = useState('')
    const [filteredCoinData, setFilteredCoinData] = useState<CoinDataProps[]>(coinsData)
    const [debounceLoader, setDebounceLoader] = useState(false)

    // FUNCTIONS
    const updateSearchValue = (value: string) => {
        setSearchValue(value)
    }
    const updateOptsVisible = () => {
        setOptsVisible(!optsVisible)
    }
    const resetLimitOption = () => {
        setLimitOption('10')
    }
    const updateCoinsData = (data: CoinDataProps[]) => {
        setCoinData(data)
    }
    const updateLimitOption = (value: string) => {
        setLimitOption(value)
    }
    const updateFilteredCoinData = (data?: CoinDataProps[]) => {
        setFilteredCoinData(data ?? [])
    }
    const updateDebounceLoader = (value: boolean) => {
        setDebounceLoader(value)
    }

    return (
        <CoinContext.Provider value={{ debounceLoader, updateDebounceLoader, filteredCoinData, updateFilteredCoinData, searchValue, updateSearchValue, optsVisible, updateOptsVisible, resetLimitOption, limitOption, updateLimitOption, coinsData, updateCoinsData }}>
            {children}
        </CoinContext.Provider>
    )
}

export default CoinProvider