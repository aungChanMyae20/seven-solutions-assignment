import { supabase } from "../../utils/supabase";
import type { FeedbackInput, Feedback } from "./feedback.types";
import { generateMaskedUsername } from "./feedback.helper";

export const submitFeedback = async (input: FeedbackInput) => {
    const username = generateMaskedUsername(input.email);
    
    const { error } = await supabase.from("feedback").insert([
        {
            message: input.message,
            email: input.email,
            username: username
        }
    ]);

    if (error) throw new Error("Failed to submit feedback: " + error.message);
}

export const fetchFeedbacks = async (): Promise<Feedback[]> => {
    const { data, error } = await supabase
        .from("feedback")
        .select("id, message, username")
        .order("created_at", { ascending: false });

    if (error) throw new Error("Failed to fetch feedbacks: " + error.message);
    
    return data || [];
}
