
type Header = {
    title: string
}

type TableHeaderProps = { headers: Header[] }

export const TableHeader = ({ headers }: TableHeaderProps) => {

    return (
        <>
            {headers.map(header => (
                <th>
                    {header.title}
                </th>
            ))}
        </>
    )
}