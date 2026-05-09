import { useContext } from 'react';
import Header from '@/components/header/Header';
import { ModeOverlayContent } from '@/components/overlay/ModeOverlayContent';
import { StatsOverlayContent } from '@/components/overlay/StatsOverlayContent';
import { Sidebar } from '@/components/navigation/Sidebar';
import { DictateSettingsContext } from '@/context/DictateSettingsContext';
import React, { useState } from 'react';
import './mainLayout.css';
import Footer from '@/components/footer/Footer';

interface MainLayoutProps {
  children: React.ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
  const [showModeOverlay, setShowModeOverlay] = useState(false);
  const [showStatsOverlay, setShowStatsOverlay] = useState(false);
  const dictateSettings = useContext(DictateSettingsContext);

  const {
    settings: { workspaceWidth },
  } = dictateSettings;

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
        <main
          className="main-layout__main"
          style={{ '--dictate-workspace-width': `${workspaceWidth}rem` } as React.CSSProperties}
        >
          {children}
        </main>
        <div className="main-layout__empty" aria-hidden="true" />
        <Footer />
      </div>

      {showModeOverlay ? <ModeOverlayContent onClose={closeOverlays} /> : null}
      {showStatsOverlay ? <StatsOverlayContent onClose={closeOverlays} /> : null}
    </div>
  );
}

export default MainLayout;
