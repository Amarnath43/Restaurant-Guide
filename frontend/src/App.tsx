import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import ListPage from './pages/ListPage';
import DetailPage from './pages/DetailPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<ListPage />} />
        <Route path="/restaurants/:id" element={<DetailPage />} />
      </Routes>
    </>
  );
}

export default App;