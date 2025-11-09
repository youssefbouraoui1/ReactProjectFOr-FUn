import type { TableHeaderProps } from "../constants/consts";
import { TableBody } from "./TableBody";
import { TableHeader } from "./TableHeader";

type Props<T extends object> = TableHeaderProps & {
    data: T[];
};

export const Table = <T extends object>({ headers, data }: Props<T>) => {
    return (
        <table>
            <TableHeader headers={headers} />
            <TableBody>
                {data.map((row, i) => (
                    <tr key={i}>
                        {Object.values(row).map((value, j) => (
                            <td key={j}>{String(value)}</td>
                        ))}
                    </tr>
                ))}</TableBody>
        </table>
    );
};