import { useEffect, useRef, useState } from "react";
import { API_URL } from "./utils/apiconfig";
import axios from "axios";
import { coinsErrTxt } from "./utils/staticText";
import { useCoin } from "./context/coinData/coinContext";
import type { CoinDataProps } from "./utils/types";
import CoinCard from "./components/CoinCard";
import Loader from "./components/Loader";
import { limitValues } from "./utils/staticData";
import { useRemHeight } from "./utils/remainingHeight";
// import Dropdown from "./components/dropdown";
import DotOptions from "./components/DotOptions";
import SearchBar from "./components/SearchBar";

const App = () => {

  // CONTEXT
  const { updateDebounceLoader, filteredCoinData, updateFilteredCoinData, searchValue, updateSearchValue, updateLimitOption, limitOption, coinsData, updateCoinsData } = useCoin()

  // STATES
  const [coinsLoader, setCoinsLoader] = useState(true)
  const [coinsErr, setCoinsErr] = useState('')
  const coinsLength = filteredCoinData?.length

  // REFS
  const coinContainer = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>
  const height = useRemHeight(coinContainer, 20)
  const globalSearch = useRef<HTMLInputElement | null>(null)


  // FUNCTIONS
  const getCoinsData = async () => {
    try {
      updateFilteredCoinData?.([])
      setCoinsLoader(true)
      const fetchCoinsData = await axios.get(`${API_URL}?vs_currency=inr&order=market_cap_desc&per_page=${limitOption}&page=1&sparkline=false`)
      updateCoinsData(fetchCoinsData?.data)
      // NO NEED TO CHECK IF RESPONSE IS NON 200
      // ALSO, AXIOS AUTOMATICALLY CONVERTS TO JSON
    }
    catch (err) {
      console.log(err, 'err')
      setCoinsErr(coinsErrTxt)

    }
    finally {
      setCoinsLoader(false)
    }
  }
  const handleDotClick = (value?: string) => {
    updateLimitOption?.(value ?? '')
  }
  const handleSearch = (inputEvent: React.ChangeEvent<HTMLInputElement>) => {
    const getSearchValue = inputEvent?.target?.value
    updateSearchValue?.(getSearchValue)
  }
  const filterOutCoinData = () => {
    if (!searchValue) updateFilteredCoinData?.(coinsData)
    else {
      const getFilteredData = coinsData?.filter((coin: CoinDataProps) => coin?.name?.toLowerCase()?.includes(searchValue?.toLowerCase()))
      updateFilteredCoinData?.(getFilteredData)
    }
  }
  const focusGlobalSearch = () => {
    if (!globalSearch?.current) return
    globalSearch?.current?.focus()
  }
  const handleSearchClear = () => {
    updateSearchValue?.('')
    focusGlobalSearch()
  }

  // EFFECTS
  useEffect(() => {
    getCoinsData()
  }, [limitOption])

  useEffect(() => {
    if (!searchValue) {
      updateFilteredCoinData?.(coinsData)
      updateDebounceLoader?.(false)
      return
    }

    updateDebounceLoader?.(true)
    const debounce = setTimeout(() => {
      filterOutCoinData()
      updateDebounceLoader?.(false)
    }, 1000);
    return () => clearTimeout(debounce)
  }, [searchValue])

  useEffect(() => {
    if (!searchValue) {
      updateFilteredCoinData?.(coinsData)
      return
    }
    else {
      filterOutCoinData()
    }
  }, [coinsData])


  return (
    <div className="min-h-screen bg-medGray">
      <div className="container">
        {/* HEAD, DROPDOWN, LENGTH */}
        <p className="capitalize text-white text-center text-3xl font-bold mb-8">crypto dash</p>
        <div className="flex flex-col justify-center items-center gap-4 sm:flex-row sm:items-start">
          {/* <Dropdown data={limitValues} getOptionFn={handleOptionClick} /> */}
          <DotOptions data={limitValues} optsType="show coins" getDotFn={handleDotClick} />
          <SearchBar searchRef={globalSearch} searchId="global-search" searchName="coin-search" searchPlaceHolder="search for a coin..." getChangeFn={handleSearch} getClearFn={handleSearchClear} />
        </div>
        <p className="text-lightGray mb-2 mt-4 capitalize font-semibold">{`showing (${coinsLength}) coins `}</p>

        {/* COIN CARDS */}
        <div className="flex flex-wrap gap-4 py-4 h-full" ref={coinContainer} style={{ maxHeight: height, overflow: 'hidden auto' }}>
          {coinsLoader && <Loader />}
          {coinsErr && <p className="text-white capitalize text-center">{coinsErr}</p>}
          {/* {<Loader />} */}
          {filteredCoinData && filteredCoinData?.map((coin: CoinDataProps, index: number) => <CoinCard key={index} coinData={coin} />)}
        </div>
      </div>
    </div>
  );
}

export default App;
