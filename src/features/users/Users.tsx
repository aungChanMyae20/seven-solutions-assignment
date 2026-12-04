import { useState } from "react";
import { Button, ButtonGroup, Container } from "react-bootstrap";
import { useUsers } from "./users.hooks";
import { UserCard } from "../../components/UserCard";

export const Users = () => {
    const [showPretty, setShowPretty] = useState(true);
    const { data, loading, error } = useUsers();

    if (loading) return <p>Loading...</p>
    if (error) return <p>{error}</p>

    return (
        <div className="users-wrapper">
            <Container className="users-panel">
                <div className="users-header d-flex align-items-center justify-content-between py-3">
                    <h3 className="mb-0">Users by Department</h3>
                    <ButtonGroup>
                        <Button disabled={showPretty} variant="outline-primary" size="sm" onClick={() => setShowPretty(true)}>
                            Format
                        </Button>
                        <Button disabled={!showPretty} variant="outline-primary" size="sm" onClick={() => setShowPretty(false)}>
                            Raw
                        </Button>
                    </ButtonGroup>
                </div>
                <div className="users-cards">
                    {Object.entries(data).map(([deptName, department]) => (
                        <div key={deptName}>
                            <UserCard title={deptName} department={department} showPretty={showPretty} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}