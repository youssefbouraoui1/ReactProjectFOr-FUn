import { useContext, useState } from "react";
import { ThemeContext } from "../contexts/contexts";

const data = [
    { id: 1, title: 'hi', description: 'i am here', position: 0 },
    { id: 2, title: 'hi', description: 'hola', position: 1 },
    { id: 3, title: 'hi', description: 'como estas', position: 2 }

]

type DraggedItem = {
    id: number;
    position: number;
} | null;

export const DraggableList = () => {

    const themeContext = useContext(ThemeContext);

    const [orderedData, setOrderedData] = useState(data);

    const [draggedItem, setDraggedItem] = useState<DraggedItem>(null);
    if (!themeContext) {
        throw new Error("ThemeContext not found");
    }

    const { theme, toggleTheme } = themeContext;

    const onDragStart = (e: React.DragEvent<HTMLDivElement>, position: number, id: number) => {
        setDraggedItem({ position, id });
    };

    const onDrop = (e: React.DragEvent<HTMLDivElement>, position: number, id: number) => {
        e.preventDefault();
        if (!draggedItem) {
            return;
        }

        const sourceId = draggedItem.id;
        const sourcePosition = draggedItem.position;
        const destId = id;
        const destPostion = position;

        const copy = [...orderedData];
        const temp = copy[sourcePosition];       // save dragged item
        copy[sourcePosition] = copy[destPostion]; // put target item in source
        copy[destPostion] = temp;

        setOrderedData(copy);

        setDraggedItem(null);

    }
    const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };



    return (
        <div className={theme === "light" ? 'parent' : 'parentdark'}
        >
            {
                orderedData.map((item, position) => (
                    <div key={position} className={theme === "light" ? "subelement" : "subdark"} draggable onDragStart={(e) => onDragStart(e, position, item.id)}
                        onDragOver={onDragOver}
                        onDrop={(e) => onDrop(e, position, item.id)}>

                        <div className="item">{item.description}</div>
                        <div className="item">{item.title}</div>

                    </div>

                ))
            }

        </div>

    )
}