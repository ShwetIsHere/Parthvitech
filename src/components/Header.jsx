import { Users, Plus } from 'lucide-react';

export default function Header({ onAddClick, disabled }) {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__brand">
          <div className="app-header__icon" aria-hidden="true">
            <Users size={22} />
          </div>
          <div>
            <h1 className="app-header__title">Employee Directory</h1>
            <p className="app-header__subtitle">
              Manage employee records, roles, and employment status
            </p>
          </div>
        </div>
        <button
          type="button"
          className="btn btn--primary"
          onClick={onAddClick}
          disabled={disabled}
        >
          <Plus size={18} aria-hidden="true" />
          <span>Add Employee</span>
        </button>
      </div>
    </header>
  );
}
