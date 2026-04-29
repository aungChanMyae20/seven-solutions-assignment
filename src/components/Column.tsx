import type { TodoItem } from "../features/todo/todo.types";
import { TodoButton } from "./TodoButton";
import { Col } from "react-bootstrap";

interface Props {
    title: string;
    items: TodoItem[];
    onClick: (item: TodoItem) => void;
    variant: string;
    isMain?: boolean;
}

export const Column = ({ title, items, onClick, variant, isMain = false }: Props) => {
    return (
        <Col className="border rounded p-3">
            <h4>{title}</h4>
            {items.map(item => (
                <TodoButton key={item.id} item={item} onClick={onClick} variant={variant} isMain={isMain} />
            ))}
        </Col>
    )
};