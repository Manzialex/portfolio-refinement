import { useState } from 'react';
import Sidebar from './Sidebar';
import './MainLayout.css';
import Footer from './Footer';
import { IconMenu2 } from '@tabler/icons-react';

function MainLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };
  return (
    <div className="portfolio-layout">
      <header className="mobile-header">
        <span className="mobile-brand">
          Manzi<span>.</span>
        </span>

        <button
        type="button"
        className="mobile-menu-button"        
        onClick={() => setMenuOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={menuOpen}
        aria-controls="portfolio-sidebar"
        >
          <IconMenu2 size={24} />
        </button>
      </header>

      {menuOpen && (
        <button
        type="button"
        className="mobile-overlay"
        onClick={closeMenu}
        aria-label="Close navigation menu"
        >
        </button>
      )}

      <Sidebar 
      isOpen={menuOpen}
      onClose={closeMenu}
      />

      <main className="main-content">
        {children}
        <Footer />
      </main>
    </div>
  );
}

export default MainLayout;