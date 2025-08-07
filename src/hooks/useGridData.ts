import { useState, useEffect } from 'react';
import { getEmployeeColDefs } from '../utils/gridFormatter';
import type { Employee, EmployeeColDef } from '../types';

export function useGridData() {
  const [rowData, setRowData] = useState<Employee[]>([]);
  const [colDefs, setColDefs] = useState<EmployeeColDef[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/data/assessment_data.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch data');
        return res.json();
      })
      .then((json) => {
        const data: Employee[] = Array.isArray(json.employees)
          ? json.employees
          : [];

        setRowData(data);

        if (data.length > 0) {
          setColDefs(getEmployeeColDefs(data[0]));
        }

        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { rowData, colDefs, loading, error };
}
