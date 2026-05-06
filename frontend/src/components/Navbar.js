import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
     
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                
             
                <Link className="navbar-brand" to="/">
                    Event Management
                </Link>
                
               
                <button className="navbar-toggler" type="button">
                    <span className="navbar-toggler-icon"></span>
                </button>
                
              
                <div className="collapse navbar-collapse">
                    <ul className="navbar-nav ms-auto">
                      
                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                Home
                            </Link>
                        </li>
                        
                        {/* Login link */}
                        <li className="nav-item">
                            <Link className="nav-link" to="/login">
                                Login
                            </Link>
                        </li>
                        
                        {/* Admin Dashboard link */}
                        <li className="nav-item">
                            <Link className="nav-link" to="/dashboard">
                                Dashboard
                            </Link>
                        </li>

                        <li className="nav-item">
    <Link className="nav-link" to="/signup">Sign Up</Link>
</li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;