import { useEffect, useState } from "react"

export const useRemHeight = (ref: React.RefObject<HTMLElement>, bottomPadding = 0) => {
    const [height, setHeight] = useState(0)

    useEffect(() => {
        if (!ref.current) return

        const calculate = () => {
            const top = ref?.current?.getBoundingClientRect()?.top
            setHeight(window.innerHeight - top - bottomPadding)
        }
        calculate()

        window.addEventListener("resize", calculate)
        return () => window.removeEventListener("resize", calculate)
    }, [bottomPadding])

    return height
}