import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer class="bg-dark text-light p-2">
      <div class="row">
		<section class="col-md-4">
          <address>
            <h3>John Doe</h3>
              <p>40 rue Laure Diebold, 69009 Lyon, France<br></br>
              <a href="tel:1020304050">1020304050</a><br></br>
              <a href="mailto:john.doe@mail.com">john.doe@mail.com</a></p>
          </address>
        </section>
        <section class="col-md-4">
            <h3>Liens utiles</h3>
            <ul>
                <li><Link to="/" >Home</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/portfolio">Portfolio</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/legal">Mentions légales</Link></li>
            </ul>
        </section>
        <section class="col-md-4">
            <h3>Mes dernières réalisations</h3>
              <ul>
                <li><Link to="/portfolio" >Fresh Food</Link></li>
                <li><Link to="/portfolio">Restaurant Akira</Link></li>
                <li><Link to="/portfolio">Espace Bien-être</Link></li>
                <li><Link to="/portfolio">SEO</Link></li>
                <li><Link to="/portfolio">Création d'une API</Link></li>
                <li><Link to="/portfolio">Maquette d'un site</Link></li>
            </ul>
        </section>
      </div>
    </footer>
    );
};

export default Footer;