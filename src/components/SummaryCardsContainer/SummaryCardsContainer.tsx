import React from 'react';
import SummaryCard from '../SummaryCard';

import './SummaryCardsContainer.css';

interface SummaryCardsContainerProps {
  rowData: Array<{ [key: string]: any }>;
}

const SummaryCardsContainer: React.FC<SummaryCardsContainerProps> = ({
  rowData,
}) => {
  const totalEmployees = rowData.length;

  // Calculate average salary (ignore missing/non-numeric)
  const salaryValues = rowData
    .map((row) => Number(row.salary))
    .filter((salary) => !isNaN(salary));
  const averageSalary =
    salaryValues.length > 0
      ? salaryValues.reduce((acc, val) => acc + val, 0) / salaryValues.length
      : 0;

  // Calculate average performance rating (ignore missing/non-numeric)
  const performanceValues = rowData
    .map((row) => Number(row.performanceRating))
    .filter((rating) => !isNaN(rating));
  const averagePerformance =
    performanceValues.length > 0
      ? performanceValues.reduce((acc, val) => acc + val, 0) /
        performanceValues.length
      : 0;

  // Calculate total projects completed (sum of projectsCompleted field)
  const totalProjects = rowData
    .map((row) => Number(row.projectsCompleted))
    .filter((proj) => !isNaN(proj))
    .reduce((acc, val) => acc + val, 0);

  // Format salary as currency
  const formattedSalary = averageSalary.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });

  // Format average performance rating to 2 decimals
  const formattedPerformance = averagePerformance.toFixed(2);

  return (
    <div className="summary-cards-container">
      <SummaryCard title="Total Employees" value={totalEmployees} />
      <SummaryCard title="Average Salary" value={formattedSalary} />
      <SummaryCard
        title="Average Performance Rating"
        value={formattedPerformance}
      />
      <SummaryCard title="Total Projects Completed" value={totalProjects} />
    </div>
  );
};

export default SummaryCardsContainer;
