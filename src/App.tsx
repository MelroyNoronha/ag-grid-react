import { AgGridReact } from 'ag-grid-react';
import {
  ModuleRegistry,
  ClientSideRowModelModule,
  ValidationModule,
} from 'ag-grid-community';

import { useGridData } from './hooks/useGridData';
import Header from './components/Header';
import SummaryCardsContainer from './components/SummaryCardsContainer';
import 'ag-grid-community/styles/ag-theme-material.css';
import './App.css';

ModuleRegistry.registerModules([ClientSideRowModelModule, ValidationModule]);

function App() {
  const { rowData, colDefs, loading, error } = useGridData();

  if (loading)
    return (
      <div className="app-container loading-container">Loading data...</div>
    );
  if (error)
    return <div className="app-container error-container">Error: {error}</div>;

  return (
    <div className="app-container">
      <Header />
      {/* Show summary cards only when data is loaded and no error */}
      {rowData && rowData.length > 0 && !error && (
        <SummaryCardsContainer rowData={rowData} />
      )}
      <div className="ag-theme-material grid-container">
        <AgGridReact rowData={rowData} columnDefs={colDefs} />
      </div>
    </div>
  );
}

export default App;
