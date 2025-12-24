import React, { } from 'react'
import { IoIosClose, IoIosSearch } from 'react-icons/io'
import type { SearchProps } from '../utils/types'
import { useCoin } from '../context/coinData/coinContext'
import Loader from './Loader'

const SearchBar: React.FC<SearchProps> = ({ searchRef, searchId, searchType, searchName, searchPlaceHolder, getChangeFn, getClearFn }) => {
    const { debounceLoader, searchValue } = useCoin()

    return (
        // WRAP
        <div className='relative flex items-center text-lg bg-darkGray rounded-xl flex-1 w-full'>
            <input ref={searchRef} id={searchId} type={searchType} name={searchName} value={searchValue} placeholder={searchPlaceHolder} autoComplete='off' onChange={getChangeFn} className='bg-transparent h-[52px] w-full py-2 px-4 rounded-xl focus-visible:outline-none text-lightGray' />
            <div className='searchIcon'>{debounceLoader ? <Loader customCls={`w-6`} /> : searchValue ? <IoIosClose className='hover:bg-lightGray hover:text-medGray rounded-full cursor-pointer' size={28} onClick={getClearFn} /> : <IoIosSearch size={20} />}</div>
        </div>
    )
}

export default SearchBar