import React from 'react'

export default function Header() { 
    return(
        <div>
            <header>
                <nav className="navbar navbar-expand-lg bg-light">
                    <div className="container-fluid">
                        <a className="navbar-brand" href="./index.html">John Doe</a>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <a className="nav-link active" aria-current="page" href="./index.html">Home</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="../src/pages/services.html">Services</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="../src/pages/portfolio.html">Portfolio</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="../src/pages/contact.html">Contact</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="../src/pages/mentions_legales.html">Mentions légales</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </header>
        </div>
    )
    
 }
