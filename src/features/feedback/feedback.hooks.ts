import { useState } from "react";
import { submitFeedback, fetchFeedbacks } from "./feedback.api";
import type { Feedback } from "./feedback.types";

export const useFeedBack = () => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const send = async (message: string, email?: string) => {
        if (!message.trim()) {
            setError("Message cannot be empty");
            return;
        }

        try {
            setLoading(true);
            setError(null);
            setSuccess(false);

            await submitFeedback({ message, email: email || "anonymous" });
            setSuccess(true);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    }

    return { loading, success, error, send };
}

export const useFetchFeedbacks = () => {
    const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetch = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await fetchFeedbacks();
            setFeedbacks(data);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    }

    return { feedbacks, loading, error, fetch };
}
