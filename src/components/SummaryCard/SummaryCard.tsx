import React from 'react';

import './SummaryCard.css';

interface SummaryCardProps {
  title: string;
  value: string | number;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value }) => (
  <div className="summary-card">
    <div className="summary-title">{title}</div>
    <div className="summary-value">{value}</div>
  </div>
);

export default SummaryCard;
