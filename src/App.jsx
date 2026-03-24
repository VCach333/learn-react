import './App.css';

import { BrowserRouter as Router, Switch, Route, Link } from 'react-router-dom'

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
    </>
  );
}

export default App;