const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPLOYEE_ID_REGEX = /^[A-Za-z0-9-]+$/;

export function validateEmployeeForm(values, existingEmployees = [], editingId = null) {
  const errors = {};

  const employeeId = values.employeeId.trim();
  const name = values.name.trim();
  const email = values.email.trim();
  const department = values.department.trim();
  const designation = values.designation.trim();
  const status = values.status.trim();

  if (!employeeId) {
    errors.employeeId = 'Employee ID is required.';
  } else if (employeeId.length < 3) {
    errors.employeeId = 'Employee ID must be at least 3 characters.';
  } else if (!EMPLOYEE_ID_REGEX.test(employeeId)) {
    errors.employeeId = 'Use only letters, numbers, and hyphens.';
  } else {
    const duplicateId = existingEmployees.find(
      (emp) =>
        emp.id !== editingId &&
        emp.employeeId.toLowerCase() === employeeId.toLowerCase()
    );
    if (duplicateId) {
      errors.employeeId = 'This Employee ID is already in use.';
    }
  }

  if (!name) {
    errors.name = 'Full name is required.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  } else {
    const duplicateEmail = existingEmployees.find(
      (emp) =>
        emp.id !== editingId && emp.email.toLowerCase() === email.toLowerCase()
    );
    if (duplicateEmail) {
      errors.email = 'An employee with this email already exists.';
    }
  }

  if (!department) {
    errors.department = 'Please select a department.';
  }

  if (!designation) {
    errors.designation = 'Designation is required.';
  } else if (designation.length < 2) {
    errors.designation = 'Designation must be at least 2 characters.';
  }

  if (!status) {
    errors.status = 'Please select an employment status.';
  }

  return errors;
}

export function sanitizeEmployeePayload(values) {
  return {
    employeeId: values.employeeId.trim().toUpperCase(),
    name: values.name.trim(),
    email: values.email.trim().toLowerCase(),
    department: values.department.trim(),
    designation: values.designation.trim(),
    status: values.status.trim(),
  };
}
