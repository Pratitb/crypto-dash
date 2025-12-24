import { createContext, useContext } from "react";
import type { CoinContextProps } from "../../utils/types";

export const CoinContext = createContext<CoinContextProps | undefined>(undefined)

export const useCoin = () => {
    const context = useContext(CoinContext)
    if (!context) throw new Error('Please check coin context')
    return context
}