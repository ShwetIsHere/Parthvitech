const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');
const EMPLOYEES_ENDPOINT = `${API_BASE_URL}/employees`;

async function request(url, options) {
  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error(
      'Could not connect to the API server. Make sure npm run server (or npm run dev:all) is running.'
    );
  }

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
  return request(EMPLOYEES_ENDPOINT, {
    headers: { Accept: 'application/json' },
  });
}

export async function createEmployee(employeeData) {
  return request(EMPLOYEES_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(employeeData),
  });
}

export async function updateEmployee(id, employeeData) {
  return request(`${EMPLOYEES_ENDPOINT}/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ ...employeeData, id }),
  });
}
