import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import MainLayout from './layouts/MainLayout';

const DictatePage = lazy(() =>
  import('@pages/DictatePage').then((module) => ({ default: module.DictatePage }))
);
const MotorikPage = lazy(() =>
  import('@pages/MotorikPage').then((module) => ({ default: module.MotorikPage }))
);

function App() {
  return (
    <MainLayout>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Navigate to="/dictate" replace />} />
          <Route path="/dictate" element={<DictatePage />} />
          <Route path="/motorik" element={<MotorikPage />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
}

export default App;
