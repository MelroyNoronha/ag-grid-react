import type { Employee, EmployeeColDef } from '../types';

/**
 * Returns AG Grid column definitions for Employee data with custom formatting/rendering.
 */
export const getEmployeeColDefs = (sample: Employee): EmployeeColDef[] => {
  return Object.keys(sample).map((key) => {
    if (key === 'skills') {
      return {
        field: key as keyof Employee,
        valueFormatter: (params: any) =>
          Array.isArray(params.value) ? params.value.join(', ') : '',
      };
    }

    if (key === 'salary') {
      return {
        field: key as keyof Employee,
        valueFormatter: (params: any) => {
          const value = Number(params.value);
          return isNaN(value)
            ? ''
            : value.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
              });
        },
      };
    }

    if (key === 'hireDate') {
      return {
        field: key as keyof Employee,
        valueFormatter: (params: any) => {
          const value = params.value;
          if (!value) return '';
          const date = new Date(value);
          if (isNaN(date.getTime())) return value;
          return date.toLocaleDateString('en-US', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          });
        },
      };
    }

    return { field: key as keyof Employee };
  });
};
