import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import TopNav from './components/TopNav';
import ComponentSandbox from './pages/ComponentSandbox';
import Home from './pages/Home';

function Shell() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div id="app-container" className="AppContainer">
      <TopNav />
      <div
        id="main-scroll-container"
        className={isHome ? 'PageContents page-home' : 'PageContents'}
      >
        {isHome && (
          <>
            <div className="BTRing BTRing__Small" />
            <div className="BTRing BTRing__Medium" />
            <div className="BTRing BTRing__Large" />
          </>
        )}
        <main aria-live="polite">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/component-sandbox" element={<ComponentSandbox />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
