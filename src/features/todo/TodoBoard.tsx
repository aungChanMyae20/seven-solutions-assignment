import { useTodo } from "./todo.hooks";
import { initialData } from "./todo.constants";
import { Container, Row } from "react-bootstrap";
import { Column } from "../../components/Column";

export const TodoBoard = () => {
    const { main, fruits, vegetables, moveToColumn, moveBackToMain } = useTodo(initialData);

    return (
        <Container className="todo-board mt-4">
            <Row>
                <Column 
                    title="Main"
                    items={main}
                    onClick={moveToColumn}
                    variant="outline-primary"
                    isMain={true}
                />
            </Row>
            <Row className="todo-board-secondary-row mt-3 gx-3">
                <Column
                    title="Fruits"
                    items={fruits}
                    onClick={moveBackToMain}
                    variant="outline-success"
                />
                <Column
                    title="Vegetables"
                    items={vegetables}
                    onClick={moveBackToMain}
                    variant="outline-warning"
                />
            </Row>
        </Container>
    );
};