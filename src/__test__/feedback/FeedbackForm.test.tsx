import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FeedbackForm } from "../../features/feedback/FeedbackForm";
import { fetchFeedbacks, submitFeedback } from "../../features/feedback/feedback.api";
import "@testing-library/jest-dom/vitest";

vi.mock("../../features/feedback/feedback.api", () => ({
    submitFeedback: vi.fn(),
    fetchFeedbacks: vi.fn(),
}));

vi.mock("../../utils/supabase", () => ({
    supabase: {
        channel: () => ({
            on() {
                return this;
            },
            subscribe() {
                return this;
            },
        }),
        removeChannel: vi.fn(),
    },
}));

describe("FeedbackForm", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    beforeEach(() => {
        vi.resetAllMocks();
        vi.mocked(fetchFeedbacks).mockResolvedValue([]);
    });

    it("renders a floating GitHub link with an empty href", () => {
        render(<FeedbackForm />);

        const link = screen.getByTitle("GitHub");
        expect(link.tagName).toBe("A");
        expect(link).toHaveAttribute("href", "");
    });

    it("keeps the form values when submission fails", async () => {
        vi.mocked(submitFeedback).mockRejectedValueOnce(new Error("Network error"));
        vi.spyOn(console, "error").mockImplementation(() => {});

        render(<FeedbackForm />);
        fireEvent.click(screen.getByRole("button", { name: "Feedback?" }));
        fireEvent.change(screen.getByLabelText("Message"), {
            target: { value: "Please fix this issue" },
        });
        fireEvent.change(screen.getByLabelText("Email (optional)"), {
            target: { value: "person@example.com" },
        });
        fireEvent.click(screen.getByRole("button", { name: "Send Feedback" }));

        expect(await screen.findByText(
            "We couldn't send your feedback. Please try again.",
        )).toBeInTheDocument();
        expect(screen.getByLabelText("Message")).toHaveValue("Please fix this issue");
        expect(screen.getByLabelText("Email (optional)")).toHaveValue("person@example.com");
    });

    it("clears the form values after successful submission", async () => {
        vi.mocked(submitFeedback).mockResolvedValueOnce();

        render(<FeedbackForm />);
        fireEvent.click(screen.getByRole("button", { name: "Feedback?" }));
        fireEvent.change(screen.getByLabelText("Message"), {
            target: { value: "Thanks!" },
        });
        fireEvent.change(screen.getByLabelText("Email (optional)"), {
            target: { value: "person@example.com" },
        });
        fireEvent.click(screen.getByRole("button", { name: "Send Feedback" }));

        await waitFor(() => {
            expect(screen.getByLabelText("Message")).toHaveValue("");
            expect(screen.getByLabelText("Email (optional)")).toHaveValue("");
        });
    });

    it("clears a previous success message when the next submission is empty", async () => {
        vi.mocked(submitFeedback).mockResolvedValueOnce();

        render(<FeedbackForm />);
        fireEvent.click(screen.getByRole("button", { name: "Feedback?" }));
        fireEvent.change(screen.getByLabelText("Message"), {
            target: { value: "Thanks!" },
        });
        fireEvent.click(screen.getByRole("button", { name: "Send Feedback" }));

        expect(await screen.findByText("Feedback sent successfully!")).toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "Send Feedback" }));

        expect(await screen.findByText("Please enter a message before sending.")).toBeInTheDocument();
        expect(screen.queryByText("Feedback sent successfully!")).not.toBeInTheDocument();
        expect(submitFeedback).toHaveBeenCalledTimes(1);
    });
});
