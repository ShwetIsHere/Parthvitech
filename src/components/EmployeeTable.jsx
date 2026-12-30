import { Pencil, Mail, Building2, Briefcase } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function EmployeeTable({ employees, onEdit }) {
  return (
    <div className="directory-surface">
      {/* Desktop Table View */}
      <div className="table-wrapper">
        <table className="employee-table">
          <thead>
            <tr>
              <th scope="col">Employee ID</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Department</th>
              <th scope="col">Designation</th>
              <th scope="col">Status</th>
              <th scope="col" className="table-col-actions">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>
                  <span className="employee-id-badge">{employee.employeeId}</span>
                </td>
                <td>
                  <span className="employee-name">{employee.name}</span>
                </td>
                <td>
                  <a
                    href={`mailto:${employee.email}`}
                    className="employee-email"
                  >
                    {employee.email}
                  </a>
                </td>
                <td>{employee.department}</td>
                <td>{employee.designation}</td>
                <td>
                  <StatusBadge status={employee.status} />
                </td>
                <td className="table-col-actions">
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => onEdit(employee)}
                    aria-label={`Edit ${employee.name}`}
                  >
                    <Pencil size={14} aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="card-list" role="list" aria-label="Employee cards">
        {employees.map((employee) => (
          <article key={employee.id} className="employee-card" role="listitem">
            <div className="employee-card__header">
              <div>
                <span className="employee-id-badge">{employee.employeeId}</span>
                <h3 className="employee-card__name">{employee.name}</h3>
              </div>
              <StatusBadge status={employee.status} />
            </div>

            <div className="employee-card__details">
              <div className="employee-card__row">
                <Mail size={15} aria-hidden="true" />
                <a
                  href={`mailto:${employee.email}`}
                  className="employee-email"
                >
                  {employee.email}
                </a>
              </div>
              <div className="employee-card__row">
                <Building2 size={15} aria-hidden="true" />
                <span>{employee.department}</span>
              </div>
              <div className="employee-card__row">
                <Briefcase size={15} aria-hidden="true" />
                <span>{employee.designation}</span>
              </div>
            </div>

            <div className="employee-card__footer">
              <button
                type="button"
                className="btn btn--secondary btn--full"
                onClick={() => onEdit(employee)}
                aria-label={`Edit ${employee.name}`}
              >
                <Pencil size={14} aria-hidden="true" />
                <span>Edit Employee</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
