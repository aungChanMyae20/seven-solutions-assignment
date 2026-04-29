import { Button, ButtonGroup, Card, Col, Row } from "react-bootstrap";
import type { Department } from "../features/users/users.types";
import { useState } from "react";

interface Props {
    title: string;
    department: Department;
}

export const UserCard = ({ title, department }: Props) => {
    const [showPretty, setShowPretty] = useState(true);

    return (
        <Card className="mb-3">
            <Card.Header>
                <Row className="justify-content-between">
                    <Col>
                        <h5>{title}</h5>
                    </Col>
                    <Col>
                        <ButtonGroup className="float-end">
                            <Button disabled={showPretty} variant="outline-primary" size="sm" onClick={() => setShowPretty(true)}>
                                Format
                            </Button>
                            <Button disabled={!showPretty} variant="outline-primary" size="sm" onClick={() => setShowPretty(false)}>
                                Raw
                            </Button>
                        </ButtonGroup>
                    </Col>
                </Row>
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
                            {JSON.stringify(department, null, 2)}
                        </code>
                    </pre>
                )
                }
            </Card.Body>
        </Card>
    )
}