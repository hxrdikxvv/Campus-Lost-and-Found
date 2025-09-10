import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ReportLostPage from './pages/ReportLostPage';
import ReportFoundPage from './pages/ReportFoundPage';
import BrowseItemsPage from './pages/BrowseItemsPage';
import ItemDetailPage from './pages/ItemDetailPage';
import { ItemProvider } from './context/ItemContext';

const App: React.FC = () => {
  return (
    <ItemProvider>
      <HashRouter>
        <div className="flex flex-col min-h-screen bg-slate-900 font-sans text-slate-200">
          <Navbar />
          <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
             <div className="animate-fade-in">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/browse" element={<BrowseItemsPage />} />
                    <Route path="/report-lost" element={<ReportLostPage />} />
                    <Route path="/report-found" element={<ReportFoundPage />} />
                    <Route path="/item/:id" element={<ItemDetailPage />} />
                </Routes>
             </div>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </ItemProvider>
  );
};

export default App;
