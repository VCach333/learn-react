import './App.css';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

/* pages imports */
import HomePage from './pages/Home'
import CardsPage from './pages/Cards'
import EventsPage from './pages/Events'
import IfRenderPage from './pages/IfRender'
import ListsPage from './pages/Lists'
import LiftStatePage from './pages/LiftState'

/* components imports */
import Navbar from './components/Navbar'

function App() {

  return (
    <>
      <Router>

        <Navbar />

        <Routes>

          <Route exact path="/" element={<HomePage />} />
          <Route path="/cards" element={<CardsPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/ifrender" element={<IfRenderPage />} />
          <Route path="/lists" element={<ListsPage />} />
          <Route path="/liftstate" element={<LiftStatePage />} />
        </Routes>

      </Router>
    </>
  );
}

export default App;