import { Link } from 'react-router-dom'
import { useAuth } from './security/AuthContext';

export default function HeaderComponent() {
    
    const authContext = useAuth()
    const isAuthenticated = authContext.isAuthenticated

    return (
        <header className="border-bottom border-light border-5 mb-5 p-2">
            <div className="container">
                <nav className="navbar navbar-expand-lg">

                    <a
                        className="navbar-brand ms-2 fs-2 fw-bold text-black"
                        href="https://www.in28minutes.com"
                    >
                        in28minutes
                    </a>

                    {/* Toggle button for mobile view */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto">
                            <li className="nav-item fs-5">
                                {isAuthenticated &&
                                <Link className="nav-link" to="/welcome/ajay">Home</Link>}
                            </li>
                            <li className="nav-item fs-5">
                                {isAuthenticated && 
                                <Link className="nav-link" to="/todos">Todos</Link>}
                            </li>
                        </ul>

                        <ul className="navbar-nav">
                            <li className="nav-item fs-5">
                                { !isAuthenticated && 
                                <Link className="nav-link" to="/login">Login</Link>}
                            </li>
                            <li className="nav-item fs-5">
                                {isAuthenticated && 
                                <Link className="nav-link" to="/logout" onClick={ authContext.logout }>Logout</Link>}
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>
        </header>
    );
}