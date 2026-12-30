import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  fetchEmployees,
  createEmployee,
  updateEmployee,
} from './api/employeeApi';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import SearchFilterBar from './components/SearchFilterBar';
import EmployeeTable from './components/EmployeeTable';
import EmployeeFormModal from './components/EmployeeFormModal';
import FeedbackBanner from './components/FeedbackBanner';
import {
  LoadingState,
  ErrorState,
  EmptyState,
} from './components/StateFeedback';

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const [feedback, setFeedback] = useState(null);

  const loadEmployees = useCallback(async ({ silent = false } = {}) => {
    if (!silent) {
      setIsLoading(true);
    }
    setLoadError(null);

    try {
      const data = await fetchEmployees();
      setEmployees(Array.isArray(data) ? data : []);
    } catch (error) {
      setLoadError(
        error.message || 'Could not reach the employee directory API.'
      );
    } finally {
      if (!silent) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function init() {
      try {
        const data = await fetchEmployees();
        if (isMounted) {
          setEmployees(Array.isArray(data) ? data : []);
          setLoadError(null);
        }
      } catch (error) {
        if (isMounted) {
          setLoadError(
            error.message || 'Could not reach the employee directory API.'
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    init();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 5000);
    return () => clearTimeout(timer);
  }, [feedback]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() || departmentFilter || statusFilter
  );

  const filteredEmployees = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return employees.filter((employee) => {
      const matchesQuery =
        !query ||
        employee.name.toLowerCase().includes(query) ||
        employee.email.toLowerCase().includes(query);

      const matchesDepartment =
        !departmentFilter || employee.department === departmentFilter;

      const matchesStatus =
        !statusFilter || employee.status === statusFilter;

      return matchesQuery && matchesDepartment && matchesStatus;
    });
  }, [employees, searchQuery, departmentFilter, statusFilter]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setDepartmentFilter('');
    setStatusFilter('');
  };

  const handleOpenAddModal = () => {
    setModalMode('add');
    setSelectedEmployee(null);
    setSubmitError(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (employee) => {
    setModalMode('edit');
    setSelectedEmployee(employee);
    setSubmitError(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    if (isSubmitting) return;
    setIsModalOpen(false);
    setSelectedEmployee(null);
    setSubmitError(null);
  };

  const handleFormSubmit = async (payload) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      if (modalMode === 'edit' && selectedEmployee) {
        await updateEmployee(selectedEmployee.id, payload);
        setFeedback({
          type: 'success',
          message: `Updated ${payload.name}'s details successfully.`,
        });
      } else {
        await createEmployee(payload);
        setFeedback({
          type: 'success',
          message: `Added ${payload.name} to the employee directory.`,
        });
      }

      setIsModalOpen(false);
      setSelectedEmployee(null);
      await loadEmployees({ silent: true });
    } catch (error) {
      setSubmitError(
        error.message || 'Unable to save employee record. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="app-shell">
      <Header onAddClick={handleOpenAddModal} disabled={isLoading && !employees.length} />

      <main className="app-main">
        <FeedbackBanner
          feedback={feedback}
          onDismiss={() => setFeedback(null)}
        />

        {!isLoading && !loadError && <StatsBar employees={employees} />}

        <SearchFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          departmentFilter={departmentFilter}
          onDepartmentChange={setDepartmentFilter}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          onClearFilters={handleClearFilters}
          hasActiveFilters={hasActiveFilters}
          resultCount={filteredEmployees.length}
          totalCount={employees.length}
        />

        {isLoading ? (
          <LoadingState />
        ) : loadError ? (
          <ErrorState message={loadError} onRetry={() => loadEmployees()} />
        ) : filteredEmployees.length === 0 ? (
          <EmptyState
            hasActiveFilters={hasActiveFilters}
            onClearFilters={handleClearFilters}
            onAddClick={handleOpenAddModal}
          />
        ) : (
          <EmployeeTable
            employees={filteredEmployees}
            onEdit={handleOpenEditModal}
          />
        )}
      </main>

      {isModalOpen && (
        <EmployeeFormModal
          key={modalMode === 'edit' ? `edit-${selectedEmployee?.id}` : 'add'}
          mode={modalMode}
          initialData={selectedEmployee}
          existingEmployees={employees}
          onClose={handleCloseModal}
          onSubmit={handleFormSubmit}
          isSubmitting={isSubmitting}
          submitError={submitError}
        />
      )}
    </div>
  );
}
