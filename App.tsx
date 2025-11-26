import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { DailyInputPage } from './pages/DailyInputPage';
import { SettingsPage } from './pages/SettingsPage';
import { ReportPage } from './pages/ReportPage';
import { WarehousePage } from './pages/WarehousePage';
import { TemplatesPage } from './pages/TemplatesPage';
import { AttendancePage } from './pages/AttendancePage';
import { DB } from './services/storage';
import { Worker, Product, Detail, Price, WorkLog, Attendance, Page, Batch } from './types';

const App: React.FC = () => {
  // Application State (Simulating Database in Memory)
  const [page, setPage] = useState<Page>('daily');
  
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [details, setDetails] = useState<Detail[]>([]);
  const [prices, setPrices] = useState<Price[]>([]);
  const [workLogs, setWorkLogs] = useState<WorkLog[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);

  // Load data on mount
  useEffect(() => {
    setWorkers(DB.workers.get());
    setProducts(DB.products.get());
    setDetails(DB.details.get());
    setPrices(DB.prices.get());
    setWorkLogs(DB.workLogs.get());
    setAttendance(DB.attendance.get());
    setBatches(DB.batches.get());
  }, []);

  // Persistence Effects
  useEffect(() => DB.workers.set(workers), [workers]);
  useEffect(() => DB.products.set(products), [products]);
  useEffect(() => DB.details.set(details), [details]);
  useEffect(() => DB.prices.set(prices), [prices]);
  useEffect(() => DB.workLogs.set(workLogs), [workLogs]);
  useEffect(() => DB.attendance.set(attendance), [attendance]);
  useEffect(() => DB.batches.set(batches), [batches]);

  const renderPage = () => {
    switch (page) {
      case 'daily':
        return (
          <DailyInputPage
            workers={workers}
            products={products}
            details={details}
            prices={prices}
            workLogs={workLogs}
            setWorkLogs={setWorkLogs}
            batches={batches}
          />
        );
      case 'attendance':
        return (
          <AttendancePage
            workers={workers}
            attendance={attendance}
            setAttendance={setAttendance}
          />
        );
      case 'warehouse':
        return (
          <WarehousePage
            products={products}
            details={details}
            prices={prices}
            setPrices={setPrices}
            batches={batches}
            setBatches={setBatches}
            workLogs={workLogs}
          />
        );
      case 'templates':
        return (
          <TemplatesPage
            products={products}
            setProducts={setProducts}
            details={details}
            prices={prices}
            setPrices={setPrices}
          />
        );
      case 'report':
        return (
          <ReportPage
            workers={workers}
            details={details}
            products={products}
            workLogs={workLogs}
            attendance={attendance}
          />
        );
      case 'settings':
        return (
          <SettingsPage
            workers={workers}
            setWorkers={setWorkers}
            details={details}
            setDetails={setDetails}
          />
        );
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    // Added print:block and print:h-auto to allow full page printing without scrollbars
    <div className="flex min-h-screen bg-gray-50 font-sans print:block print:h-auto print:bg-white">
      <Sidebar currentPage={page} setPage={setPage} />
      
      {/* Added print:p-0, print:overflow-visible, print:h-auto to disable internal scrolling when printing */}
      <main className="flex-1 p-4 md:p-8 overflow-auto print:p-0 print:overflow-visible print:h-auto print:block">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;