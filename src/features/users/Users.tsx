import { Container } from "react-bootstrap";
import { useUsers } from "./users.hooks";
import { UserCard } from "../../components/UserCard";

export const Users = () => {
    const { data, loading, error } = useUsers();

    if (loading) return <p>Loading...</p>
    if (error) return <p>{error}</p>

    return (
        <Container className="mt-4">
            <h3>Users by Department</h3>
            {Object.entries(data).map(([deptName, department]) => (
                <div key={deptName}>
                    <UserCard title={deptName} department={department} />
                </div>
            ))}
        </Container>
    )
}