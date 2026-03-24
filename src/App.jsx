import './App.css';

import { BrowserRouter as Router, Switch, Route, Link } from 'react-router-dom'

import HomePage from './pages/Home'
import CardsPage from './pages/Cards'
import EventsPage from './pages/Events'
import IfRenderPage from './pages/IfRender'
import ListsPage from './pages/Lists'
import LiftStatePage from './pages/LiftState'

function App() {

  return (
    <>
      <nav>
        <Router>
          <ul>
            <li>
              <Link to="/">Início</Link>
            </li>
            <li>
              <Link to="/cards">Cards</Link>
            </li>
            <li>
              <Link to="/events">Eventos</Link>
            </li>
            <li>
              <Link to="/ifrender">If Render</Link>
            </li>
            <li>
              <Link to="/lists">Listas</Link>
            </li>
            <li>
              <Link to="/liftstate">Lift State</Link>
            </li>
          </ul>

          <Switch>

            <Route exact path="/">
              <HomePage />
            </Route>

            <Route path="/cards">
              <CardsPage />
            </Route>

            <Route path="/events">
              <EventsPage />
            </Route>

            <Route path="/ifrender">
              <IfRenderPage />
            </Route>

            <Route path="/lists">
              <ListsPage />
            </Route>

            <Route path="/liftstate">
              <LiftStatePage />
            </Route>

          </Switch>

        </Router>
      </nav>
    </>
  );
}

export default App;
