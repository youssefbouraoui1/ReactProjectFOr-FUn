import type { ReactNode } from "react"


export const TableBody = ({ children }: { children: ReactNode }) => {
    return (
        <tbody className = "tableBody">
            {children}
        </tbody>
    )
}