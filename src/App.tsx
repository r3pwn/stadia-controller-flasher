import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import ComponentSandbox from './pages/ComponentSandbox';

function Home() {
  return (
    <div style={{ textAlign: 'center', paddingTop: 96 }}>
      <h1>Stadia Controller Flasher</h1>
      <p>
        <Link to="/component-sandbox">Component sandbox</Link>
      </p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/component-sandbox" element={<ComponentSandbox />} />
      </Routes>
    </BrowserRouter>
  );
}
