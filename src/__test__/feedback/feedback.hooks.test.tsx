import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchFeedbacks } from "../../features/feedback/feedback.api";
import { useFetchFeedbacks } from "../../features/feedback/feedback.hooks";

const realtime = vi.hoisted(() => ({
    onChange: undefined as ((payload: unknown) => void) | undefined,
    onStatus: undefined as ((status: string) => void) | undefined,
    subscription: undefined as { event: string; filter: unknown } | undefined,
    removeChannel: vi.fn(),
    channel: vi.fn(),
}));

vi.mock("../../features/feedback/feedback.api", () => ({
    fetchFeedbacks: vi.fn(),
    submitFeedback: vi.fn(),
}));

vi.mock("../../utils/supabase", () => {
    const channel = {} as {
        on: ReturnType<typeof vi.fn>;
        subscribe: ReturnType<typeof vi.fn>;
    };

    channel.on = vi.fn(
        (event: string, filter: unknown, callback: (payload: unknown) => void) => {
            realtime.subscription = { event, filter };
            realtime.onChange = callback;
            return channel;
        },
    );
    channel.subscribe = vi.fn((callback: (status: string) => void) => {
        realtime.onStatus = callback;
        return channel;
    });
    realtime.channel.mockReturnValue(channel);

    return {
        supabase: {
            channel: realtime.channel,
            removeChannel: realtime.removeChannel,
        },
    };
});

describe("useFetchFeedbacks", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    beforeEach(() => {
        vi.clearAllMocks();
        realtime.onChange = undefined;
        realtime.onStatus = undefined;
        realtime.subscription = undefined;
        vi.mocked(fetchFeedbacks).mockResolvedValue([]);
    });

    it("loads initially, refreshes on inserts, and removes its channel", async () => {
        const initialFeedback = { id: "1", message: "Initial", username: "user1" };
        const newFeedback = { id: "2", message: "New", username: "user2" };
        vi.mocked(fetchFeedbacks)
            .mockResolvedValueOnce([initialFeedback])
            .mockResolvedValueOnce([newFeedback, initialFeedback]);

        const { result, unmount } = renderHook(() => useFetchFeedbacks(true));

        expect(realtime.channel).toHaveBeenCalledWith(
            "feedback-list",
            { config: { postgres_changes_options: { wait: true } } },
        );
        expect(realtime.subscription).toEqual({
            event: "postgres_changes",
            filter: {
                event: "INSERT",
                schema: "public",
                table: "feedback",
            },
        });

        await act(async () => {
            realtime.onStatus?.("SUBSCRIBED");
        });
        await waitFor(() => {
            expect(fetchFeedbacks).toHaveBeenCalledTimes(1);
            expect(result.current.feedbacks).toEqual([initialFeedback]);
        });

        await act(async () => {
            realtime.onChange?.({});
        });
        await waitFor(() => {
            expect(fetchFeedbacks).toHaveBeenCalledTimes(2);
            expect(result.current.feedbacks).toEqual([newFeedback, initialFeedback]);
        });

        unmount();
        expect(realtime.removeChannel).toHaveBeenCalledTimes(1);
    });

    it("does not subscribe while the feedback list is inactive", () => {
        renderHook(() => useFetchFeedbacks(false));

        expect(realtime.channel).not.toHaveBeenCalled();
        expect(fetchFeedbacks).not.toHaveBeenCalled();
    });

    it("shows a friendly message when feedback loading fails", async () => {
        vi.mocked(fetchFeedbacks).mockRejectedValueOnce(
            new Error("permission denied for table feedback"),
        );
        vi.spyOn(console, "error").mockImplementation(() => {});

        const { result } = renderHook(() => useFetchFeedbacks(true));

        await act(async () => {
            realtime.onStatus?.("SUBSCRIBED");
        });

        await waitFor(() => {
            expect(result.current.error).toBe(
                "We couldn't load feedback right now. Please try again later.",
            );
        });
    });

    it.each(["CHANNEL_ERROR", "TIMED_OUT"])(
        "loads the list and reports when Realtime status is %s",
        async (status) => {
        const { result } = renderHook(() => useFetchFeedbacks(true));

        await act(async () => {
            realtime.onStatus?.(status);
        });

        await waitFor(() => expect(fetchFeedbacks).toHaveBeenCalledTimes(1));
        expect(result.current.realtimeError).toBe("Live updates are temporarily unavailable.");
        },
    );
});
