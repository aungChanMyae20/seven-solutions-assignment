import type { User } from "./users.types";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const fetchUsers = async (): Promise<User[]> => {
    const res = await fetch(`${BASE_URL}/users`);

    if (!res.ok) throw new Error("Failed to fetch users");

    const data = await res.json();

    return data.users;
}