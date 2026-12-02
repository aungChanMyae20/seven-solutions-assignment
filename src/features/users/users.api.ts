import type { User } from "./users.types";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null && !Array.isArray(value);

const isUser = (value: unknown): value is User => {
    if (
        !isRecord(value) ||
        !isRecord(value.hair) ||
        !isRecord(value.address) ||
        !isRecord(value.company)
    ) {
        return false;
    }

    return (
        typeof value.firstName === "string" &&
        typeof value.lastName === "string" &&
        typeof value.age === "number" &&
        (value.gender === "male" || value.gender === "female") &&
        typeof value.hair.color === "string" &&
        typeof value.address.postalCode === "string" &&
        typeof value.company.department === "string"
    );
};

export const fetchUsers = async (): Promise<User[]> => {
    if (!BASE_URL) throw new Error("VITE_API_BASE_URL is not configured.");

    const res = await fetch(`${BASE_URL.replace(/\/+$/, "")}/users`);

    if (!res.ok) throw new Error("Failed to fetch users");

    const data: unknown = await res.json();

    if (!isRecord(data) || !Array.isArray(data.users) || !data.users.every(isUser)) {
        throw new Error("Users API returned an invalid response.");
    }

    return data.users;
}
