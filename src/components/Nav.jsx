import React from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <header>
      <nav class="navbar navbar-expand-lg bg-dark text-light text-uppercase fixed-top" id="mainNav">
        <a class="navbar-brand text-light" href="#page-top">John Doe</a>
          <button class="navbar-toggler text-uppercase font-weight-bold bg-dark text-white rounded" type="button" data-bs-toggle="collapse" data-bs-target="#navbarResponsive" aria-controls="navbarResponsive" aria-expanded="false" aria-label="Toggle navigation">
                <i class="fas fa-bars"></i>
          </button> 
          <div className="container2">      
              <div class="collapse navbar-collapse" id="navbarResponsive">
                  <ul class="navbar-nav ms-auto">
                    <li>
                      <Link to="/" class="text-light">Home</Link>
                    </li>
                    <li>
                      <Link to="/services" class="text-light">Services</Link>
                    </li>
                    <li>
                      <Link to="/portfolio" class="text-light">Portfolio</Link>
                    </li>
                    <li>
                      <Link to="/contact" class="text-light">Contact</Link>
                    </li>
                    <li>
                      <Link to="/legal" class="text-light">Mentions légales</Link>
                    </li>
                  </ul>
                </div>
            </div>
        </nav>
    </header>
  );
};

export default Nav;