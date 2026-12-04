import { Container, Tabs, Tab } from 'react-bootstrap';
import { TodoBoard } from '../features/todo/TodoBoard';
import { Users } from '../features/users/Users';

export const NavTabs = () => {
    return (
        <Container className="mt-4">
            <Tabs defaultActiveKey="todo" id="navigation">
                <Tab eventKey="todo" title="Todo Board">
                    <TodoBoard />
                </Tab>
                <Tab eventKey="users" title="Users">
                    <Users />
                </Tab>
            </Tabs>
        </Container>
    )
}