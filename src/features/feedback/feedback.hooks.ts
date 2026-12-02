import { useCallback, useEffect, useRef, useState } from "react";
import { submitFeedback, fetchFeedbacks } from "./feedback.api";
import type { Feedback } from "./feedback.types";
import { supabase } from "../../utils/supabase";

export const useFeedBack = () => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const send = async (message: string, email?: string) => {
        if (!message.trim()) {
            setSuccess(false);
            setError("Please enter a message before sending.");
            return false;
        }

        try {
            setLoading(true);
            setError(null);
            setSuccess(false);

            await submitFeedback({ message, email: email || "anonymous" });
            setSuccess(true);
            return true;
        } catch (err) {
            console.error("Failed to submit feedback:", err);
            setError("We couldn't send your feedback. Please try again.");
            return false;
        } finally {
            setLoading(false);
        }
    }

    return { loading, success, error, send };
}

export const useFetchFeedbacks = (enabled: boolean) => {
    const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [realtimeError, setRealtimeError] = useState<string | null>(null);
    const requestId = useRef(0);

    const fetch = useCallback(async (isActive: () => boolean = () => true) => {
        const currentRequestId = ++requestId.current;
        try {
            setLoading(true);
            setError(null);
            const data = await fetchFeedbacks();
            if (isActive() && currentRequestId === requestId.current) {
                setFeedbacks(data);
            }
        } catch (err) {
            if (isActive() && currentRequestId === requestId.current) {
                console.error("Failed to load feedback:", err);
                setError("We couldn't load feedback right now. Please try again later.");
            }
        } finally {
            if (isActive() && currentRequestId === requestId.current) {
                setLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        if (!enabled) return;

        let isActive = true;
        const channel = supabase
            .channel("feedback-list", {
                config: {
                    postgres_changes_options: { wait: true },
                },
            })
            .on(
                "postgres_changes",
                {
                    event: "INSERT",
                    schema: "public",
                    table: "feedback",
                },
                () => {
                    if (isActive) void fetch(() => isActive);
                },
            )
            .subscribe((status) => {
                if (!isActive) return;

                if (status === "SUBSCRIBED") {
                    setRealtimeError(null);
                    void fetch(() => isActive);
                } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
                    setRealtimeError("Live updates are temporarily unavailable.");
                    void fetch(() => isActive);
                }
            });

        return () => {
            isActive = false;
            void supabase.removeChannel(channel);
        };
    }, [enabled, fetch]);

    return { feedbacks, loading, error, realtimeError };
}
