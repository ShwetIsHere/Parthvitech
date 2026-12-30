import { useEffect, useState } from 'react';
import { X, Loader2, AlertCircle } from 'lucide-react';
import {
  DEPARTMENTS,
  EMPLOYMENT_STATUSES,
  INITIAL_FORM_VALUES,
} from '../constants/employeeConstants';
import {
  validateEmployeeForm,
  sanitizeEmployeePayload,
} from '../utils/validation';

export default function EmployeeFormModal({
  mode,
  initialData,
  existingEmployees,
  onClose,
  onSubmit,
  isSubmitting,
  submitError,
}) {
  const isEditMode = mode === 'edit';

  const [values, setValues] = useState(() =>
    isEditMode && initialData
      ? {
          employeeId: initialData.employeeId || '',
          name: initialData.name || '',
          email: initialData.email || '',
          department: initialData.department || '',
          designation: initialData.designation || '',
          status: initialData.status || 'Active',
        }
      : INITIAL_FORM_VALUES
  );
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isSubmitting, onClose]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const editingId = isEditMode ? initialData?.id ?? null : null;
    const validationErrors = validateEmployeeForm(
      values,
      existingEmployees,
      editingId
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = sanitizeEmployeePayload(values);
    await onSubmit(payload);
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) {
          onClose();
        }
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="employee-modal-title"
      >
        <div className="modal__header">
          <div>
            <h2 id="employee-modal-title" className="modal__title">
              {isEditMode ? 'Edit Employee' : 'Add New Employee'}
            </h2>
            <p className="modal__subtitle">
              {isEditMode
                ? 'Update the employee details below and save your changes.'
                : 'Fill in the required fields to add a new employee record.'}
            </p>
          </div>
          <button
            type="button"
            className="modal__close"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form className="modal__form" onSubmit={handleSubmit} noValidate>
          {submitError && (
            <div className="form-alert" role="alert">
              <AlertCircle size={17} aria-hidden="true" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="employeeId" className="form-label">
                Employee ID <span className="required-mark">*</span>
              </label>
              <input
                id="employeeId"
                name="employeeId"
                type="text"
                className={`form-input ${
                  errors.employeeId ? 'form-input--error' : ''
                }`}
                placeholder="e.g. EMP-1011"
                value={values.employeeId}
                onChange={handleChange}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.employeeId)}
                aria-describedby={
                  errors.employeeId ? 'employeeId-error' : undefined
                }
              />
              {errors.employeeId && (
                <p id="employeeId-error" className="form-error">
                  {errors.employeeId}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="status" className="form-label">
                Status <span className="required-mark">*</span>
              </label>
              <select
                id="status"
                name="status"
                className={`form-input ${
                  errors.status ? 'form-input--error' : ''
                }`}
                value={values.status}
                onChange={handleChange}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.status)}
                aria-describedby={errors.status ? 'status-error' : undefined}
              >
                {EMPLOYMENT_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              {errors.status && (
                <p id="status-error" className="form-error">
                  {errors.status}
                </p>
              )}
            </div>

            <div className="form-group form-group--full">
              <label htmlFor="name" className="form-label">
                Full Name <span className="required-mark">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className={`form-input ${
                  errors.name ? 'form-input--error' : ''
                }`}
                placeholder="e.g. Anjali Rao"
                value={values.name}
                onChange={handleChange}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name && (
                <p id="name-error" className="form-error">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="form-group form-group--full">
              <label htmlFor="email" className="form-label">
                Email Address <span className="required-mark">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className={`form-input ${
                  errors.email ? 'form-input--error' : ''
                }`}
                placeholder="e.g. anjali.rao@parthvitech.com"
                value={values.email}
                onChange={handleChange}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <p id="email-error" className="form-error">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="department" className="form-label">
                Department <span className="required-mark">*</span>
              </label>
              <select
                id="department"
                name="department"
                className={`form-input ${
                  errors.department ? 'form-input--error' : ''
                }`}
                value={values.department}
                onChange={handleChange}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.department)}
                aria-describedby={
                  errors.department ? 'department-error' : undefined
                }
              >
                <option value="">Select department</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
              {errors.department && (
                <p id="department-error" className="form-error">
                  {errors.department}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="designation" className="form-label">
                Designation <span className="required-mark">*</span>
              </label>
              <input
                id="designation"
                name="designation"
                type="text"
                className={`form-input ${
                  errors.designation ? 'form-input--error' : ''
                }`}
                placeholder="e.g. Software Engineer"
                value={values.designation}
                onChange={handleChange}
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.designation)}
                aria-describedby={
                  errors.designation ? 'designation-error' : undefined
                }
              />
              {errors.designation && (
                <p id="designation-error" className="form-error">
                  {errors.designation}
                </p>
              )}
            </div>
          </div>

          <div className="modal__footer">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn--primary"
              disabled={isSubmitting}
            >
              {isSubmitting && (
                <Loader2 size={16} className="spin" aria-hidden="true" />
              )}
              <span>
                {isSubmitting
                  ? isEditMode
                    ? 'Saving...'
                    : 'Adding...'
                  : isEditMode
                  ? 'Save Changes'
                  : 'Add Employee'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
