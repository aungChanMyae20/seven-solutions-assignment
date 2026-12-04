import { Card } from "react-bootstrap";
import type { Department } from "../features/users/users.types";

interface Props {
    title: string;
    department: Department;
    showPretty: boolean;
}

export const UserCard = ({ title, department, showPretty }: Props) => {
    return (
        <Card className="mb-3">
            <Card.Header>
                <h5>{title}</h5>
            </Card.Header>
            <Card.Body>
                {showPretty ? (
                    <>
                        <p>Male: {department.male}</p>
                        <p>Female: {department.female}</p>
                        <p>Age Range: {department.ageRange}</p>
                        <div>
                            <p className="m-0">Hair:</p>
                            <ol>
                                {Object.entries(department.hair).map(([color, count]) => (
                                    <li key={color}>
                                        {color}: {count}
                                    </li>
                                ))}
                            </ol>
                        </div>
                        <div>
                            <p className="m-0">Address Users:</p>
                            <ol>
                                {Object.entries(department.addressUser).map(([user, postalCode]) => (
                                    <li key={user}>
                                        {user}: {postalCode}
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </>
                ) :
                (
                    <pre>
                        <code>
                            {JSON.stringify({[title]: department}, null, 2)}
                        </code>
                    </pre>
                )
                }
            </Card.Body>
        </Card>
    )
}