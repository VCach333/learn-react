import './style.css'

import { Link } from 'react-router-dom'

function Navbar() {

    return (
        <nav>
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
        </nav>
    )
}

export default Navbar