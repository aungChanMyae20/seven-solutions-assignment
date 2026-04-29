import type { TodoItem } from "../features/todo/todo.types";
import { Button } from "react-bootstrap";

interface Props {
    item: TodoItem;
    onClick: (item: TodoItem) => void;
    variant: string;
    isMain?: boolean;
}

export const TodoButton = ({ item, onClick, variant = 'primary', isMain = false }: Props) => {
    return (
        <Button 
            className="m-1 position-relative overflow-hidden" 
            variant={variant} 
            onClick={() => onClick(item)}
        >
            {item.name}
            {!isMain && <span className="timer-bar"></span>}
        </Button>
    )
}