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
        <Col
            xs={isMain ? 12 : 6}
            className={isMain ? "todo-main-column" : "todo-secondary-column d-flex"}
        >
            <div className={`todo-column-panel border rounded p-3 ${isMain ? "" : "todo-secondary-panel d-flex flex-column flex-grow-1"}`}>
                <h4>{title}</h4>
                <div className={isMain ? "todo-main-items overflow-x-auto overflow-y-hidden" : "todo-secondary-items flex-grow-1 overflow-y-auto"}>
                    {items.map(item => (
                        <TodoButton key={item.id} item={item} onClick={onClick} variant={variant} isMain={isMain} />
                    ))}
                </div>
            </div>
        </Col>
    )
};