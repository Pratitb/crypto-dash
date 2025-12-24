import React, { } from 'react'
import type { DropDownProps, GenericOption } from '../utils/types'
import { useCoin } from '../context/coinData/coinContext'
import { IoChevronDownCircle, IoRefreshCircle } from 'react-icons/io5'

const Dropdown: React.FC<DropDownProps> = ({ data, getOptionFn }) => {

    // STATES

    // CONTEXT
    const { optsVisible, updateOptsVisible, resetLimitOption, limitOption } = useCoin()

    // FUNCTIONS

    return (
        <div className='bg-darkGray rounded-xl overflow-hidden text-lg w-full flex-1'>

            {/* SELECTED WRAP */}
            <div className='flex justify-between items-center capitalize py-3 px-4 pl-6 rounded-xl text-lightGray'>
                <p>{limitOption}</p>
                <div className='flex gap-2 cursor-pointer'>
                    <IoRefreshCircle size={28} onClick={resetLimitOption} />
                    <IoChevronDownCircle size={28} onClick={updateOptsVisible} />
                </div>
            </div>
            {/* OPTIONS */}
            <div className={`bg-darkGray text-lightGray overflow-auto thin-scrollbar ${optsVisible ? 'h-36' : 'h-0'}`}>
                {data?.map((option: GenericOption, index: number) => <p key={index} className='hover:bg-lightGray hover:text-darkGray py-2 px-4 mx-2 rounded-xl' onClick={() => getOptionFn?.(option?.value ?? '')}>{option?.value}</p>)}
            </div>
        </div>
    )
}

export default Dropdown