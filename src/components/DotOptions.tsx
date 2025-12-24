import { useCoin } from '../context/coinData/coinContext'
import type { DotOptionsProps, GenericOption } from '../utils/types'

const DotOptions: React.FC<DotOptionsProps> = ({ optsType, data, getDotFn }) => {
    const { limitOption } = useCoin()
    return (
        <div className='flex items-center gap-3 w-full h-full sm:w-auto flex-1 text-lightGray'>
            <p className='font-semibold whitespace-nowrap capitalize'>{optsType}:</p>
            <div className='flex w-full gap-2 justify-between max-w-fit overflow-auto'>
                {data?.map((opt: GenericOption, index: number) => <p key={index} className={`min-w-10 min-h-10 flex justify-center items-center flex-1 border rounded-full p-1 ${limitOption === opt?.value ? 'bg-lightGray text-medGray font-bold' : 'cursor-pointer'}`} onClick={() => getDotFn?.(opt?.value)}>{opt?.value}</p>)}
            </div>
        </div>
    )
}

export default DotOptions