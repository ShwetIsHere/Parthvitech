import { Search, X } from 'lucide-react';
import { DEPARTMENTS, EMPLOYMENT_STATUSES } from '../constants/employeeConstants';

export default function SearchFilterBar({
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  statusFilter,
  onStatusChange,
  onClearFilters,
  hasActiveFilters,
  resultCount,
  totalCount,
}) {
  return (
    <section className="toolbar" aria-label="Search and filter employees">
      <div className="toolbar__controls">
        <div className="search-field">
          <Search size={17} className="search-field__icon" aria-hidden="true" />
          <input
            type="text"
            className="search-field__input"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search employees by name or email"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-field__clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="toolbar__filters">
          <select
            className="filter-select"
            value={departmentFilter}
            onChange={(e) => onDepartmentChange(e.target.value)}
            aria-label="Filter by department"
          >
            <option value="">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            aria-label="Filter by employment status"
          >
            <option value="">All Statuses</option>
            {EMPLOYMENT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn--ghost"
              onClick={onClearFilters}
            >
              <X size={15} aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      <p className="toolbar__meta" aria-live="polite">
        Showing <strong>{resultCount}</strong> of <strong>{totalCount}</strong>{' '}
        {totalCount === 1 ? 'employee' : 'employees'}
      </p>
    </section>
  );
}
