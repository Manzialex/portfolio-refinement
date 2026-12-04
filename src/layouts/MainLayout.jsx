import Sidebar from './Sidebar';
import './MainLayout.css';
import Footer from './Footer';

function MainLayout({ children }) {
  return (
    <div className="portfolio-layout">
      <Sidebar />

      <main className="main-content">
        {children}
        <Footer />
      </main>
    </div>
  );
}

export default MainLayout;