import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { Users } from "../../features/users/Users";
import { useUsers } from "../../features/users/users.hooks";
import type { Department } from "../../features/users/users.types";

vi.mock("../../features/users/users.hooks", () => ({
    useUsers: vi.fn(),
}));

const departments: Record<string, Department> = {
    IT: {
        male: 1,
        female: 1,
        ageRange: "25-30",
        hair: { Black: 1 },
        addressUser: {},
    },
    HR: {
        male: 1,
        female: 0,
        ageRange: "40-40",
        hair: { Blond: 1 },
        addressUser: {},
    },
};

describe("Users", () => {
    beforeEach(() => {
        vi.mocked(useUsers).mockReturnValue({
            data: departments,
            loading: false,
            error: null,
        });
    });

    it("applies the selected display format to every department card", () => {
        render(<Users />);

        fireEvent.click(screen.getByRole("button", { name: "Raw" }));

        expect(screen.getByText(/"IT"/)).toBeInTheDocument();
        expect(screen.getByText(/"HR"/)).toBeInTheDocument();
        expect(screen.queryByText("Male: 1")).not.toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "Format" }));

        expect(screen.getAllByText("Male: 1")).toHaveLength(2);
        expect(screen.getByText("Female: 1")).toBeInTheDocument();
    });
});
