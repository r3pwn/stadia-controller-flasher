import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import Footer from './components/Footer';
import TopNav from './components/TopNav';
import ComponentSandbox from './pages/ComponentSandbox';
import Flasher from './pages/Flasher';
import Home from './pages/Home';

function Shell() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === '/';
  const isFlash = pathname === '/flash';
  // Mirrors the reference's Wa flag (InitFlasherApp): the navbar CTA shows
  // only while the page's own call to action is out of view; the -64px top
  // root-margin means "in view" starts below the navbar.
  const [heroCtaOffscreen, setHeroCtaOffscreen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setHeroCtaOffscreen(false);
      return;
    }
    const target = document.getElementById('main-call-to-action');
    if (!target) return;
    const observer = new IntersectionObserver(
      (entries) => setHeroCtaOffscreen(!entries[0].isIntersecting),
      { threshold: 0, rootMargin: '-64px 0px 0px 0px' },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [isHome]);

  // Mirrors the reference shell: the TopNav (and, via `isHome`, the BTRings
  // and the `page-home` class) is hidden while a flasher page is active
  // (`k = !l && !Od()`). The Footer stays, as in the reference.
  const showChrome = !isFlash;

  return (
    <div id="app-container" className="AppContainer">
      {showChrome && (
        <TopNav
          showCta={heroCtaOffscreen}
          onCtaClick={() => navigate('/flash')}
        />
      )}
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
            <Route
              path="/"
              element={
                <Home
                  onStart={() => navigate('/flash')}
                  onSwitchToBluetooth={() =>
                    navigate('/flash', {
                      state: { initialAction: { type: 'select-bruce' } },
                    })
                  }
                  onGoToModeSelection={() => navigate('/flash')}
                />
              }
            />
            <Route path="/flash" element={<Flasher />} />
            <Route path="/component-sandbox" element={<ComponentSandbox />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}

/**
 * The basename (subpath) the app is served under. Derived from
 * `document.baseURI`, the stable URL of the HTML file, so it works whether
 * the site is served from a domain root (dev) or a subpath (GitHub Pages).
 * `document.baseURI` does not change on client-side navigation, unlike
 * `window.location.pathname`.
 */
function getBasename() {
  const { pathname } = new URL(document.baseURI);
  // "/" -> "" and "/stadia-controller-flasher/" -> "/stadia-controller-flasher"
  return pathname.replace(/\/$/, '');
}

export default function App() {
  return (
    <BrowserRouter basename={getBasename()}>
      <Shell />
    </BrowserRouter>
  );
}
