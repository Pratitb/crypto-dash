import type { LoaderProps } from "../utils/types"

const Loader = ({ customCls }: LoaderProps) => {
    return (
        <div className={`loader ${customCls}`}></div>
    )
}

export default Loader