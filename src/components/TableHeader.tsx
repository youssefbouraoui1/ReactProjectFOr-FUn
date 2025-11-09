
import type { TableHeaderProps } from "../constants/consts"

export const TableHeader = ({ headers }: TableHeaderProps) => {

    return (
        <thead className ="tableHeader">
            {headers.map(header => (
                <th>
                    {header.title}
                </th>
            ))}
        </thead>
    )
}