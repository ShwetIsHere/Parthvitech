import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function FeedbackBanner({ feedback, onDismiss }) {
  if (!feedback) return null;

  const isSuccess = feedback.type === 'success';

  return (
    <div
      className={`feedback-banner ${
        isSuccess ? 'feedback-banner--success' : 'feedback-banner--error'
      }`}
      role={isSuccess ? 'status' : 'alert'}
    >
      <div className="feedback-banner__content">
        {isSuccess ? (
          <CheckCircle2 size={18} aria-hidden="true" />
        ) : (
          <AlertCircle size={18} aria-hidden="true" />
        )}
        <span>{feedback.message}</span>
      </div>
      <button
        type="button"
        className="feedback-banner__close"
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        <X size={16} />
      </button>
    </div>
  );
}
