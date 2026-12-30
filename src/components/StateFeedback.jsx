import { AlertTriangle, RefreshCw, SearchX, UserPlus } from 'lucide-react';

export function LoadingState() {
  return (
    <div className="directory-surface state-loading" aria-busy="true" aria-label="Loading employees">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="skeleton-row">
          <div className="skeleton skeleton--sm" />
          <div className="skeleton skeleton--md" />
          <div className="skeleton skeleton--lg" />
          <div className="skeleton skeleton--md" />
          <div className="skeleton skeleton--md" />
          <div className="skeleton skeleton--pill" />
        </div>
      ))}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="state-card state-card--error" role="alert">
      <div className="state-card__icon state-card__icon--error">
        <AlertTriangle size={26} aria-hidden="true" />
      </div>
      <h2 className="state-card__title">Unable to load employees</h2>
      <p className="state-card__description">
        {message || 'Something went wrong while fetching employee records.'}
      </p>
      <p className="state-card__hint">
        Make sure the mock API server is running (<code>npm run server</code> or{' '}
        <code>npm run dev:all</code>).
      </p>
      <button type="button" className="btn btn--primary" onClick={onRetry}>
        <RefreshCw size={16} aria-hidden="true" />
        <span>Try Again</span>
      </button>
    </div>
  );
}

export function EmptyState({ hasActiveFilters, onClearFilters, onAddClick }) {
  return (
    <div className="state-card">
      <div className="state-card__icon">
        {hasActiveFilters ? (
          <SearchX size={26} aria-hidden="true" />
        ) : (
          <UserPlus size={26} aria-hidden="true" />
        )}
      </div>
      <h2 className="state-card__title">
        {hasActiveFilters ? 'No matching employees' : 'No employees yet'}
      </h2>
      <p className="state-card__description">
        {hasActiveFilters
          ? 'Try adjusting your search term or clearing the selected filters.'
          : 'Get started by adding your first employee to the directory.'}
      </p>
      {hasActiveFilters ? (
        <button type="button" className="btn btn--secondary" onClick={onClearFilters}>
          Clear Search &amp; Filters
        </button>
      ) : (
        <button type="button" className="btn btn--primary" onClick={onAddClick}>
          Add Employee
        </button>
      )}
    </div>
  );
}
