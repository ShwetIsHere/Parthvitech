const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');
const EMPLOYEES_ENDPOINT = `${API_BASE_URL}/employees`;

async function handleResponse(response) {
  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;
    try {
      const errorBody = await response.text();
      if (errorBody) {
        errorMessage = errorBody.length < 160 ? errorBody : errorMessage;
      }
    } catch {
      // Fall back to default HTTP error message
    }
    throw new Error(errorMessage);
  }
  return response.json();
}

export async function fetchEmployees() {
  const response = await fetch(EMPLOYEES_ENDPOINT, {
    headers: { Accept: 'application/json' },
  });
  return handleResponse(response);
}

export async function createEmployee(employeeData) {
  const response = await fetch(EMPLOYEES_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(employeeData),
  });
  return handleResponse(response);
}

export async function updateEmployee(id, employeeData) {
  const response = await fetch(`${EMPLOYEES_ENDPOINT}/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ ...employeeData, id }),
  });
  return handleResponse(response);
}
