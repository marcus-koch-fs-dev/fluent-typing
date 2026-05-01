import Header from '@/components/header/Header';
import { Overlay } from '@/components/overlay/Overlay';
import { Sidebar } from '@/components/navigation/Sidebar';
import React, { useState } from 'react';
import './mainLayout.css';
import Footer from '@/components/footer/Footer';

interface MainLayoutProps {
  children: React.ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
  const [showStatsOverlay, setShowStatsOverlay] = useState(false);

  function handleStatsClick() {
    setShowStatsOverlay((current) => {
      return !current;
    });
  }

  function closeOverlays() {
    setShowStatsOverlay(false);
  }

  return (
    <div className="main-layout">
      <div className="main-layout__frame">
        <Header />
        <Sidebar showStatsOverlay={showStatsOverlay} onStatsClick={handleStatsClick} />
        <main className="main-layout__main">{children}</main>
        <div className="main-layout__empty" aria-hidden="true" />
        <Footer />
      </div>

      <Overlay showStatsOverlay={showStatsOverlay} onClose={closeOverlays} />
    </div>
  );
}

export default MainLayout;
