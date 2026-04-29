import { Container, Tabs, Tab } from 'react-bootstrap';
import { TodoBoard } from '../features/todo/TodoBoard';
import { Users } from '../features/users/Users';

export const NavTabs = () => {
    return (
        <Container className="mt-4">
            <Tabs defaultActiveKey="todo" id="navigation" className="mb-3">
                <Tab eventKey="todo" title="Todo Board" className="p-3">
                    <TodoBoard />
                </Tab>
                <Tab eventKey="users" title="Users" className="p-3">
                    <Users />
                </Tab>
            </Tabs>
        </Container>
    )
}