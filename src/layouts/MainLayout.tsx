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
  const [showModeOverlay, setShowModeOverlay] = useState(false);
  const [showStatsOverlay, setShowStatsOverlay] = useState(false);

  function handleModeClick() {
    setShowModeOverlay((current) => {
      const next = !current;
      if (next) {
        setShowStatsOverlay(false);
      }
      return next;
    });
  }

  function handleStatsClick() {
    setShowStatsOverlay((current) => {
      const next = !current;
      if (next) {
        setShowModeOverlay(false);
      }
      return next;
    });
  }

  function closeOverlays() {
    setShowModeOverlay(false);
    setShowStatsOverlay(false);
  }

  return (
    <div className="main-layout">
      <div className="main-layout__frame">
        <Header />
        <Sidebar
          showModeOverlay={showModeOverlay}
          showStatsOverlay={showStatsOverlay}
          onModeClick={handleModeClick}
          onStatsClick={handleStatsClick}
        />
        <main className="main-layout__main">{children}</main>
        <div className="main-layout__empty" aria-hidden="true" />
        <Footer />
      </div>

      <Overlay
        showModeOverlay={showModeOverlay}
        showStatsOverlay={showStatsOverlay}
        onClose={closeOverlays}
      />
    </div>
  );
}

export default MainLayout;
