import { useState } from "react";
import { useFeedBack, useFetchFeedbacks } from "./feedback.hooks";
import "./FeedbackForm.css";

export const FeedbackForm = () => {
    const [message, setMessage] = useState("");
    const [email, setEmail] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<"form" | "feedbacks">("form");

    const { send, loading, success, error } = useFeedBack();
    const {
        feedbacks,
        loading: feedbacksLoading,
        error: feedbacksError,
        realtimeError,
    } = useFetchFeedbacks(isOpen && activeTab === "feedbacks");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const submitted = await send(message, email);

        if (submitted) {
            setMessage("");
            setEmail("");
        }
    }

    return (
        <>
            <a
                className="github-floating-btn"
                href="https://github.com/aungChanMyae20/seven-solutions-assignment"
                aria-label="GitHub"
                title="GitHub"
                target="_blank"
                rel="noopener noreferrer"
            >
                <svg aria-hidden="true" focusable="false" viewBox="0 0 19 19">
                    <use href="/icons.svg#github-icon" />
                </svg>
            </a>

            <button
                className="feedback-floating-btn"
                onClick={() => setIsOpen(!isOpen)}
                title="Send Feedback"
            >
                Feedback?
            </button>

            {isOpen && (
                <>
                    <button
                        type="button"
                        className="feedback-backdrop"
                        aria-label="Close feedback popup"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="feedback-chatbox">
                        <div className="feedback-header">
                            <h3>Feedback</h3>
                            <button
                                className="feedback-close-btn"
                                onClick={() => setIsOpen(false)}
                            >
                                ✕
                            </button>
                        </div>

                        <div className="feedback-tabs">
                            <button
                                className={`feedback-tab-btn ${activeTab === "form" ? "active" : ""}`}
                                onClick={() => setActiveTab("form")}
                            >
                                Form
                            </button>
                            <button
                                className={`feedback-tab-btn ${activeTab === "feedbacks" ? "active" : ""}`}
                                onClick={() => setActiveTab("feedbacks")}
                            >
                                View Feedbacks
                            </button>
                        </div>

                        <div className="feedback-content">
                            {activeTab === "form" && (
                                <>
                                    {error && <div className="feedback-error feedback-form-status" role="alert">{error}</div>}
                                    {success && <div className="feedback-success feedback-form-status" role="status">Feedback sent successfully!</div>}
                                    <form onSubmit={handleSubmit} className="feedback-form">
                                        <p><small>If you have any suggestions for areas I can improve or specific skills you’d like me to develop further, please feel free to share your feedback here.</small></p>
                                        <div className="feedback-form-group">
                                            <label htmlFor="message">Message</label>
                                            <textarea
                                                id="message"
                                                value={message}
                                                onChange={(e) => setMessage(e.target.value)}
                                                placeholder="Share your feedback..."
                                                rows={4}
                                            />
                                        </div>

                                        <div className="feedback-form-group">
                                            <label htmlFor="email">Email (optional)</label>
                                            <input
                                                id="email"
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="your@email.com"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="feedback-submit-btn"
                                        >
                                            {loading ? "Sending..." : "Send Feedback"}
                                        </button>
                                    </form>
                                </>
                            )}

                            {activeTab === "feedbacks" && (
                                <div className="feedback-list">
                                    {feedbacksLoading && <div className="feedback-loading">Loading feedbacks...</div>}
                                    {feedbacksError && <div className="feedback-error">{feedbacksError}</div>}
                                    {realtimeError && <div className="feedback-error">{realtimeError}</div>}
                                    {!feedbacksLoading && feedbacks.length === 0 && (
                                        <div className="feedback-empty">No feedbacks yet</div>
                                    )}
                                    {feedbacks.map((fb) => (
                                        <div key={fb.id} className="feedback-item">
                                            <div className="feedback-item-header">
                                                <span className="feedback-item-username">{fb.username}</span>
                                            </div>
                                            <p className="feedback-item-message">{fb.message}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )}
        </>
    )
}