import { useEffect, useState } from "react";
import { fetchUsers } from "./users.api";
import { groupByDepartment } from "./users.transform";
import type { Department } from "./users.types";

export const useUsers = () => {
    const [data, setData] = useState<Record<string, Department>>({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const run = async () => {
            try {
                const users = await fetchUsers();
                const grouped = groupByDepartment(users);
                setData(grouped);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        }   
        run();
    }, []);

    return { data, loading, error };
}